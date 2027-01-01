import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import {
  divisions,
  divisionKeys,
  doctrines,
  doctrineKeys,
  entries,
} from "./src/catalog.ts";
import { fields, studies } from "./src/studies.ts";
import { glossaryTerms } from "./src/content/glossary.ts";
import { buildScriptureIndex } from "./src/scriptures.ts";
import { readingStudies } from "./src/content/readingStudies.ts";

const appUrl = process.env.APP_URL || "http://127.0.0.1:4310/";

const entriesFor = (doctrine) => entries.filter((e) => e.doctrine === doctrine);
const doctrineCount = (doctrine) => entriesFor(doctrine).length;

const suites = {
  reader,
  notebook: notebookChecks,
  support: supportChecks,
  theme: themeChecks,
  accessibility: accessibilityChecks,
};
const requested = process.argv.slice(2);
for (const name of requested) {
  if (!Object.hasOwn(suites, name)) {
    throw new Error(
      `Unknown smoke suite "${name}". Choose ${Object.keys(suites).join(", ")}`,
    );
  }
}

// Verify pre-rendered HTML when running against a production preview build
const rawHtml = await fetch(appUrl).then((r) => r.text());
const development =
  rawHtml.includes("hmr-client") ||
  rawHtml.includes("react-dom-client_development");
if (!development) {
  assert.match(
    rawHtml,
    /<h1>Systematic <em>Theology<\/em><\/h1>/,
    "SSG HTML should include the doctrine index",
  );
  assert.equal(
    rawHtml.match(/class="volume"/g)?.length,
    divisionKeys.length,
    "SSG HTML should render one volume card per division",
  );
  assert.match(
    rawHtml,
    /<link\s+rel="preload"[^>]*\sas="font"/,
    "SSG HTML should preload primary fonts",
  );
  assert.match(
    rawHtml,
    /<link\s+rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"/,
    "SSG HTML should link a cacheable stylesheet",
  );
  assert.match(
    rawHtml,
    /theochron\.theme.*theochron\.paper.*theochron\.scale/,
    "SSG HTML should hydrate theme, paper, and scale preferences before paint",
  );
}

const browser = await chromium.launch({ channel: "chrome" });

function newTestPage(options) {
  return browser.newPage(options);
}

