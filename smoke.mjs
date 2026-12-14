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
  const early = p.locator(".trad").filter({ hasText: "Early Church" });
  assert.equal(await p.locator(".date").first().innerText(), "c. 96");
  await p.getByRole("button", { name: "Clear all" }).click();
  await early.click();
  assert.equal(await p.locator("article").count(), 8);
  assert.equal(await p.locator('footer a[href*="newadvent.org"]').count(), 8);
  await p.locator("footer a").first().click({ trial: true });
  for (const button of await p.locator(".open").all()) {
    await button.click();
    assert.match(
      await p.locator("dialog a").getAttribute("href"),
      /^https:\/\/www\.newadvent\.org\/fathers\/\d+\.htm#:~:text=.+/,
    );
    assert.ok(await p.locator("dialog .context").isVisible());
    await p.keyboard.press("Escape");
  }
  await p.getByRole("button", { name: "Select all" }).click();
  await click(".save");
  await p.reload();
  await click(".saved");
  assert.equal(await p.locator("article").count(), 1);
  await click(".open");
  assert.match(
    await p.locator("dialog a").getAttribute("href"),
    /newadvent.*1010/,
  );
  await p.keyboard.press("Escape");
  await click("nav button");
  await early.click();
  assert.equal(await p.locator("article").count(), 14);
  await p.locator("select").selectOption("1");
  assert.equal(await p.locator(".date").first().innerText(), "1965");
  await p.getByText("Compare", { exact: true }).first().click();
  assert.equal(await p.locator(".compare section").count(), 5);
  await early.click();
  assert.equal(await p.locator(".compare section").count(), 6);
  await p.getByText("Sources", { exact: true }).first().click();
  assert.equal(await p.locator("a.source").count(), 18);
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

  // Verify new branching timeline, milestones, Branches view, and modal navigation
  await p.setViewportSize({ width: 1350, height: 940 });
  await p.getByRole("button", { name: "Reset all" }).click();
  assert.ok(await p.locator(".branch-svg").isVisible());
  assert.equal(await p.locator(".split-divider").count(), 3);
  await p.getByRole("tab", { name: /Protestant Reformation/ }).click();
  assert.match(
    await p.locator(".branch-inspector").innerText(),
    /sola Scriptura/i,
  );
  await p.getByRole("button", { name: "Branches" }).click();
  assert.ok(await p.locator(".split-lanes").isVisible());
  assert.equal(await p.locator(".branch-col").count(), 5);
  await p.getByRole("button", { name: "Stream" }).click();
  await p.locator(".svg-node").first().click();
  assert.ok(await p.locator("dialog[open]").isVisible());
  assert.equal(await p.locator(".modal-pos").innerText(), "1 / 22");
  await p.keyboard.press("ArrowRight");
  assert.equal(await p.locator(".modal-pos").innerText(), "2 / 22");
  await p.keyboard.press("Escape");

  console.log("Smoke checks passed");
} finally {
  await browser.close();
}
