import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, ".ssr");

// Build SSR bundle using the same Vite config so asset hashes match client build
await build({
  logLevel: "silent",
  ssr: {
    noExternal: ["lucide-react", "preact", "preact-render-to-string"],
  },
  build: {
    ssr: path.join(rootDir, "src/entry-server.tsx"),
    outDir: ssrDir,
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        format: "esm",
      },
    },
  },
});

try {
  const entryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render } = await import(entryUrl);
  const appHtml = render();

  const htmlPath = path.join(distDir, "index.html");
  let html = fs.readFileSync(htmlPath, "utf8");

  // Inject pre-rendered HTML into #root
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> in dist/index.html');
  }
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`,
  );

  // Inline extracted stylesheet so the first HTTP response paints immediately with zero CSS waterfall
  const cssLinkMatch = html.match(
    /<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/,
  );
  if (cssLinkMatch) {
    const cssHref = cssLinkMatch[1];
    const cssRelPath = cssHref.replace(/^\//, "");
    const cssFile = path.join(distDir, cssRelPath);
    if (fs.existsSync(cssFile)) {
      const css = fs.readFileSync(cssFile, "utf8");
      html = html.replace(cssLinkMatch[0], `<style>${css}</style>`);
      fs.unlinkSync(cssFile);
    }
  }

  // Preload primary above-the-fold Latin fonts (regular sans + serif)
  const assetsDir = path.join(distDir, "assets");
  const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
  const preloadFonts = assetFiles
    .filter(
      (f) =>
        f.endsWith(".woff2") &&
        (f.startsWith("inter-latin-") ||
          f.startsWith("source-serif-4-latin-")) &&
        !f.includes("italic"),
    )
    .sort();

  const preloadTags = preloadFonts
    .map(
      (f) =>
        `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}" />`,
    )
    .join("\n");

  if (preloadTags) {
    html = html.replace("</head>", `${preloadTags}\n  </head>`);
  }

  fs.writeFileSync(htmlPath, html);
  console.log(
    `Pre-rendered dist/index.html (${(Buffer.byteLength(html) / 1024).toFixed(2)} kB, ${preloadFonts.length} preloaded fonts, CSS inlined)`,
  );
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
