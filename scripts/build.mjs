import { spawn } from "node:child_process";
import { cp, mkdir, readFile, rename, rm } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { pathToFileURL } from "node:url";
import { Worker } from "node:worker_threads";
import * as esbuild from "esbuild";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "dist");
const SSR_OUT = path.join(ROOT, "node_modules/.cache/theochron-ssg");

const skipTypecheck = process.argv.includes("--skip-typecheck");
const isDev = process.argv.includes("--dev");

function runTypecheck() {
  return new Promise((resolve, reject) => {
    const tscBin = path.join(ROOT, "node_modules/.bin/tsc");
    const child = spawn(tscBin, ["--noEmit", "--incremental", "false"], {
      stdio: "inherit",
      cwd: ROOT,
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`TypeScript check failed with exit code ${code}`));
    });
  });
}

// Rewrite barrel `import { X } from "lucide-react"` to direct per-icon imports
// so esbuild only parses the ~40 icons used instead of all 2,500+ icons.
export function rewriteLucideImports(text) {
  if (!text.includes("lucide-react")) return text;
  return text.replace(
    /import\s+(type\s+)?\{([^}]+)\}\s*from\s*["']lucide-react["'];?/g,
    (match, isType, names) => {
      if (isType) return match;
      return names
        .split(",")
        .map((n) => n.trim())
        .filter(Boolean)
        .map((spec) => {
          if (spec.startsWith("type ")) return "";
          const [orig, alias] = spec.split(/\s+as\s+/).map((s) => s.trim());
          const kebab = orig
            .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
            .replace(/([a-zA-Z])([0-9])/g, "$1-$2")
            .toLowerCase();
          return `import ${alias || orig} from "lucide-react/dist/esm/icons/${kebab}.mjs";`;
        })
        .filter(Boolean)
        .join("\n");
    },
  );
}

const lucideDirectPlugin = {
  name: "lucide-direct",
  setup(build) {
    build.onLoad({ filter: /\.(ts|tsx)$/ }, async (args) => {
      if (args.path.includes("node_modules")) return;
      const source = await readFile(args.path, "utf8");
      if (!source.includes("lucide-react")) return;
      return {
        contents: rewriteLucideImports(source),
        loader: args.path.endsWith(".tsx") ? "tsx" : "ts",
      };
    });
  },
};

// Pre-warmed worker: boots V8 and imports the SSR bundle immediately while
// client esbuild is still running, then renders its shard on message.
const WORKER_CODE = `
import { parentPort, workerData } from "node:worker_threads";
import { pathToFileURL } from "node:url";
const modPromise = import(pathToFileURL(workerData.ssrBundlePath).href);
parentPort.once("message", async ({ outDir, assets, shard }) => {
  const { generateSite } = await modPromise;
  const res = await generateSite({ outDir, assets, shard });
  parentPort.postMessage(res);
});
`;

function createWarmWorker(ssrBundlePath) {
  const worker = new Worker(WORKER_CODE, {
    eval: true,
    workerData: { ssrBundlePath },
  });
  let settled = false;
  return {
    run(msg) {
      return new Promise((resolve, reject) => {
        worker.once("message", (res) => {
          settled = true;
          void worker.terminate();
          resolve(res);
        });
        worker.once("error", (err) => {
          settled = true;
          void worker.terminate();
          reject(err);
        });
        worker.once("exit", (code) => {
          if (!settled) {
            settled = true;
            reject(
              new Error(`SSG worker exited unexpectedly with code ${code}`),
            );
          }
        });
        worker.postMessage(msg);
      });
    },
    dispose() {
      if (!settled) {
        settled = true;
        return worker.terminate();
      }
      return Promise.resolve(0);
    },
  };
}

const PRELOAD_FONT_BASENAMES = new Set([
  "inter-latin.woff2",
  "source-serif-4-latin.woff2",
  "eb-garamond-latin-wght-normal.woff2",
]);

