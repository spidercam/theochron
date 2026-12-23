import { courses, controversies, story } from "../src/curriculum.ts";
import { readingStudies } from "../src/readingStudies.ts";
import { guides, connections } from "../src/guides.ts";
import { profiles } from "../src/profiles.ts";
import { testamentFor } from "../src/scriptures.ts";
import { signature } from "../src/lib/signature.ts";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  divisions,
  divisionKeys,
  doctrines,
  doctrineKeys,
  domId,
  entries,
  entriesById,
  getAuthorDossiers,
  getCanonicalWorks,
  isIndexedWork,
  isStandardWork,
  traditions,
} from "../src/catalog.ts";
import { areas, fields, studies, witnesses } from "../src/studies.ts";
import { doctrineOverviews } from "../src/doctrineOverviews.ts";
import { glossaryTerms } from "../src/glossary.ts";
import { readingPaths } from "../src/paths.ts";
import { classifyWitnessAuthority, studyTaxonomies } from "../src/positions.ts";
import { buildScriptureIndex, studyScriptures } from "../src/scriptures.ts";
import { formatCitation, matchesTokens, tokenizeQuery } from "../src/utils.ts";
import {
  buildUrlSearch,
  isUrlStateHash,
  readUrlState,
} from "../src/lib/urlState.ts";
import { getTraditionBySlug, traditionProfiles } from "../src/traditions.ts";
import {
  allWitnessRecords,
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
import { allTimelineEvents, HISTORICAL_ERAS } from "../src/lib/timelineData.ts";

describe("Catalog & Doctrine integrity", () => {
  it("aligns all 9 divisions and 24 study areas with catalog doctrines", () => {
    assert.equal(divisionKeys.length, 9);
    assert.equal(areas.length, 24);
    assert.deepEqual([...areas].sort(), [...doctrineKeys].sort());
    const divisionDoctrines = divisionKeys.flatMap((k) => [
      ...divisions[k].doctrines,
    ]);
    assert.equal(divisionDoctrines.length, 24);
    assert.deepEqual([...divisionDoctrines].sort(), [...areas].sort());
    for (const area of areas) {
      assert.ok(doctrines[area], `Missing doctrine metadata for ${area}`);
      assert.ok(fields[area], `Missing field label for ${area}`);
      const count = entries.filter((e) => e.doctrine === area).length;
      assert.ok(
        count >= 10,
        `Doctrine ${area} has too few catalog quotes: ${count}`,
      );
      const studyCount = studies.filter((s) => s.area === area).length;
      assert.ok(studyCount >= 1, `Doctrine ${area} has no studies`);
    }
  });

  it("follows the numbered outline and renders each doctrine introduction", () => {
    assert.deepEqual(
      areas,
      divisionKeys.flatMap((key) => divisions[key].doctrines),
    );
    const built = fs.existsSync("dist/doctrines");
    for (const [index, area] of areas.entries()) {
      assert.equal(doctrines[area].number, index + 1);
      assert.ok(doctrineOverviews[area].trim(), area);
      if (!built) continue;
      const html = fs.readFileSync(`dist/doctrines/${area}/index.html`, "utf8");
      assert.match(
        html,
        /<div class="doctrine-overview"><p>[^<]+<\/p><\/div>/,
        area,
      );
      assert.match(html, /<h2>Dig Deeper<\/h2>/, area);
      const sequence = html.match(
        /<nav class="doctrine-sequence"[^>]*>(.*?)<\/nav>/s,
      );
      assert.ok(sequence, area);
      assert.deepEqual(
        [...sequence[1].matchAll(/href="\/doctrines\/([^/]+)\/"/g)].map(
          (m) => m[1],
        ),
        [areas[index - 1], areas[index + 1]].filter(Boolean),
        area,
      );
    }
  });

  it("offers at least two distinct excerpts in every catalog topic", () => {
    for (const area of doctrineKeys) {
      for (const topic of doctrines[area].topics) {
        const quotes = entries
          .filter((e) => e.doctrine === area && e.topic === topic)
          .map((e) => e.quote);
        assert.ok(new Set(quotes).size >= 2, `${area} / ${topic}`);
      }
    }
  });

  it("has unique entry IDs, unique domIds, non-empty quotes, and HTTPS URLs", () => {
    const ids = new Set();
    const domIds = new Set();
    for (const e of entries) {
      assert.ok(!ids.has(e.id), `Duplicate entry ID: ${e.id}`);
      ids.add(e.id);
      const d = domId(e.id);
      assert.ok(!domIds.has(d), `Duplicate domId: ${d}`);
      domIds.add(d);
      assert.ok(!/\s/.test(d), `Invalid whitespace in domId: ${d}`);
      assert.ok(e.quote.trim().length > 10, `Quote too short for ${e.id}`);
      assert.match(e.url, /^https:\/\//, `Non-HTTPS URL for ${e.id}: ${e.url}`);
      assert.ok(e.year > 0 && e.year <= 2030, `Invalid year for ${e.id}`);
    }
    assert.equal(entriesById.size, entries.length);
  });

  it("recognizes Catholic councils, catechisms, and Protestant/Orthodox confessions as standards", () => {
    assert.equal(isStandardWork("trentJust", "Decree on Justification"), true);
    assert.equal(
      isStandardWork("lateranIV", "Confession of Faith (Canon 1)"),
      true,
    );
    assert.equal(
      isStandardWork("cccGrace", "Catechism of the Catholic Church"),
      true,
    );
    assert.equal(
      isStandardWork("westminster", "Westminster Confession of Faith"),
      true,
    );
    assert.equal(isStandardWork("catechism", "The Longer Catechism"), true);
    assert.equal(isStandardWork("smallCreed", "Small Catechism"), true);
    assert.equal(
      isStandardWork("institutes", "Institutes of the Christian Religion"),
      false,
    );
  });

  it("builds unique canonical work and author dossiers", () => {
    const works = getCanonicalWorks();
    const slugs = new Set(works.map((w) => w.slug));
    assert.equal(
      slugs.size,
      works.length,
      "Canonical work slugs must be unique",
    );
    assert.ok(works.length >= 40);

    const authors = getAuthorDossiers();
    const authorSlugs = new Set(authors.map((a) => a.slug));
    assert.equal(
      authorSlugs.size,
      authors.length,
      "Author slugs must be unique",
    );
    assert.ok(authors.length >= 40);

    const indexedWorks = works.filter(isIndexedWork);
    assert.ok(
      indexedWorks.length > 0 && indexedWorks.length < works.length,
      "isIndexedWork should include multi-excerpt works and exclude 1-excerpt stubs",
    );
    assert.ok(indexedWorks.every((w) => w.entries.length >= 2));

    assert.equal(traditionProfiles.length, 10);
    for (const profile of traditionProfiles) {
      assert.equal(getTraditionBySlug(profile.slug)?.name, profile.name);
      assert.ok(profile.emphases.length >= 2);
      assert.ok(profile.keyStandards.length >= 2);
    }
  });
});

describe("Studies, Scriptures, Glossary & Taxonomies integrity", () => {
  const studyIds = new Set(studies.map((s) => s.id));

  it("has 100 unique valid studies with HTTPS witness URLs", () => {
    assert.equal(studies.length, 100);
    assert.equal(studyIds.size, studies.length);
    for (const s of studies) {
      assert.ok(areas.includes(s.area), `Unknown area ${s.area} in ${s.id}`);
      const list = witnesses(s);
      assert.ok(list.length >= 2, `Study ${s.id} has fewer than 2 witnesses`);
      for (const w of list) {
        assert.match(
          w.source.url,
          /^https:\/\//,
          `Invalid URL in ${s.id}: ${w.source.url}`,
        );
        assert.ok(
          w.source.quote || w.source.paraphrase,
          `Missing quote/paraphrase in ${s.id}: ${w.source.source}`,
        );
      }
    }
  });

  it("covers each expanded discipline with multiple comparative studies", () => {
    for (const area of [
      "prolegomena",
      "historical-theology",
      "covenant-theology",
      "spirituality-vocation",
    ]) {
      const group = studies.filter((study) => study.area === area);
      assert.ok(group.length >= 4, area);
      for (const { id, views } of group) {
        assert.ok(Object.keys(views).length >= 2, id);
        assert.ok(studyScriptures[id].length >= 3, id);
        for (const tradition of Object.keys(views)) {
          assert.ok(studyTaxonomies[id].mapping[tradition], id);
        }
      }
    }
  });

  it("labels Chrysostom as Against in the gifts study", () => {
    const gifts = studies.find((s) => s.id === "gifts");
    assert.ok(gifts);
    const chrys = witnesses(gifts).find((w) =>
      w.source.source.includes("Chrysostom"),
    );
    assert.ok(chrys);
    assert.equal(chrys.stance, "Against");
  });

  it("maps structured Scripture proof texts for every single study", () => {
    for (const s of studies) {
      const refs = studyScriptures[s.id];
      assert.ok(
        refs && refs.length >= 2,
        `Study ${s.id} should have at least 2 Scripture proof texts`,
      );
    }
    const idx = buildScriptureIndex();
    assert.ok(
      idx.length >= 100,
      `Expected >= 100 indexed passages, got ${idx.length}`,
    );
  });

  it("has valid study links in glossary terms, reading paths, and taxonomies", () => {
    const termIds = new Set();
    for (const term of glossaryTerms) {
      assert.ok(!termIds.has(term.id), `Duplicate glossary ID: ${term.id}`);
      termIds.add(term.id);
      assert.ok(areas.includes(term.area));
      for (const sid of term.studies) {
        assert.ok(
          studyIds.has(sid),
          `Invalid study ${sid} in glossary term ${term.id}`,
        );
      }
    }
    for (const path of readingPaths) {
      assert.ok(path.studies.length >= 4);
      for (const sid of path.studies) {
        assert.ok(
          studyIds.has(sid),
          `Invalid study ${sid} in reading path ${path.id}`,
        );
      }
    }
    assert.equal(
      Object.keys(studyTaxonomies).length,
      studies.length,
      "Every study must have a position taxonomy",
    );
    for (const [sid, tax] of Object.entries(studyTaxonomies)) {
      assert.ok(studyIds.has(sid), `Invalid study ${sid} in taxonomy`);
      assert.ok(
        tax.positions.length >= 1,
        `Study ${sid} taxonomy must define at least 1 position`,
      );
      const posIds = new Set(tax.positions.map((p) => p.id));
      for (const [trad, posId] of Object.entries(tax.mapping)) {
        assert.ok(
          traditions.includes(trad),
          `Unknown tradition ${trad} in ${sid} taxonomy`,
        );
        assert.ok(
          posIds.has(posId),
          `Invalid position ${posId} for ${trad} in ${sid}`,
        );
      }
    }
  });

  it("resolves every single study witness with stable IDs, valid dates, and authority classification", () => {
    const validStances = new Set(["For", "Against", "Neutral", "None"]);
    let totalWitnessRefs = 0;

    for (const s of studies) {
      for (const t of traditions) {
        const view = s.views[t];
        if (!view) continue;
        assert.ok(
          validStances.has(view.stance),
          `Invalid stance ${view.stance} in ${s.id}/${t}`,
        );
        assert.ok(
          view.summary.trim().length > 10,
          `Summary too short in ${s.id}/${t}`,
        );
        const auth = classifyWitnessAuthority(s, t);
        assert.ok(auth.label.length > 0);
        for (const src of view.sources) {
          totalWitnessRefs++;
          assert.ok(
            src.year > 0 && src.year <= 2030,
            `Invalid witness year ${src.year} in ${s.id}/${t}`,
          );
          const id = getCitationId(s.id, t, src);
          const resolved = resolveSourceById(id);
          assert.ok(resolved, `Could not resolve witness ID ${id}`);
          assert.ok(
            resolved.quote || resolved.paraphrase,
            `Resolved witness ${id} missing quote/paraphrase`,
          );
          assert.ok(
            studiesForSource(id).some((st) => st.id === s.id),
            `Reverse study link missing for ${id} -> ${s.id}`,
          );
        }
      }
    }
    assert.ok(
      totalWitnessRefs >= 500,
      `Expected >= 500 witness refs, got ${totalWitnessRefs}`,
    );
    assert.ok(allWitnessRecords.length >= 400);
  });
});

describe("Intelligent search, notebook workspace & historical timeline", () => {
  const sampleIndex = {
    studies: studies.map((s) => ({
      id: s.id,
      area: s.area,
      areaLabel: fields[s.area][0],
      group: s.group,
      title: s.title,
      claim: s.claim,
      history: s.history,
      traditions: Object.keys(s.views),
      url: `/studies/${s.id}/`,
    })),
    quotations: entries.map((e) => ({
      id: e.id,
      doctrine: e.doctrine,
      doctrineLabel: doctrines[e.doctrine].label,
      author: e.author,
      title: e.title,
      section: e.section,
      year: String(e.year),
      yearNum: e.year,
      tradition: e.tradition,
      topic: e.topic,
      quote: e.quote,
      context: e.context,
    })),
    glossary: glossaryTerms.map((g) => ({
      id: g.id,
      term: g.term,
      original: g.original,
      area: g.area,
      definition: g.definition,
      studies: [...g.studies],
      url: `/glossary/#${g.id}`,
    })),
    scriptures: buildScriptureIndex().map((sc) => ({
      ref: sc.ref,
      book: sc.book,
      testament: sc.testament,
      studyIds: sc.studies.map((s) => s.studyId),
      notes: sc.studies.map((s) => s.note).join(" "),
    })),
  };

  it("normalizes Scripture abbreviations and expands theological synonyms", () => {
    assert.equal(normalizeScriptureQuery("rom 3:28"), "Romans 3:28");
    assert.equal(normalizeScriptureQuery("1 cor 11:24"), "1 Corinthians 11:24");
    assert.equal(normalizeScriptureQuery("jn 1:1"), "John 1:1");

    const parsed = parseSearchQuery("Lord's Supper");
    assert.ok(parsed.expandedTerms.includes("eucharist"));
    assert.ok(parsed.expandedTerms.includes("transubstantiation"));

    const res = runIntelligentSearch(sampleIndex, "Lord's Supper");
    assert.ok(res.studies.some((s) => s.id === "supper"));
  });

  it("keeps fuzzy rankings and empty results stable across searches", () => {
    const index = structuredClone(sampleIndex);
    const initial = runIntelligentSearch(index, "");
    assert.ok(initial.studies.length > 0);
    const first = runIntelligentSearch(index, "justificaton");
    runIntelligentSearch(index, "baptism", { category: "glossary" });
    assert.deepEqual(runIntelligentSearch(index, ""), initial);
    assert.deepEqual(runIntelligentSearch(index, "justificaton"), first);
  });

  it("handles typos, exact phrases, and saved-only filtering", () => {
    const typoRes = runIntelligentSearch(sampleIndex, "justificaton");
    assert.ok(
      typoRes.studies.some((s) => s.id === "justification"),
      "Typo query 'justificaton' should still match Justification",
    );

    const phraseRes = runIntelligentSearch(sampleIndex, '"faith alone"');
    assert.ok(
      phraseRes.quotations.length > 0 || phraseRes.studies.length > 0,
      "Exact phrase search should find matches",
    );

    const savedRes = runIntelligentSearch(sampleIndex, "", {
      savedOnly: true,
      savedStudyIds: new Set(["baptism"]),
      savedQuoteIds: new Set(),
    });
    assert.deepEqual(
      savedRes.studies.map((s) => s.id),
      ["baptism"],
    );
  });

  it("migrates legacy notebook data and resolves import conflicts", () => {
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

  it("builds a chronologically ordered historical timeline with valid study references", () => {
    assert.equal(HISTORICAL_ERAS.length, 5);
    assert.ok(allTimelineEvents.length >= 400);
    const studyIds = new Set(studies.map((s) => s.id));
    for (let i = 1; i < allTimelineEvents.length; i++) {
      assert.ok(
        allTimelineEvents[i].year >= allTimelineEvents[i - 1].year,
        "Timeline events must be chronologically sorted",
      );
    }
    for (const ev of allTimelineEvents) {
      assert.ok(ev.year > 0 && ev.year <= 2030);
      for (const sid of ev.studyIds) {
        assert.ok(
          studyIds.has(sid),
          `Invalid studyId ${sid} in timeline event ${ev.id}`,
        );
      }
    }
  });

  it("keeps static reference pages free of bloated data chunks when dist/ is built", () => {
    const aboutHtmlPath = path.resolve("dist/about/index.html");
    if (!fs.existsSync(aboutHtmlPath)) return;
    const html = fs.readFileSync(aboutHtmlPath, "utf8");
    const chunkMatches = [
      ...html.matchAll(/\/_next\/static\/chunks\/([^"']+\.js)/g),
    ];
    for (const m of chunkMatches) {
      const chunkPath = path.resolve("dist/_next/static/chunks", m[1]);
      if (fs.existsSync(chunkPath)) {
        const sizeKb = fs.statSync(chunkPath).size / 1024;
        assert.ok(
          sizeKb < 250,
          `About page referenced oversized JS chunk ${m[1]} (${sizeKb.toFixed(1)} KB)`,
        );
      }
    }
  });
});

describe("Citation formatting & multi-token search utilities", () => {
  it("formats Plain, SBL, Chicago, BibTeX, and Markdown citations", () => {
    const sample = entries[0];
    assert.match(formatCitation(sample, "plain"), new RegExp(sample.author));
    assert.match(formatCitation(sample, "sbl"), new RegExp(sample.title));
    assert.match(formatCitation(sample, "chicago"), new RegExp(sample.section));
    assert.match(formatCitation(sample, "bibtex"), /^@misc\{/);
    assert.match(formatCitation(sample, "markdown"), /^> “/);
  });

  it("supports multi-token search matching", () => {
    const tokens = tokenizeQuery("Calvin grace");
    assert.equal(
      matchesTokens("John Calvin wrote on saving grace.", tokens),
      true,
    );
    assert.equal(
      matchesTokens("John Calvin wrote on Scripture.", tokens),
      false,
    );
  });

  it("round-trips library and study URL state cleanly", () => {
    const studyState = readUrlState("?study=baptism/history");
    assert.equal(studyState.home, true);
    assert.equal(studyState.path, "baptism/history");
    assert.equal(buildUrlSearch(studyState), "?study=baptism/history");

    const libraryState = readUrlState(
      "?scope=all&tab=Timeline&view=branches&q=grace&sort=newest",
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
    const hashState = readUrlState("#doctrine=scripture&tab=Timeline");
    assert.equal(hashState.home, false);
    assert.equal(hashState.doctrine, "scripture");
    assert.equal(hashState.tab, "Timeline");
  });
});

describe("Guided study curriculum", () => {
  it("links guided studies to real Scripture, comparison, and glossary entries", () => {
    assert.equal(
      new Set(readingStudies.map((r) => r.id)).size,
      readingStudies.length,
    );
    assert.ok(readingStudies.length >= 150);
    assert.ok(glossaryTerms.length >= 250);
    for (const r of readingStudies) {
      assert.ok(areas.includes(r.area));
      assert.ok(r.question.endsWith("?"), r.id);
      assert.match(r.ref, /\d/);
      assert.ok(glossaryTerms.some((t) => t.id === r.id && t.area === r.area));
      const parent = studies.find((s) => s.id === r.study);
      assert.ok(parent, r.id);
      assert.ok(new Set(witnesses(parent).map((w) => w.name)).size >= 2, r.id);
    }
    assert.equal(testamentFor("2 Samuel 7:8–16"), "Old Testament");
  });
  it("keeps the doctrine map connected and covers every discipline", () => {
    const seen = new Set([areas[0]]);
    for (const a of areas) {
      assert.ok(guides[a].practice.trim(), a);
      assert.ok(readingStudies.filter((r) => r.area === a).length >= 6);
      for (const { from, to } of connections) {
        assert.ok(areas.includes(from) && areas.includes(to) && from !== to);
        if (seen.has(from) || seen.has(to)) {
          seen.add(from);
          seen.add(to);
        }
      }
    }
    assert.equal(seen.size, areas.length);
  });
  it("resolves course weeks, controversies and biblical story references", () => {
    assert.deepEqual(
      courses.map((c) => c.ids.length),
      [12, 24, 52, 24, 8, 12, 10, 16],
    );
    for (const c of courses) assert.equal(new Set(c.ids).size, c.ids.length);
    const all = [
      ...courses.flatMap((c) => c.ids),
      ...[...controversies, ...story].flatMap((row) => row[3].split(" ")),
    ];
    for (const id of all)
      assert.ok(
        studies.some((s) => s.id === id),
        id,
      );
  });
  it("keeps profiles unique and suggested reading distinct from catalog excerpts", () => {
    assert.equal(new Set(profiles.map((a) => a.slug)).size, profiles.length);
    for (const a of profiles) {
      assert.ok(a.bio, a.slug);
      assert.ok(
        a.entries.length ||
          (a.reading && studies.some((s) => s.id === a.study)),
      );
    }
    assert.equal(profiles.flatMap((a) => a.entries).length, entries.length);
  });
  it("tracks text and URL changes so old audit matches cannot carry over", () => {
    const audit = JSON.parse(
      fs.readFileSync("src/lib/sourceAudit.json", "utf8"),
    );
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
});