async function reader() {
  // This suite intercepts the search request to hold the loading state.
  // The offline suite exercises real service worker registration separately.
  const p = await newTestPage({
    serviceWorkers: "block",
    viewport: { width: 1350, height: 940 },
  });
  p.setDefaultTimeout(5000);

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
  const cards = p.locator(".volume");
  await cards.first().waitFor();

  // Verify the 9 divisions and 24 subcategory chips match src/catalog.ts dynamically
  assert.deepEqual(
    await cards.locator("h2").allTextContents(),
    divisionKeys.map((k) => divisions[k].title),
  );
  assert.equal(
    await cards.locator(".volume-link span").count(),
    doctrineKeys.length,
  );

  // Homepage search -> drill down into a study via matching studies / divisions
  const find = p.getByRole("searchbox", { name: "Find a doctrine" });
  await find.fill("grace");
  const results = p.getByRole("region", { name: "Matching doctrinal studies" });
  const expand = results.getByRole("button", { name: /Show all/ });
  await expand.waitFor();
  assert.equal(await results.getByRole("link").count(), 8);
  await expand.click();
  assert.ok((await results.getByRole("link").count()) > 8);
  await results.getByRole("button", { name: /Show fewer/ }).click();
  assert.equal(await results.getByRole("link").count(), 8);
  await find.fill("zzznoresults");
  await p.getByRole("button", { name: /Clear search/ }).click();
  assert.ok(await find.evaluate((input) => input === document.activeElement));
  await find.fill("Chalcedon");
  assert.ok((await cards.count()) >= 1);
  await p.getByRole("link", { name: /Could Christ Have Sinned/ }).click();
  await p.locator(".standards").waitFor();
  assert.ok((await p.locator(".standards .stance").count()) >= 1);
  assert.ok((await p.locator(".position-toggle").count()) >= 4);

  // Drill down: Home -> Division -> Subcategory -> Study (baptism)
  await p.locator(".brand").click();
  await find.fill("paedobaptism");
  await p.locator(".glossary-strip").first().waitFor();
  assert.equal(await cards.count(), 1);
  await cards.first().click();
  await p
    .locator(".volume")
    .filter({ hasText: fields["means-of-grace"][0] })
    .click();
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
  const baptismStudy = studies.find((s) => s.id === "baptism");
  const baptismTraditionCount = Object.keys(baptismStudy.views).length;
  assert.equal(await positions.count(), baptismTraditionCount);
  assert.ok((await p.locator(".positions").boundingBox()).width > 800);

  // Open witness modal via keyboard, verify backdrop tint & focus return on Escape
  await positions.first().press("Enter");
  assert.ok((await p.locator(".early-church .evidence:visible").count()) >= 1);
  // Compare rendered reading geometry rather than platform-dependent font pixels.
  const originalSize = p.viewportSize();
  for (const width of [375, 768, 1350]) {
    await p.setViewportSize({ width, height: 900 });
    await p.evaluate(() => document.fonts.ready);
    const sample = p.locator(".early-church .evidence:visible").first();
    const metrics = await sample.evaluate((el) => {
      const text = el.querySelector("blockquote, p");
      const style = getComputedStyle(text);
      const rect = text.getBoundingClientRect();
      const dialog = el.closest(".position-dialog");
      return {
        font: style.fontFamily,
        size: parseFloat(style.fontSize),
        leading: parseFloat(style.lineHeight) / parseFloat(style.fontSize),
        left: rect.left,
        right: rect.right,
        width: rect.width,
        overflow: dialog.scrollWidth - dialog.clientWidth,
      };
    });
    assert.match(metrics.font, /^"?Source Serif 4"?/);
    assert.equal(metrics.size, 17);
    assert.ok(Math.abs(metrics.leading - 1.52) < 0.01);
    assert.ok(
      metrics.left >= 0 && metrics.right <= width && metrics.overflow <= 1,
    );
    assert.ok(Math.abs(metrics.width - (width === 375 ? 314.5 : 586)) <= 2);
  }
  await p.setViewportSize(originalSize);
  const backgrounds = await p
    .locator(".position")
    .evaluateAll((els) =>
      els.map((card) => getComputedStyle(card).backgroundColor),
    );
  assert.equal(
    new Set(backgrounds).size,
    baptismTraditionCount,
    "Each tradition card has its own tint",
  );
  const sourceDialog = p.locator(".position-dialog");
  await p.keyboard.press("Escape");
  await sourceDialog.waitFor({ state: "hidden" });
  assert.ok(
    await positions.first().evaluate((el) => el === document.activeElement),
  );
  await p.locator(".position.baptist .position-toggle").click();
  assert.match(
    await p.locator(".baptist .evidence:visible").innerText(),
    /1689/,
  );
  await sourceDialog.locator(".close").click();

  // Study Timeline mode, branch filtering, and back navigation
  await p.locator(".study-jumps").getByText("Compare traditions").click();
  assert.ok(await p.locator("#comparison:focus").count());
  const switchTop = await p
    .locator(".study-tools")
    .evaluate((el) => el.getBoundingClientRect().top);
  await p.locator(".mode-switch").getByText("Timeline").click();
  await p.locator(".events").waitFor();
  assert.ok(
    Math.abs(
      (await p
        .locator(".study-tools")
        .evaluate((el) => el.getBoundingClientRect().top)) - switchTop,
    ) < 2,
  );
  await p.reload();
  await p.locator(".events").waitFor();
  const eventCount = await p.locator(".events li").count();
  assert.ok(eventCount >= baptismTraditionCount);
  await p.locator(".forks button").filter({ hasText: "Against ·" }).click();
  assert.ok((await p.locator(".events li").count()) < eventCount);
  await p.getByText(/Show all branches/).click();
  assert.equal(await p.locator(".events li").count(), eventCount);
  await p.locator(".branch-chart button").last().click();
  assert.ok(await p.locator(".events li:focus").count());
  await p.goBack();
  await positions.first().waitFor();

  // Verify responsive equal-height division cards and zero overflow across viewports
  await p.locator(".brand").click();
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
      "Equal division card heights at " + width,
    );
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Index at " + width,
    );
  }

  // Verify every division drills down to its exact subcategories
  for (let i = 0; i < divisionKeys.length; i++) {
    const divKey = divisionKeys[i];
    await p.locator(".volume").nth(i).click();
    await p
      .getByRole("heading", {
        name: divisions[divKey].title,
        level: 1,
        exact: true,
      })
      .waitFor();
    assert.equal(
      await p.locator(".volume").count(),
      divisions[divKey].doctrines.length,
      `Subcategory count for ${divKey}`,
    );
    await p.locator(".brand").click();
  }

  // Featured reading carousel -> Quote detail modal
  await p.getByRole("button", { name: "Next quotation" }).click();
  await p.locator("figcaption button").click();
  await p.locator(".detail").waitFor();
  await p.keyboard.press("Escape");

  // Library view: Bibliology (scripture) quotes, SVG timeline, portraits, filters
  await p.goto(new URL("?doctrine=scripture", appUrl).href);
  await p.waitForSelector("article .paper");
  await p.locator(".branch-svg").waitFor();
  await p.evaluate(() => document.fonts.ready);
  const scriptureCount = doctrineCount("scripture");
  assert.equal(await p.locator("article").count(), scriptureCount);
  assert.equal(await p.locator(".svg-node").count(), scriptureCount);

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

  // Verify lazy-loaded WebP portraits & all portrait images load cleanly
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

  // Tradition filter, bookmark persistence, Compare & Sources tabs
  const click = async (selector) => p.locator(selector).first().click();
  const early = p.locator(".trad").filter({ hasText: "Early Church" });
  const earlyScriptureCount = entriesFor("scripture").filter(
    (e) => e.tradition === "Early Church",
  ).length;
  await p.getByRole("button", { name: "Clear all" }).click();
  await early.click();
  assert.equal(await p.locator("article").count(), earlyScriptureCount);
  await p.getByRole("button", { name: "Select all" }).click();
  assert.equal(await p.locator("article").count(), scriptureCount);

  await click(".save");
  await p.reload();
  await click(".saved");
  await p.locator("article").first().waitFor();
  assert.equal(await p.locator("article").count(), 1);
  await click("nav button");
  await p.getByText("Compare", { exact: true }).first().click();
  await p.locator(".compare section").first().waitFor();
  assert.ok((await p.locator(".compare section").count()) >= 1);
  await p.getByText("Sources", { exact: true }).first().click();
  await p.locator("a.source").first().waitFor();
  assert.ok((await p.locator("a.source").count()) >= 1);
  await click("nav button");

  // Responsive overflow check on library view
  for (const width of [1024, 920, 768, 669, 390, 320]) {
    await p.setViewportSize({ width, height: 850 });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Library at " + width,
    );
  }
  await p.setViewportSize({ width: 1350, height: 940 });

  // Global search, All doctrines scope, and doctrinal timeline chooser
  await click(".search-trigger");
  await p.locator("input").fill("Calvin");
  await p.keyboard.press("Enter");
  assert.equal(await p.locator("h1").innerText(), "All doctrines");
  assert.ok((await p.locator("article").count()) >= 5);
  await p.getByRole("button", { name: "Reset all" }).click();
  assert.equal(await p.locator("article").count(), entries.length);
  assert.equal(await p.locator(".svg-node").count(), entries.length);

  const chooser = p.getByLabel("Choose a doctrinal timeline");
  assert.equal(
    await chooser.locator("optgroup option").count(),
    studies.length,
  );
  await chooser.selectOption("filioque");
  await p.locator(".branch-chart").waitFor();
  assert.match(p.url(), /study=filioque\/history/);

  // Branching view, modal stepping & Escape dismissal
  await p.goto(new URL("?doctrine=scripture", appUrl).href);
  await p.locator(".branch-svg").waitFor();
  const schismTab = p.getByRole("tab", { name: /Great Schism/ });
  await schismTab.focus();
  await p.keyboard.press("ArrowRight");
  assert.match(
    await p.locator(".branch-inspector").innerText(),
    /sola Scriptura/i,
  );
  await p.getByRole("button", { name: "Branches" }).click();
  assert.ok(await p.locator(".split-lanes").isVisible());
  await p.getByRole("button", { name: "Stream" }).click();
  await p.locator(".svg-node").first().click();
  await p.getByRole("button", { name: /Read full note/ }).click();
  await p.locator('[role="dialog"]').waitFor();
  assert.equal(
    await p.locator(".modal-pos").innerText(),
    `1 / ${scriptureCount}`,
  );
  assert.match(p.url(), /[?&]quote=/);
  await p.keyboard.press("ArrowRight");
  assert.equal(
    await p.locator(".modal-pos").innerText(),
    `2 / ${scriptureCount}`,
  );
  await p.keyboard.press("Escape");
  assert.equal(await p.locator('[role="dialog"]').count(), 0);

  // Doctrine picker modal switches doctrines cleanly
  const chooseDoctrine = async (label) => {
    await click(".browse-doctrines");
    await p.locator(".doctrines button").filter({ hasText: label }).click();
  };
  await chooseDoctrine(doctrines.god.label);
  assert.match(p.url(), /doctrine=god/);
  assert.equal(await p.locator("h1").innerText(), doctrines.god.title);
  assert.equal(await p.locator("article").count(), doctrineCount("god"));

  // Deep link to filtered Compare view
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

  // Verify dedicated SSG study, doctrine, Scripture, Glossary, and Saved routes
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
    await definition.evaluate((el) => el.scrollWidth <= el.clientWidth),
  );
  await p.keyboard.press("Escape");
  await definition.waitFor({ state: "hidden" });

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
  const first = p.getByLabel("First tradition", { exact: true });
  const second = p.getByLabel("Second tradition", { exact: true });
  const original = await first.inputValue();
  await first.selectOption(await second.inputValue());
  assert.equal(await second.inputValue(), original);
  const nextStudyLink = p.locator(".study-finish .next-doctrine");
  const destination = await nextStudyLink.getAttribute("href");
  await nextStudyLink.click();
  await p.waitForURL(new URL(destination, appUrl).href);
  await p.locator(".study-finish a[href='/studies/supper/']").waitFor();

  await p.goto(new URL("/doctrines/salvation/", appUrl).href);
  await p
    .getByRole("heading", { name: fields.salvation[0], exact: true })
    .waitFor();

  await p.goto(new URL("/timeline/#study=baptism&view=tracks", appUrl).href);
  await p.locator(".timeline-study-banner").waitFor();
  await p.locator(".timeline-track").first().waitFor();
  await p.evaluate(() => {
    window.location.hash = "era=patristic";
  });
  await p.locator(".timeline-card").first().waitFor();
  assert.equal(await p.locator(".timeline-study-banner").count(), 0);
  assert.equal(await p.locator(".timeline-era-section").count(), 1);
  await p.getByRole("button", { name: "Reset timeline filters" }).click();
  await p
    .locator(".timeline-summary button", { hasText: "Reset timeline filters" })
    .waitFor({ state: "hidden" });
  assert.ok(
    await p
      .getByRole("searchbox", { name: "Search historical timeline" })
      .evaluate((el) => el === document.activeElement),
  );

  const initialCards = await p.locator(".timeline-card").count();
  await p.getByRole("button", { name: /Show all \d+ events/ }).click();
  await p.locator(".timeline-era-section").nth(1).waitFor();
  assert.ok((await p.locator(".timeline-card").count()) > initialCards);

  async function verifyFilterReset(total) {
    const search = p.locator(".ref-controls input");
    const count = await p.locator(".ref-card").count();
    assert.ok(count > 0 && count < total);
    await p
      .getByRole("button", { name: new RegExp("Show all " + total + " ") })
      .click();
    assert.equal(await p.locator(".ref-card").count(), total);
    await search.fill("no-such-result-xyz");
    await p.getByRole("button", { name: "Clear filters", exact: true }).click();
    assert.equal(await p.locator(".ref-card").count(), count);
    assert.ok(await search.evaluate((el) => el === document.activeElement));
  }

  await p.goto(new URL("/scripture/", appUrl).href);
  await p.getByRole("heading", { name: "Scripture Index" }).waitFor();
  const passages = buildScriptureIndex();
  await verifyFilterReset(passages.length);
  await p.locator(".lesson-guide summary").click();
  await p.locator(".lesson-guide a").first().waitFor();
  assert.equal(
    await p.locator(".lesson-guide a").count(),
    readingStudies.length,
  );
  const lastRef = passages.at(-1).ref;
  await p.goto(
    new URL("/scripture/#q=" + encodeURIComponent(lastRef), appUrl).href,
  );
  await p.getByRole("heading", { name: lastRef, exact: true }).waitFor();

  const lastTerm = glossaryTerms.at(-1);
  await p.goto(new URL("/glossary/#" + lastTerm.id, appUrl).href);
  await p.waitForFunction((id) => {
    const rect = document.getElementById(id)?.getBoundingClientRect();
    return rect && rect.top < innerHeight && rect.bottom > 0;
  }, lastTerm.id);

  await p.goto(new URL("/glossary/", appUrl).href);
  await p.getByRole("heading", { name: "Theological Glossary" }).waitFor();
  await verifyFilterReset(glossaryTerms.length);

  const previousViewport = p.viewportSize();
  await p.setViewportSize({ width: 375, height: 550 });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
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

  // Unified search modal skeleton -> results layout stability
  const indexGate = Promise.withResolvers();
  await p.route(
    /\/search-index\.json(?:\.gz)?$/,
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
    assert.equal(
      searchJson.studies.length,
      studies.length + readingStudies.length,
    );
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
}

