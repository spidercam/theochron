// Run after pnpm build. Serve the static export from Playwright's request handler.
import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import { readingStudies } from "../src/content/readingStudies.ts";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 320, height: 740 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(3500);
  await p.route("**/*", (r) => {
    const u = new URL(r.request().url()),
      file =
        "dist" +
        decodeURIComponent(u.pathname) +
        (u.pathname.endsWith("/") ? "index.html" : "");
    return u.hostname === "localhost" && fs.existsSync(file)
      ? r.fulfill({ path: file })
      : r.abort();
  });
  const check = async () => {
    await p.evaluate(() => document.fonts.ready);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      p.url(),
    );
  };
  const go = async (uri) => {
    await p.goto("http://localhost/" + uri);
    await p.waitForLoadState("load");
    await check();
  };
  await go("");
  await p.locator('[aria-label="Find a doctrine"]').fill("compatibilism");
  await p.locator('a[href="/readings/compatibilism/"]').first().waitFor();
  await go("learn/?area=christ#map");
  await p.waitForFunction(
    () => document.querySelector("#map select")?.value === "christ",
  );
  await p.locator("#map select").selectOption("salvation");
  await check();
  await p.getByRole("radio", { name: /Courses/ }).click();
  await p.locator("#courses .learn-card").first().click();
  await p.getByRole("dialog").waitFor();
  await check();
  await p.locator(".week-pill").nth(1).click();
  await p.getByRole("button", { name: "Close" }).click();
  await p.getByRole("radio", { name: /Biblical story/ }).click();
  await p.locator("#story .story-timeline-card").first().click();
  await p.getByRole("dialog").waitFor();
  await p.getByRole("button", { name: "Close" }).click();
  await p.getByRole("radio", { name: /Controversies/ }).click();
  const timeline = p.locator("#debates .events");
  await timeline.waitFor();
  for (const width of [320, 390, 494, 768, 821, 1280]) {
    await p.setViewportSize({ width, height: 740 });
    await check();
    assert.ok(
      await p
        .locator(".learn-tabs [role=radio]")
        .evaluateAll(
          (items) =>
            items.length === 5 &&
            new Set(items.map((item) => item.offsetTop)).size === 1 &&
            items.every((item) => item.scrollWidth <= item.clientWidth),
        ),
      "Learning views at " + width,
    );
  }
  await p.setViewportSize({ width: 320, height: 740 });
  await p
    .locator(".debate-periods")
    .getByRole("button", { name: "Reformation" })
    .click();
  assert.match(
    await timeline.locator("button:focus").innerText(),
    /Eucharistic controversies/,
  );
  await timeline.getByRole("button", { name: /Marcion/ }).click();
  const debate = p.getByRole("dialog");
  await debate.waitFor();
  assert.ok(
    await debate.evaluate((el) => {
      const links = el.querySelector(".ref-links").getBoundingClientRect();
      const nav = el.querySelector(".modal-nav").getBoundingClientRect();
      return nav.top - links.bottom >= 16 && el.scrollWidth <= el.clientWidth;
    }),
    "Study links clear the divider on mobile",
  );
  await debate.getByRole("button", { name: /Arius and Nicaea/ }).click();
  await debate.getByRole("heading", { name: "Arius and Nicaea" }).waitFor();
  await p.getByRole("button", { name: "Close" }).click();
  await p.getByRole("radio", { name: /Guided studies/ }).click();
  await p.locator("#readings input").fill("common grace");
  await p.locator("#readings a").first().waitFor();
  await go("readings/common-grace/");
  await p.getByRole("button", { name: "Mark complete" }).click();
  await p.getByRole("button", { name: /Mark incomplete/ }).waitFor();
  await go("saved/");
  await p
    .getByText(new RegExp(`1 of ${readingStudies.length} guided`))
    .waitFor();
  await go("doctrines/sin/");
  await p.locator(".guide-card").first().click();
  await p.getByRole("dialog").waitFor();
  await check();
  await p
    .getByRole("dialog")
    .getByRole("button", { name: /Historical development/ })
    .click();
  await check();
  await p.getByRole("button", { name: "Close" }).click();
  for (const u of [
    "controversies/",
    "biblical-story/",
    "theologians/",
    "theologians/herman-bavinck/",
    "theologians/john-frame/",
    "glossary/",
    "about/",
    "scripture/?q=Romans%205",
    "compare/",
    "?study=decrees-providence",
    "?doctrine=god",
  ])
    await go(u);
  for (const a of fs
    .readdirSync("dist/doctrines")
    .filter((a) => fs.statSync("dist/doctrines/" + a).isDirectory())) {
    await go("doctrines/" + a + "/");
    await p.locator("details").evaluateAll((els) =>
      els.forEach((el) => {
        el.open = true;
      }),
    );
    await check();
  }
  assert.deepEqual(errors, []);
  console.log("Learning pages and progress passed");
} finally {
  await b.close();
}
