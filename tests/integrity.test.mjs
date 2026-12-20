import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  doctrines,
  doctrineKeys,
  domId,
  entries,
  entriesById,
  getAuthorDossiers,
  getCanonicalWorks,
  isIndexedWork,
  isStandardWork,
} from "../src/catalog.ts";
import { areas, fields, studies, witnesses } from "../src/studies.ts";
import { glossaryTerms } from "../src/glossary.ts";
import { readingPaths } from "../src/paths.ts";
import { studyTaxonomies } from "../src/positions.ts";
import { buildScriptureIndex, studyScriptures } from "../src/scriptures.ts";
import { formatCitation, matchesTokens, tokenizeQuery } from "../src/utils.ts";
import {
  buildUrlSearch,
  isUrlStateHash,
  readUrlState,
} from "../src/lib/urlState.ts";
import { getTraditionBySlug, traditionProfiles } from "../src/traditions.ts";

describe("Catalog & Doctrine integrity", () => {
  it("aligns all 13 study areas with catalog doctrines", () => {
    assert.equal(areas.length, 13);
    assert.deepEqual([...areas].sort(), [...doctrineKeys].sort());
    for (const area of areas) {
      assert.ok(doctrines[area], `Missing doctrine metadata for ${area}`);
      assert.ok(fields[area], `Missing field label for ${area}`);
      const count = entries.filter((e) => e.doctrine === area).length;
      assert.ok(
        count >= 6,
        `Doctrine ${area} has too few catalog quotes: ${count}`,
      );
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

  it("has 57 unique valid studies with HTTPS witness URLs", () => {
    assert.equal(studies.length, 57);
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
    for (const [sid, tax] of Object.entries(studyTaxonomies)) {
      assert.ok(studyIds.has(sid), `Invalid study ${sid} in taxonomy`);
      const posIds = new Set(tax.positions.map((p) => p.id));
      for (const [trad, posId] of Object.entries(tax.mapping)) {
        assert.ok(
          posIds.has(posId),
          `Invalid position ${posId} for ${trad} in ${sid}`,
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
