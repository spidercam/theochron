import type { PortraitKey } from "./portraits";

export const traditions = [
  "Early Church",
  "Lutheran",
  "Reformed",
  "Baptist",
  "Roman Catholic",
  "Eastern Orthodox",
] as const;
export const topics = [
  "Authority",
  "Inspiration",
  "Canon",
  "Clarity",
  "Sufficiency",
  "Interpretation",
  "Tradition",
] as const;
export type Tradition = (typeof traditions)[number];
export type Topic = (typeof topics)[number];

export type TraditionMeta = {
  span: string;
  origin: string;
  parent: Tradition | null;
  splitYear?: number;
};

export const traditionMeta: Record<Tradition, TraditionMeta> = {
  "Early Church": {
    span: "c. 96–434",
    origin: "Shared patristic root",
    parent: null,
  },
  "Eastern Orthodox": {
    span: "East · from 1054",
    origin: "Eastern stream after the Great Schism",
    parent: "Early Church",
    splitYear: 1054,
  },
  "Roman Catholic": {
    span: "West · from 1054",
    origin: "Western stream after the Great Schism",
    parent: "Early Church",
    splitYear: 1054,
  },
  Lutheran: {
    span: "Reformation · 1517",
    origin: "Wittenberg Reformation",
    parent: "Roman Catholic",
    splitYear: 1517,
  },
  Reformed: {
    span: "Reformation · 1519",
    origin: "Swiss & British Reformation",
    parent: "Roman Catholic",
    splitYear: 1517,
  },
  Baptist: {
    span: "Dissent · 17th c.",
    origin: "English Puritan & Particular Baptist stream",
    parent: "Reformed",
    splitYear: 1644,
  },
};

export type SplitMilestone = {
  id: string;
  year: number;
  label: string;
  title: string;
  from: Tradition;
  branches: readonly Tradition[];
  summary: string;
};

export const splitMilestones: readonly SplitMilestone[] = [
  {
    id: "schism-1054",
    year: 1054,
    label: "1054",
    title: "The Great Schism",
    from: "Early Church",
    branches: ["Eastern Orthodox", "Roman Catholic"],
    summary:
      "Formalized the long-developing division between the Greek East and Latin West. Both traditions read Scripture within the life and Holy Tradition of the Church, while diverging on ecclesiastical authority and doctrinal development.",
  },
  {
    id: "reformation-1517",
    year: 1517,
    label: "1517",
    title: "Protestant Reformation",
    from: "Roman Catholic",
    branches: ["Lutheran", "Reformed", "Roman Catholic"],
    summary:
      "Reformers broke with Rome over ecclesiastical authority and salvation, affirming Scripture alone (sola Scriptura) as the final norm for faith. Lutheran and Reformed confessions diverged from Roman Catholic teaching on Scripture, Tradition, and the magisterium.",
  },
  {
    id: "baptist-17c",
    year: 1677,
    label: "17th c.",
    title: "Particular Baptist Movement",
    from: "Reformed",
    branches: ["Baptist", "Reformed"],
    summary:
      "Emerging from English Puritan and Separatist congregations, Particular Baptists shared the Reformed doctrine of Scripture—adapting the 1646 Westminster Confession into the 1677/1689 Second London Confession—while diverging on church polity and believer’s baptism.",
  },
];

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

