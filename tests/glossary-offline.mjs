// Run with node tests/glossary-offline.mjs after building the static export.
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { chromium } from "playwright";
import serve from "serve-handler";

let connected = true;
let requests = 0;
const server = createServer((request, response) => {
  if (!connected) return request.socket.destroy();
  requests++;
  return serve(request, response, { public: "dist" });
});
const browser = await chromium.launch();
try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const page = await browser.newPage({
    viewport: { width: 1440, height: 960 },
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/glossary/`);
  // Loopback is a secure context. The app only auto-registers on HTTPS.
  await page.evaluate(async () => {
    await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.reload({ waitUntil: "networkidle" });
  const original = await page.locator(".glossary-card").count();
  assert.ok(original > 0);
  requests = 0;
  await page.evaluate(async () => {
    for (
      let top = 0;
      top < document.body.scrollHeight;
      top += innerHeight - 40
    ) {
      scrollTo({ top, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 110));
    }
  });
  await page.waitForLoadState("networkidle");
  const paths = [
    "/",
    "/compare/",
    "/timeline/",
    "/glossary/",
    "/saved/",
    "/search-index.json",
  ];
  const missing = await page.evaluate(async (routes) => {
    const hits = await Promise.all(routes.map((route) => caches.match(route)));
    return routes.filter((_, i) => !hits[i]);
  }, paths);
  console.log({ scrollRequests: requests, missing });
  connected = false;
  await page.reload({ timeout: 10000 });
  assert.equal(await page.locator(".glossary-card").count(), original);
  assert.deepEqual(missing, []);
} finally {
  await browser.close();
  server.close();
}
