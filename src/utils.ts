import { displayYear, doctrines, sourceLink, type Entry } from "./catalog";

export type CitationFormat =
  "plain" | "sbl" | "chicago" | "bibtex" | "markdown";

export const citationFormatLabels: Record<CitationFormat, string> = {
  plain: "Plain text",
  sbl: "SBL",
  chicago: "Chicago",
  bibtex: "BibTeX",
  markdown: "Markdown",
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatCitation(
  entry: Entry,
  format: CitationFormat = "plain",
): string {
  const year = displayYear(entry);
  const url = sourceLink(entry);
  switch (format) {
    case "sbl":
      return `${entry.author}, ${entry.title}, ${entry.section} (${year}), ${url}.`;
    case "chicago":
      return `${entry.author}. ${entry.title}, ${entry.section}. ${year}. ${url}.`;
    case "bibtex": {
      const key = slugify(
        `${entry.author.split(" ").pop() ?? "source"}${entry.year}${entry.section}`,
      );
      return [
        `@misc{${key},`,
        `  author = {${entry.author}},`,
        `  title = {${entry.title}},`,
        `  note = {${entry.section}},`,
        `  year = {${entry.year}},`,
        `  howpublished = {\\url{${url}}}`,
        `}`,
      ].join("\n");
    }
    case "markdown":
      return `> “${entry.quote}”\n>\n> — ${entry.author}, *${entry.title}*, ${entry.section} (${year}) · [Source](${url})`;
    case "plain":
    default:
      return `“${entry.quote}” — ${entry.author}, ${entry.title}, ${entry.section} (${year}). ${url}`;
  }
}

export function formatStudyCitation(
  opts: {
    source: string;
    date: string;
    url: string;
    quote?: string;
    paraphrase?: string;
  },
  format: CitationFormat = "plain",
): string {
  const text = opts.quote ? `“${opts.quote}”` : (opts.paraphrase ?? "");
  switch (format) {
    case "sbl":
      return `${opts.source} (${opts.date}), ${opts.url}.`;
    case "chicago":
      return `${opts.source}. ${opts.date}. ${opts.url}.`;
    case "bibtex": {
      const yearNum = opts.date.replace(/[^0-9]/g, "") || "0";
      const key = slugify(`${opts.source.slice(0, 18)}${yearNum}`);
      return [
        `@misc{${key},`,
        `  title = {${opts.source}},`,
        `  year = {${yearNum}},`,
        `  howpublished = {\\url{${opts.url}}}`,
        `}`,
      ].join("\n");
    }
    case "markdown":
      return text
        ? `> ${text}\n>\n> — ${opts.source} (${opts.date}) · [Source](${opts.url})`
        : `- ${opts.source} (${opts.date}) · [Source](${opts.url})`;
    case "plain":
    default:
      return text
        ? `${text} — ${opts.source} (${opts.date}). ${opts.url}`
        : `${opts.source} (${opts.date}). ${opts.url}`;
  }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

export function tokenizeQuery(raw: string): string[] {
  return raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

export function matchesTokens(
  haystack: string,
  tokens: readonly string[],
): boolean {
  if (!tokens.length) return true;
  const lower = haystack.toLowerCase();
  return tokens.every((tok) => lower.includes(tok));
}

export function matchesQuery(e: Entry, normalized: string) {
  const tokens = tokenizeQuery(normalized);
  if (!tokens.length) return true;
  return matchesTokens(
    [
      doctrines[e.doctrine].title,
      doctrines[e.doctrine].label,
      e.author,
      e.quote,
      e.title,
      e.section,
      e.topic,
      e.tradition,
      e.year,
      e.context ?? "",
    ].join(" "),
    tokens,
  );
}
