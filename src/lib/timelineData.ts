import type { Tradition } from "../catalog";
import type { Area } from "../studies";
import { allWitnessRecords } from "./witnesses";

export type HistoricalEraId =
  "patristic" | "medieval" | "reformation" | "post-reformation" | "modern";

export type HistoricalEra = {
  id: HistoricalEraId;
  label: string;
  span: string;
  minYear: number;
  maxYear: number;
};

export const HISTORICAL_ERAS: readonly HistoricalEra[] = [
  {
    id: "patristic",
    label: "Patristic & Ecumenical Councils",
    span: "95–500",
    minYear: 0,
    maxYear: 500,
  },
  {
    id: "medieval",
    label: "Medieval & Scholastic",
    span: "501–1500",
    minYear: 501,
    maxYear: 1500,
  },
  {
    id: "reformation",
    label: "Reformation & Confessional",
    span: "1501–1650",
    minYear: 1501,
    maxYear: 1650,
  },
  {
    id: "post-reformation",
    label: "Orthodoxy & Awakening",
    span: "1651–1800",
    minYear: 1651,
    maxYear: 1800,
  },
  {
    id: "modern",
    label: "Modern Era",
    span: "1801–Present",
    minYear: 1801,
    maxYear: 2100,
  },
];

export type TimelineEvent = {
  id: string;
  year: number;
  date: string;
  kind: "council" | "confession" | "witness";
  tradition: Tradition;
  title: string;
  author: string;
  excerpt: string;
  studyIds: string[];
  areas: Area[];
  url: string;
  sourceId?: string;
  standard?: boolean;
};

