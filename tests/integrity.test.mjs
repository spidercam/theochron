import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  divisions,
  divisionKeys,
  doctrines,
  doctrineKeys,
  domId,
  entries,
  getCanonicalWorks,
  isStandardWork,
  traditions,
} from "../src/catalog.ts";
import { courses, controversies, story } from "../src/content/curriculum.ts";
import { doctrineOverviews } from "../src/content/doctrineOverviews.ts";
import { glossaryTerms } from "../src/content/glossary.ts";
import { connections } from "../src/content/guides.ts";
import { readingPaths } from "../src/content/paths.ts";
import { studyTaxonomies } from "../src/positions.ts";
import { profiles } from "../src/profiles.ts";
import { readingStudies } from "../src/content/readingStudies.ts";
import { studyScriptures } from "../src/scriptures.ts";
import { areas, studies, witnesses } from "../src/studies.ts";
import { traditionProfiles } from "../src/content/traditions.ts";
import { formatCitation } from "../src/utils.ts";
import { CANON_ORDER } from "../src/lib/scriptureRef.ts";
import { buildDoctrineIndex } from "../src/lib/buildDoctrineIndex.ts";
import { searchDoctrines } from "../src/lib/doctrineSearch.ts";
import { signature } from "../src/lib/signature.ts";
import {
  buildUrlSearch,
  isUrlStateHash,
  readUrlState,
} from "../src/lib/urlState.ts";
import {
  getCitationId,
  resolveSourceById,
  studiesForSource,
} from "../src/lib/witnesses.ts";
import {
  normalizeScriptureQuery,
  parseSearchQuery,
  runIntelligentSearch,
} from "../src/lib/search.ts";
import {
  detectImportConflicts,
  mergeNotebookData,
  normalizeNotebookData,
} from "../src/lib/notebookCore.ts";
import { allTimelineEvents } from "../src/lib/timelineData.ts";
import { rewriteLucideImports } from "../scripts/build.mjs";

const studyIds = new Set(studies.map((s) => s.id));

test("the numbered outline covers each doctrine in study order", () => {
  assert.deepEqual(
    areas,
    divisionKeys.flatMap((key) => divisions[key].doctrines),
  );
  assert.deepEqual(new Set(areas), new Set(doctrineKeys));
  for (const [index, area] of areas.entries()) {
    assert.equal(doctrines[area].number, index + 1, area);
    assert.ok(doctrineOverviews[area].trim(), area);
    assert.ok(
      studies.some((s) => s.area === area),
      area,
    );
  }
});

