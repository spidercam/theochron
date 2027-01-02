export type SearchStudyItem = {
  id: string;
  area: string;
  areaLabel: string;
  group: string;
  title: string;
  claim: string;
  history: string;
  traditions: string[];
  url: string;
};

export type SearchQuoteItem = {
  id: string;
  doctrine: string;
  doctrineLabel: string;
  author: string;
  title: string;
  section: string;
  year: string;
  yearNum: number;
  tradition: string;
  topic: string;
  quote: string;
  context?: string;
};

export type SearchGlossaryItem = {
  id: string;
  term: string;
  original?: string;
  area: string;
  definition: string;
  studies: string[];
  url: string;
};

export type SearchScriptureItem = {
  ref: string;
  book: string;
  testament: "Old Testament" | "New Testament";
  studyIds: string[];
  notes: string;
};

export type SearchTheologianItem = {
  slug: string;
  name: string;
  tradition: string;
  yearRange: string;
  bio: string;
  reading: string;
  excerptCount: number;
  url: string;
};

export type SearchControversyItem = {
  id: string;
  title: string;
  date: string;
  period: string;
  context: string;
  studyIds: string[];
  url: string;
};

export type SearchTraditionItem = {
  slug: string;
  name: string;
  era: string;
  summary: string;
  url: string;
};

export type SearchWorkItem = {
  slug: string;
  title: string;
  author: string;
  tradition: string;
  year: string;
  yearNum: number;
  excerptCount: number;
  url: string;
};

export type SearchCouncilItem = {
  id: string;
  title: string;
  author: string;
  date: string;
  yearNum: number;
  tradition: string;
  excerpt: string;
  url: string;
};

export type SearchCurriculumItem = {
  id: string;
  kind: "course" | "story";
  title: string;
  subtitle: string;
  description: string;
  url: string;
};

export type SearchIndexPayload = {
  vocabulary?: [string, number[]][];
  studies: SearchStudyItem[];
  quotations: SearchQuoteItem[];
  glossary: SearchGlossaryItem[];
  scriptures: SearchScriptureItem[];
  theologians?: SearchTheologianItem[];
  controversies?: SearchControversyItem[];
  traditions?: SearchTraditionItem[];
  works?: SearchWorkItem[];
  councils?: SearchCouncilItem[];
  curriculum?: SearchCurriculumItem[];
};

export type SearchCategory =
  | "all"
  | "studies"
  | "quotations"
  | "theologians"
  | "controversies"
  | "glossary"
  | "scripture";

export type SearchEra = "all" | "early" | "medieval" | "reformation" | "modern";

export type SearchFilters = {
  category?: SearchCategory;
  tradition?: string;
  era?: SearchEra;
  savedOnly?: boolean;
  savedStudyIds?: ReadonlySet<string>;
  savedQuoteIds?: ReadonlySet<string>;
};

export type ParsedQuery = {
  raw: string;
  normalized: string;
  phrases: string[];
  tokens: string[];
  expandedTerms: string[];
  scriptureNormalized: string | null;
};

