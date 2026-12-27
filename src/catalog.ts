import type { PortraitKey } from "./portraits";
import type { Tradition } from "./content/outline";
import { works } from "./content/works";
import { entries, type Entry } from "./content/excerpts";
export * from "./content/outline";
export { works } from "./content/works";
export { entries, type Entry } from "./content/excerpts";
export * from "./lib/source";
export const entriesById: ReadonlyMap<string, Entry> = new Map(
  entries.map((entry) => [entry.id, entry]),
);

export type AuthorityTier =
  | "ecumenical-creed"
  | "council"
  | "confession"
  | "catechism"
  | "patristic"
  | "theologian";

export function getAuthorityTier(
  workKey: string,
  title: string,
): AuthorityTier {
  const lower = `${workKey} ${title}`.toLowerCase();
  if (/nicene|chalcedon|creed/.test(lower) && !/dositheos/.test(lower)) {
    return "ecumenical-creed";
  }
  if (/trent|vatican|lateran|council/.test(lower)) {
    return "council";
  }
  if (
    /^(augsburg|london|smalcald|concord|westminster|jerusalem|dositheus|belgic|dort|nhbc|abstract|apology)/.test(
      workKey,
    ) ||
    /confession|articles|canons of dort|formula of concord|apology of the augsburg/.test(
      lower,
    )
  ) {
    return "confession";
  }
  if (workKey === "baptistMessage") return "confession";
  if (/catechism|^ccc|^wlc|^wsc|heidelberg|smallcreed|largecat/.test(lower)) {
    return "catechism";
  }
  const w = works[workKey as keyof typeof works];
  if (w && w.tradition === "Early Church") return "patristic";
  return "theologian";
}

export function isStandardWork(workKey: string, title: string): boolean {
  const tier = getAuthorityTier(workKey, title);
  return (
    tier === "ecumenical-creed" ||
    tier === "council" ||
    tier === "confession" ||
    tier === "catechism"
  );
}

export function canonicalWorkTitle(title: string): string {
  return title.split(" · ")[0].trim();
}

function makeSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type CanonicalWork = {
  slug: string;
  title: string;
  author: string;
  authorSlug: string;
  tradition: Tradition;
  tier: AuthorityTier;
  year: number;
  approximate?: boolean;
  url: string;
  context?: string;
  entries: Entry[];
};

export type AuthorDossier = {
  slug: string;
  name: string;
  tradition: Tradition;
  portrait?: PortraitKey;
  yearRange: string;
  entries: Entry[];
  works: string[];
};

export function getCanonicalWorks(): CanonicalWork[] {
  const byKey = new Map<string, CanonicalWork>();
  for (const e of entries) {
    const title = canonicalWorkTitle(e.title);
    const slug = makeSlug(`${title}-${e.tradition}`);
    const existing = byKey.get(slug);
    if (existing) {
      existing.entries.push(e);
      if (e.year < existing.year) existing.year = e.year;
      if (!existing.context && e.context) existing.context = e.context;
    } else {
      byKey.set(slug, {
        slug,
        title,
        author: e.author,
        authorSlug: makeSlug(e.author),
        tradition: e.tradition,
        tier: getAuthorityTier(e.work, e.title),
        year: e.year,
        approximate: e.approximate,
        url: e.url,
        context: e.context,
        entries: [e],
      });
    }
  }
  return [...byKey.values()].sort((a, b) => a.year - b.year);
}

export function getAuthorDossiers(): AuthorDossier[] {
  const bySlug = new Map<
    string,
    {
      name: string;
      tradition: Tradition;
      portrait?: PortraitKey;
      years: number[];
      entries: Entry[];
      works: Set<string>;
    }
  >();
  for (const e of entries) {
    const slug = makeSlug(e.author);
    const existing = bySlug.get(slug);
    const cTitle = canonicalWorkTitle(e.title);
    if (existing) {
      existing.entries.push(e);
      existing.years.push(e.year);
      existing.works.add(cTitle);
      if (!existing.portrait && e.portrait) existing.portrait = e.portrait;
    } else {
      bySlug.set(slug, {
        name: e.author,
        tradition: e.tradition,
        portrait: e.portrait,
        years: [e.year],
        entries: [e],
        works: new Set([cTitle]),
      });
    }
  }
  return [...bySlug.entries()]
    .map(([slug, v]) => {
      const min = Math.min(...v.years);
      const max = Math.max(...v.years);
      return {
        slug,
        name: v.name,
        tradition: v.tradition,
        portrait: v.portrait,
        yearRange: min === max ? String(min) : `${min}–${max}`,
        entries: v.entries.sort((a, b) => a.year - b.year),
        works: [...v.works],
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const MIN_INDEXED_SOURCE_EXCERPTS = 2;

export function isIndexedWork(work: { entries: readonly unknown[] }): boolean {
  return work.entries.length >= MIN_INDEXED_SOURCE_EXCERPTS;
}
