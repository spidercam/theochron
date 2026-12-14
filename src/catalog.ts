import type { PortraitKey } from "./portraits";

export const traditions = [
  "Early Church",
  "Lutheran",
  "Reformed",
  "Baptist",
  "Roman Catholic",
  "Eastern Orthodox",
] as const;
export const doctrines = {
  scripture: {
    title: "Scripture",
    label: "Scripture",
    summary: "The inspiration, authority, and interpretation of the Bible.",
    description:
      "Explore how five Christian traditions understand Scripture through the words of the Church Fathers, reformers, and confessions.",
    topics: [
      "Authority",
      "Inspiration",
      "Canon",
      "Clarity",
      "Sufficiency",
      "Interpretation",
      "Tradition",
    ],
  },
  god: {
    title: "The Doctrine of God",
    label: "God",
    summary: "The nature and attributes of God and the mystery of the Trinity.",
    description:
      "How can we know God? Read how Christians describe the divine attributes and confess one God in three persons.",
    topics: ["Knowing God", "Unity", "Attributes", "Simplicity", "Trinity"],
  },
  creation: {
    title: "God’s Work of Creation",
    label: "Creation",
    summary:
      "The origin of the world, the image of God, and divine providence.",
    description:
      "Trace what Christians have taught about creation out of nothing, the image of God, and God’s continuing care for the world.",
    topics: [
      "Creator",
      "Out of nothing",
      "Created order",
      "Image of God",
      "Providence",
    ],
  },
  man: {
    title: "Man",
    label: "Man",
    summary: "Human nature, body and soul, and our calling before God.",
    description:
      "What does it mean to be human? Read how Christians describe the body, the soul, and the purpose of human life.",
    topics: ["Body and soul", "Vocation"],
  },
  sin: {
    title: "Sin",
    label: "Sin",
    summary: "The fall, the nature of sin, and its consequences.",
    description:
      "How did sin enter human life? Explore the fall and its effects on our actions and our relationship with God.",
    topics: ["The fall", "Transgression"],
  },
  christ: {
    title: "Christ",
    label: "Christ",
    summary:
      "The incarnation, the two natures of Christ, and his work as Redeemer.",
    description:
      "How can Jesus Christ be both God and man? Read how Christians confess his incarnation and his work of redemption.",
    topics: ["Incarnation", "Redemption"],
  },
  "holy-spirit": {
    title: "The Holy Spirit",
    label: "The Holy Spirit",
    summary: "The person of the Spirit and his work in the life of faith.",
    description:
      "Who is the Holy Spirit? Compare accounts of his relation to the Father and the Son and his work in believers.",
    topics: ["Person of the Spirit", "Work of the Spirit"],
  },
  church: {
    title: "The Church",
    label: "The Church",
    summary: "The communion of believers and the headship of Christ.",
    description:
      "What makes the Church one? Consider how Christians describe its members, its reach, and its head.",
    topics: ["Communion", "Headship"],
  },
  "last-things": {
    title: "Last Things",
    label: "Last Things",
    summary: "The resurrection of the dead, final judgment, and eternal life.",
    description:
      "What hope lies beyond death? Explore Christian teaching on the resurrection of the body, judgment, and life everlasting.",
    topics: ["Resurrection", "Judgment", "Eternal life"],
  },
  salvation: {
    title: "Salvation",
    label: "Salvation",
    summary: "Repentance, grace, and the place of faith in salvation.",
    description:
      "How are sinners reconciled to God? Read how Christians have understood grace, repentance, and saving faith.",
    topics: ["Grace", "Repentance", "Saving faith"],
  },
} as const;
export type Doctrine = keyof typeof doctrines;
export const doctrineKeys = Object.keys(doctrines) as Doctrine[];
export type Tradition = (typeof traditions)[number];
export type Topic = (typeof doctrines)[Doctrine]["topics"][number];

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
const london = {
  year: 1689,
  author: "Particular Baptists",
  tradition: "Baptist",
  title: "Second London Baptist Confession of Faith",
} as const;
const summa = {
  year: 1268,
  approximate: true,
  author: "Thomas Aquinas",
  tradition: "Roman Catholic",
} as const;
const cyril = {
  year: 350,
  approximate: true,
  author: "Cyril of Jerusalem",
  tradition: "Early Church",
  title: "Catechetical Lectures",
} as const;
export const works = {
  incarnation: {
    year: 318,
    approximate: true,
    author: "Athanasius of Alexandria",
    tradition: "Early Church",
    title: "On the Incarnation",
    url: "https://www.newadvent.org/fathers/2802.htm",
    context:
      "Athanasius begins his account of the Incarnation with the origin of the world. The date of this treatise is disputed.",
  },
  simplicity: {
    ...summa,
    title: "Summa Theologiae · The simplicity of God",
    url: "https://www.newadvent.org/summa/1003.htm",
  },
  unity: {
    ...summa,
    title: "Summa Theologiae · The unity of God",
    url: "https://www.newadvent.org/summa/1011.htm",
  },
  creating: {
    ...summa,
    title: "Summa Theologiae · Creation",
    url: "https://www.newadvent.org/summa/1045.htm",
  },
  augsburg: {
    year: 1530,
    author: "Lutheran princes and cities",
    tradition: "Lutheran",
    title: "Augsburg Confession",
    url: "https://bookofconcord.org/augsburg-confession/of-god/",
  },
  large: {
    year: 1529,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Large Catechism",
    url: "https://bookofconcord.org/large-catechism/apostles-creed/",
  },
  london: {
    ...london,
    url: "https://www.the1689confession.com/1689/chapter-1",
  },
  londonGod: {
    ...london,
    url: "https://www.the1689confession.com/1689/chapter-2",
  },
  londonCreation: {
    ...london,
    title: london.title + " · Of Creation",
    url: "https://www.the1689confession.com/1689/chapter-4",
  },
  londonFall: {
    ...london,
    title: london.title + " · The Fall",
    url: "https://www.the1689confession.com/1689/chapter-6",
  },
  londonChrist: {
    ...london,
    title: london.title + " · Christ the Mediator",
    url: "https://www.the1689confession.com/1689/chapter-8",
  },
  londonFaith: {
    ...london,
    title: london.title + " · Saving Faith",
    url: "https://www.the1689confession.com/1689/chapter-14",
  },
  londonChurch: {
    ...london,
    title: london.title + " · The Church",
    url: "https://www.the1689confession.com/1689/chapter-26",
  },
  londonResurrection: {
    ...london,
    title: london.title + " · The Resurrection",
    url: "https://www.the1689confession.com/1689/chapter-31",
  },
  londonProvidence: {
    ...london,
    title: london.title + " · Of Divine Providence",
    url: "https://www.the1689confession.com/1689/chapter-5",
  },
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
    ...cyril,
    url: "https://www.newadvent.org/fathers/310104.htm",
    context:
      "Cyril gives an outline of Christian teaching to those preparing for baptism.",
  },
  repentance: {
    ...cyril,
    title: "Catechetical Lectures · On repentance",
    url: "https://www.newadvent.org/fathers/310102.htm",
  },
  onChurch: {
    ...cyril,
    title: "Catechetical Lectures · On the resurrection and the Church",
    url: "https://www.newadvent.org/fathers/310118.htm",
  },
  baltimore: {
    year: 1885,
    author: "Third Plenary Council of Baltimore",
    title: "Baltimore Catechism No. 2",
    tradition: "Roman Catholic",
    url: "https://www.gutenberg.org/cache/epub/14552/pg14552-images.html",
    context:
      "The council commissioned this catechism for Catholic instruction in the United States. It was approved in 1885.",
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
function collection<D extends Doctrine>(doctrine: D) {
  return (
    work: keyof typeof works,
    section: string,
    topic: (typeof doctrines)[D]["topics"][number],
    quote: string,
    context?: string,
  ) => {
    return {
      ...(works[work] as Work),
      doctrine,
      ...(context ? { context } : {}),
      work,
      id:
        (doctrine === "scripture" ? "" : doctrine + "-") + work + "-" + section,
      section,
      topic,
      quote,
    };
  };
}
const excerpt = collection("scripture");
const god = collection("god");
const creation = collection("creation");
const man = collection("man");
const sin = collection("sin");
const christ = collection("christ");
const spirit = collection("holy-spirit");
const church = collection("church");
const lastThings = collection("last-things");
const salvation = collection("salvation");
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
  god(
    "cyril",
    "IV.4",
    "Unity",
    "… that God is One, alone unbegotten, without beginning, change, or variation …",
    "Cyril rejects the idea that justice and goodness belong to two different gods.",
  ),
  god(
    "cyril",
    "IV.5",
    "Attributes",
    "… He is in all things and around all.",
    "Cyril asks his hearers to consider whether the heavens can contain their maker.",
  ),
  god(
    "cyril",
    "IV.16",
    "Trinity",
    "Believe thou also in the Holy Ghost, and hold the same opinion concerning Him, which you have received to hold concerning the Father and the Son …",
    "Cyril addresses candidates for baptism in Jerusalem.",
  ),
  god(
    "simplicity",
    "I, q. 3, a. 7",
    "Simplicity",
    "Therefore, it is clear that God is nowise composite, but is altogether simple.",
    "For Aquinas, simplicity means that God is not composed of parts.",
  ),
  god(
    "unity",
    "I, q. 11, a. 3",
    "Unity",
    "If then many gods existed, they would necessarily differ from each other. Something therefore would belong to one which did not belong to another.",
    "Aquinas argues that such a difference would be incompatible with infinite perfection.",
  ),
  god(
    "large",
    "II.7",
    "Trinity",
    "One God and one faith, but three persons, therefore also three articles or confessions.",
  ),
  god(
    "augsburg",
    "I.2",
    "Simplicity",
    "… there is one Divine Essence which is called and which is God: eternal, without body, without parts, of infinite power, wisdom, and goodness …",
  ),
  god(
    "augsburg",
    "I.3",
    "Trinity",
    "… yet there are three Persons, of the same essence and power, who also are coeternal, the Father, the Son, and the Holy Ghost.",
  ),
  god(
    "westminster",
    "2.1",
    "Attributes",
    "There is but one only, living, and true God, who is infinite in being and perfection …",
  ),
  god(
    "westminster",
    "2.2",
    "Attributes",
    "… his knowledge is infinite, infallible, and independent upon the creature …",
  ),
  god(
    "westminster",
    "2.3",
    "Trinity",
    "In the unity of the Godhead there be three persons, of one substance, power, and eternity …",
  ),
  god(
    "londonGod",
    "2.1",
    "Knowing God",
    "… whose essence cannot be comprehended by any but Himself …",
    "The confession distinguishes what God reveals of himself from a complete grasp of his essence.",
  ),
  god(
    "londonGod",
    "2.2",
    "Attributes",
    "… He is the alone fountain of all being, of whom, through whom, and to whom are all things …",
  ),
  god(
    "londonGod",
    "2.3",
    "Trinity",
    "… each having the whole divine essence, yet the essence undivided …",
    "The confession is speaking of the Father, the Son, and the Holy Spirit.",
  ),
  god(
    "catechism",
    "Q. 84",
    "Knowing God",
    "No. It is above all knowledge, not of men only, but of angels.",
    "Philaret asks whether we can know the very essence of God.",
  ),
  god(
    "catechism",
    "Q. 86",
    "Attributes",
    "That God is a Spirit, eternal, all-good, omniscient, all-just, almighty, omnipresent, unchangeable, all-sufficing to himself, all-blessed.",
  ),
  god(
    "catechism",
    "Q. 95",
    "Unity",
    "… in the three Persons there is only one Tri-personal God.",
    "Philaret is explaining the equal divine majesty of the three persons.",
  ),
  creation(
    "incarnation",
    "§3.1",
    "Out of nothing",
    "… out of nothing, and without its having any previous existence, God made the universe to exist through His word …",
  ),
  creation(
    "incarnation",
    "§3.3",
    "Image of God",
    "… but made them after His own image, giving them a portion even of the power of His own Word …",
    "Athanasius connects humanity’s capacity for reason with participation in the divine Word.",
  ),
  creation(
    "cyril",
    "IV.4",
    "Creator",
    "There is then One Only God, the Maker both of souls and bodies …",
    "Cyril rejects the claim that the soul and body have different creators.",
  ),
  creation(
    "creating",
    "I, q. 45, a. 6",
    "Creator",
    "Hence to create is not proper to any one Person, but is common to the whole Trinity.",
  ),
  creation(
    "creating",
    "I, q. 45, a. 4, reply 3",
    "Out of nothing",
    "… creation is the production of the whole being, and not only matter.",
  ),
  creation(
    "large",
    "II.13",
    "Creator",
    "… I am a creature of God; that is, that He has given and constantly preserves to me my body, soul, and life …",
    "Luther explains the opening article of the Apostles’ Creed in the first person.",
  ),
  creation(
    "large",
    "II.17",
    "Providence",
    "… God the Father has not only given us all that we have and see before our eyes, but daily preserves and defends us against all evil and misfortune …",
  ),
  creation(
    "westminster",
    "4.1",
    "Out of nothing",
    "… in the beginning, to create, or make of nothing, the world, and all things therein whether visible or invisible …",
  ),
  creation(
    "westminster",
    "4.2",
    "Image of God",
    "… endued with knowledge, righteousness, and true holiness, after his own image …",
  ),
  creation(
    "westminster",
    "5.1",
    "Providence",
    "God the great Creator of all things doth uphold, direct, dispose, and govern all creatures, actions, and things, from the greatest even to the least …",
  ),
  creation(
    "londonCreation",
    "4.1",
    "Created order",
    "… to create or make the world, and all things therein, whether visible or invisible, in the space of six days, and all very good.",
  ),
  creation(
    "londonCreation",
    "4.2",
    "Image of God",
    "… being made after the image of God, in knowledge, righteousness, and true holiness …",
  ),
  creation(
    "londonProvidence",
    "5.3",
    "Providence",
    "God, in his ordinary providence makes use of means, yet is free to work without, above, and against them at His pleasure.",
  ),
  creation(
    "catechism",
    "Q. 97",
    "Creator",
    "This: that all was made by God, and that nothing can be without God.",
    "Philaret explains what the Creed means by calling God the maker of heaven and earth.",
  ),
  creation(
    "catechism",
    "Q. 99",
    "Created order",
    "The invisible or spiritual world, to which belong the angels.",
    "Philaret explains the word “invisible” in the Creed.",
  ),
  creation(
    "catechism",
    "Q. 111",
    "Out of nothing",
    "In the beginning God created from nothing the heaven and the earth; and the earth was without form and void.",
  ),
  creation(
    "catechism",
    "Q. 127",
    "Providence",
    "Divine providence is the constant energy of the almighty power, wisdom, and goodness of God, by which he preserves the being and faculties of his creatures …",
  ),
  man(
    "cyril",
    "IV.18",
    "Body and soul",
    "… as man you are of a two-fold nature, consisting of soul and body …",
  ),
  man(
    "large",
    "II.19",
    "Vocation",
    "… it is our duty to love, praise, and thank Him for it without ceasing, and, in short, to serve Him with all these things …",
  ),
  man(
    "westminster",
    "4.2",
    "Body and soul",
    "After God had made all other creatures, he created man, male and female, with reasonable and immortal souls, endued with knowledge, righteousness, and true holiness, after his own image …",
  ),
  man(
    "londonCreation",
    "4.2",
    "Vocation",
    "… with reasonable and immortal souls, rendering them fit unto that life to God for which they were created …",
  ),
  man(
    "catechism",
    "Q. 115",
    "Body and soul",
    "The soul, a substance spiritual and immortal.",
    "Philaret is answering the question “What is the breath of life?”",
  ),
  man(
    "baltimore",
    "Q. 3",
    "Body and soul",
    "Man is a creature composed of body and soul, and made to the image and likeness of God.",
  ),
  sin(
    "repentance",
    "II.1",
    "Transgression",
    "A fearful thing is sin, and the sorest disease of the soul is transgression …",
  ),
  sin(
    "large",
    "II.22",
    "Transgression",
    "For we sin daily with eyes, ears, hands, body and soul, money and possessions, and with everything we have …",
  ),
  sin(
    "westminster",
    "6.2",
    "The fall",
    "By this sin they fell from their original righteousness and communion with God, and so became dead in sin, and wholly defiled in all the parts and faculties of soul and body.",
    "The previous paragraph describes Adam and Eve eating the forbidden fruit.",
  ),
  sin(
    "londonFall",
    "6.2",
    "The fall",
    "Our first parents, by this sin, fell from their original righteousness and communion with God, and we in them whereby death came upon all …",
  ),
  sin(
    "catechism",
    "Q. 167",
    "Transgression",
    "… the soul, when it dies by sin, loses spiritual light, joy, and happiness, but is not dissolved nor annihilated …",
  ),
  sin(
    "baltimore",
    "Q. 52",
    "Transgression",
    "Actual sin is any wilful thought, word, deed, or omission contrary to the law of God.",
  ),
  christ(
    "cyril",
    "IV.9",
    "Incarnation",
    "… this Only-begotten Son of God for our sins came down from heaven upon earth, and took upon Him this human nature of like passions with us …",
  ),
  christ(
    "large",
    "II.31",
    "Redemption",
    "… the little word Lord signifies simply as much as Redeemer, i.e., He who has brought us from Satan to God, from death to life, from sin to righteousness, and who preserves us in the same.",
  ),
  christ(
    "westminster",
    "8.2",
    "Incarnation",
    "So that two whole, perfect, and distinct natures, the Godhead and the manhood, were inseparably joined together in one person, without conversion, composition, or confusion.",
  ),
  christ(
    "londonChrist",
    "8.5",
    "Redemption",
    "The Lord Jesus, by His perfect obedience and sacrifice of Himself, which He through the eternal Spirit once offered up to God, has fully satisfied the justice of God, procured reconciliation …",
  ),
  christ(
    "catechism",
    "Q. 178",
    "Incarnation",
    "That the Son of God took to himself human flesh without sin, and was made man, without ceasing to be God.",
  ),
  christ(
    "baltimore",
    "Q. 65",
    "Incarnation",
    "In Jesus Christ there are two natures, the nature of God and the nature of man.",
  ),
  spirit(
    "cyril",
    "IV.16",
    "Person of the Spirit",
    "But learn thou that this Holy Spirit is One, indivisible, of manifold power; having many operations, yet not Himself divided …",
  ),
  spirit(
    "large",
    "II.59",
    "Work of the Spirit",
    "Behold, all this is to be the office and work of the Holy Ghost, that He begin and daily increase holiness upon earth by means of these two things, the Christian Church and the forgiveness of sin.",
  ),
  spirit(
    "westminster",
    "2.3",
    "Person of the Spirit",
    "… the Holy Ghost eternally proceeding from the Father and the Son.",
  ),
  spirit(
    "londonFaith",
    "14.1",
    "Work of the Spirit",
    "The grace of faith, whereby the elect are enabled to believe to the saving of their souls, is the work of the Spirit of Christ in their hearts, and is ordinarily wrought by the ministry of the Word …",
  ),
  spirit(
    "catechism",
    "Q. 240",
    "Work of the Spirit",
    "That he, together with God the Father and the Son, giveth life to all creatures, especially spiritual life to men.",
    "Philaret explains why the Creed calls the Holy Spirit the Giver of life.",
  ),
  spirit(
    "baltimore",
    "Q. 96",
    "Person of the Spirit",
    "The Holy Ghost is equal to the Father and the Son, being the same Lord and God as They are.",
  ),
  church(
    "onChurch",
    "XVIII.23",
    "Communion",
    "It is called Catholic then because it extends over all the world, from one end of the earth to the other …",
    "Cyril is explaining the word “Catholic” in the Creed.",
  ),
  church(
    "large",
    "II.47",
    "Communion",
    "The Creed denominates the holy Christian Church, communionem sanctorum, a communion of saints; for both expressions, taken together, are identical.",
  ),
  church(
    "westminster",
    "25.6",
    "Headship",
    "There is no other head of the church but the Lord Jesus Christ.",
  ),
  church(
    "londonChurch",
    "26.4",
    "Headship",
    "The Lord Jesus Christ is the Head of the church, in whom, by the appointment of the Father, all power for the calling, institution, order or government of the church, is invested in a supreme and sovereign manner …",
  ),
  church(
    "catechism",
    "Q. 252",
    "Communion",
    "The Church is a divinely instituted community of men, united by the orthodox faith, the law of God, the hierarchy, and the Sacraments.",
  ),
  church(
    "baltimore",
    "Q. 116",
    "Headship",
    "Jesus Christ is the invisible Head of the Church.",
  ),
  lastThings(
    "cyril",
    "IV.30",
    "Judgment",
    "Be tender, I beseech you, of this body, and understand that you will be raised from the dead, to be judged with this body.",
  ),
  lastThings(
    "large",
    "II.57",
    "Eternal life",
    "… we expect that our flesh will be destroyed and buried with all its uncleanness, and will come forth gloriously, and arise to entire and perfect holiness in a new eternal life.",
  ),
  lastThings(
    "westminster",
    "33.1",
    "Judgment",
    "God hath appointed a day, wherein he will judge the world, in righteousness, by Jesus Christ, to whom all power and judgment is given of the Father.",
  ),
  lastThings(
    "londonResurrection",
    "31.3",
    "Resurrection",
    "The bodies of the unjust shall, by the power of Christ, be raised to dishonour; the bodies of the just, by his Spirit, unto honour, and be made conformable to his own glorious body.",
  ),
  lastThings(
    "catechism",
    "Q. 366",
    "Resurrection",
    "An act of the almighty power of God, by which all bodies of dead men, being reunited to their souls, shall return to life, and shall thenceforth be spiritual and immortal.",
    "Philaret defines the resurrection of the dead.",
  ),
  lastThings(
    "baltimore",
    "Q. 420",
    "Eternal life",
    "Heaven is the state of everlasting life in which we see God face to face, are made like unto Him in glory, and enjoy eternal happiness.",
  ),
  salvation(
    "repentance",
    "II.13",
    "Repentance",
    "You see that it is good to make confession. You see that there is salvation for them that repent.",
  ),
  salvation(
    "large",
    "II.27",
    "Grace",
    "I believe that Jesus Christ, true Son of God, has become my Lord. But what is it to become Lord? It is this, that He has redeemed me from sin, from the devil, from death, and all evil.",
  ),
  salvation(
    "westminster",
    "11.2",
    "Saving faith",
    "Faith, thus receiving and resting on Christ and his righteousness, is the alone instrument of justification …",
  ),
  salvation(
    "londonFaith",
    "14.2",
    "Saving faith",
    "… the principle acts of saving faith have immediate relation to Christ, accepting, receiving, and resting upon him alone for justification, sanctification, and eternal life, by virtue of the covenant of grace.",
  ),
  salvation(
    "catechism",
    "Q. 3",
    "Saving faith",
    "In the first place, a knowledge of the true God, and a right faith in him; in the second place, a life according to faith, and good works.",
    "Philaret is asked what is necessary to please God and save one’s soul.",
  ),
  salvation(
    "baltimore",
    "Q. 111",
    "Grace",
    "Grace is necessary to salvation, because without grace we can do nothing to merit heaven.",
  ),
];
export type Entry = (typeof entries)[number];
export const entriesById: ReadonlyMap<string, Entry> = new Map(
  entries.map((entry) => [entry.id, entry]),
);
