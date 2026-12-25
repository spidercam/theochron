import {
  canonicalWorkTitle,
  displayYear,
  entriesById,
  getCanonicalWorks,
  sourceLink,
  traditions,
  type Entry,
  type Tradition,
} from "../catalog";
import {
  studies,
  type Area,
  type Citation,
  type Stance,
  type Study,
} from "../studies";
import { slugify } from "../utils";

export type WitnessRecord = {
  id: string;
  entryId?: string;
  catalogEntry?: Entry;
  author: string;
  sourceLabel: string;
  date: string;
  year: number;
  quote?: string;
  paraphrase?: string;
  url: string;
  standard: boolean;
  tradition: Tradition;
  stance: Stance;
  studyIds: string[];
  areas: Area[];
  workSlug?: string;
};

export type ResolvedSource = {
  id: string;
  isCatalogEntry: boolean;
  catalogEntry?: Entry;
  author: string;
  title: string;
  section?: string;
  date: string;
  year: number;
  quote?: string;
  paraphrase?: string;
  url: string;
  tradition: Tradition;
  standard: boolean;
  studyIds: string[];
  workSlug?: string;
};

function parseAuthorAndTitle(source: string): {
  author: string;
  title: string;
} {
  const dotIdx = source.indexOf(" · ");
  if (dotIdx !== -1) {
    return {
      author: source.slice(0, dotIdx).trim(),
      title: source.slice(dotIdx + 3).trim(),
    };
  }
  const commaIdx = source.indexOf(",");
  if (commaIdx > 0 && commaIdx < 48) {
    return {
      author: source.slice(0, commaIdx).trim(),
      title: source.slice(commaIdx + 1).trim(),
    };
  }
  return { author: source.trim(), title: source.trim() };
}

function buildInlineWitnessId(
  studyId: string,
  tradition: Tradition,
  citation: Pick<Citation, "year" | "source">,
): string {
  const tSlug = slugify(tradition);
  const sSlug = slugify(citation.source).slice(0, 48);
  return `w:${studyId}:${tSlug}:${citation.year}:${sSlug}`;
}

export function getCitationId(
  studyId: string,
  tradition: Tradition,
  citation: Citation,
): string {
  if (citation.entryId && entriesById.has(citation.entryId)) {
    return citation.entryId;
  }
  return buildInlineWitnessId(studyId, tradition, citation);
}

const canonicalWorkSlugs = (() => {
  const byTradition = new Map<Tradition, Map<string, string>>();
  const byTitle = new Map<string, string>();
  for (const w of getCanonicalWorks()) {
    const normTitle = canonicalWorkTitle(w.title).toLowerCase();
    let titles = byTradition.get(w.tradition);
    if (!titles) {
      titles = new Map();
      byTradition.set(w.tradition, titles);
    }
    titles.set(normTitle, w.slug);
    if (!byTitle.has(normTitle)) byTitle.set(normTitle, w.slug);
  }
  return { byTradition, byTitle };
})();

function matchWorkSlug(
  sourceLabel: string,
  tradition: Tradition,
  entry?: Entry,
): string | undefined {
  if (entry) {
    return slugify(`${canonicalWorkTitle(entry.title)}-${entry.tradition}`);
  }
  const lower = sourceLabel.toLowerCase();
  const titles = canonicalWorkSlugs.byTradition.get(tradition);
  for (const [title, slug] of titles ?? []) {
    if (title.length >= 6 && lower.includes(title)) {
      return slug;
    }
  }
  for (const [title, slug] of canonicalWorkSlugs.byTitle) {
    if (title.length >= 8 && lower.includes(title)) {
      return slug;
    }
  }
  return undefined;
}

const registry = (() => {
  const byId = new Map<string, WitnessRecord>();
  const studyMap = new Map<string, Study>(studies.map((s) => [s.id, s]));

  for (const study of studies) {
    for (const tradition of traditions) {
      const view = study.views[tradition];
      if (!view) continue;
      for (const citation of view.sources) {
        const entry = citation.entryId
          ? entriesById.get(citation.entryId)
          : undefined;
        let id = getCitationId(study.id, tradition, citation);
        const existing = byId.get(id);

        if (existing) {
          if (!existing.studyIds.includes(study.id)) {
            existing.studyIds.push(study.id);
          }
          if (!existing.areas.includes(study.area)) {
            existing.areas.push(study.area);
          }
          continue;
        }

        // Guard against any accidental collision on inline IDs
        let suffix = 2;
        while (!entry && byId.has(id)) {
          id = `${buildInlineWitnessId(study.id, tradition, citation)}-${suffix++}`;
        }

        const parsed = entry
          ? { author: entry.author, title: `${entry.title}, ${entry.section}` }
          : parseAuthorAndTitle(citation.source);

        byId.set(id, {
          id,
          entryId: entry?.id,
          catalogEntry: entry,
          author: parsed.author,
          sourceLabel: citation.source,
          date: citation.date,
          year: citation.year,
          quote: citation.quote,
          paraphrase: citation.paraphrase,
          url: citation.url,
          standard: Boolean(citation.standard),
          tradition,
          stance: citation.stance ?? view.stance,
          studyIds: [study.id],
          areas: [study.area],
          workSlug: matchWorkSlug(citation.source, tradition, entry),
        });
      }
    }
  }

  return { byId, studyMap };
})();

const witnessById: ReadonlyMap<string, WitnessRecord> = registry.byId;
export const allWitnessRecords: readonly WitnessRecord[] = Array.from(
  registry.byId.values(),
);

export function resolveSourceById(id: string): ResolvedSource | undefined {
  const entry = entriesById.get(id);
  const witness = witnessById.get(id);
  if (entry) {
    return {
      id: entry.id,
      isCatalogEntry: true,
      catalogEntry: entry,
      author: entry.author,
      title: entry.title,
      section: entry.section,
      date: displayYear(entry),
      year: entry.year,
      quote: entry.quote,
      url: sourceLink(entry),
      tradition: entry.tradition,
      standard: Boolean(witness?.standard),
      studyIds: witness?.studyIds ?? [],
      workSlug: slugify(
        `${canonicalWorkTitle(entry.title)}-${entry.tradition}`,
      ),
    };
  }
  if (witness) {
    const parsed = parseAuthorAndTitle(witness.sourceLabel);
    return {
      id: witness.id,
      isCatalogEntry: false,
      author: parsed.author,
      title: parsed.title,
      date: witness.date,
      year: witness.year,
      quote: witness.quote,
      paraphrase: witness.paraphrase,
      url: witness.url,
      tradition: witness.tradition,
      standard: witness.standard,
      studyIds: witness.studyIds,
      workSlug: witness.workSlug,
    };
  }
  return undefined;
}

export function studiesForSource(id: string): Study[] {
  const witness = witnessById.get(id);
  if (!witness) return [];
  return witness.studyIds
    .map((sid) => registry.studyMap.get(sid))
    .filter((s): s is Study => Boolean(s));
}