const SYNONYM_GROUPS: readonly (readonly string[])[] = [
  [
    "lord's supper",
    "lords supper",
    "eucharist",
    "communion",
    "real presence",
    "transubstantiation",
    "consubstantiation",
    "sacramental union",
    "memorial",
    "mass",
  ],
  [
    "justification",
    "sola fide",
    "faith alone",
    "imputation",
    "righteousness",
    "forensic",
    "theosis",
    "deification",
  ],
  [
    "baptism",
    "paedobaptism",
    "infant baptism",
    "credobaptism",
    "believer's baptism",
    "believers baptism",
    "christening",
  ],
  [
    "trinity",
    "triune",
    "homoousios",
    "ousia",
    "hypostasis",
    "nicene",
    "filioque",
  ],
  [
    "scripture",
    "bible",
    "sola scriptura",
    "inerrancy",
    "inspiration",
    "canon",
    "apocrypha",
    "deuterocanonical",
    "tradition",
    "magisterium",
  ],
  [
    "predestination",
    "election",
    "decrees",
    "sovereignty",
    "monergism",
    "synergism",
    "regeneration",
    "free will",
    "arminian",
    "calvinism",
  ],
  [
    "atonement",
    "redemption",
    "penal substitution",
    "christus victor",
    "satisfaction",
    "limited atonement",
    "definite atonement",
    "extent",
  ],
  [
    "end times",
    "eschatology",
    "millennium",
    "amillennialism",
    "premillennialism",
    "postmillennialism",
    "rapture",
    "parousia",
    "second coming",
    "purgatory",
    "intermediate state",
    "hell",
    "judgment",
  ],
  [
    "church",
    "ecclesiology",
    "episcopacy",
    "episcopal",
    "presbyterian",
    "congregational",
    "polity",
    "bishops",
    "elders",
    "marks",
  ],
  [
    "holy spirit",
    "pneumatology",
    "gifts",
    "charisms",
    "cessationism",
    "continuationism",
    "tongues",
    "pentecostal",
    "indwelling",
    "spirit baptism",
  ],
  [
    "christology",
    "incarnation",
    "hypostatic union",
    "chalcedon",
    "kenosis",
    "impeccability",
    "munus triplex",
    "two natures",
  ],
  [
    "sin",
    "hamartiology",
    "depravity",
    "total depravity",
    "original sin",
    "ancestral sin",
    "fall",
    "adam",
    "concupiscence",
  ],
  [
    "perseverance",
    "eternal security",
    "apostasy",
    "once saved always saved",
    "assurance",
  ],
  [
    "creation",
    "ex nihilo",
    "providence",
    "cosmological",
    "natural theology",
    "general revelation",
  ],
  ["war", "just war", "jus in bello", "pacifism", "nonresistance", "ethics"],
];

