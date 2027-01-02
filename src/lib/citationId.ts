import type { Tradition } from "../content/outline";
import type { Citation } from "../studies";
import { slugify } from "../utils";

export function buildInlineWitnessId(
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
  if (citation.entryId) return citation.entryId;
  return buildInlineWitnessId(studyId, tradition, citation);
}