async function notebookChecks() {
  const context = await browser.newContext({ serviceWorkers: "block" });
  context.setDefaultTimeout(5000);
  const page = await context.newPage();
  const url = new URL("/saved/", appUrl).href;
  const id = studies[0].id;
  const key = `study:${id}`;
  const quote = entries[0].id;
  await page.addInitScript(
    (data) => {
      localStorage.setItem("theochron.notebook", JSON.stringify(data));
    },
    { savedStudies: [id], savedQuotes: [quote], folders: { Reading: [] } },
  );
  await page.goto(url);
  const study = page.getByLabel("Study note", { exact: true });
  const margin = page.getByLabel("Margin note", { exact: true });
  await study.waitFor();
  const other = await context.newPage();
  await other.goto(url);
  await other.getByLabel("Margin note", { exact: true }).fill("second tab");
  await page.waitForFunction(
    () =>
      document.querySelector('textarea[id^="quote-note-"]')?.value ===
      "second tab",
  );

  // Check at dispatch return, before any timer or animation frame can save.
  const result = await study.evaluate((el) => {
    const parse = JSON.parse;
    let parses = 0;
    JSON.parse = (raw, ...args) => {
      if (typeof raw === "string" && raw.includes('"savedStudies"')) parses++;
      return parse(raw, ...args);
    };
    try {
      const { set } = Object.getOwnPropertyDescriptor(
        HTMLTextAreaElement.prototype,
        "value",
      );
      set.call(el, "uniqueneedle");
      el.dispatchEvent(
        new InputEvent("input", { bubbles: true, inputType: "insertText" }),
      );
      return {
        parses,
        notes: parse(localStorage.getItem("theochron.notebook")).notes,
      };
    } finally {
      JSON.parse = parse;
    }
  });
  assert.deepEqual(result, {
    parses: 0,
    notes: { [key]: "uniqueneedle", [quote]: "second tab" },
  });
  const search = page.getByRole("searchbox", { name: /Search saved/ });
  await search.fill("uniqueneedle");
  await margin.waitFor({ state: "hidden" });
  await study.fill("");
  await page.getByText("No saved items match your current filter").waitFor();
  await search.fill("");
  const card = page.locator("article").filter({ has: margin });
  await card.getByRole("button", { name: "Reading", exact: true }).click();
  const tag = card.getByPlaceholder("Add tag…");
  await tag.fill("Reading");
  await tag.press("Enter");
  await page.getByLabel("Filter by tag").selectOption("reading");
  await study.waitFor({ state: "hidden" });
  await margin.fill("updated");
  assert.equal(
    await card
      .getByRole("button", { name: "Reading", exact: true })
      .getAttribute("aria-pressed"),
    "true",
  );

  await page.evaluate(() => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "theochron.notebook") {
        Storage.prototype.setItem = write;
        throw new DOMException("full", "QuotaExceededError");
      }
      return write.call(this, key, value);
    };
  });
  await margin.fill("unsaved");
  await page.getByText(/Browser storage is full/).waitFor();
  assert.equal(await margin.inputValue(), "unsaved");
  await margin.fill("retry");
  await page.getByText(/Browser storage is full/).waitFor({ state: "hidden" });
  await page.locator('input[type="file"]').setInputFiles({
    name: "backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ notes: { [quote]: "imported" } })),
  });
  await page.getByText("Merge (prefer imported notes)").click();
  assert.equal(await margin.inputValue(), "imported");
  await context.close();
}

async function supportChecks() {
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
  assert.ok((await views.locator("button, a").count()) >= 7);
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
}

async function themeChecks() {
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
}

async function accessibilityChecks() {
  // Automated WCAG 2.1/2.2 AA accessibility checks on key routes
  const a11yContext = await browser.newContext({
    viewport: { width: 1350, height: 940 },
  });
  try {
    const a11yPage = await a11yContext.newPage();
    for (const route of ["/", "/learn/", "/studies/baptism/", "/support/"]) {
      await a11yPage.goto(new URL(route, appUrl).href);
      await a11yPage.evaluate(() => document.fonts.ready);
      const results = await new AxeBuilder({ page: a11yPage })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      assert.deepEqual(
        results.violations.map(
          (v) => `${v.impact ?? "unknown"}:${v.id}: ${v.help}`,
        ),
        [],
        `Accessibility violations on ${route}`,
      );
    }
  } finally {
    await a11yContext.close();
  }
}

try {
  for (const name of requested.length ? requested : Object.keys(suites)) {
    await suites[name]();
    console.log(`Smoke checks passed (${name})`);
  }
} finally {
  await browser.close();
}
