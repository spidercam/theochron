import { displayYear, sourceLink, type Entry } from "./catalog";

export function formatCitation(entry: Entry): string {
  return `“${entry.quote}” — ${entry.author}, ${entry.title}, ${entry.section} (${displayYear(entry)}). ${sourceLink(entry)}`;
}

export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}
