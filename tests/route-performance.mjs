// Run with node tests/route-performance.mjs after building the static export.
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { chromium } from "playwright";
import serve from "serve-handler";

const server = createServer((req, res) => serve(req, res, { public: "dist" }));
const browser = await chromium.launch();
try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const results = [];
  for (const route of [
    "/",
    "/timeline/",
    "/scripture/",
    "/sources/",
    "/compare/",
    "/glossary/",
  ]) {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 850 },
    });
    await page.addInitScript(() => {
      performance.setResourceTimingBufferSize(3000);
      new PerformanceObserver((list) => {
        window.lastPaint = list.getEntries().at(-1).startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
    await page.goto(`http://127.0.0.1:${server.address().port}${route}`, {
      waitUntil: "networkidle",
    });
    const initialLcpMs = await page.evaluate(() =>
      Math.round(window.lastPaint),
    );
    const initial = await page.evaluate(() => ({
      elements: document.querySelectorAll("*").length,
      scriptBytes: performance
        .getEntriesByType("resource")
        .filter((entry) => new URL(entry.name).pathname.endsWith(".js"))
        .reduce((sum, entry) => sum + entry.decodedBodySize, 0),
      htmlBytes: performance.getEntriesByType("navigation")[0].decodedBodySize,
    }));
    if (route === "/") {
      assert.ok(
        initial.scriptBytes < 1_100_000,
        "Homepage loaded reader bundles at startup",
      );
    }
    if (route === "/glossary/" || route === "/scripture/") {
      assert.ok(initial.elements < 1100, route + " mounted too many cards");
      assert.ok(
        initial.htmlBytes < (route === "/glossary/" ? 220000 : 120000),
        route + " exceeded its HTML budget",
      );
      const cards = page.locator(".ref-card");
      const firstBatch = await cards.count();
      const total = Number(
        (await page.locator(".method").first().innerText()).split(" ")[0],
      );
      assert.ok(firstBatch > 0 && firstBatch < total);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await cards.nth(firstBatch).waitFor({ state: "attached", timeout: 5000 });
      await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
      assert.equal(
        await cards.count(),
        total,
        "Print every result on " + route,
      );
    }
    if (route === "/timeline/") {
      assert.ok(
        initial.elements < 1500,
        "Timeline mounted too many cards at startup",
      );
      assert.ok(
        initial.htmlBytes < 125_000,
        "Timeline export exceeded its HTML budget",
      );
      const cards = page.locator(".timeline-card");
      const total = Number(
        await page.locator(".timeline-summary strong").first().textContent(),
      );
      const firstBatch = await cards.count();
      assert.ok(firstBatch > 0 && firstBatch < total);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await cards.nth(firstBatch).waitFor({ state: "attached", timeout: 5000 });
      await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
      assert.equal(
        await cards.count(),
        total,
        "Printing must include the full timeline",
      );
    }
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise(requestAnimationFrame);
      }
    });
    // Allow the last viewport's queued prefetches to settle.
    await page.waitForTimeout(600);
    const metrics = await page.evaluate(() => {
      const routes = performance
        .getEntriesByType("resource")
        .filter((entry) => new URL(entry.name).pathname.endsWith(".txt"));
      return {
        routeRequests: routes.length,
        decodedRouteBytes: routes.reduce(
          (sum, entry) => sum + entry.decodedBodySize,
          0,
        ),
      };
    });
    results.push({ route, initialLcpMs, ...initial, ...metrics });
    await page.close();
  }
  console.table(results);
  // Leave room for shared navigation, but catch eager loading of entire indexes.
  for (const { route, routeRequests } of results) {
    assert.ok(
      routeRequests < 40,
      `${route} prefetched ${routeRequests} route files`,
    );
  }
} finally {
  await browser.close();
  server.close();
}
