import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";

const appUrl = process.env.APP_URL || "http://127.0.0.1:5173/";

// Verify pre-rendered HTML when running against a production preview build
const rawHtml = await fetch(appUrl).then((r) => r.text());
const development =
  rawHtml.includes("/_next/static/development/") ||
  rawHtml.includes("hmr-client") ||
  rawHtml.includes("react-dom-client_development");
if (!development) {
  assert.match(
    rawHtml,
    /<h1>Systematic <em>Theology<\/em><\/h1>/,
    "SSG HTML should include the doctrine index",
  );
  assert.equal(rawHtml.match(/class="volume"/g)?.length, 13);
  assert.match(
    rawHtml,
    /<link\s+rel="preload"[^>]*\sas="font"/,
    "SSG HTML should preload primary fonts",
  );
  assert.match(
    rawHtml,
    /<link\s+rel="stylesheet"[^>]*href="\/_next\/static\/[^"]+\.css"/,
    "SSG HTML should link a cacheable stylesheet",
  );
  assert.match(
    rawHtml,
    /theochron\.theme.*theochron\.paper.*theochron\.scale/,
    "SSG HTML should hydrate theme, paper, and scale preferences before paint",
  );
}

const browser = await chromium.launch({ channel: "chrome" });

// Keep test visits out of analytics. Cloudflare rejects reports from localhost.
const beaconUrl = "https://static.cloudflareinsights.com/beacon.min.js";
async function newTestPage(options) {
  const page = await browser.newPage(options);
  await page.route(beaconUrl, (route) =>
    route.fulfill({ contentType: "application/javascript", body: "" }),
  );
  return page;
}