export const LANDMARK_COUNCILS: readonly TimelineEvent[] = [
  {
    id: "council-nicaea-325",
    year: 325,
    date: "325",
    kind: "council",
    tradition: "Early Church",
    title: "First Council of Nicaea",
    author: "First Ecumenical Council",
    excerpt:
      "Confessed the Son as homoousios (of one substance) with the Father against Arianism, anchoring Nicene Trinitarianism.",
    studyIds: ["trinity", "incarnation", "ex-nihilo"],
    areas: ["god", "christ", "creation"],
    url: "https://www.newadvent.org/fathers/3801.htm",
    standard: true,
  },
  {
    id: "council-constantinople-381",
    year: 381,
    date: "381",
    kind: "council",
    tradition: "Early Church",
    title: "First Council of Constantinople",
    author: "Second Ecumenical Council",
    excerpt:
      "Expanded the Nicene Creed to confess the full deity and personhood of the Holy Spirit and the four marks of the Church.",
    studyIds: ["trinity", "personhood", "filioque", "marks"],
    areas: ["god", "holy-spirit", "church"],
    url: "https://www.newadvent.org/fathers/3808.htm",
    standard: true,
  },
  {
    id: "council-chalcedon-451",
    year: 451,
    date: "451",
    kind: "council",
    tradition: "Early Church",
    title: "Council of Chalcedon",
    author: "Fourth Ecumenical Council",
    excerpt:
      "Defined Christ as one Person in two natures—truly God and truly man—without confusion, change, division, or separation.",
    studyIds: ["union", "incarnation", "impeccability"],
    areas: ["christ"],
    url: "https://www.newadvent.org/fathers/3811.htm",
    standard: true,
  },
  {
    id: "council-orange-529",
    year: 529,
    date: "529",
    kind: "council",
    tradition: "Early Church",
    title: "Second Council of Orange",
    author: "Council of Orange",
    excerpt:
      "Condemned Semi-Pelagianism and affirmed that even the beginning of faith requires prevenient divine grace.",
    studyIds: ["grace", "depravity", "regeneration"],
    areas: ["salvation", "sin"],
    url: "https://www.ccel.org/ccel/schaff/creeds2.html",
    standard: true,
  },
  {
    id: "council-lateran-iv-1215",
    year: 1215,
    date: "1215",
    kind: "council",
    tradition: "Roman Catholic",
    title: "Fourth Lateran Council",
    author: "Fourth Lateran Council",
    excerpt:
      "Dogmatically defined creation ex nihilo, the fallenness of demons, and transubstantiation in the Eucharist.",
    studyIds: ["ex-nihilo", "supper", "satan", "demons"],
    areas: ["creation", "church", "angels"],
    url: "https://www.papalencyclicals.net/councils/ecum12-2.htm",
    standard: true,
  },
  {
    id: "confession-schleitheim-1527",
    year: 1527,
    date: "1527",
    kind: "confession",
    tradition: "Anabaptist",
    title: "Schleitheim Confession",
    author: "Swiss Brethren",
    excerpt:
      "Articulated believer’s baptism, congregational discipline, memorial supper, and Christian nonresistance.",
    studyIds: ["baptism", "supper", "conduct", "episcopal"],
    areas: ["church", "ethics"],
    url: "https://courses.washington.edu/hist112/SCHLEITHEIM%20CONFESSION%20OF%20FAITH.htm",
    standard: true,
  },
  {
    id: "confession-augsburg-1530",
    year: 1530,
    date: "1530",
    kind: "confession",
    tradition: "Lutheran",
    title: "Augsburg Confession",
    author: "Philip Melanchthon",
    excerpt:
      "Foundational Lutheran confession setting forth justification by faith alone, sacramental union, and Word-and-Sacrament ecclesiology.",
    studyIds: ["justification", "supper", "baptism", "authority", "marks"],
    areas: ["salvation", "church", "scripture"],
    url: "https://bookofconcord.org/augsburg-confession/",
    standard: true,
  },
  {
    id: "council-trent-1547",
    year: 1547,
    date: "1545–1563",
    kind: "council",
    tradition: "Roman Catholic",
    title: "Council of Trent",
    author: "Council of Trent",
    excerpt:
      "Defined Roman Catholic teaching on Scripture and Tradition, the deuterocanon, justification by grace and renewal, and the seven sacraments.",
    studyIds: ["authority", "canon", "justification", "supper", "intermediate"],
    areas: ["scripture", "salvation", "church", "last-things"],
    url: "https://www.papalencyclicals.net/councils/trent.htm",
    standard: true,
  },
  {
    id: "confession-39-articles-1563",
    year: 1563,
    date: "1563",
    kind: "confession",
    tradition: "Anglican",
    title: "Thirty-Nine Articles of Religion",
    author: "Church of England",
    excerpt:
      "Classic Anglican doctrinal standard affirming the sufficiency of Scripture, justification by faith, and historic episcopal order.",
    studyIds: ["authority", "canon", "justification", "supper", "episcopal"],
    areas: ["scripture", "salvation", "church"],
    url: "https://ccel.org/ccel/schaff/creeds3/creeds3.iv.xi.html",
    standard: true,
  },
  {
    id: "confession-westminster-1646",
    year: 1646,
    date: "1646",
    kind: "confession",
    tradition: "Reformed",
    title: "Westminster Confession of Faith",
    author: "Westminster Assembly",
    excerpt:
      "Landmark Reformed confessional synthesis covering Scripture, eternal decrees, covenant theology, justification, and Presbyterian polity.",
    studyIds: [
      "authority",
      "decrees",
      "justification",
      "baptism",
      "supper",
      "security",
    ],
    areas: ["scripture", "god", "salvation", "church"],
    url: "https://opc.org/wcf.html",
    standard: true,
  },
  {
    id: "council-jerusalem-1672",
    year: 1672,
    date: "1672",
    kind: "council",
    tradition: "Eastern Orthodox",
    title: "Synod of Jerusalem (Confession of Dositheus)",
    author: "Patriarch Dositheus II",
    excerpt:
      "Major Pan-Orthodox confession addressing Scripture within Holy Tradition, the deuterocanon, synergy, and Eucharistic real change.",
    studyIds: ["authority", "canon", "supper", "regeneration", "intermediate"],
    areas: ["scripture", "church", "salvation", "last-things"],
    url: "https://www.crivoice.org/creeddositheus.html",
    standard: true,
  },
  {
    id: "confession-1689-london",
    year: 1689,
    date: "1689",
    kind: "confession",
    tradition: "Baptist",
    title: "Second London Baptist Confession",
    author: "Particular Baptists",
    excerpt:
      "Reformed Baptist adaptation of Westminster affirming credobaptism, congregational polity, and sovereign grace.",
    studyIds: [
      "baptism",
      "episcopal",
      "justification",
      "security",
      "authority",
    ],
    areas: ["church", "salvation", "scripture"],
    url: "https://www.the1689confession.com/",
    standard: true,
  },
  {
    id: "confession-methodist-1784",
    year: 1784,
    date: "1784",
    kind: "confession",
    tradition: "Wesleyan",
    title: "Articles of Religion of the Methodist Church",
    author: "John Wesley",
    excerpt:
      "Wesleyan doctrinal standard emphasizing prevenient grace, justification by faith, Christian perfection, and universal provision.",
    studyIds: ["grace", "regeneration", "extent", "security", "indwelling"],
    areas: ["salvation", "holy-spirit"],
    url: "https://ccel.org/ccel/schaff/creeds3/creeds3.v.vi.html",
    standard: true,
  },
  {
    id: "council-vatican-ii-1965",
    year: 1965,
    date: "1962–1965",
    kind: "council",
    tradition: "Roman Catholic",
    title: "Second Vatican Council",
    author: "Vatican II",
    excerpt:
      "Promulgated Dei Verbum and Lumen Gentium, articulating the unity of Scripture, Tradition, and Magisterium and the Church’s universal mission.",
    studyIds: ["authority", "inerrancy", "episcopal", "missions"],
    areas: ["scripture", "church"],
    url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/index.htm",
    standard: true,
  },
];

export const allTimelineEvents: readonly TimelineEvent[] = (() => {
  const witnessEvents: TimelineEvent[] = allWitnessRecords.map((w) => ({
    id: `ev-${w.id}`,
    year: w.year,
    date: w.date,
    kind: w.standard ? "confession" : "witness",
    tradition: w.tradition,
    title: w.sourceLabel,
    author: w.author,
    excerpt: w.quote ?? w.paraphrase ?? "",
    studyIds: w.studyIds,
    areas: w.areas,
    url: w.url,
    sourceId: w.id,
    standard: w.standard,
  }));

  return [...LANDMARK_COUNCILS, ...witnessEvents].sort(
    (a, b) => a.year - b.year || a.title.localeCompare(b.title),
  );
})();

export function getEraForYear(year: number): HistoricalEraId {
  for (const era of HISTORICAL_ERAS) {
    if (year >= era.minYear && year <= era.maxYear) return era.id;
  }
  return "modern";
}