const BOOK_ABBREVS: Record<string, string> = {
  // Old Testament (full names + standard abbreviations)
  genesis: "Genesis",
  gen: "Genesis",
  ge: "Genesis",
  gn: "Genesis",
  exodus: "Exodus",
  ex: "Exodus",
  exod: "Exodus",
  leviticus: "Leviticus",
  lev: "Leviticus",
  lv: "Leviticus",
  numbers: "Numbers",
  num: "Numbers",
  nm: "Numbers",
  deuteronomy: "Deuteronomy",
  deut: "Deuteronomy",
  dt: "Deuteronomy",
  joshua: "Joshua",
  josh: "Joshua",
  jos: "Joshua",
  judges: "Judges",
  judg: "Judges",
  jdg: "Judges",
  ruth: "Ruth",
  ru: "Ruth",
  rth: "Ruth",
  "1 samuel": "1 Samuel",
  "1 sam": "1 Samuel",
  "1sam": "1 Samuel",
  "1 sa": "1 Samuel",
  "2 samuel": "2 Samuel",
  "2 sam": "2 Samuel",
  "2sam": "2 Samuel",
  "2 sa": "2 Samuel",
  "1 kings": "1 Kings",
  "1 kgs": "1 Kings",
  "1kgs": "1 Kings",
  "1 ki": "1 Kings",
  "2 kings": "2 Kings",
  "2 kgs": "2 Kings",
  "2kgs": "2 Kings",
  "2 ki": "2 Kings",
  "1 chronicles": "1 Chronicles",
  "1 chr": "1 Chronicles",
  "1chr": "1 Chronicles",
  "1 chron": "1 Chronicles",
  "2 chronicles": "2 Chronicles",
  "2 chr": "2 Chronicles",
  "2chr": "2 Chronicles",
  "2 chron": "2 Chronicles",
  ezra: "Ezra",
  ezr: "Ezra",
  nehemiah: "Nehemiah",
  neh: "Nehemiah",
  esther: "Esther",
  est: "Esther",
  esth: "Esther",
  job: "Job",
  jb: "Job",
  psalm: "Psalm",
  psalms: "Psalm",
  ps: "Psalm",
  psa: "Psalm",
  proverbs: "Proverbs",
  prov: "Proverbs",
  pr: "Proverbs",
  prv: "Proverbs",
  ecclesiastes: "Ecclesiastes",
  eccl: "Ecclesiastes",
  ecc: "Ecclesiastes",
  qoh: "Ecclesiastes",
  "song of solomon": "Song of Solomon",
  "song of songs": "Song of Solomon",
  song: "Song of Solomon",
  sng: "Song of Solomon",
  sos: "Song of Solomon",
  isaiah: "Isaiah",
  isa: "Isaiah",
  is: "Isaiah",
  jeremiah: "Jeremiah",
  jer: "Jeremiah",
  lamentations: "Lamentations",
  lam: "Lamentations",
  ezekiel: "Ezekiel",
  ezek: "Ezekiel",
  ezk: "Ezekiel",
  daniel: "Daniel",
  dan: "Daniel",
  dn: "Daniel",
  hosea: "Hosea",
  hos: "Hosea",
  joel: "Joel",
  jl: "Joel",
  amos: "Amos",
  am: "Amos",
  obadiah: "Obadiah",
  obad: "Obadiah",
  ob: "Obadiah",
  jonah: "Jonah",
  jon: "Jonah",
  micah: "Micah",
  mic: "Micah",
  nahum: "Nahum",
  nah: "Nahum",
  na: "Nahum",
  habakkuk: "Habakkuk",
  hab: "Habakkuk",
  zephaniah: "Zephaniah",
  zeph: "Zephaniah",
  zep: "Zephaniah",
  haggai: "Haggai",
  hag: "Haggai",
  zechariah: "Zechariah",
  zech: "Zechariah",
  zec: "Zechariah",
  malachi: "Malachi",
  mal: "Malachi",

  // New Testament (full names + standard abbreviations)
  matthew: "Matthew",
  matt: "Matthew",
  mt: "Matthew",
  mark: "Mark",
  mk: "Mark",
  mrk: "Mark",
  luke: "Luke",
  lk: "Luke",
  luk: "Luke",
  john: "John",
  jn: "John",
  joh: "John",
  acts: "Acts",
  act: "Acts",
  ac: "Acts",
  romans: "Romans",
  rom: "Romans",
  ro: "Romans",
  rm: "Romans",
  "1 corinthians": "1 Corinthians",
  "1 cor": "1 Corinthians",
  "1cor": "1 Corinthians",
  "1co": "1 Corinthians",
  "2 corinthians": "2 Corinthians",
  "2 cor": "2 Corinthians",
  "2cor": "2 Corinthians",
  "2co": "2 Corinthians",
  galatians: "Galatians",
  gal: "Galatians",
  ephesians: "Ephesians",
  eph: "Ephesians",
  philippians: "Philippians",
  phil: "Philippians",
  php: "Philippians",
  colossians: "Colossians",
  col: "Colossians",
  "1 thessalonians": "1 Thessalonians",
  "1 thess": "1 Thessalonians",
  "1thess": "1 Thessalonians",
  "1 th": "1 Thessalonians",
  "1th": "1 Thessalonians",
  "2 thessalonians": "2 Thessalonians",
  "2 thess": "2 Thessalonians",
  "2thess": "2 Thessalonians",
  "2 th": "2 Thessalonians",
  "2th": "2 Thessalonians",
  "1 timothy": "1 Timothy",
  "1 tim": "1 Timothy",
  "1tim": "1 Timothy",
  "1ti": "1 Timothy",
  "2 timothy": "2 Timothy",
  "2 tim": "2 Timothy",
  "2tim": "2 Timothy",
  "2ti": "2 Timothy",
  titus: "Titus",
  tit: "Titus",
  philemon: "Philemon",
  phlm: "Philemon",
  phm: "Philemon",
  hebrews: "Hebrews",
  heb: "Hebrews",
  james: "James",
  jas: "James",
  jam: "James",
  "1 peter": "1 Peter",
  "1 pet": "1 Peter",
  "1pet": "1 Peter",
  "1pe": "1 Peter",
  "2 peter": "2 Peter",
  "2 pet": "2 Peter",
  "2pet": "2 Peter",
  "2pe": "2 Peter",
  "1 john": "1 John",
  "1 jn": "1 John",
  "1jn": "1 John",
  "1 joh": "1 John",
  "2 john": "2 John",
  "2 jn": "2 John",
  "2jn": "2 John",
  "2 joh": "2 John",
  "3 john": "3 John",
  "3 jn": "3 John",
  "3jn": "3 John",
  "3 joh": "3 John",
  jude: "Jude",
  jud: "Jude",
  revelation: "Revelation",
  revelations: "Revelation",
  rev: "Revelation",
  re: "Revelation",
};