export function sourceLink(entry: Entry) {
  if (entry.tradition !== "Early Church") return entry.url;
  const start = entry.quote.replace(/^… /, "").split(" ").slice(0, 7).join(" ");
  return entry.url + "#:~:text=" + encodeURIComponent(start);
}
type Work = {
  year: number;
  approximate?: boolean;
  context?: string;
  author: string;
  portrait?: PortraitKey;
  tradition: Tradition;
  title: string;
  url: string;
};
export const works = {
  clement: {
    year: 96,
    author: "Clement of Rome",
    title: "First Letter to the Corinthians",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/1010.htm",
    context:
      "The church in Rome addressed this letter to Corinth. The letter names no individual author and is traditionally attributed to Clement.",
    approximate: true,
  },
  irenaeus: {
    year: 180,
    author: "Irenaeus of Lyons",
    title: "Against Heresies",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/0103228.htm",
    context:
      "Irenaeus distinguishes the perfection of Scripture from the limits of human understanding.",
    approximate: true,
  },
  heathen: {
    year: 318,
    author: "Athanasius of Alexandria",
    title: "Against the Heathen",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/2801.htm",
    context:
      "Athanasius goes on to commend earlier teachers as guides to interpretation. The date of this treatise is disputed.",
    approximate: true,
  },
  cyril: {
    year: 350,
    author: "Cyril of Jerusalem",
    title: "Catechetical Lectures",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/310104.htm",
    context:
      "Cyril asks those preparing for baptism to test even his own teaching against Scripture.",
    approximate: true,
  },
  festal: {
    year: 367,
    author: "Athanasius of Alexandria",
    title: "Festal Letter 39",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/2806039.htm",
    context:
      "“These” refers to the books Athanasius lists in §§4–5. In §7 he distinguishes other books recommended for instruction.",
  },
  basil: {
    year: 375,
    author: "Basil of Caesarea",
    title: "On the Holy Spirit",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/3203.htm",
    context:
      "Basil is discussing beliefs and practices preserved in the Church. He gives both forms of transmission equal force.",
  },
  augustine: {
    year: 397,
    author: "Augustine of Hippo",
    title: "On Christian Doctrine",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/12022.htm",
    context:
      "Augustine advises readers to use clear passages to help explain obscure ones. The date refers to the first phase of composition.",
    approximate: true,
  },
  vincent: {
    year: 434,
    author: "Vincent of Lérins",
    title: "Commonitory",
    tradition: "Early Church",
    url: "https://www.newadvent.org/fathers/3506.htm",
    context:
      "Vincent appeals to the Church’s inherited interpretation in response to conflicting readings of Scripture.",
  },
  smalcald: {
    year: 1537,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Smalcald Articles",
    url: "https://bookofconcord.org/smalcald-articles/ii/",
  },
  institutes: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion",
    url: "https://www.ccel.org/ccel/calvin/institutes.iii.viii.html",
  },
  concord: {
    year: 1577,
    author: "Authors of the Formula of Concord",
    tradition: "Lutheran",
    title: "Formula of Concord",
    url: "https://bookofconcord.org/epitome/rule-and-norm/",
  },
  westminster: {
    year: 1646,
    author: "Westminster Assembly",
    tradition: "Reformed",
    title: "Westminster Confession of Faith",
    url: "https://www.opc.org/WCF-WIP.html",
  },
  jerusalem: {
    year: 1672,
    author: "Dositheos of Jerusalem",
    portrait: "dositheus",
    tradition: "Eastern Orthodox",
    title: "Confession of Dositheos",
    url: "https://omologitis.org/wp-content/uploads/2011/08/Dositheos.pdf",
  },
  london: {
    year: 1689,
    author: "Particular Baptists",
    tradition: "Baptist",
    title: "Second London Baptist Confession of Faith",
    url: "https://www.the1689confession.com/1689/chapter-1",
  },
  catechism: {
    year: 1839,
    author: "Philaret of Moscow",
    portrait: "philaret",
    tradition: "Eastern Orthodox",
    title: "The Longer Catechism",
    url: "https://www.pravoslavieto.com/docs/eng/Orthodox_Catechism_of_Philaret.htm",
  },
  bible: {
    year: 1855,
    author: "Charles Spurgeon",
    portrait: "spurgeon",
    tradition: "Baptist",
    title: "The Bible",
    url: "https://www.spurgeon.org/sermons/the-bible",
  },
  kuyper: {
    year: 1888,
    author: "Abraham Kuyper",
    portrait: "kuyper",
    tradition: "Reformed",
    title: "The Work of the Holy Spirit",
    url: "https://www.ccel.org/ccel/kuyper/holy_spirit.vi.iv.v.html",
  },
  leo: {
    year: 1893,
    author: "Pope Leo XIII",
    portrait: "leo",
    tradition: "Roman Catholic",
    title: "Providentissimus Deus",
    url: "https://www.vatican.va/content/leo-xiii/en/encyclicals/documents/hf_l-xiii_enc_18111893_providentissimus-deus.html",
  },
  bavinck: {
    year: 1908,
    author: "Herman Bavinck",
    portrait: "bavinck",
    tradition: "Reformed",
    title: "The Philosophy of Revelation",
    url: "https://www.ccel.org/ccel/bavinck/revelation.ii.html",
  },
  vatican: {
    year: 1965,
    author: "Second Vatican Council",
    tradition: "Roman Catholic",
    title: "Dei Verbum",
    url: "https://www.vatican.va/content/dam/wss/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html",
  },
} satisfies Record<string, Work>;
export function displayYear(work: Work) {
  return work.approximate ? `c. ${work.year}` : String(work.year);
}
function excerpt(
  work: keyof typeof works,
  section: string,
  topic: Topic,
  quote: string,
) {
  return {
    ...(works[work] as Work),
    work,
    id: work + "-" + section,
    section,
    topic,
    quote,
  };
}
export const entries = [
  excerpt(
    "clement",
    "45",
    "Inspiration",
    "Look carefully into the Scriptures, which are the true utterances of the Holy Spirit.",
  ),
  excerpt(
    "irenaeus",
    "II.28.2",
    "Inspiration",
    "… the Scriptures are indeed perfect, since they were spoken by the Word of God and His Spirit; …",
  ),
  excerpt(
    "heathen",
    "§1",
    "Sufficiency",
    "… the sacred and inspired Scriptures are sufficient to declare the truth …",
  ),
  excerpt(
    "cyril",
    "IV.17",
    "Authority",
    "For this salvation which we believe depends not on ingenious reasoning, but on demonstration of the Holy Scriptures.",
  ),
  excerpt(
    "festal",
    "§6",
    "Canon",
    "In these alone is proclaimed the doctrine of godliness. Let no man add to these, neither let him take ought from these.",
  ),
  excerpt(
    "basil",
    "XXVII.66",
    "Tradition",
    '… some we possess derived from written teaching; others we have received delivered to us "in a mystery" by the tradition of the apostles; …',
  ),
  excerpt(
    "augustine",
    "II.9.14",
    "Clarity",
    "For among the things that are plainly laid down in Scripture are to be found all matters that concern faith and the manner of life …",
  ),
  excerpt(
    "vincent",
    "II.5",
    "Interpretation",
    "… owing to the depth of Holy Scripture, all do not accept it in one and the same sense, …",
  ),

  excerpt(
    "smalcald",
    "II.II.15",
    "Authority",
    "The Word of God shall establish articles of faith, and no one else, not even an angel.",
  ),
  excerpt(
    "institutes",
    "I.7.2",
    "Authority",
    "Scripture bears upon the face of it as clear evidence of its truth, as white and black do of their colour, sweet and bitter of their taste.",
  ),
  excerpt(
    "institutes",
    "I.7.4",
    "Inspiration",
    "The same Spirit, therefore, who spoke by the mouth of the prophets, must penetrate our hearts, in order to convince us that they faithfully delivered the message with which they were divinely entrusted.",
  ),
  excerpt(
    "concord",
    "Epitome, Rule and Norm §7",
    "Authority",
    "… the Holy Scriptures alone remain the only judge, rule, and standard, according to which, as the only test-stone, all dogmas shall and must be discerned and judged, as to whether they are good or evil, right or wrong.",
  ),
  excerpt(
    "westminster",
    "1.7",
    "Clarity",
    "All things in Scripture are not alike plain in themselves, nor alike clear unto all: yet those things which are necessary to be known, believed, and observed for salvation, are so clearly propounded, and opened in some place of Scripture or other, that not only the learned, but the unlearned, in a due use of the ordinary means, may attain unto a sufficient understanding of them.",
  ),
  excerpt(
    "jerusalem",
    "Decree II",
    "Interpretation",
    "We believe the Divine and Sacred Scriptures to be God-taught; and, therefore, we ought to believe the same without doubting; yet not otherwise than as the Orthodox Catholic Church has interpreted and delivered the same.",
  ),
  excerpt(
    "london",
    "1.1",
    "Sufficiency",
    "The Holy Scripture is the only sufficient, certain, and infallible rule of all saving knowledge, faith, and obedience, …",
  ),
  excerpt(
    "london",
    "1.9",
    "Interpretation",
    "The infallible rule of interpretation of Scripture is the Scripture itself; and therefore when there is a question about the true and full sense of any Scripture (which are not many, but one), it must be searched by other places that speak more clearly.",
  ),
  excerpt(
    "catechism",
    "Q. 19",
    "Inspiration",
    "Certain books written by the Spirit of God through men sanctified by God, called Prophets and Apostles. These books are commonly termed the Bible.",
  ),
  excerpt(
    "catechism",
    "Q. 23",
    "Tradition",
    "We must follow that tradition which agrees with the divine revelation and with holy Scripture, as is taught us by holy Scripture itself.",
  ),
  excerpt(
    "bible",
    "Sermon No. 15",
    "Authority",
    "This Bible is a book of authority; it is an authorized book, for God has written it.",
  ),
  excerpt(
    "kuyper",
    "Vol. I, Ch. IV, XVI",
    "Inspiration",
    "Hence inspiration is the name of that all-comprehensive operation of the Holy Spirit whereby He has bestowed on the Church a complete and infallible Scripture. We call this operation all-comprehensive, for it was organic, not mechanical.",
  ),
  excerpt(
    "leo",
    "§20",
    "Inspiration",
    "For all the books which the Church receives as sacred and canonical, are written wholly and entirely, with all their parts, at the dictation of the Holy Ghost; …",
  ),
  excerpt(
    "bavinck",
    "Lecture I",
    "Inspiration",
    "Even as Christ the Son of God is from above, and yet his birth from Mary was in preparation for centuries, so every word of God in special revelation is both spoken from above and yet brought to us along the pathway of history.",
  ),
  excerpt(
    "vatican",
    "§8",
    "Canon",
    "Through the same tradition the Church's full canon of the sacred books is known, and the sacred writings themselves are more profoundly understood and unceasingly made active in her; …",
  ),
  excerpt(
    "vatican",
    "§10",
    "Tradition",
    "Sacred tradition and Sacred Scripture form one sacred deposit of the word of God, committed to the Church.",
  ),
];
export type Entry = (typeof entries)[number];
export const entriesById: ReadonlyMap<string, Entry> = new Map(
  entries.map((entry) => [entry.id, entry]),
);
