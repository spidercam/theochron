// After building and starting the production preview, run
// node --import ./tests/ts-loader.mjs tests/notebook-performance.mjs
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { allWitnessRecords } from "../src/lib/witnesses.ts";

const url = new URL("/saved/", process.env.APP_URL ?? "http://127.0.0.1:5173");
const ids = allWitnessRecords.map(({ id }) => id);
const browser = await chromium.launch();
try {
  for (const [size, cpu, network] of [
    [1, 1, "local"],
    [100, 1, "local"],
    [ids.length, 1, "local"],
    [ids.length, 4, "slow"],
    [ids.length, 4, "drop"],
  ]) {
    const page = await browser.newPage();
    const client = await page.context().newCDPSession(page);
    await client.send("Emulation.setCPUThrottlingRate", { rate: cpu });
    if (network === "slow") {
      await client.send("Network.enable");
      await client.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 187500,
        uploadThroughput: 62500,
      });
    }
    const savedQuotes = ids.slice(0, size);
    const folders = Object.fromEntries(
      Array.from({ length: 5 }, (_, i) => [
        `Folder ${i}`,
        savedQuotes.filter((_, j) => j % 5 === i),
      ]),
    );
    await page.addInitScript(
      (data) => {
        if (!localStorage.getItem("theochron.notebook")) {
          localStorage.setItem("theochron.notebook", JSON.stringify(data));
        }
      },
      { savedQuotes, folders },
    );
    await page.goto(url.href);
    await page.waitForFunction(
      (n) => document.querySelectorAll("textarea").length === n,
      size,
    );
    await page.locator("textarea").first().focus();
    if (network === "drop") await page.context().setOffline(true);
    const result = await page.evaluate(async () => {
      const input = document.querySelector("textarea");
      const key = input.id.slice("quote-note-".length);
      const setter = Object.getOwnPropertyDescriptor(
        HTMLTextAreaElement.prototype,
        "value",
      ).set;
      const frame = () =>
        new Promise((resolve) => requestAnimationFrame(() => resolve()));
      const samples = [];
      for (const char of "abcdefghijklmnopq") {
        await frame();
        const value = input.value + char;
        const start = performance.now();
        setter.call(input, value);
        input.dispatchEvent(
          new InputEvent("input", {
            bubbles: true,
            data: char,
            inputType: "insertText",
          }),
        );
        const elapsed = performance.now() - start;
        await frame();
        const nextFrame = performance.now() - start;
        const saved = JSON.parse(localStorage.getItem("theochron.notebook"));
        if (saved.notes[key] !== value || document.activeElement !== input)
          throw Error("Note lost or focus changed");
        samples.push({ elapsed, nextFrame });
      }
      // Skip two warmups. Frame intervals include the browser's refresh cadence.
      const median = (field) =>
        samples
          .slice(2)
          .map((s) => s[field])
          .sort((a, b) => a - b)[7]
          .toFixed(1);
      return {
        dispatchMs: median("elapsed"),
        nextFrameMs: median("nextFrame"),
        value: input.value,
      };
    });
    console.log({ size, cpu, network, ...result });
    if (network === "drop") await page.context().setOffline(false);
    await page.reload();
    const note = page.locator("textarea").first();
    await note.waitFor();
    assert.equal(await note.inputValue(), result.value);
    await page.close();
  }
} finally {
  await browser.close();
}
