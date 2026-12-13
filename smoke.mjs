import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ viewport: { width: 1350, height: 940 } });
  p.setDefaultTimeout(4500);
  p.on("pageerror", console.error);
  await p.goto(process.env.APP_URL || "http://127.0.0.1:5173/");
  await p.waitForSelector("article");
  await p.evaluate(() => document.fonts.ready);

  const click = async (selector) => p.locator(selector).first().click();
  await click(".save");
  await p.reload();
  await click(".saved");
  assert.equal(await p.locator("article").count(), 1);
  await click(".open");
  assert.match(
    await p.locator("dialog a").getAttribute("href"),
    /bookofconcord/,
  );
  await p.keyboard.press("Escape");
  await click("nav button");
  await click(".trad");
  assert.equal(await p.locator("article").count(), 12);
  await p.locator("select").selectOption("1");
  assert.equal(await p.locator(".date").first().innerText(), "1965");
  await p.getByText("Compare", { exact: true }).first().click();
  assert.equal(await p.locator(".compare section").count(), 4);
  await click(".trad");
  assert.equal(await p.locator(".compare section").count(), 5);
  await p.getByText("Sources", { exact: true }).first().click();
  assert.equal(await p.locator("a.source").count(), 10);
  await click("nav button");
  await p.locator("select").selectOption("0");
  for (const width of [1024, 920, 768, 669, 390, 320]) {
    await p.setViewportSize({ width, height: 850 });

    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
  }
  await click(".mobile");
  await p.locator(".topic").filter({ hasText: "Authority" }).click();
  await p.locator("input").fill("Calvin");
  assert.equal(await p.locator("article").count(), 1);
  console.log("Smoke checks passed");
} finally {
  await browser.close();
}
