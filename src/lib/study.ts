import {
  entriesById,
  displayYear,
  sourceLink,
  isStandardWork,
  type Tradition,
  type Doctrine as Area,
} from "../catalog";
export type Stance = "For" | "Against" | "Neutral" | "None";
export type Citation = {
  entryId?: string;
  stance?: Stance;
  year: number;
  date: string;
  source: string;
  quote?: string;
  paraphrase?: string;
  standard?: boolean;
  url: string;
};
function cite(
  date: string,
  source: string,
  quote: string,
  url: string,
  stance?: Stance,
  standard = false,
  entryId?: string,
): Citation {
  return {
    entryId,
    stance,
    standard,
    date,
    year: parseInt(date.replace("c. ", "")),
    source,
    quote,
    url,
  };
}
type View = { stance: Stance; summary: string; sources: Citation[] };
function position(
  stance: Stance,
  summary: string,
  ...refs: [string | Citation, ...(string | Citation)[]]
): View {
  const sources = refs
    .map((ref) => {
      if (typeof ref !== "string") return ref;
      const e = entriesById.get(ref);
      if (!e) throw new Error("Missing source " + ref);
      return cite(
        displayYear(e),
        e.author + " · " + e.title + ", " + e.section,
        e.quote,
        sourceLink(e),
        undefined,
        isStandardWork(e.work, e.title),
        e.id,
      );
    })
    .sort((a, b) => a.year - b.year);
  return { stance, summary, sources };
}
const pro = position.bind(null, "For"),
  con = position.bind(null, "Against"),
  mixed = position.bind(null, "Neutral"),
  none = position.bind(null, "None");
type Views = Partial<Record<Tradition, View>>;
function views(
  early: View,
  lutheran: View,
  reformed: View,
  baptist: View,
  catholic: View,
  orthodox: View,
  extra?: Views,
): Views {
  return {
    "Early Church": early,
    Lutheran: lutheran,
    Reformed: reformed,
    ...(extra?.Anglican ? { Anglican: extra.Anglican } : {}),
    ...(extra?.Anabaptist ? { Anabaptist: extra.Anabaptist } : {}),
    Baptist: baptist,
    ...(extra?.Wesleyan ? { Wesleyan: extra.Wesleyan } : {}),
    ...(extra?.Pentecostal ? { Pentecostal: extra.Pentecostal } : {}),
    "Roman Catholic": catholic,
    "Eastern Orthodox": orthodox,
  };
}
export type Study = {
  area: Area;
  id: string;
  group: string;
  title: string;
  claim: string;
  reason: string;
  objection: string;
  history: string;
  views: Views;
};
function study(
  area: Area,
  id: string,
  group: string,
  title: string,
  claim: string,
  reason: string,
  objection: string,
  history: string,
  views: Views,
): Study {
  return { area, id, group, title, claim, reason, objection, history, views };
}

export { cite, pro, con, mixed, none, views, study };
