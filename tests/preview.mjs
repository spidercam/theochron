import { once } from "node:events";
import { access } from "node:fs/promises";
import { createServer } from "node:http";
import serve from "serve-handler";

await access("dist/index.html");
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