try {
  const p = await newTestPage({ viewport: { width: 1350, height: 940 } });
  p.setDefaultTimeout(4500);

  const pageErrors = [];
  const consoleErrors = [];
  const failedRequests = [];
  p.on("pageerror", (err) => pageErrors.push(err.message));
  p.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  p.on("response", (res) => {
    if (res.status() >= 400) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  await p.goto(appUrl);
  assert.equal(
    await p.locator(`script[src="${beaconUrl}"][data-cf-beacon]`).count(),
    1,
  );
  const cards = p.locator(".volume");
  await cards.first().waitFor();
  const additions = [
    "Man",
    "Sin",
    "Christ",
    "The Holy Spirit",
    "The Church",
    "Last Things",
    "Salvation",
  ];
  assert.deepEqual(await cards.locator("h2").allTextContents(), [
    "Scripture",
    "God",
    "Christ",
    "The Holy Spirit",
    "Humanity",
    "Sin",
    "Salvation",
    "Angels, Satan & Demons",
    "The Church",
    "End Times",
    "Creation",
    "Ethics",
    "Apologetics",
  ]);
  const doctrineCounts = {
    Scripture: 35,
    God: 36,
    Creation: 33,
    Man: 31,
    Sin: 32,
    Christ: 33,
    "The Holy Spirit": 31,
    "The Church": 32,
    "Last Things": 31,
    Salvation: 35,
  };
  assert.equal(await cards.locator(".volume-link span").count(), 65);
  const find = p.getByRole("searchbox", { name: "Find a doctrine" });
  await find.fill("Chalcedon");
  assert.equal(await cards.count(), 1);
  await cards.first().click();
  await p.getByRole("link", { name: /Could Christ Have Sinned/ }).click();
  await p.locator(".standards").waitFor();
  assert.deepEqual(await p.locator(".standards .stance").allTextContents(), [
    "None",
    "None",
    "None",
  ]);
  assert.equal(await p.locator(".position-toggle").count(), 5);
  await p.locator(".brand").click();
  await find.fill("Angelology");
  assert.equal(await cards.count(), 1);
  await cards.first().click();
  await p.getByRole("link", { name: /Demonology/ }).click();
  await p.locator(".standards").waitFor();
  assert.deepEqual(await p.locator(".standards .stance").allTextContents(), [
    "For",
    "For",
  ]);
  await p.locator(".brand").click();
  await find.fill("paedobaptism");
  assert.equal(await cards.count(), 1);
  await cards.first().click();
  await p.getByRole("link", { name: /Paedobaptism/ }).click();
  assert.match(p.url(), /study=baptism$/);
  const positions = p.locator(".position-toggle");
  const checkSummaries = async () => {
    assert.ok(
      await p
        .locator(".position > .position-toggle")
        .evaluateAll((headers) =>
          headers.every(
            (header) => header.offsetWidth === header.parentElement.clientWidth,
          ),
        ),
      p.url(),
    );
    const heights = await positions.evaluateAll((buttons) =>
      buttons.map((b) => b.offsetHeight),
    );
    assert.ok(heights.length >= 2 && heights.length <= 10);
    assert.equal(new Set(heights).size, 1, p.url());
  };
  await checkSummaries();
  assert.equal(await positions.count(), 10);
  assert.equal(
    await positions.nth(5).locator(".stance").innerText(),
    "Against",
  );
  assert.equal(await positions.nth(1).locator(".stance").innerText(), "For");
  assert.ok((await p.locator(".positions").boundingBox()).width > 800);
  await positions.first().press("Enter");
  assert.equal(await p.locator(".early-church .evidence:visible").count(), 2);
  const backgrounds = await p
    .locator(".position")
    .evaluateAll((cards) =>
      cards.map((card) => getComputedStyle(card).backgroundColor),
    );
  assert.equal(
    new Set(backgrounds).size,
    10,
    "Each full card has its own tint",
  );
  const sourceDialog = p.locator(".position-dialog");
  await p.keyboard.press("Escape");
  await sourceDialog.waitFor({ state: "hidden" });
  assert.ok(
    await positions.first().evaluate((el) => el === document.activeElement),
  );
  await positions.nth(5).click();
  assert.match(
    await p.locator(".baptist .evidence:visible").innerText(),
    /1689/,
  );
  await sourceDialog.locator(".close").click();
  await p.locator(".mode-switch").getByText("Timeline").click();
  await p.reload();
  await p.locator(".events").waitFor();
  const dates = await p.locator(".events time").allTextContents();
  assert.deepEqual(dates, [
    "c. 200",
    "c. 253",
    "1527",
    "1537",
    "1571",
    "1632",
    "1646",
    "1672",
    "1689",
    "1784",
    "1948",
    "1992",
  ]);
  await p.locator(".forks button").filter({ hasText: "Against ·" }).click();
  assert.equal(await p.locator(".events li").count(), 5);
  await p.getByText(/Show all branches/).click();
  await p.locator(".branch-chart button").last().click();
  assert.equal(await p.locator(".events li:focus time").innerText(), "1992");
  await p.goBack();
  await positions.first().waitFor();
  await p.locator(".brand").click();
  const paths = await cards.evaluateAll((els) => els.map((a) => a.href));
  for (const [i, path] of paths.entries()) {
    await p.setViewportSize({ width: i % 2 ? 320 : 390, height: 850 });
    await p.locator(".volume").nth(i).click();
    assert.equal(p.url(), path);
    const count = await p.locator(".study-list a").count();
    for (let j = 0; j < count; j++) {
      await p.locator(".study-list a").nth(j).click();
      await positions.first().waitFor();
      const traditionCount = await positions.count();
      const studyId = new URL(p.url()).searchParams.get("study");
      const hasStandards = ![
        "creation-days",
        "renewal",
        "guardian-angels",
      ].includes(studyId);
      assert.equal(
        !!(await p.locator(".standards a").count()),
        hasStandards,
        p.url(),
      );
      await checkSummaries();
      for (const position of await positions.all()) {
        await position.press("Space");
        await sourceDialog.waitFor();
        assert.ok(
          await sourceDialog.locator(".evidence a:visible").count(),
          p.url(),
        );
        await p.keyboard.press("Escape");
        await sourceDialog.waitFor({ state: "hidden" });
      }
      await checkSummaries();

      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        p.url(),
      );
      await p.locator(".mode-switch").getByText("Timeline").click();
      assert.ok((await p.locator(".events li").count()) >= traditionCount);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        p.url(),
      );
      await p.locator(".crumbs a").last().click();
    }
    await p.locator(".brand").click();
  }
  await p.evaluate(async () =>
    Promise.all([...document.images].map((img) => img.decode())),
  );
  await p.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 616, 768, 994, 1024, 1350]) {
    await p.setViewportSize({ width, height: 940 });
    assert.equal(
      await cards.evaluateAll(
        (els) => new Set(els.map((el) => el.offsetHeight)).size,
      ),
      1,
      "Equal doctrine card heights at " + width,
    );
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Index at " + width,
    );
  }
  for (const name of additions) {
    const area =
      name === "Man" ? "Humanity" : name === "Last Things" ? "End Times" : name;
    await cards
      .filter({ has: p.getByRole("heading", { name: area, exact: true }) })
      .click();
    await p.locator(".open-library").click();
    await p.getByRole("heading", { name, exact: true }).waitFor();
    assert.equal(await p.locator("article").count(), doctrineCounts[name]);
    assert.equal(await p.locator(".svg-node").count(), doctrineCounts[name]);
    await p.getByRole("button", { name: "Compare", exact: true }).click();
    assert.equal(await p.locator(".compare section:has(article)").count(), 10);
    await p.getByRole("button", { name: "Sources", exact: true }).click();
    assert.ok((await p.locator("a.source").count()) >= 15);
    await p.locator(".brand").click();
  }
  await p.getByRole("button", { name: "Next quotation" }).click();
  await p.locator("figcaption button").click();
  await p.locator(".detail").waitFor();
  assert.match(p.url(), /doctrine=god/);
  await p.keyboard.press("Escape");
  await p.locator(".brand").click();
  await cards
    .filter({ has: p.getByRole("heading", { name: "Creation", exact: true }) })
    .click();
  await p.locator(".open-library").click();
  assert.match(p.url(), /doctrine=creation/);
  await p.reload();
  await p.getByRole("heading", { name: "God’s Work of Creation" }).waitFor();
  await p.goBack();
  await p.locator(".brand").click();
  await cards.first().click();
  await p.locator(".open-library").click();
  assert.match(p.url(), /doctrine=scripture/);
  await p.waitForSelector("article .paper");
  await p.evaluate(() => document.fonts.ready);

  // Verify valid HTML5 DOM IDs (no whitespace)
  const invalidIds = await p.evaluate(() =>
    [...document.querySelectorAll("article[id]")]
      .map((el) => el.id)
      .filter((id) => /\s/.test(id)),
  );
  assert.deepEqual(invalidIds, [], "Article IDs must not contain whitespace");

  // Verify accessible SVG group & tabpanel semantics + non-overlapping SVG nodes
  assert.equal(await p.locator(".branch-svg").getAttribute("role"), "group");
  assert.ok(await p.locator(".milestone-body[role='tabpanel']").isVisible());
  const overlappingPairs = await p.evaluate(() => {
    const nodes = [
      ...document.querySelectorAll(".svg-node circle[r='11']"),
    ].map((c) => ({
      cx: Number(c.getAttribute("cx")),
      cy: Number(c.getAttribute("cy")),
    }));
    const overlaps = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (
          nodes[i].cy === nodes[j].cy &&
          Math.abs(nodes[i].cx - nodes[j].cx) < 16
        ) {
          overlaps.push([nodes[i], nodes[j]]);
        }
      }
    }
    return overlaps;
  });
  assert.deepEqual(
    overlappingPairs,
    [],
    "SVG timeline nodes in the same lane must not overlap",
  );

  // Verify lazy-loaded WebP portraits
  const portraitAttrs = await p.evaluate(() =>
    [...document.querySelectorAll("article .author img")].map((img) => ({
      src: img.getAttribute("src"),
      loading: img.getAttribute("loading"),
      width: img.getAttribute("width"),
      height: img.getAttribute("height"),
    })),
  );
  assert.ok(portraitAttrs.length > 0, "Should render author portraits");
  for (const img of portraitAttrs) {
    assert.match(img.src ?? "", /\.webp(\?|$)/);
    assert.equal(img.loading, "lazy");
    assert.equal(img.width, "44");
    assert.equal(img.height, "44");
  }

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
      await p
        .locator('[role="dialog"] a[target="_blank"]')
        .getAttribute("href"),
      /^https:\/\/www\.newadvent\.org\/fathers\/\d+\.htm#:~:text=.+/,
    );
    assert.ok(await p.locator('[role="dialog"] .context').isVisible());
    await p.keyboard.press("Escape");
  }
  await p.getByRole("button", { name: "Select all" }).click();
  await click(".save");
  await p.reload();
  await click(".saved");
  assert.equal(await p.locator("article").count(), 1);
  await click(".open");
  assert.match(
    await p.locator('[role="dialog"] a[target="_blank"]').getAttribute("href"),
    /newadvent.*1010/,
  );
  await p.keyboard.press("Escape");
  await click("nav button");
  await early.click();
  assert.equal(await p.locator("article").count(), 27);
  await p.locator("select").selectOption("1");
  assert.equal(await p.locator(".date").first().innerText(), "1965");
  await p.getByText("Compare", { exact: true }).first().click();
  assert.equal(await p.locator(".compare section").count(), 9);
  await early.click();
  assert.equal(await p.locator(".compare section").count(), 10);
  await p.getByText("Sources", { exact: true }).first().click();
  assert.equal(await p.locator("a.source").count(), 30);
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
  await click(".search-trigger");
  await p.locator("input").fill("Calvin");
  await p.keyboard.press("Enter");
  assert.equal(await p.locator("article").count(), 13);
  assert.equal(await p.locator("h1").innerText(), "All doctrines");
  assert.doesNotMatch(p.url(), /topic=/);

  // Verify branching timeline, keyboard milestone tabs, Branches view, and modal navigation
  await p.setViewportSize({ width: 1350, height: 940 });
  await p.getByRole("button", { name: "Reset all" }).click();
  assert.equal(await p.locator("article").count(), 367);
  assert.equal(await p.locator(".svg-node").count(), 367);
  await p.locator(".branch-svg").scrollIntoViewIfNeeded();
  const blocked = await p.locator(".svg-node").evaluateAll((nodes) =>
    nodes
      .filter((node) => {
        const box = node.querySelector("circle").getBoundingClientRect();
        return !node.contains(
          document.elementFromPoint(
            box.x + box.width / 2,
            box.y + box.height / 2,
          ),
        );
      })
      .map((node) => node.getAttribute("aria-label")),
  );
  assert.deepEqual(blocked, [], "All quotation markers should be clickable");
  const chooser = p.getByLabel("Choose a doctrinal timeline");
  assert.equal(await chooser.locator("optgroup option").count(), 67);
  assert.equal(
    await chooser.evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  await chooser.selectOption("filioque");
  await p.locator(".branch-chart").waitFor();
  assert.match(p.url(), /study=filioque\/history/);
  await p.goto(new URL("?doctrine=scripture", appUrl).href);
  await p.locator(".branch-svg").waitFor();
  assert.equal(await p.locator(".split-divider").count(), 5);
  const schismTab = p.getByRole("tab", { name: /Great Schism/ });
  await schismTab.focus();
  await p.keyboard.press("ArrowRight");
  assert.match(
    await p.locator(".branch-inspector").innerText(),
    /sola Scriptura/i,
  );
  await p.getByRole("button", { name: "Branches" }).click();
  assert.ok(await p.locator(".split-lanes").isVisible());
  assert.equal(await p.locator(".branch-col").count(), 9);
  await p.getByRole("button", { name: "Stream" }).click();
  await p.locator(".svg-node").first().click();
  await p.getByRole("button", { name: /Read full note/ }).click();
  assert.ok(await p.locator('[role="dialog"]').isVisible());
  assert.equal(await p.locator(".modal-pos").innerText(), "1 / 35");
  assert.match(p.url(), /[?&]quote=/);
  await p.keyboard.press("ArrowRight");
  assert.equal(await p.locator(".modal-pos").innerText(), "2 / 35");

  // Stepping inside modal does not pollute Back history; Escape closes cleanly
  await p.keyboard.press("Escape");
  assert.equal(await p.locator('[role="dialog"]').count(), 0);

  // Verify Topics & Authors "See More" collapsing (> 6 items) and Author filtering
  assert.equal(await p.locator(".topic").count(), 6);
  const moreTopics = p.getByRole("button", { name: "See more topics" });
  assert.equal(await moreTopics.innerText(), "See More");
  await moreTopics.click();
  assert.equal(await p.locator(".topic").count(), 8);
  await p.getByRole("button", { name: "See less topics" }).click();
  assert.equal(await p.locator(".topic").count(), 6);

  assert.equal(await p.locator(".author-filter").count(), 6);
  const moreAuthors = p.getByRole("button", { name: "See more authors" });
  assert.equal(await moreAuthors.innerText(), "See More");
  await moreAuthors.click();
  assert.ok((await p.locator(".author-filter").count()) > 6);
  await p
    .locator(".author-filter")
    .filter({ hasText: "Francis Turretin" })
    .click();
  assert.equal(await p.locator("article").count(), 2);
  assert.match(p.url(), /author=Francis\+Turretin/);
  assert.ok(
    await p
      .locator(".filter-chip")
      .filter({ hasText: "Author: Francis Turretin" })
      .isVisible(),
  );
  await p.getByRole("button", { name: "See less authors" }).click();
  assert.ok(
    await p
      .locator(".author-filter")
      .filter({ hasText: "Francis Turretin" })
      .isVisible(),
  );
  await p
    .locator(".filter-chip")
    .filter({ hasText: "Author: Francis Turretin" })
    .click();
  assert.equal(await p.locator("article").count(), 35);

  // Verify Thomas Boston, Louis Berkhof, and Francis Turretin entries via author deep link
  for (const name of ["Thomas Boston", "Louis Berkhof", "Francis Turretin"]) {
    const authorUrl = new URL(appUrl);
    authorUrl.searchParams.set("scope", "all");
    authorUrl.searchParams.set("author", name);
    await p.goto(authorUrl.href);
    await p.getByRole("heading", { name: "All doctrines" }).waitFor();
    assert.equal(await p.locator("article").count(), 3, name);
  }

  // Deep link directly to filtered Compare view + open quote
  const deepUrl = new URL(appUrl);
  deepUrl.searchParams.set("tab", "Compare");
  deepUrl.searchParams.set("topic", "Authority");
  await p.goto(deepUrl.href);
  await p.waitForSelector(".compare");
  assert.equal(
    await p
      .getByRole("button", { name: "Compare" })
      .getAttribute("aria-current"),
    "page",
  );
  assert.equal(
    await p
      .locator(".topic-strip button")
      .filter({ hasText: "Authority" })
      .getAttribute("aria-pressed"),
    "true",
  );

  // Each collection owns its timeline and topics. Saved spans the library.
  await p.goto(new URL("?doctrine=scripture", appUrl).href);
  const chooseDoctrine = async (name) => {
    await click(".browse-doctrines");
    await p.locator(".doctrines button").filter({ hasText: name }).click();
  };
  await chooseDoctrine("God");
  assert.match(p.url(), /doctrine=god/);
  assert.equal(await p.locator("h1").innerText(), "The Doctrine of God");
  assert.equal(await p.locator("article").count(), 36);
  assert.equal(await p.locator(".svg-node").count(), 36);
  assert.equal(
    await p.getByRole("button", { name: "See more topics" }).count(),
    0,
  );
  await click(".save");
  await p.locator(".topic").filter({ hasText: "Trinity" }).click();
  assert.equal(await p.locator("article").count(), 12);
  await chooseDoctrine("Creation");
  assert.match(p.url(), /doctrine=creation/);
  assert.doesNotMatch(p.url(), /topic=/);
  await p.goBack();
  assert.equal(await p.locator("article").count(), 12);
  await p.goForward();
  await p.reload();
  await p.getByRole("heading", { name: "God’s Work of Creation" }).waitFor();
  assert.equal(await p.locator("article").count(), 33);
  assert.equal(await p.locator(".svg-node").count(), 33);
  await click(".save");
  await click(".saved");
  assert.deepEqual(await p.locator(".saved-doctrine").allTextContents(), [
    "Scripture",
    "God",
    "Creation",
  ]);
  // Global search also reaches unsaved entries from Saved.
  await p.keyboard.press("Control+k");
  assert.equal(await p.locator(".search-results button").count(), 367);
  await p.locator("input").fill("Aquinas");
  await p.keyboard.press("Enter");
  assert.match(p.url(), /scope=all/);
  await p.reload();
  await p.getByRole("heading", { name: "All doctrines" }).waitFor();
  assert.equal(await p.locator("article").count(), 17);
  assert.deepEqual(
    new Set(await p.locator(".saved-doctrine").allTextContents()),
    new Set([
      "God",
      "Creation",
      "Man",
      "Sin",
      "Christ",
      "The Holy Spirit",
      "The Church",
      "Last Things",
      "Salvation",
      "Ethics",
      "Apologetics",
    ]),
  );
  await p.keyboard.press("/");
  await p.locator("input").fill("nonexistent");
  assert.equal(await p.locator(".search-results button").count(), 0);
  await p.keyboard.press("Escape");
  await p.locator(".library-dialog").waitFor({ state: "detached" });
  await chooseDoctrine("God");
  assert.equal(await p.locator("article").count(), 3);
  await p.getByText("Sources", { exact: true }).first().click();
  assert.equal(await p.locator("a.source").count(), 3);
  await chooseDoctrine("Creation");
  assert.equal(await p.locator("a.source").count(), 3);
  await click(".clear-search");

  // Opening a specific search result jumps to its doctrine and clears the search.
  await chooseDoctrine("Scripture");
  await p.keyboard.press("Control+k");
  await p.locator("input").fill("Aquinas");
  assert.equal(await p.locator(".search-results button").count(), 21);
  await p
    .locator(".search-results button")
    .filter({ hasText: "Thomas Aquinas" })
    .first()
    .click();
  await p.locator(".detail").waitFor();
  assert.match(p.url(), /doctrine=last-things/);
  assert.doesNotMatch(p.url(), /scope=all/);
  assert.doesNotMatch(p.url(), /[?&]q=/);
  await p.keyboard.press("Escape");
  assert.equal(await p.locator(".search-trigger span").innerText(), "Search");
  assert.equal(await p.locator(".clear-search").count(), 0);
  assert.doesNotMatch(p.url(), /[?&]q=/);
  assert.equal(await p.locator("article").count(), 31);
  await chooseDoctrine("Creation");
  await p.getByText("Compare", { exact: true }).first().click();
  assert.equal(await p.locator(".compare section").count(), 10);
  await p
    .locator(".topic-strip button")
    .filter({ hasText: "Providence" })
    .click();
  assert.equal(await p.locator("article").count(), 12);
  await click("nav button");
  for (const width of [1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 850 });
    for (const name of ["God", "Creation", ...additions]) {
      await chooseDoctrine(name);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name + " at " + width,
      );
    }
  }
  await p.setViewportSize({ width: 1350, height: 940 });

  // Request offscreen portraits too. Synchronous scrolling can skip lazy images.
  await p.goto(new URL("?doctrine=scripture", appUrl).href);
  await p.waitForSelector("article .paper");
  await p.evaluate(async () => {
    await Promise.all(
      [...document.querySelectorAll("img")].map((img) => {
        img.loading = "eager";
        return img.decode();
      }),
    );
  });
  const brokenImages = await p.evaluate(() =>
    [...document.querySelectorAll("img")]
      .filter((img) => img.naturalWidth === 0)
      .map((img) => img.src),
  );
  assert.deepEqual(brokenImages, [], "All portrait images must load cleanly");

  await p.goto(new URL("/studies/trinity/", appUrl).href);
  await p
    .getByRole("heading", { name: "One God in Three Persons", exact: true })
    .waitFor();
  assert.equal(await p.locator(".arguments").count(), 0);

  await p.goto(new URL("?study=cosmological", appUrl).href);
  await p.getByText("Case for", { exact: true }).waitFor();
  await p.getByText("Case against", { exact: true }).waitFor();
  const term = p.getByRole("button", { name: "Divine Aseity", exact: true });
  await term.press("Enter");
  const definition = p.getByRole("dialog", { name: "Divine Aseity" });
  await definition.waitFor();
  assert.ok(
    await definition.evaluate((el) => {
      const style = getComputedStyle(el);
      return (
        parseFloat(style.paddingTop) >= 30 &&
        parseFloat(style.paddingLeft) >= 36 &&
        el.scrollWidth <= el.clientWidth
      );
    }),
  );
  await p.keyboard.press("Escape");
  await definition.waitFor({ state: "hidden" });

  // Verify new dedicated SSG routes, Side-by-Side Comparator, Scripture Index, Glossary & Saved Notebook
  await p.goto(new URL("/studies/supper/", appUrl).href);
  await p
    .getByRole("heading", {
      name: "Christ’s Presence in the Lord’s Supper",
      exact: true,
    })
    .waitFor();
  assert.ok((await p.locator(".taxonomy-card").count()) >= 3);
  assert.ok((await p.locator(".scripture-list li").count()) >= 2);
  await p.locator(".mode-switch").getByText("Side-by-Side").click();
  assert.equal(await p.locator(".diff-col").count(), 2);
  const comparisonGap = await p
    .locator(".diff-shell")
    .evaluate(
      (el) =>
        el.getBoundingClientRect().top -
        el.previousElementSibling.getBoundingClientRect().bottom,
    );
  assert.ok(
    comparisonGap >= 20,
    "Separate the comparison controls from the preceding section",
  );

  await p.goto(new URL("/doctrines/salvation/", appUrl).href);
  await p.getByRole("heading", { name: "Salvation", exact: true }).waitFor();

  async function verifyFilterReset() {
    const search = p.locator(".ref-controls input");
    const count = await p.locator(".ref-card").count();
    await search.fill("no-such-result-xyz");
    await p.getByRole("button", { name: "Clear filters", exact: true }).click();
    assert.equal(await p.locator(".ref-card").count(), count);
    assert.ok(await search.evaluate((el) => el === document.activeElement));
  }

  await p.goto(new URL("/scripture/", appUrl).href);
  await p.getByRole("heading", { name: "Scripture Index" }).waitFor();
  assert.ok((await p.locator(".ref-card").count()) >= 50);
  await verifyFilterReset();

  await p.goto(new URL("/glossary/", appUrl).href);
  await p.getByRole("heading", { name: "Theological Glossary" }).waitFor();
  assert.ok((await p.locator(".ref-card").count()) >= 35);
  await verifyFilterReset();

  const previousViewport = p.viewportSize();
  await p.setViewportSize({ width: 375, height: 550 });
  const trigger = p.locator(".glossary-sources-trigger").first();
  await trigger.click();
  const nextTerm = sourceDialog.locator(".modal-nav button").last();
  const nextName = await nextTerm.innerText();
  await nextTerm.click();
  await sourceDialog
    .getByRole("heading", { name: nextName, exact: true })
    .waitFor();
  assert.equal(await sourceDialog.evaluate((el) => el.scrollTop), 0);
  assert.ok(await sourceDialog.locator("h2:focus").count());
  await p.keyboard.press("Escape");
  await sourceDialog.waitFor({ state: "hidden" });
  assert.ok(await trigger.evaluate((el) => el === document.activeElement));
  await p.setViewportSize(previousViewport);

  // Hold the index until the loading and loaded layouts can be compared.
  const indexGate = Promise.withResolvers();
  await p.route(
    "**/search-index.json",
    async (route) => {
      await indexGate.promise;
      await route.continue();
    },
    { times: 1 },
  );
  await p.locator(".search-trigger").click();
  await p.locator('.search-results[aria-busy="true"]').waitFor();
  await p.evaluate(() => document.fonts.ready);
  async function measureSearch(row) {
    const sizes = [];
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 1280, height: 800 },
    ]) {
      await p.setViewportSize(viewport);
      sizes.push(
        await p
          .locator(".search-modal")
          .evaluate(
            (modal, selector) =>
              [
                modal,
                modal.querySelector(".search-results"),
                modal.querySelector(selector),
              ].map((el) => Math.round(el.getBoundingClientRect().height)),
            row,
          ),
      );
    }
    return sizes;
  }
  const placeholder = await measureSearch(".search-skeleton-row");
  indexGate.resolve();
  await p.locator(".search-results button").first().waitFor();
  assert.deepEqual(placeholder, await measureSearch(".search-results button"));
  assert.equal(await p.locator(".search-skeleton").count(), 0);
  await p.keyboard.press("Escape");

  await p.goto(new URL("/saved/", appUrl).href);
  await p
    .getByRole("heading", { name: "Study Notebook", exact: true })
    .waitFor();

  if (!development) {
    const sitemapRes = await fetch(new URL("/sitemap.xml", appUrl));
    assert.equal(sitemapRes.status, 200);
    const sitemapXml = await sitemapRes.text();
    assert.match(sitemapXml, /\/studies\/justification\//);
    const searchIndexRes = await fetch(new URL("/search-index.json", appUrl));
    assert.equal(searchIndexRes.status, 200);
    const searchJson = await searchIndexRes.json();
    assert.equal(searchJson.studies.length, 67);
  }

  assert.deepEqual(pageErrors, [], `Unexpected page errors: ${pageErrors}`);
  assert.deepEqual(
    consoleErrors,
    [],
    `Unexpected console errors: ${consoleErrors}`,
  );
  assert.deepEqual(
    failedRequests,
    [],
    `Failed network requests: ${failedRequests}`,
  );

  // Verify the Support page renders cleanly with both giving buttons
  const support = await newTestPage({
    viewport: { width: 320, height: 740 },
  });
  await support.goto(appUrl);
  const menu = support.getByRole("button", { name: "Navigation menu" });
  const views = support.getByRole("navigation", { name: "Primary views" });
  assert.equal(await views.count(), 0);
  await menu.press("Enter");
  await views.waitFor();
  assert.equal(await views.locator("button, a").count(), 7);
  await support.keyboard.press("Escape");
  await views.waitFor({ state: "hidden" });
  assert.ok(await menu.evaluate((el) => document.activeElement === el));
  await menu.click();
  await views.getByRole("link", { name: "Support", exact: true }).click();
  await support.waitForURL(/\/support\/?$/);
  assert.match(new URL(support.url()).pathname, /^\/support\/?$/);
  const coffee = support.getByRole("link", { name: "Buy me a coffee" });
  assert.equal(
    await coffee.getAttribute("href"),
    "https://buymeacoffee.com/spidercam",
  );
  assert.ok(await coffee.isVisible());
  const sponsor = support.getByRole("link", { name: "Sponsor on GitHub" });
  assert.ok(await sponsor.isVisible());
  assert.equal(
    await sponsor.getAttribute("href"),
    "https://github.com/sponsors/spidercam",
  );
  assert.ok(
    await support.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await support.getByRole("link", { name: "Back to the library" }).click();
  await support.waitForURL(appUrl);
  assert.equal(new URL(support.url()).pathname, "/");

  // Dark mode toggle, persistence, keyboard activation, system preference, and /support sync.
  const themePage = await newTestPage({
    viewport: { width: 1350, height: 940 },
    colorScheme: "light",
  });
  await themePage.goto(appUrl);
  const toggle = themePage.getByRole("button", { name: "Dark mode" });
  await toggle.waitFor();
  assert.equal(await toggle.getAttribute("aria-pressed"), "false");
  const lightBg = await themePage.evaluate(
    () => getComputedStyle(document.documentElement).backgroundColor,
  );
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-pressed"), "true");
  assert.equal(
    await themePage.evaluate(() =>
      document.documentElement.getAttribute("data-color-scheme"),
    ),
    "dark",
  );
  const darkBg = await themePage.evaluate(
    () => getComputedStyle(document.documentElement).backgroundColor,
  );
  assert.notEqual(darkBg, lightBg, "Dark mode should change page background");
  assert.equal(darkBg, "rgb(30, 27, 24)");

  // Persists across reload and across /support
  await themePage.reload();
  await themePage
    .getByRole("button", { name: "Dark mode", pressed: true })
    .waitFor();
  assert.equal(
    await themePage.evaluate(
      () => getComputedStyle(document.documentElement).backgroundColor,
    ),
    "rgb(30, 27, 24)",
  );
  await themePage.setViewportSize({ width: 320, height: 740 });
  assert.ok(
    await themePage.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "No horizontal overflow at 320px with theme toggle",
  );
  await themePage.getByRole("button", { name: "Navigation menu" }).click();
  await themePage.getByRole("link", { name: "Support", exact: true }).click();
  await themePage.waitForURL(/\/support\/?$/);
  await themePage.getByRole("heading", { name: "Support Theochron" }).waitFor();
  assert.equal(
    await themePage.evaluate(() =>
      document.documentElement.getAttribute("data-color-scheme"),
    ),
    "dark",
  );
  await themePage
    .locator('button[aria-label="Dark mode"][aria-pressed="true"]')
    .waitFor();
  assert.ok(
    await themePage.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "No horizontal overflow at 320px on /support",
  );

  // Keyboard toggle returns to system/light
  await themePage.getByRole("button", { name: "Dark mode" }).press("Space");
  await themePage
    .locator('button[aria-label="Dark mode"][aria-pressed="false"]')
    .waitFor();

  // Follows system dark preference when unset
  const systemDark = await newTestPage({
    viewport: { width: 1350, height: 940 },
    colorScheme: "dark",
  });
  await systemDark.goto(appUrl);
  await systemDark
    .locator('button[aria-label="Dark mode"][aria-pressed="true"]')
    .waitFor();
  assert.equal(
    await systemDark.evaluate(
      () => getComputedStyle(document.documentElement).backgroundColor,
    ),
    "rgb(30, 27, 24)",
  );

  // Reader preferences stay synchronized with Dark mode toggle and persist
  await themePage
    .getByRole("button", { name: "Reading theme and text size" })
    .click();
  await themePage.getByRole("button", { name: "Sepia", exact: true }).click();
  assert.equal(
    await themePage.evaluate(() =>
      document.documentElement.getAttribute("data-paper"),
    ),
    "sepia",
  );
  await themePage.getByRole("button", { name: "Dark", exact: true }).click();
  assert.equal(
    await themePage.evaluate(() =>
      document.documentElement.getAttribute("data-paper"),
    ),
    "default",
  );
  await themePage
    .locator('button[aria-label="Dark mode"][aria-pressed="true"]')
    .waitFor();
  await themePage.getByRole("button", { name: "Large", exact: true }).click();
  await themePage.keyboard.press("Escape");
  await themePage.reload();
  assert.equal(
    await themePage.evaluate(() =>
      document.documentElement.getAttribute("data-scale"),
    ),
    "lg",
  );

  // Automated WCAG 2.1 AA accessibility checks on key routes
  const a11yContext = await browser.newContext({
    viewport: { width: 1350, height: 940 },
  });
  try {
    const a11yPage = await a11yContext.newPage();
    await a11yPage.route(beaconUrl, (route) =>
      route.fulfill({ contentType: "application/javascript", body: "" }),
    );
    for (const route of ["/", "/studies/baptism/", "/support/"]) {
      await a11yPage.goto(new URL(route, appUrl).href);
      await a11yPage.evaluate(() => document.fonts.ready);
      const results = await new AxeBuilder({ page: a11yPage })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      const blocking = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );
      assert.deepEqual(
        blocking.map((v) => `${v.id}: ${v.help}`),
        [],
        `Accessibility violations on ${route}`,
      );
    }
  } finally {
    await a11yContext.close();
  }

  console.log("Smoke checks passed");
} finally {
  await browser.close();
}
