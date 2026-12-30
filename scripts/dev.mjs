import { watch } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import serve from "serve-handler";
import { buildSite } from "./build.mjs";

const args = process.argv.slice(2);
let port = Number(process.env.PORT) || 4310;
let host = "127.0.0.1";
for (let i = 0; i < args.length; i++) {
  if ((args[i] === "-p" || args[i] === "--port") && args[i + 1]) {
    port = Number(args[++i]);
  } else if ((args[i] === "-H" || args[i] === "--hostname") && args[i + 1]) {
    host = args[++i];
  }
}

await buildSite({ typecheck: false, dev: true });

let building = false;
let pending = false;
let timer = null;

async function rebuild() {
  if (building) {
    pending = true;
    return;
  }
  building = true;
  try {
    await buildSite({ typecheck: false, dev: true });
  } catch (error) {
    console.error(error);
  } finally {
    building = false;
    if (pending) {
      pending = false;
      void rebuild();
    }
  }
}

function scheduleRebuild() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    void rebuild();
  }, 80);
}

for (const dir of ["src", "public"]) {
  watch(path.resolve(dir), { recursive: true }, scheduleRebuild);
}

const server = createServer((req, res) => serve(req, res, { public: "dist" }));
server.listen(port, host, () => {
  console.log(`Theochron dev server listening at http://${host}:${port}/`);
});