export function normalizeScriptureQuery(raw: string): string | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, " ");
  const m = cleaned.match(
    /^([1-3]?\s?[a-z]+(?:\s+of\s+[a-z]+)?)\s+(\d+(?::\d+(?:[-–]\d+)?)?)$/,
  );
  if (!m) return null;
  const bookKey = m[1].trim();
  const refPart = m[2];
  const fullBook = BOOK_ABBREVS[bookKey];
  if (!fullBook) return null;
  return `${fullBook} ${refPart}`;
}

function expandSynonyms(
  normalizedQuery: string,
  tokens: readonly string[],
): string[] {
  const expanded = new Set<string>();
  for (const group of SYNONYM_GROUPS) {
    const matched = group.some(
      (term) =>
        normalizedQuery.includes(term) ||
        tokens.some((tok) => tok.length >= 4 && term === tok),
    );
    if (matched) {
      for (const term of group) {
        if (!normalizedQuery.includes(term)) expanded.add(term);
      }
    }
  }
  return Array.from(expanded);
}

export function parseSearchQuery(raw: string): ParsedQuery {
  const trimmed = raw.trim();
  const phrases: string[] = [];
  const withoutPhrases = trimmed.replace(/"([^"]+)"/g, (_, inner: string) => {
    const p = inner.trim().toLowerCase();
    if (p) phrases.push(p);
    return " ";
  });
  const tokens = withoutPhrases
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ""))
    .filter(Boolean);
  const normalized = trimmed.toLowerCase().replace(/"/g, "");
  const scriptureNormalized = normalizeScriptureQuery(trimmed);
  const expandedTerms = expandSynonyms(normalized, tokens);
  return {
    raw: trimmed,
    normalized,
    phrases,
    tokens,
    expandedTerms,
    scriptureNormalized,
  };
}

let dpPrev = new Uint16Array(64);
let dpCurr = new Uint16Array(64);

