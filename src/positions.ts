import { studyTaxonomies } from "./content/positions";
export { studyTaxonomies };
import type { Tradition } from "./catalog";
import type { Study } from "./studies";

export type TaxonomyPosition = {
  id: string;
  label: string;
  summary: string;
};

export type WitnessAuthority =
  | "confessional"
  | "theologian"
  | "internal-debate"
  | "minority"
  | "limited-evidence";

const authorityLabels: Record<WitnessAuthority, string> = {
  confessional: "Confessional standard",
  theologian: "Individual theologians",
  "internal-debate": "Internal debate",
  minority: "Historical minority",
  "limited-evidence": "Limited formal witness",
};

export type StudyTaxonomy = {
  positions: readonly TaxonomyPosition[];
  mapping: Partial<Record<Tradition, string>>;
  authorityNotes?: Partial<
    Record<Tradition, { authority: WitnessAuthority; note?: string }>
  >;
};

export function classifyWitnessAuthority(
  study: Study,
  tradition: Tradition,
): { authority: WitnessAuthority; label: string; note?: string } {
  const override = studyTaxonomies[study.id]?.authorityNotes?.[tradition];
  if (override) {
    return {
      authority: override.authority,
      label: authorityLabels[override.authority],
      note: override.note,
    };
  }
  const view = study.views[tradition];
  if (!view || view.stance === "None") {
    return {
      authority: "limited-evidence",
      label: authorityLabels["limited-evidence"],
    };
  }
  const distinctStances = new Set(
    view.sources.map((s) => s.stance ?? view.stance),
  );
  if (distinctStances.size > 1) {
    return {
      authority: "internal-debate",
      label: authorityLabels["internal-debate"],
    };
  }
  if (view.sources.some((s) => s.standard)) {
    return {
      authority: "confessional",
      label: authorityLabels.confessional,
    };
  }
  return {
    authority: "theologian",
    label: authorityLabels.theologian,
  };
}

// Distinguish what the evidence establishes from the authority of its author.
export function witnessPosition(study: Study, tradition: Tradition) {
  const v = study.views[tradition];
  if (!v) return "No cited witness";
  const distinct = new Set(v.sources.map((s) => s.stance ?? v.stance));
  if (distinct.size > 1) return "Divided witnesses";
  if (v.stance === "None") return "Insufficient evidence";
  if (v.stance === "For") return "Affirms";
  if (v.stance === "Against") return "Denies";
  if (study.id === "inerrancy" && tradition === "Roman Catholic")
    return "Qualified affirmation";
  if (study.id === "episcopal" && tradition === "Wesleyan")
    return "Historical development";
  if (study.id === "fasting-prayer" && tradition === "Lutheran")
    return "Qualified affirmation";
  if (study.id === "pactum-salutis" && tradition === "Reformed")
    return "No explicit formulation";
  return "Alternative formulation";
}
