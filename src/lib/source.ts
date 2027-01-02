import type { Tradition } from "../content/outline";
import type { Entry } from "../content/excerpts";
import type { Work } from "../content/works";
export function traditionClass(name: Tradition) {
  return name.toLowerCase().replaceAll(" ", "-");
}

export function domId(entryId: string) {
  return (
    "quote-" +
    entryId
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export function sourceLink(entry: Pick<Entry, "tradition" | "url" | "quote">) {
  if (entry.tradition !== "Early Church") return entry.url;
  const start = entry.quote.replace(/^… /, "").split(" ").slice(0, 7).join(" ");
  return entry.url + "#:~:text=" + encodeURIComponent(start);
}
export function displayYear(work: Pick<Work, "year" | "approximate">) {
  return work.approximate ? `c. ${work.year}` : String(work.year);
}

export function canonicalWorkTitle(title: string): string {
  return title.split(" · ")[0].trim();
}