function editDistanceWithin(a: string, b: string, maxDist: number): boolean {
  if (Math.abs(a.length - b.length) > maxDist) return false;
  if (a === b) return true;
  const lenA = a.length;
  const lenB = b.length;
  if (lenB + 1 > dpPrev.length) {
    const nextSize = Math.max(lenB + 1, dpPrev.length * 2);
    dpPrev = new Uint16Array(nextSize);
    dpCurr = new Uint16Array(nextSize);
  }
  let prev = dpPrev;
  let curr = dpCurr;
  for (let j = 0; j <= lenB; j++) prev[j] = j;

  for (let i = 1; i <= lenA; i++) {
    curr[0] = i;
    let rowMin = i;
    for (let j = 1; j <= lenB; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return false;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[lenB] <= maxDist;
}

type Field = { pLower: string; sLower: string };
type Vocabulary = Map<string, [string, number[]][]>;

// The dialog reuses one immutable JSON payload across keystrokes.
const prepared = new WeakMap<
  SearchIndexPayload,
  ReturnType<typeof prepareSearch>
>();

function searchFields(index: SearchIndexPayload) {
  const fields = new Map<object, Field>();
  function add(item: object, primary: string, secondary: string) {
    fields.set(item, {
      pLower: primary.toLowerCase(),
      sLower: secondary.toLowerCase(),
    });
  }
  for (const s of index.studies)
    add(s, `${s.title} ${s.areaLabel} ${s.group}`, `${s.claim} ${s.history}`);
  for (const g of index.glossary)
    add(g, `${g.term} ${g.original ?? ""}`, g.definition);
  for (const sc of index.scriptures) add(sc, `${sc.ref} ${sc.book}`, sc.notes);
  for (const e of index.quotations)
    add(
      e,
      `${e.author} ${e.title} ${e.topic} ${e.doctrineLabel} ${e.tradition}`,
      `${e.quote} ${e.section} ${e.year} ${e.context ?? ""}`,
    );
  for (const t of index.theologians ?? [])
    add(t, `${t.name} ${t.tradition} ${t.reading}`, `${t.bio} ${t.yearRange}`);
  for (const c of index.controversies ?? [])
    add(c, `${c.title} ${c.period} ${c.date}`, c.context);
  for (const tr of index.traditions ?? [])
    add(tr, `${tr.name} ${tr.era}`, tr.summary);
  for (const w of index.works ?? [])
    add(w, `${w.title} ${w.author}`, `${w.tradition} ${w.year}`);
  for (const co of index.councils ?? [])
    add(
      co,
      `${co.title} ${co.author} ${co.date}`,
      `${co.tradition} ${co.excerpt}`,
    );
  for (const cu of index.curriculum ?? [])
    add(cu, `${cu.title} ${cu.subtitle}`, cu.description);

  return fields;
}

// Even and odd positions identify the primary and secondary text of each row.
// Keep this order shared between the static export and the browser.
function fieldTexts(index: SearchIndexPayload) {
  const fields = searchFields(index);
  const texts = Array.from(fields.values()).flatMap((f) => [
    f.pLower,
    f.sLower,
  ]);
  return { fields, texts };
}

function prepareSearch(index: SearchIndexPayload) {
  const { fields, texts } = fieldTexts(index);
  let vocabulary: Vocabulary | undefined;
  function fuzzyFields(token: string) {
    const hits = new Set<string>();
    if (token.length < 4) return hits;
    vocabulary ??= bucketVocabulary(index.vocabulary ?? wordPositions(texts));
    const candidates = vocabulary.get(token[0]);
    if (!candidates) return hits;
    const maxDist = token.length >= 7 ? 2 : 1;
    for (const [word, positions] of candidates) {
      if (editDistanceWithin(token, word, maxDist)) {
        for (const position of positions) hits.add(texts[position]);
      }
    }
    return hits;
  }
  return { fields, fuzzyFields };
}

export function buildSearchVocabulary(index: SearchIndexPayload) {
  return wordPositions(fieldTexts(index).texts);
}

function wordPositions(texts: string[]) {
  const occurrences = new Map<string, number[]>();
  texts.forEach((text, position) => {
    for (const word of new Set(text.match(/[a-z0-9]{4,}/g) ?? [])) {
      const positions = occurrences.get(word);
      if (positions) positions.push(position);
      else occurrences.set(word, [position]);
    }
  });
  return [...occurrences];
}

function bucketVocabulary(occurrences: [string, number[]][]): Vocabulary {
  // Preserve the fuzzy matcher's first-or-second character rule.
  const vocabulary: Vocabulary = new Map();
  for (const entry of occurrences) {
    const [word] = entry;
    for (const key of new Set([word[0], word[1]])) {
      const bucket = vocabulary.get(key);
      if (bucket) bucket.push(entry);
      else vocabulary.set(key, [entry]);
    }
  }
  return vocabulary;
}

function scoreField(
  { pLower, sLower }: Field,
  parsed: ParsedQuery,
  fuzzy: Set<string>[],
): number {
  // Exact phrases must appear in combined text
  for (const phrase of parsed.phrases) {
    if (!`${pLower} ${sLower}`.includes(phrase)) return 0;
  }

  let score = 0;

  if (parsed.normalized && pLower === parsed.normalized) {
    score += 140;
  } else if (parsed.normalized && pLower.startsWith(parsed.normalized)) {
    score += 90;
  } else if (parsed.normalized && pLower.includes(parsed.normalized)) {
    score += 65;
  }

  for (const phrase of parsed.phrases) {
    if (pLower.includes(phrase)) score += 80;
    else if (sLower.includes(phrase)) score += 45;
  }

  if (parsed.scriptureNormalized) {
    const normSc = parsed.scriptureNormalized.toLowerCase();
    if (pLower.includes(normSc)) score += 130;
    else if (sLower.includes(normSc)) score += 60;
  }

  let matchedDirectTokens = 0;

  for (const [i, tok] of parsed.tokens.entries()) {
    if (pLower.includes(tok)) {
      matchedDirectTokens++;
      score += 35;
    } else if (sLower.includes(tok)) {
      matchedDirectTokens++;
      score += 16;
    } else if (fuzzy[i].has(pLower)) {
      matchedDirectTokens++;
      score += 14;
    } else if (fuzzy[i].has(sLower)) {
      matchedDirectTokens++;
      score += 8;
    }
  }

  // Synonym boost (can also rescue a query when user used an alternate theological term)
  let synonymHits = 0;
  for (const syn of parsed.expandedTerms) {
    if (pLower.includes(syn)) {
      synonymHits++;
      score += 24;
    } else if (sLower.includes(syn)) {
      synonymHits++;
      score += 10;
    }
  }

  if (
    parsed.tokens.length > 0 &&
    matchedDirectTokens === 0 &&
    synonymHits === 0
  ) {
    if (!parsed.scriptureNormalized || score === 0) return 0;
  }
  if (
    parsed.tokens.length > 1 &&
    matchedDirectTokens < parsed.tokens.length &&
    synonymHits === 0 &&
    !parsed.scriptureNormalized
  ) {
    return 0;
  }

  return score;
}

function matchesEra(year: number, era: SearchEra): boolean {
  switch (era) {
    case "early":
      return year <= 500;
    case "medieval":
      return year > 500 && year <= 1500;
    case "reformation":
      return year > 1500 && year <= 1700;
    case "modern":
      return year > 1700;
    case "all":
    default:
      return true;
  }
}

function matchesPeriodEra(period: string, era: SearchEra): boolean {
  if (era === "all") return true;
  const p = period.toLowerCase();
  if (era === "early") return p.includes("early");
  if (era === "medieval") return p.includes("medieval");
  if (era === "reformation") return p.includes("reformation");
  if (era === "modern") return p.includes("modern");
  return true;
}

export type SearchResults = {
  studies: SearchStudyItem[];
  glossary: SearchGlossaryItem[];
  scriptures: SearchScriptureItem[];
  quotations: SearchQuoteItem[];
  theologians: SearchTheologianItem[];
  controversies: SearchControversyItem[];
  traditions: SearchTraditionItem[];
  works: SearchWorkItem[];
  councils: SearchCouncilItem[];
  curriculum: SearchCurriculumItem[];
  usedSynonyms: string[];
  normalizedScripture: string | null;
};

export function runIntelligentSearch(
  index: SearchIndexPayload,
  rawQuery: string,
  filters: SearchFilters = {},
): SearchResults {
  const parsed = parseSearchQuery(rawQuery);
  const category = filters.category ?? "all";
  const tradition =
    filters.tradition && filters.tradition !== "all" ? filters.tradition : null;
  const era = filters.era ?? "all";
  const savedOnly = Boolean(filters.savedOnly);
  const hasQuery =
    parsed.tokens.length > 0 ||
    parsed.phrases.length > 0 ||
    Boolean(parsed.scriptureNormalized);

  let cache = hasQuery ? prepared.get(index) : undefined;
  if (!cache && hasQuery) {
    cache = prepareSearch(index);
    prepared.set(index, cache);
  }
  const fuzzy = cache ? parsed.tokens.map(cache.fuzzyFields) : [];
  function score(item: object) {
    const field = cache?.fields.get(item);
    return field ? scoreField(field, parsed, fuzzy) : 1;
  }

  const studyHits =
    category === "all" || category === "studies"
      ? index.studies
          .filter((s) => {
            if (savedOnly && !filters.savedStudyIds?.has(s.id)) return false;
            if (tradition && !s.traditions.includes(tradition)) return false;
            return true;
          })
          .map((s) => ({
            item: s,
            score: score(s),
          }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, hasQuery ? 10 : 5)
          .map((r) => r.item)
      : [];

  const glossaryHits =
    category === "all" || category === "glossary"
      ? savedOnly
        ? []
        : !hasQuery
          ? category === "glossary"
            ? index.glossary.slice(0, 8)
            : []
          : index.glossary
              .map((g) => ({
                item: g,
                score: score(g),
              }))
              .filter((r) => r.score > 0)
              .sort((a, b) => b.score - a.score)
              .slice(0, 6)
              .map((r) => r.item)
      : [];

  const scriptureHits =
    category === "all" || category === "scripture"
      ? savedOnly
        ? []
        : !hasQuery
          ? category === "scripture"
            ? [...index.scriptures]
                .sort((a, b) => b.studyIds.length - a.studyIds.length)
                .slice(0, 8)
            : []
          : index.scriptures
              .map((sc) => ({
                item: sc,
                score: score(sc),
              }))
              .filter((r) => r.score > 0)
              .sort((a, b) => b.score - a.score)
              .slice(0, 6)
              .map((r) => r.item)
      : [];

  const quoteHits =
    category === "all" || category === "quotations"
      ? index.quotations
          .filter((e) => {
            if (savedOnly && !filters.savedQuoteIds?.has(e.id)) return false;
            if (tradition && e.tradition !== tradition) return false;
            if (!matchesEra(e.yearNum, era)) return false;
            return true;
          })
          .map((e) => ({
            item: e,
            score: score(e),
          }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, hasQuery ? 20 : 8)
          .map((r) => r.item)
      : [];

  const theologiansPool = index.theologians ?? [];
  const theologianHits =
    category === "all" || category === "theologians"
      ? savedOnly
        ? []
        : !hasQuery
          ? category === "theologians"
            ? theologiansPool
                .filter((t) => !tradition || t.tradition === tradition)
                .slice()
                .sort((a, b) => b.excerptCount - a.excerptCount)
                .slice(0, 8)
            : []
          : theologiansPool
              .filter((t) => !tradition || t.tradition === tradition)
              .map((t) => ({ item: t, score: score(t) }))
              .filter((r) => r.score > 0)
              .sort((a, b) => b.score - a.score)
              .slice(0, 6)
              .map((r) => r.item)
      : [];

  const controversiesPool = index.controversies ?? [];
  const controversyHits =
    category === "all" || category === "controversies"
      ? savedOnly
        ? []
        : !hasQuery
          ? category === "controversies"
            ? controversiesPool
                .filter((c) => matchesPeriodEra(c.period, era))
                .slice(0, 8)
            : []
          : controversiesPool
              .filter((c) => matchesPeriodEra(c.period, era))
              .map((c) => ({ item: c, score: score(c) }))
              .filter((r) => r.score > 0)
              .sort((a, b) => b.score - a.score)
              .slice(0, 6)
              .map((r) => r.item)
      : [];

  const traditionHits =
    category === "all" && hasQuery && !savedOnly
      ? (index.traditions ?? [])
          .filter((tr) => !tradition || tr.name === tradition)
          .map((tr) => ({ item: tr, score: score(tr) }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 4)
          .map((r) => r.item)
      : [];

  const workHits =
    category === "all" && hasQuery && !savedOnly
      ? (index.works ?? [])
          .filter((w) => {
            if (tradition && w.tradition !== tradition) return false;
            if (!matchesEra(w.yearNum, era)) return false;
            return true;
          })
          .map((w) => ({ item: w, score: score(w) }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 5)
          .map((r) => r.item)
      : [];

  const councilHits =
    (category === "all" || category === "controversies") &&
    hasQuery &&
    !savedOnly
      ? (index.councils ?? [])
          .filter((co) => {
            if (tradition && co.tradition !== tradition) return false;
            if (!matchesEra(co.yearNum, era)) return false;
            return true;
          })
          .map((co) => ({ item: co, score: score(co) }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 4)
          .map((r) => r.item)
      : [];

  const curriculumHits =
    category === "all" && hasQuery && !savedOnly
      ? (index.curriculum ?? [])
          .map((cu) => ({ item: cu, score: score(cu) }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 4)
          .map((r) => r.item)
      : [];

  return {
    studies: studyHits,
    glossary: glossaryHits,
    scriptures: scriptureHits,
    quotations: quoteHits,
    theologians: theologianHits,
    controversies: controversyHits,
    traditions: traditionHits,
    works: workHits,
    councils: councilHits,
    curriculum: curriculumHits,
    usedSynonyms: parsed.expandedTerms.slice(0, 4),
    normalizedScripture: parsed.scriptureNormalized,
  };
}