export async function buildSite({
  typecheck = !skipTypecheck,
  dev = isDev,
} = {}) {
  const start = performance.now();

  // Start TypeScript typecheck in parallel with bundling & SSG!
  const typecheckPromise = typecheck ? runTypecheck() : Promise.resolve();

  const ssrBundlePath = path.join(SSR_OUT, `generate-${Date.now()}.mjs`);
  const stageDir = path.join(
    ROOT,
    `.dist-staging-${process.pid}-${Date.now()}`,
  );
  const stageAssetsDir = path.join(stageDir, "assets");
  const backupDir = path.join(
    ROOT,
    `.dist-backup-${process.pid}-${Date.now()}`,
  );
  const modeDefine = {
    "process.env.NODE_ENV": JSON.stringify(dev ? "development" : "production"),
  };

  const useWorkers = availableParallelism() >= 4;
  let workers = [];
  let stageMoved = false;

  try {
    // Run SSR esbuild and immediately pre-warm workers + main import while
    // preparing staging dir and running client esbuild in parallel!
    const ssrReadyPromise = mkdir(SSR_OUT, { recursive: true })
      .then(() =>
        esbuild.build({
          entryPoints: ["src/ssg/generate.tsx"],
          bundle: true,
          format: "esm",
          platform: "node",
          target: ["node22"],
          jsx: "automatic",
          external: ["react", "react-dom", "react-dom/server"],
          outfile: ssrBundlePath,
          define: modeDefine,
          plugins: [
            lucideDirectPlugin,
            {
              name: "resolve-static-assets",
              setup(build) {
                build.onLoad({ filter: /\.(webp|woff2)$/ }, () => ({
                  contents: `export default "";`,
                  loader: "js",
                }));
              },
            },
          ],
        }),
      )
      .then(async () => {
        workers = useWorkers
          ? [
              createWarmWorker(ssrBundlePath),
              createWarmWorker(ssrBundlePath),
              createWarmWorker(ssrBundlePath),
            ]
          : [];
        const mod = await import(pathToFileURL(ssrBundlePath).href);
        return { generateSite: mod.generateSite, workers };
      });

    await mkdir(stageDir, { recursive: true });

    const [clientResult, , ssr] = await Promise.all([
      esbuild.build({
        entryPoints: {
          shell: "src/ssg/client/shell.tsx",
          reading: "src/ssg/client/reading.tsx",
          home: "src/ssg/client/home.tsx",
          compare: "src/ssg/client/compare.tsx",
          timeline: "src/ssg/client/timeline.tsx",
          glossary: "src/ssg/client/glossary.tsx",
          scripture: "src/ssg/client/scripture.tsx",
          saved: "src/ssg/client/saved.tsx",
          learn: "src/ssg/client/learn.tsx",
          doctrine: "src/ssg/client/doctrine.tsx",
          styles: "src/ssg/styles.css",
          support: "src/support.css",
        },
        bundle: true,
        splitting: true,
        format: "esm",
        target: ["es2022"],
        jsx: "automatic",
        minify: !dev,
        outdir: stageAssetsDir,
        publicPath: "/assets/",
        entryNames: "[name]-[hash]",
        chunkNames: "chunks/[name]-[hash]",
        assetNames: "media/[name]-[hash]",
        external: ["/paper.webp"],
        metafile: true,
        define: modeDefine,
        plugins: [lucideDirectPlugin],
        loader: {
          ".woff2": "file",
          ".webp": "file",
          ".svg": "file",
          ".png": "file",
        },
      }),
      cp(path.join(ROOT, "public"), stageDir, { recursive: true }),
      ssrReadyPromise,
    ]);

    // Extract hashed URLs for entries, CSS, preloaded fonts, and entry modulepreload graph
    const entries = {};
    const entryPreloads = {};
    let css = "";
    let supportCss = "";
    const preloadFonts = [];
    const outputs = clientResult.metafile.outputs;

    function toAssetUrl(outPath) {
      const rel = path.relative(stageDir, path.resolve(ROOT, outPath));
      return "/" + rel.split(path.sep).join("/");
    }

    function collectPreloads(entryOutPath) {
      const seen = new Set();
      const stack = [entryOutPath];
      while (stack.length) {
        const current = stack.pop();
        const meta = outputs[current];
        if (!meta?.imports) continue;
        for (const imp of meta.imports) {
          if (imp.kind !== "import-statement") continue;
          if (!imp.path.endsWith(".js") || seen.has(imp.path)) continue;
          seen.add(imp.path);
          stack.push(imp.path);
        }
      }
      return [...seen].map(toAssetUrl).sort();
    }

    for (const [outPath, info] of Object.entries(outputs)) {
      const url = toAssetUrl(outPath);

      if (info.entryPoint) {
        const ep = info.entryPoint;
        if (ep === "src/ssg/styles.css" && outPath.endsWith(".css")) {
          css = url;
        } else if (ep === "src/support.css" && outPath.endsWith(".css")) {
          supportCss = url;
        } else if (
          ep.startsWith("src/ssg/client/") &&
          outPath.endsWith(".js")
        ) {
          const name = path.basename(ep, path.extname(ep));
          entries[name] = url;
          entryPreloads[name] = collectPreloads(outPath);
        }
      }

      for (const inputPath of Object.keys(info.inputs)) {
        if (
          inputPath.endsWith(".woff2") &&
          PRELOAD_FONT_BASENAMES.has(path.basename(inputPath))
        ) {
          preloadFonts.push(url);
        }
      }
    }

    const assets = {
      css,
      supportCss,
      preloadFonts: [...new Set(preloadFonts)],
      entries,
      entryPreloads,
    };

    let pageCount = 0;
    let fileCount = 0;

    if (ssr.workers.length) {
      const results = await Promise.all([
        ssr.generateSite({ outDir: stageDir, assets, shard: 0 }),
        ssr.workers[0].run({ outDir: stageDir, assets, shard: 1 }),
        ssr.workers[1].run({ outDir: stageDir, assets, shard: 2 }),
        ssr.workers[2].run({ outDir: stageDir, assets, shard: 3 }),
      ]);
      for (const r of results) {
        pageCount += r.pageCount;
        fileCount += r.fileCount;
      }
    } else {
      const r = await ssr.generateSite({ outDir: stageDir, assets });
      pageCount = r.pageCount;
      fileCount = r.fileCount;
    }

    await typecheckPromise;

    // Atomically swap staged build into dist/ so failures keep the previous export.
    let backedUp = false;
    try {
      await rename(OUT_DIR, backupDir);
      backedUp = true;
    } catch (err) {
      if (err?.code !== "ENOENT") throw err;
    }
    try {
      await rename(stageDir, OUT_DIR);
      stageMoved = true;
    } catch (err) {
      if (backedUp) {
        await rename(backupDir, OUT_DIR).catch(() => {});
      }
      throw err;
    }
    if (backedUp) {
      await rm(backupDir, { recursive: true, force: true });
    }

    const elapsed = ((performance.now() - start) / 1000).toFixed(2);
    console.log(
      `Built ${pageCount} pages (${fileCount} generated files) in ${elapsed}s`,
    );
  } finally {
    await Promise.all([
      ...workers.map((w) => w.dispose().catch(() => {})),
      rm(ssrBundlePath, { force: true }).catch(() => {}),
      stageMoved
        ? Promise.resolve()
        : rm(stageDir, { recursive: true, force: true }).catch(() => {}),
    ]);
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await buildSite();
}
