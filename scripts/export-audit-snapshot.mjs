import { readFileSync } from "node:fs";
import { entries, traditions } from "../src/catalog.ts";
import { glossaryTerms } from "../src/content/glossary.ts";
import { languageTerms } from "../src/content/languageTerms.ts";
import { readingStudies } from "../src/content/readingStudies.ts";
import { works } from "../src/content/works.ts";
import { signature } from "../src/lib/signature.ts";
import { studyTaxonomies } from "../src/positions.ts";
import { studyScriptures } from "../src/scriptures.ts";
import { areas, studies, witnesses } from "../src/studies.ts";

const mode = process.argv[2] ?? "snapshot";

if (mode === "items") {
  const items = [
    ...entries,
    ...studies.flatMap((s) => witnesses(s).map((w) => w.source)),
  ]
    .filter((item) => item.quote)
    .map((item) => ({
      signature: signature(item),
      url: item.url.split("#")[0],
      quote: item.quote,
    }));
  process.stdout.write(`${JSON.stringify(items)}\n`);
  process.exit(0);
}

const audit = JSON.parse(readFileSync("src/lib/sourceAudit.json", "utf8"));
const readingStudyIds = new Set(readingStudies.map((r) => r.study));

const entryCounts = Object.fromEntries(traditions.map((t) => [t, 0]));
for (const e of entries) {
  entryCounts[e.tradition] = (entryCounts[e.tradition] ?? 0) + 1;
}

const langCounts = Object.fromEntries(areas.map((a) => [a, 0]));
for (const t of languageTerms) {
  langCounts[t.area] = (langCounts[t.area] ?? 0) + 1;
}

let matched = 0;
let review = 0;
let unavailable = 0;
for (const status of Object.values(audit)) {
  if (status === "matched") matched += 1;
  else if (status === "review") review += 1;
  else if (status === "unavailable") unavailable += 1;
}

const allQuoted = [
  ...entries.map((e) => ({
    kind: "entry",
    id: e.id,
    work: e.source,
    url: e.url,
    quote: e.quote,
    sig: signature(e),
  })),
  ...studies.flatMap((s) =>
    witnesses(s).map((w) => ({
      kind: "witness",
      id: `${s.id}:${w.name}`,
      work: w.source.source,
      url: w.source.url,
      quote: w.source.quote,
      sig: signature(w.source),
    })),
  ),
];

const unavailableItems = allQuoted
  .filter((item) => item.quote && audit[item.sig] === "unavailable")
  .map(({ kind, id, work, url }) => ({ kind, id, work, url }));

const snapshot = {
  total_areas: areas.length,
  total_traditions: traditions.length,
  total_entries: entries.length,
  total_works: Object.keys(works).length,
  total_glossary: glossaryTerms.length,
  total_language_terms: languageTerms.length,
  total_readings: readingStudies.length,
  entries_by_tradition: Object.entries(entryCounts).map(([name, count]) => ({
    name,
    count,
  })),
  language_terms_by_area: Object.entries(langCounts).map(([name, count]) => ({
    name,
    count,
  })),
  studies: studies.map((s) => {
    const ws = witnesses(s);
    const trads = [...new Set(ws.map((w) => w.name))];
    let quoteWitnesses = 0;
    let paraphraseWitnesses = 0;
    for (const w of ws) {
      if (w.source.quote) quoteWitnesses += 1;
      else paraphraseWitnesses += 1;
    }
    return {
      id: s.id,
      area: s.area,
      traditions: trads,
      mapped_traditions: Object.keys(studyTaxonomies[s.id]?.mapping ?? {})
        .length,
      scripture_count: studyScriptures[s.id]?.length ?? 0,
      quote_witnesses: quoteWitnesses,
      paraphrase_witnesses: paraphraseWitnesses,
      has_reading: readingStudyIds.has(s.id),
    };
  }),
  audit: {
    matched,
    review,
    unavailable,
    unavailable_items: unavailableItems,
  },
};

process.stdout.write(`${JSON.stringify(snapshot)}\n`);
