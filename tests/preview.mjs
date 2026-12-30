import assert from "node:assert/strict";
import { once } from "node:events";
import { access, readFile } from "node:fs/promises";
import { createServer } from "node:http";
import serve from "serve-handler";

await access("dist/index.html");

for (const file of [
  "dist/index.html",
  "dist/compare/index.html",
  "dist/timeline/index.html",
  "dist/glossary/index.html",
  "dist/scripture/index.html",
  "dist/learn/index.html",
  "dist/doctrines/god/index.html",
  "dist/studies/baptism/index.html",
]) {
  const html = await readFile(file, "utf8");
  const match = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(match, `Missing JSON-LD structured data in ${file}`);
  const parsed = JSON.parse(match[1]);
  assert.equal(parsed["@context"], "https://schema.org", file);
}

const server = createServer((request, response) =>
  serve(request, response, { public: "dist" }),
);
server.listen(0, "127.0.0.1");
await once(server, "listening");
try {
  process.env.APP_URL = `http://127.0.0.1:${server.address().port}/`;
  console.log(`Testing local export at ${process.env.APP_URL}`);
  await import("../smoke.mjs");
} finally {
  server.close();
}