test("bookmarks, page slugs and study links have unique targets", () => {
  for (const rows of [getCanonicalWorks(), profiles, traditionProfiles]) {
    const slugs = new Set();
    for (const { slug } of rows) {
      assert.ok(slug && !slugs.has(slug), `Missing or duplicate slug ${slug}`);
      slugs.add(slug);
    }
  }
  assert.equal(studyIds.size, studies.length, "Duplicate study ID");
  const anchors = new Set();
  for (const e of entries) {
    const id = domId(e.id);
    assert.doesNotMatch(id, /\s/);
    assert.ok(!anchors.has(id), `Duplicate anchor ${id}`);
    anchors.add(id);
    assert.ok(e.quote.trim(), e.id);
    assert.match(e.url, /^https:\/\//, e.id);
  }
});

test("authority filters distinguish church standards from individual works", () => {
  assert.ok(isStandardWork("trentJust", "Decree on Justification"));
  assert.ok(isStandardWork("westminster", "Westminster Confession of Faith"));
  assert.ok(isStandardWork("cccGrace", "Catechism of the Catholic Church"));
  assert.ok(
    !isStandardWork("institutes", "Institutes of the Christian Religion"),
  );
});

test("study comparisons link to Scripture and valid positions", () => {
  for (const { id, area } of studies) {
    assert.ok(areas.includes(area), id);
    assert.ok(studyScriptures[id]?.length >= 2, id);
    const tax = studyTaxonomies[id];
    assert.ok(tax?.positions.length, id);
    const positions = new Set(tax.positions.map((p) => p.id));
    for (const [tradition, position] of Object.entries(tax.mapping)) {
      assert.ok(traditions.includes(tradition), `${id}: ${tradition}`);
      assert.ok(positions.has(position), `${id}: ${position}`);
    }
  }
});

test("each witness resolves to a readable source and links back to its study", () => {
  for (const study of studies) {
    const list = witnesses(study);
    assert.ok(new Set(list.map((w) => w.name)).size >= 2, study.id);
    for (const { name, source } of list) {
      const id = getCitationId(study.id, name, source);
      assert.match(source.url, /^https:\/\//, id);
      assert.ok(source.year > 0, id);
      const resolved = resolveSourceById(id);
      assert.ok(resolved?.quote || resolved?.paraphrase, id);
      assert.ok(
        studiesForSource(id).some((s) => s.id === study.id),
        `${id} → ${study.id}`,
      );
    }
  }
});

test("labels Chrysostom as Against in the gifts study", () => {
  const gifts = studies.find((s) => s.id === "gifts");
  assert.ok(gifts);
  const chrys = witnesses(gifts).find((w) =>
    w.source.source.includes("Chrysostom"),
  );
  assert.ok(chrys);
  assert.equal(chrys.stance, "Against");
});

test("guided readings match their glossary term and parent study", () => {
  const terms = new Map(glossaryTerms.map((term) => [term.id, term]));
  assert.equal(terms.size, glossaryTerms.length, "Duplicate glossary ID");
  assert.equal(
    new Set(readingStudies.map((r) => r.id)).size,
    readingStudies.length,
    "Duplicate reading ID",
  );
  for (const r of readingStudies) {
    assert.equal(terms.get(r.id)?.area, r.area, r.id);
    assert.ok(studyIds.has(r.study), r.id);
  }
});

test("curriculum and reference links resolve to published studies", () => {
  for (const course of courses)
    assert.equal(new Set(course.ids).size, course.ids.length);
  const links = [
    ...courses.flatMap((c) => c.ids),
    ...[...controversies, ...story].flatMap((row) => row[3].split(" ")),
    ...[...glossaryTerms, ...readingPaths].flatMap((row) => row.studies),
    ...profiles.filter((p) => !p.entries.length).map((p) => p.study),
  ];
  for (const id of links) assert.ok(studyIds.has(id), `Unknown study ${id}`);
});

test("the doctrine map is connected", () => {
  const seen = new Set([areas[0]]);
  for (const area of seen) {
    for (const { from, to } of connections) {
      if (from === area) seen.add(to);
      if (to === area) seen.add(from);
    }
  }
  assert.deepEqual(seen, new Set(areas));
});

test("timeline events are chronological and link to published studies", () => {
  let previous = 0;
  assert.ok(allTimelineEvents.length);
  for (const event of allTimelineEvents) {
    assert.ok(event.year >= previous, event.id);
    previous = event.year;
    for (const id of event.studyIds)
      assert.ok(studyIds.has(id), `${event.id} → ${id}`);
  }
});

test("tracks text and URL changes so old audit matches cannot carry over", () => {
  const audit = JSON.parse(readFileSync("src/lib/sourceAudit.json", "utf8"));
  for (const item of [
    ...entries,
    ...studies.flatMap((s) => witnesses(s).map((w) => w.source)),
  ]) {
    if (item.quote) assert.ok(audit[signature(item)], item.url);
  }
  assert.notEqual(
    signature(entries[0]),
    signature({ ...entries[0], quote: "changed" }),
  );
  assert.notEqual(
    signature(entries[0]),
    signature({ ...entries[0], url: "https://example.org" }),
  );
});

test("homepage search includes standards and readings and clears between queries", () => {
  const index = JSON.parse(JSON.stringify(buildDoctrineIndex()));
  const grace = searchDoctrines(index, ["grace"]);
  assert.match(grace.matchingStudies[0].title, /grace/i);
  assert.match(doctrines[grace.matchingAreas[0]].label, /grace/i);
  const standards = searchDoctrines(index, ["westminster"]);
  assert.ok(standards.matchingStudies.some((s) => s.id === "inerrancy"));
  const result = searchDoctrines(index, ["romans", "5"]);
  assert.ok(result.readingsFound.length > 0);
  for (const reading of result.readingsFound)
    assert.ok(result.matches.includes(doctrines[reading.area].division));
  assert.deepEqual(searchDoctrines(index, ["no-such-study"]).matches, []);
  assert.deepEqual(searchDoctrines(index, []).matches, divisionKeys);
});

test("search normalizes Scripture references and theological synonyms", () => {
  assert.equal(normalizeScriptureQuery("rom 3:28"), "Romans 3:28");
  assert.equal(normalizeScriptureQuery("Romans 3:28"), "Romans 3:28");
  assert.equal(normalizeScriptureQuery("John 3:16"), "John 3:16");
  assert.equal(normalizeScriptureQuery("Genesis 1:1"), "Genesis 1:1");
  assert.equal(normalizeScriptureQuery("Matthew 28:19"), "Matthew 28:19");
  assert.equal(normalizeScriptureQuery("Hebrews 11:1"), "Hebrews 11:1");
  assert.equal(normalizeScriptureQuery("Acts 2:38"), "Acts 2:38");
  assert.equal(normalizeScriptureQuery("Jude 3"), "Jude 3");
  assert.equal(normalizeScriptureQuery("Habakkuk 2:4"), "Habakkuk 2:4");
  assert.equal(
    normalizeScriptureQuery("Song of Solomon 2:1"),
    "Song of Solomon 2:1",
  );
  assert.equal(normalizeScriptureQuery("Philemon 6"), "Philemon 6");
  assert.equal(normalizeScriptureQuery("1 cor 11:24"), "1 Corinthians 11:24");
  assert.ok(
    parseSearchQuery("Lord's Supper").expandedTerms.includes("eucharist"),
  );
});

test("search index includes controversies, theologians, traditions, works, councils, curriculum, and empty-tab quick jumps", async () => {
  const { GET } = await import("../src/app/search-index.json/route.ts");
  const index = await (await GET()).json();

  assert.equal(index.controversies.length, controversies.length);
  assert.equal(index.theologians.length, profiles.length);
  assert.equal(index.traditions.length, traditionProfiles.length);
  assert.ok(index.works.length > 0);
  assert.ok(index.councils.length > 0);
  assert.equal(index.curriculum.length, courses.length + story.length);

  const barth = runIntelligentSearch(index, "Karl Barth");
  assert.ok(
    barth.theologians.some((t) => t.slug === "karl-barth"),
    "Karl Barth profile should be indexed",
  );
  const vos = runIntelligentSearch(index, "Geerhardus Vos");
  assert.ok(
    vos.theologians.some((t) => t.slug === "geerhardus-vos"),
    "Geerhardus Vos profile should be indexed",
  );
  const marrow = runIntelligentSearch(index, "Marrow controversy");
  assert.ok(
    marrow.controversies.some((c) => c.title.includes("Marrow")),
    "Marrow controversy should be indexed",
  );
  const openTheism = runIntelligentSearch(index, "Open theism");
  assert.ok(
    openTheism.controversies.some((c) => c.title === "Open theism"),
    "Open theism controversy should be indexed",
  );

  assert.ok(
    runIntelligentSearch(index, "", { category: "glossary" }).glossary.length >
      0,
    "Glossary tab should show quick-jump terms when empty",
  );
  assert.ok(
    runIntelligentSearch(index, "", { category: "scripture" }).scriptures
      .length > 0,
    "Scripture tab should show quick-jump passages when empty",
  );
  assert.ok(
    runIntelligentSearch(index, "", { category: "theologians" }).theologians
      .length > 0,
    "Theologians tab should show quick-jump profiles when empty",
  );
  assert.ok(
    runIntelligentSearch(index, "", { category: "controversies" }).controversies
      .length > 0,
    "Controversies tab should show quick-jump debates when empty",
  );
});

test("cached searches keep typos, quoted phrases and saved results distinct", () => {
  const defaults = { areaLabel: "", group: "", history: "" };
  const index = {
    studies: [
      {
        ...defaults,
        id: "justification",
        title: "Justification",
        claim: "Faith alone",
      },
      {
        ...defaults,
        id: "baptism",
        title: "Baptism",
        claim: "Faith and grace alone",
      },
    ],
    quotations: [],
    glossary: [],
    scriptures: [],
  };
  const results = (q, filters) =>
    runIntelligentSearch(index, q, filters).studies.map((s) => s.id);
  assert.deepEqual(results("justificaton"), ["justification"]);
  assert.deepEqual(results('"faith alone"'), ["justification"]);
  assert.deepEqual(
    results("", { savedOnly: true, savedStudyIds: new Set(["baptism"]) }),
    ["baptism"],
  );
  assert.deepEqual(results(""), ["justification", "baptism"]);
  assert.deepEqual(results("justificaton"), ["justification"]);
});

test("migrates legacy notebook data and resolves import conflicts", () => {
  const migrated = normalizeNotebookData(
    { savedStudies: ["baptism"], notes: { "study:baptism": "Local note" } },
    ["legacy-quote-1"],
  );
  assert.deepEqual(migrated.savedQuotes, ["legacy-quote-1"]);

  const incoming = {
    savedStudies: ["baptism", "supper"],
    notes: { "study:baptism": "Imported note", "study:supper": "New note" },
    folders: { Research: ["study:supper"] },
  };
  const preview = detectImportConflicts(migrated, incoming);
  assert.equal(preview.noteConflicts.length, 1);
  assert.equal(preview.newStudies, 1);
  assert.equal(preview.newFolders, 1);

  const keepLocal = mergeNotebookData(migrated, incoming, "merge-keep");
  assert.equal(keepLocal.notes["study:baptism"], "Local note");
  assert.equal(keepLocal.notes["study:supper"], "New note");

  const preferImport = mergeNotebookData(
    migrated,
    incoming,
    "merge-prefer-import",
  );
  assert.equal(preferImport.notes["study:baptism"], "Imported note");

  const replaced = mergeNotebookData(migrated, incoming, "replace");
  assert.deepEqual(replaced.savedQuotes, []);
});

test("citation exports retain the source link", () => {
  const entry = entries[0];
  assert.match(formatCitation(entry, "bibtex"), /^@misc\{/);
  assert.match(formatCitation(entry, "markdown"), /^> “/);
  for (const format of ["plain", "sbl", "chicago", "bibtex", "markdown"]) {
    assert.ok(formatCitation(entry, format).includes(entry.url), format);
  }
});

test("round-trips library and study URL state cleanly", () => {
  const studyState = readUrlState("?study=baptism/history", entries);
  assert.equal(studyState.home, true);
  assert.equal(studyState.path, "baptism/history");
  assert.equal(buildUrlSearch(studyState), "?study=baptism/history");

  const entry = entries.at(-1);
  const deepLink = readUrlState(
    "?" + new URLSearchParams({ quote: entry.id, author: entry.author }),
    entries,
  );
  assert.equal(deepLink.detail, entry);
  assert.equal(deepLink.author, entry.author);
  assert.equal(deepLink.doctrine, entry.doctrine);

  const libraryState = readUrlState(
    "?scope=all&tab=Timeline&view=branches&q=grace&sort=newest",
    entries,
  );
  assert.equal(libraryState.home, false);
  assert.equal(libraryState.allDoctrines, true);
  assert.equal(libraryState.timelineMode, "branches");
  assert.equal(libraryState.query, "grace");
  assert.equal(libraryState.reverse, true);
  assert.equal(
    buildUrlSearch(libraryState),
    "?scope=all&view=branches&q=grace&sort=newest",
  );

  assert.equal(isUrlStateHash("#scope=all&tab=Timeline"), true);
  assert.equal(isUrlStateHash("#timeline"), false);
  const hashState = readUrlState("#doctrine=scripture&tab=Timeline", entries);
  assert.equal(hashState.home, false);
  assert.equal(hashState.doctrine, "scripture");
  assert.equal(hashState.tab, "Timeline");
});

test("source metadata and section overrides resolve to published excerpts", async () => {
  const { works, sectionUrls } = await import("../src/content/works.ts");
  assert.deepEqual(
    new Set(entries.map((e) => e.work)),
    new Set(Object.keys(works)),
  );
  for (const [key, work] of Object.entries(works)) {
    assert.ok(work.title.trim() && work.author.trim(), key);
    assert.ok(
      Number.isInteger(work.year) &&
        work.year > 0 &&
        work.year <= new Date().getUTCFullYear(),
      key,
    );
    assert.ok(traditions.includes(work.tradition), key);
    assert.equal(new URL(work.url).protocol, "https:", key);
  }
  for (const [key, sections] of Object.entries(sectionUrls)) {
    for (const [section, url] of Object.entries(sections))
      assert.ok(
        entries.some(
          (e) => e.work === key && e.section === section && e.url === url,
        ),
        key + " " + section,
      );
  }
  for (const e of entries) {
    assert.ok(
      e.section.trim() && doctrines[e.doctrine].topics.includes(e.topic),
      e.id,
    );
    assert.equal(new URL(e.url).protocol, "https:", e.id);
  }
});

test("Scripture and position records cover precisely the published studies", () => {
  for (const records of [studyScriptures, studyTaxonomies])
    assert.deepEqual(new Set(Object.keys(records)), studyIds);
  for (const { id } of studies) {
    const refs = studyScriptures[id];
    assert.ok(
      refs.some((r) => r.role === "primary"),
      id,
    );
    assert.equal(new Set(refs.map((r) => r.ref)).size, refs.length, id);
    for (const r of refs) {
      assert.ok(CANON_ORDER.includes(r.book), r.ref);
      assert.ok(
        r.note.trim() && r.ref.startsWith(r.book + " "),
        id + " " + r.ref,
      );
    }
    const positions = studyTaxonomies[id].positions;
    assert.equal(
      new Set(positions.map((p) => p.id)).size,
      positions.length,
      id,
    );
  }
});

test("exported fuzzy index preserves ranking across content types", async () => {
  const { GET } = await import("../src/app/search-index.json/route.ts");
  const index = await (await GET()).json();
  const { vocabulary, ...raw } = index;
  assert.ok(vocabulary.length > 0);
  for (const query of [
    "justificaton",
    "baptizm",
    "auguštine",
    "trinty",
    "filioqe",
    "Rom 3:28",
    '"faith alone"',
  ])
    assert.deepEqual(
      runIntelligentSearch(index, query),
      runIntelligentSearch(raw, query),
      query,
    );
});

// KJV numbering, copied from Seisho Study's generated src/data/verse-counts.json.
// Keep this fixture local so editorial checks work offline and outside the app bundle.
const verseCounts = JSON.parse(
  readFileSync("tests/fixtures/verse-counts.json", "utf8"),
);
function checkReference(book, ref) {
  const counts = verseCounts[book === "Psalm" ? "Psalms" : book];
  assert(Array.isArray(counts) && ref.startsWith(book + " "), ref);
  const address = ref.slice(book.length + 1);
  const match =
    /^(?:([1-9]\d*):)?([1-9]\d*)(?:[–-](?:([1-9]\d*):)?([1-9]\d*))?$/.exec(
      address,
    );
  assert(match && (match[1] || counts.length === 1), ref);
  const firstChapter = Number(match[1] ?? 1);
  const lastChapter = Number(match[3] ?? firstChapter);
  const firstVerse = Number(match[2]);
  const lastVerse = Number(match[4] ?? firstVerse);
  assert(
    firstVerse <= counts[firstChapter - 1] &&
      lastVerse <= counts[lastChapter - 1],
    ref,
  );
  assert(
    lastChapter > firstChapter ||
      (lastChapter === firstChapter && lastVerse >= firstVerse),
    ref,
  );
}

test("Scripture ranges have valid endpoints in canonical order", () => {
  assert.equal(Object.keys(verseCounts).length, 66);
  assert.equal(
    Object.values(verseCounts)
      .flat()
      .reduce((n, v) => n + v, 0),
    31102,
  );
  for (const [id, refs] of Object.entries(studyScriptures))
    for (const { book, ref } of refs)
      assert.doesNotThrow(() => checkReference(book, ref), `${id}: ${ref}`);
  for (const ref of [
    "John 0:1",
    "John 3:37",
    "John 3:16–15",
    "John 3:16–2:1",
    "John 21:25–22:1",
    "John 3",
  ])
    assert.throws(() => checkReference("John", ref), {
      name: "AssertionError",
    });
  assert.throws(() => checkReference("Jude", "Jude 26"));
});

test("reading path lengths, course names and timeline anchors are unambiguous", () => {
  for (const keys of [
    readingPaths.map((p) => p.id),
    courses.map((c) => c.title.trim().toLowerCase()),
    allTimelineEvents.map((e) => e.id),
  ]) {
    assert(keys.every(Boolean));
    assert.equal(
      new Set(keys).size,
      keys.length,
      `Duplicate keys: ${keys.filter((k, i) => keys.indexOf(k) !== i)}`,
    );
  }
  for (const path of readingPaths) {
    assert(
      path.title.trim() && path.description.trim() && path.studies.length,
      path.id,
    );
    assert.equal(
      path.duration,
      `${path.studies.length} ${path.studies.length === 1 ? "study" : "studies"}`,
      path.id,
    );
    assert.equal(new Set(path.studies).size, path.studies.length, path.id);
  }
});

test("lucideDirectPlugin rewrites named icon imports and leaves import type untouched", () => {
  const input = [
    `import type { LucideIcon } from "lucide-react";`,
    `import { ArrowRight, BookOpen as BookIcon, Heading2, type LucideProps } from "lucide-react";`,
    `export const ok = true;`,
  ].join("\n");

  const expected = [
    `import type { LucideIcon } from "lucide-react";`,
    `import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";`,
    `import BookIcon from "lucide-react/dist/esm/icons/book-open.mjs";`,
    `import Heading2 from "lucide-react/dist/esm/icons/heading-2.mjs";`,
    `export const ok = true;`,
  ].join("\n");

  assert.equal(rewriteLucideImports(input), expected);
  assert.equal(
    rewriteLucideImports(`import { useState } from "react";`),
    `import { useState } from "react";`,
  );
});
