import type { PortraitKey } from "./portraits";

export const traditions = [
  "Early Church",
  "Lutheran",
  "Reformed",
  "Anglican",
  "Anabaptist",
  "Baptist",
  "Wesleyan",
  "Pentecostal",
  "Roman Catholic",
  "Eastern Orthodox",
] as const;
export const doctrines = {
  scripture: {
    title: "Scripture",
    label: "Scripture",
    summary: "The inspiration, authority, and interpretation of the Bible.",
    description:
      "Explore how Christian traditions understand Scripture through the words of the Church Fathers, reformers, and confessions.",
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
      "The six days of creation, God’s continuing care, and the renewal of the world.",
    description:
      "Trace what Christians have taught about creation out of nothing, the six days of Genesis, divine providence, and the future of the created world.",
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
  angels: {
    title: "Angels, Satan & Demons",
    label: "Angels",
    summary:
      "Angelic ministry, guardian angels, the fall of Satan, and the origin of demons.",
    description:
      "Read how Christian creeds and theologians describe created spirits, angelic ministry, and the origin and limits of fallen angels.",
    topics: ["Holy angels", "Fallen angels"],
  },
  ethics: {
    title: "Ethics",
    label: "Ethics",
    summary:
      "How Christians judge human actions, natural law, conscience, civil authority, and justice in public and private life.",
    description:
      "Examine classical Christian teaching on natural law, conscience, the moral law, civil authority, marriage, and restraint in war.",
    topics: [
      "Conscience",
      "Just war",
      "Natural law",
      "Civil magistrate",
      "Moral law",
      "Marriage & divorce",
    ],
  },
  apologetics: {
    title: "Apologetics",
    label: "Apologetics",
    summary:
      "What reason, history, and the created order disclose about God, and how faith engages reason and other religions.",
    description:
      "Trace classical arguments from creation and miracles alongside confessional accounts of natural knowledge, apologetic method, and religious pluralism.",
    topics: [
      "Natural knowledge",
      "Theistic arguments",
      "Apologetic method",
      "Miracles & evidence",
      "Other religions",
    ],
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
    span: "c. 96–529",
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
    span: "Reformation · 1517",
    origin: "Swiss & British Reformation",
    parent: "Roman Catholic",
    splitYear: 1517,
  },
  Anglican: {
    span: "Reformation · 1534",
    origin: "English Reformation & via media",
    parent: "Roman Catholic",
    splitYear: 1534,
  },
  Anabaptist: {
    span: "Radical Reformation · 1525",
    origin: "Swiss Brethren & Mennonite stream",
    parent: "Reformed",
    splitYear: 1527,
  },
  Baptist: {
    span: "Dissent · 17th c.",
    origin: "English General & Particular Baptist stream",
    parent: "Reformed",
    splitYear: 1644,
  },
  Wesleyan: {
    span: "Revival · 18th c.",
    origin: "Methodist & Holiness revival",
    parent: "Anglican",
    splitYear: 1738,
  },
  Pentecostal: {
    span: "Revival · 1906",
    origin: "Early 20th-century Pentecostal revival",
    parent: "Wesleyan",
    splitYear: 1906,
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
    branches: [
      "Lutheran",
      "Reformed",
      "Anglican",
      "Anabaptist",
      "Roman Catholic",
    ],
    summary:
      "Reformers broke with Rome over ecclesiastical authority and salvation, affirming Scripture alone (sola Scriptura) as the final norm for faith. Lutheran, Reformed, Anglican, and Anabaptist confessions diverged from Roman Catholic teaching on Scripture, Tradition, sacraments, and the magisterium.",
  },
  {
    id: "baptist-17c",
    year: 1644,
    label: "17th c.",
    title: "Baptist Dissent",
    from: "Reformed",
    branches: ["Baptist", "Reformed"],
    summary:
      "Emerging from English Puritan and Separatist congregations, Particular and General Baptists affirmed the supremacy of Scripture—adapting Reformed standards into the 1644 and 1677/1689 London Confessions—while diverging on church polity, religious liberty, and believer’s baptism.",
  },
  {
    id: "wesleyan-18c",
    year: 1738,
    label: "18th c.",
    title: "Wesleyan Revival",
    from: "Anglican",
    branches: ["Wesleyan", "Anglican"],
    summary:
      "Growing out of John and Charles Wesley’s 1738 renewal movement within the Church of England, Methodism adapted the Thirty-Nine Articles into the 1784 Articles of Religion while emphasizing prevenient grace, assurance, and Christian perfection.",
  },
  {
    id: "pentecostal-20c",
    year: 1906,
    label: "1906",
    title: "Pentecostal Revival",
    from: "Wesleyan",
    branches: ["Pentecostal", "Wesleyan"],
    summary:
      "Rooted in the 19th-century Holiness movement and the 1906 Azusa Street revival, Pentecostal fellowships affirmed the continuation of apostolic spiritual gifts, Spirit baptism subsequent to conversion, and imminent premillennial expectation.",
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
    author: "Lutheran Princes",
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
    url: "https://opc.org/wcf.html",
  },
  jerusalem: {
    year: 1672,
    author: "Dositheos of Jerusalem",
    portrait: "dositheus",
    tradition: "Eastern Orthodox",
    title: "Confession of Dositheos",
    url: "https://www.crivoice.org/creeddositheus.html",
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
  // Early Church additions (New Advent)
  ignatiusEph: {
    year: 110,
    approximate: true,
    author: "Ignatius of Antioch",
    tradition: "Early Church",
    title: "Epistle to the Ephesians",
    url: "https://www.newadvent.org/fathers/0104.htm",
    context:
      "Written on his journey to martyrdom in Rome, Ignatius affirms the full reality of Christ’s divine and human natures against docetic teaching.",
  },
  ignatiusSmyr: {
    year: 110,
    approximate: true,
    author: "Ignatius of Antioch",
    tradition: "Early Church",
    title: "Epistle to the Smyrnaeans",
    url: "https://www.newadvent.org/fathers/0109.htm",
    context:
      "Contains the earliest surviving occurrence of the phrase “the Catholic Church” in Christian writing.",
  },
  irenaeus318: {
    year: 180,
    approximate: true,
    author: "Irenaeus of Lyons",
    tradition: "Early Church",
    title: "Against Heresies",
    url: "https://www.newadvent.org/fathers/0103318.htm",
    context:
      "Irenaeus develops his doctrine of recapitulation, showing how Christ restores in himself what humanity lost in Adam.",
  },
  irenaeus420: {
    year: 180,
    approximate: true,
    author: "Irenaeus of Lyons",
    tradition: "Early Church",
    title: "Against Heresies",
    url: "https://www.newadvent.org/fathers/0103420.htm",
    context:
      "Irenaeus argues that God reveals himself through the Word so that human beings may live in communion with him.",
  },
  irenaeus506: {
    year: 180,
    approximate: true,
    author: "Irenaeus of Lyons",
    tradition: "Early Church",
    title: "Against Heresies",
    url: "https://www.newadvent.org/fathers/0103506.htm",
    context:
      "Against Gnostic contempt for the material body, Irenaeus insists that the whole human person—body, soul, and spirit—is God’s handiwork.",
  },
  tertullianRes: {
    year: 210,
    approximate: true,
    author: "Tertullian",
    tradition: "Early Church",
    title: "On the Resurrection of the Flesh",
    url: "https://www.newadvent.org/fathers/0316.htm",
    context:
      "Tertullian defends the bodily resurrection against teachings that treated salvation as purely spiritual.",
  },
  tertullianPrax: {
    year: 213,
    approximate: true,
    author: "Tertullian",
    tradition: "Early Church",
    title: "Against Praxeas",
    url: "https://www.newadvent.org/fathers/0317.htm",
    context:
      "One of the earliest Latin formulations of Trinitarian language, distinguishing one divine substance and three persons.",
  },
  cyprianUnity: {
    year: 251,
    author: "Cyprian of Carthage",
    tradition: "Early Church",
    title: "On the Unity of the Church",
    url: "https://www.newadvent.org/fathers/050701.htm",
    context:
      "Written during the schisms following the Decian persecution, Cyprian uses organic images of light and branches to describe the Church’s unity.",
  },
  cyrilSpirit: {
    ...cyril,
    title: "Catechetical Lectures · On the Holy Spirit",
    url: "https://www.newadvent.org/fathers/310116.htm",
    context:
      "Cyril contrasts the gentle, healing presence of the Holy Spirit with the harshness of evil spirits.",
  },
  basilHex: {
    year: 378,
    approximate: true,
    author: "Basil of Caesarea",
    tradition: "Early Church",
    title: "Hexaemeron",
    url: "https://www.newadvent.org/fathers/32011.htm",
    context:
      "A series of Lenten homilies on the six days of creation, rejecting ancient claims that the universe arose by chance.",
  },
  nazianzus31: {
    year: 380,
    author: "Gregory of Nazianzus",
    tradition: "Early Church",
    title: "Fifth Theological Oration (Oration 31)",
    url: "https://www.newadvent.org/fathers/310231.htm",
    context:
      "Delivered in Constantinople shortly before the First Council of Constantinople (381), defending the full deity of the Holy Spirit.",
  },
  chrysostomEph: {
    year: 390,
    approximate: true,
    author: "John Chrysostom",
    tradition: "Early Church",
    title: "Homilies on Ephesians",
    url: "https://www.newadvent.org/fathers/230103.htm",
    context:
      "Preached in Antioch, Chrysostom expounds Paul’s teaching on Christ’s exaltation as Head over all things to the Church.",
  },
  augustineConf: {
    year: 400,
    approximate: true,
    author: "Augustine of Hippo",
    tradition: "Early Church",
    title: "Confessions",
    url: "https://www.newadvent.org/fathers/110101.htm",
    context:
      "In the opening prayer of his spiritual autobiography, Augustine frames human restlessness as longing for God.",
  },
  augustineSpirit: {
    year: 412,
    author: "Augustine of Hippo",
    tradition: "Early Church",
    title: "On the Spirit and the Letter",
    url: "https://www.newadvent.org/fathers/1502.htm",
    context:
      "Written during the Pelagian controversy, distinguishing the external command of the law from the inward help of divine grace.",
  },
  augustineEnch: {
    year: 420,
    approximate: true,
    author: "Augustine of Hippo",
    tradition: "Early Church",
    title: "Enchiridion on Faith, Hope, and Love",
    url: "https://www.newadvent.org/fathers/1302.htm",
    context:
      "A brief handbook of Christian doctrine in which Augustine defines evil as the privation of good rather than a rival substance.",
  },
  augustineCg14: {
    year: 426,
    approximate: true,
    author: "Augustine of Hippo",
    tradition: "Early Church",
    title: "The City of God",
    url: "https://www.newadvent.org/fathers/120114.htm",
    context:
      "Book XIV examines the origin of the two cities in the fall of humanity and identifies pride as the root of the evil will.",
  },
  augustineCg20: {
    year: 426,
    approximate: true,
    author: "Augustine of Hippo",
    tradition: "Early Church",
    title: "The City of God",
    url: "https://www.newadvent.org/fathers/120120.htm",
    context:
      "Book XX gathers the biblical teaching on the final judgment at Christ’s return.",
  },
  augustineCg22: {
    year: 426,
    approximate: true,
    author: "Augustine of Hippo",
    tradition: "Early Church",
    title: "The City of God",
    url: "https://www.newadvent.org/fathers/120122.htm",
    context:
      "The closing chapter of Augustine’s magnum opus contemplates the eternal Sabbath rest of the redeemed.",
  },
  leoTome: {
    year: 449,
    author: "Leo the Great",
    tradition: "Early Church",
    title: "Tome of Leo (Letter 28)",
    url: "https://www.newadvent.org/fathers/3604028.htm",
    context:
      "Addressed to Flavian of Constantinople and received at the Council of Chalcedon (451) as a classic statement of Christ’s two natures.",
  },
  // Lutheran additions (Book of Concord)
  smallCreed: {
    year: 1529,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Small Catechism · The Creed",
    url: "https://bookofconcord.org/small-catechism/the-creed/",
  },
  smallCmd: {
    year: 1529,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Small Catechism · The Ten Commandments",
    url: "https://bookofconcord.org/small-catechism/ten-commandments/",
  },
  largeCmd: {
    year: 1529,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Large Catechism · The Ten Commandments",
    url: "https://bookofconcord.org/large-catechism/ten-commandments/",
  },
  augsburgSin: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of Original Sin",
    url: "https://bookofconcord.org/augsburg-confession/original-sin/",
  },
  augsburgSon: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of the Son of God",
    url: "https://bookofconcord.org/augsburg-confession/son-of-god/",
  },
  augsburgJust: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of Justification",
    url: "https://bookofconcord.org/augsburg-confession/of-justification/",
  },
  augsburgMin: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of the Ministry",
    url: "https://bookofconcord.org/augsburg-confession/of-the-ministry/",
  },
  augsburgChurch: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of the Church",
    url: "https://bookofconcord.org/augsburg-confession/of-the-church/",
  },
  augsburgRep: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of Repentance",
    url: "https://bookofconcord.org/augsburg-confession/of-repentance/",
  },
  augsburgJudg: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of Christ’s Return to Judgment",
    url: "https://bookofconcord.org/augsburg-confession/of-christs-return-to-judgment/",
  },
  augsburgFreeWill: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of Free Will",
    url: "https://bookofconcord.org/augsburg-confession/of-free-will/",
  },
  augsburgCause: {
    year: 1530,
    author: "Lutheran Princes",
    tradition: "Lutheran",
    title: "Augsburg Confession · Of the Cause of Sin",
    url: "https://bookofconcord.org/augsburg-confession/cause-of-sin/",
  },
  apologyChurch: {
    year: 1531,
    author: "Philip Melanchthon",
    tradition: "Lutheran",
    title: "Apology of the Augsburg Confession · Of the Church",
    url: "https://bookofconcord.org/defense/of-the-church/",
  },
  smalcaldChief: {
    year: 1537,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Smalcald Articles · First and Chief Article",
    url: "https://bookofconcord.org/smalcald-articles/ii/first-and-chief-article/",
  },
  smalcaldSin: {
    year: 1537,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Smalcald Articles · Of Sin",
    url: "https://bookofconcord.org/smalcald-articles/iii/of-sin/",
  },
  smalcaldChurch: {
    year: 1537,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "Smalcald Articles · Of the Church",
    url: "https://bookofconcord.org/smalcald-articles/iii/of-the-church/",
  },
  concordSin: {
    year: 1577,
    author: "Authors of the Formula of Concord",
    tradition: "Lutheran",
    title: "Formula of Concord · Original Sin",
    url: "https://bookofconcord.org/epitome/original-sin/",
  },
  concordChrist: {
    year: 1577,
    author: "Authors of the Formula of Concord",
    tradition: "Lutheran",
    title: "Formula of Concord · The Person of Christ",
    url: "https://bookofconcord.org/epitome/person-of-christ/",
  },
  // Reformed additions
  institutesGod: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Knowledge of God",
    url: "https://www.ccel.org/ccel/calvin/institutes.iii.ii.html",
  },
  institutesMan: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Human Nature",
    url: "https://www.ccel.org/ccel/calvin/institutes.iii.xvi.html",
  },
  institutesSin: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Original Sin",
    url: "https://www.ccel.org/ccel/calvin/institutes.iv.ii.html",
  },
  institutesChrist: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Christ the Mediator",
    url: "https://www.ccel.org/ccel/calvin/institutes.iv.xiii.html",
  },
  institutesSpirit: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Work of the Spirit",
    url: "https://www.ccel.org/ccel/calvin/institutes.v.ii.html",
  },
  institutesRep: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Repentance",
    url: "https://www.ccel.org/ccel/calvin/institutes.v.iv.html",
  },
  institutesJust: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Justification by Faith",
    url: "https://www.ccel.org/ccel/calvin/institutes.v.xii.html",
  },
  institutesChurch: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · The Church",
    url: "https://www.ccel.org/ccel/calvin/institutes.vi.ii.html",
  },
  belgic: {
    year: 1561,
    author: "Guido de Brès",
    tradition: "Reformed",
    title: "Belgic Confession",
    url: "https://www.crcna.org/welcome/beliefs/confessions/belgic-confession",
  },
  heidelberg: {
    year: 1563,
    author: "Zacharias Ursinus and Caspar Olevianus",
    tradition: "Reformed",
    title: "Heidelberg Catechism",
    url: "https://www.crcna.org/welcome/beliefs/confessions/heidelberg-catechism",
  },
  dort: {
    year: 1619,
    author: "Synod of Dort",
    tradition: "Reformed",
    title: "Canons of Dort",
    url: "https://www.crcna.org/welcome/beliefs/confessions/canons-dort",
  },
  shorter: {
    year: 1647,
    author: "Westminster Assembly",
    tradition: "Reformed",
    title: "Westminster Shorter Catechism",
    url: "https://www.opc.org/sc.html",
  },
  turretin: {
    year: 1679,
    author: "Francis Turretin",
    tradition: "Reformed",
    title: "Institutes of Elenctic Theology",
    url: "https://archive.org/details/institutes-of-elenctic-theology-francis-turretin",
    context:
      "Turretin’s three-volume Geneva lectures (1679–1685) became a standard textbook of Reformed scholastic theology across Europe and at Princeton.",
  },
  boston: {
    year: 1720,
    author: "Thomas Boston",
    tradition: "Reformed",
    title: "Human Nature in Its Fourfold State",
    url: "https://archive.org/details/humannatureinits00bostiala",
    context:
      "First preached in the Scottish parishes of Simprin and Ettrick, Boston’s discourses trace human nature across innocence, sin, grace, and eternity.",
  },
  berkhofTrinity: {
    year: 1938,
    author: "Louis Berkhof",
    tradition: "Reformed",
    title: "Systematic Theology · The Holy Trinity",
    url: "https://www.ccel.org/ccel/berkhof/systematictheology.iii.i.viii.html",
  },
  berkhofProvidence: {
    year: 1938,
    author: "Louis Berkhof",
    tradition: "Reformed",
    title: "Systematic Theology · Providence",
    url: "https://www.ccel.org/ccel/berkhof/systematictheology.iii.ii.vi.html",
  },
  berkhofJustification: {
    year: 1938,
    author: "Louis Berkhof",
    tradition: "Reformed",
    title: "Systematic Theology · Justification",
    url: "https://www.ccel.org/ccel/berkhof/systematictheology.vi.ix.html",
  },
  // Baptist additions
  londonFreeWill: {
    ...london,
    title: london.title + " · Of Free Will",
    url: "https://www.the1689confession.com/1689/chapter-9",
  },
  londonJust: {
    ...london,
    title: london.title + " · Of Justification",
    url: "https://www.the1689confession.com/1689/chapter-11",
  },
  londonRep: {
    ...london,
    title: london.title + " · Of Repentance unto Life",
    url: "https://www.the1689confession.com/1689/chapter-15",
  },
  londonJudg: {
    ...london,
    title: london.title + " · Of the Last Judgment",
    url: "https://www.the1689confession.com/1689/chapter-32",
  },
  nhbc: {
    year: 1833,
    author: "New Hampshire Baptist Convention",
    tradition: "Baptist",
    title: "New Hampshire Baptist Confession",
    url: "https://www.ccel.org/ccel/schaff/creeds3/creeds3.v.ii.ii.html",
  },
  spurgeonGod: {
    year: 1855,
    author: "Charles Spurgeon",
    portrait: "spurgeon",
    tradition: "Baptist",
    title: "The Immutability of God",
    url: "https://www.ccel.org/ccel/spurgeon/sermons01.i.html",
  },
  spurgeonSpirit: {
    year: 1855,
    author: "Charles Spurgeon",
    portrait: "spurgeon",
    tradition: "Baptist",
    title: "The Personality of the Holy Ghost",
    url: "https://www.ccel.org/ccel/spurgeon/sermons01.iv.html",
  },
  spurgeonChrist: {
    year: 1855,
    author: "Charles Spurgeon",
    portrait: "spurgeon",
    tradition: "Baptist",
    title: "Christ Crucified",
    url: "https://www.ccel.org/ccel/spurgeon/sermons01.vii.html",
  },
  spurgeonSin: {
    year: 1855,
    author: "Charles Spurgeon",
    portrait: "spurgeon",
    tradition: "Baptist",
    title: "The Carnal Mind Enmity Against God",
    url: "https://www.ccel.org/ccel/spurgeon/sermons01.xix.html",
  },
  spurgeonHeaven: {
    year: 1855,
    author: "Charles Spurgeon",
    portrait: "spurgeon",
    tradition: "Baptist",
    title: "Heaven and Hell",
    url: "https://www.ccel.org/ccel/spurgeon/sermons01.xxxviii.html",
  },
  abstract: {
    year: 1858,
    author: "Southern Baptist Theological Seminary",
    tradition: "Baptist",
    title: "Abstract of Principles",
    url: "https://www.sbts.edu/about/abstract/",
  },
  // Roman Catholic additions
  anselmPros: {
    year: 1078,
    author: "Anselm of Canterbury",
    tradition: "Roman Catholic",
    title: "Proslogion",
    url: "https://www.ccel.org/ccel/anselm/basic_works.iii.iii.html",
    context:
      "Written as a prayerful meditation while prior of Bec, Anselm reflects on God as “a being than which nothing greater can be conceived.”",
  },
  anselmCdh: {
    year: 1098,
    author: "Anselm of Canterbury",
    tradition: "Roman Catholic",
    title: "Cur Deus Homo",
    url: "https://www.ccel.org/ccel/anselm/basic_works.vi.iii.vi.html",
    context:
      "In this dialogue on why God became man, Anselm argues that only one who is both God and man can make satisfaction for human sin.",
  },
  summaExistence: {
    ...summa,
    title: "Summa Theologiae · The existence of God",
    url: "https://www.newadvent.org/summa/1002.htm",
  },
  summaProvidence: {
    ...summa,
    title: "Summa Theologiae · The providence of God",
    url: "https://www.newadvent.org/summa/1022.htm",
  },
  summaSpirit: {
    ...summa,
    title: "Summa Theologiae · The Person of the Holy Ghost",
    url: "https://www.newadvent.org/summa/1036.htm",
  },
  summaSoul: {
    ...summa,
    title: "Summa Theologiae · The human soul",
    url: "https://www.newadvent.org/summa/1075.htm",
  },
  summaImage: {
    ...summa,
    title: "Summa Theologiae · The image of God",
    url: "https://www.newadvent.org/summa/1093.htm",
  },
  summaSin: {
    ...summa,
    title: "Summa Theologiae · Vice and sin",
    url: "https://www.newadvent.org/summa/2071.htm",
  },
  summaGrace: {
    ...summa,
    title: "Summa Theologiae · The necessity of grace",
    url: "https://www.newadvent.org/summa/2109.htm",
  },
  summaHead: {
    ...summa,
    title: "Summa Theologiae · The grace of Christ as Head of the Church",
    url: "https://www.newadvent.org/summa/4008.htm",
  },
  summaPassion: {
    ...summa,
    title: "Summa Theologiae · The Passion of Christ",
    url: "https://www.newadvent.org/summa/4048.htm",
  },
  summaResurrection: {
    year: 1255,
    approximate: true,
    author: "Thomas Aquinas (Supplementum)",
    tradition: "Roman Catholic",
    title: "Summa Theologiae · The resurrection",
    context:
      "Compiled posthumously by Reginald of Piperno from Aquinas’s earlier Commentary on the Sentences (c. 1254–1256).",
    url: "https://www.newadvent.org/summa/5075.htm",
  },
  summaVision: {
    year: 1255,
    approximate: true,
    author: "Thomas Aquinas (Supplementum)",
    tradition: "Roman Catholic",
    title: "Summa Theologiae · The vision of the Divine essence",
    context:
      "Compiled posthumously by Reginald of Piperno from Aquinas’s earlier Commentary on the Sentences (c. 1254–1256).",
    url: "https://www.newadvent.org/summa/5092.htm",
  },
  trentSin: {
    year: 1546,
    author: "Council of Trent",
    tradition: "Roman Catholic",
    title: "Decree Concerning Original Sin",
    url: "https://www.papalencyclicals.net/councils/trent/fifth-session.htm",
  },
  trentJust: {
    year: 1547,
    author: "Council of Trent",
    tradition: "Roman Catholic",
    title: "Decree on Justification",
    url: "https://www.papalencyclicals.net/councils/trent/sixth-session.htm",
  },
  leoSpirit: {
    year: 1897,
    author: "Pope Leo XIII",
    portrait: "leo",
    tradition: "Roman Catholic",
    title: "Divinum Illud Munus",
    url: "https://www.vatican.va/content/leo-xiii/en/encyclicals/documents/hf_l-xiii_enc_09051897_divinum-illud-munus.html",
  },
  piusChurch: {
    year: 1943,
    author: "Pope Pius XII",
    tradition: "Roman Catholic",
    title: "Mystici Corporis Christi",
    url: "https://www.vatican.va/content/pius-xii/en/encyclicals/documents/hf_p-xii_enc_29061943_mystici-corporis-christi.html",
  },
  lumenGentium: {
    year: 1964,
    author: "Second Vatican Council",
    tradition: "Roman Catholic",
    title: "Lumen Gentium",
    url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_en.html",
  },
  gaudiumSpes: {
    year: 1965,
    author: "Second Vatican Council",
    tradition: "Roman Catholic",
    title: "Gaudium et Spes",
    url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651207_gaudium-et-spes_en.html",
  },
  cccSin: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church · The Fall",
    url: "https://www.vatican.va/archive/ENG0015/__P1C.HTM",
  },
  cccChrist: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church · The Son of God Became Man",
    url: "https://www.vatican.va/archive/ENG0015/__P1J.HTM",
  },
  cccSpirit: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church · I Believe in the Holy Spirit",
    url: "https://www.vatican.va/archive/ENG0015/__P1Y.HTM",
  },
  cccGrace: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church · Grace",
    url: "https://www.vatican.va/archive/ENG0015/__P6Z.HTM",
  },
  // Eastern Orthodox additions
  dositheus: {
    year: 1672,
    author: "Dositheos of Jerusalem",
    portrait: "dositheus",
    tradition: "Eastern Orthodox",
    title: "Confession of Dositheos",
    url: "https://www.crivoice.org/creeddositheus.html",
  },
  ocaMan: {
    year: 1972,
    author: "Thomas Hopko",
    tradition: "Eastern Orthodox",
    title: "The Orthodox Faith · Man",
    url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/man",
  },
  ocaSin: {
    year: 1972,
    author: "Thomas Hopko",
    tradition: "Eastern Orthodox",
    title: "The Orthodox Faith · Sin",
    url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/sin",
  },
  ocaRedemption: {
    year: 1972,
    author: "Thomas Hopko",
    tradition: "Eastern Orthodox",
    title: "The Orthodox Faith · Redemption",
    url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/redemption",
  },
  ocaSpirit: {
    year: 1972,
    author: "Thomas Hopko",
    tradition: "Eastern Orthodox",
    title: "The Orthodox Faith · Holy Spirit",
    url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/holy-spirit",
  },
  ocaChurch: {
    year: 1972,
    author: "Thomas Hopko",
    tradition: "Eastern Orthodox",
    title: "The Orthodox Faith · Church",
    url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/church",
  },
  ocaEternal: {
    year: 1972,
    author: "Thomas Hopko",
    tradition: "Eastern Orthodox",
    title: "The Orthodox Faith · Eternal Life",
    url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/eternal-life",
  },
  ocaFaith: {
    year: 1972,
    author: "Thomas Hopko",
    tradition: "Eastern Orthodox",
    title: "The Orthodox Faith · Faith",
    url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/faith",
  },
  damascusFaith: {
    year: 730,
    approximate: true,
    author: "John of Damascus",
    tradition: "Eastern Orthodox",
    title: "An Exact Exposition of the Orthodox Faith",
    context:
      "Writing in the eighth century before the 1054 Schism, John of Damascus synthesized Greek patristic theology and is revered in both Eastern Orthodoxy and the Latin West.",
    url: "https://www.newadvent.org/fathers/33041.htm",
  },
  damascusAngels: {
    year: 730,
    approximate: true,
    author: "John of Damascus",
    tradition: "Eastern Orthodox",
    title: "An Exact Exposition of the Orthodox Faith · Book II",
    url: "https://www.newadvent.org/fathers/33042.htm",
  },
  lateranIV: {
    year: 1215,
    author: "Fourth Lateran Council",
    tradition: "Roman Catholic",
    title: "Confession of Faith (Canon 1)",
    context:
      "Defined against Cathar dualism, affirming that God created both spiritual and corporeal creatures good, and that demons became evil by their own free choice.",
    url: "https://www.papalencyclicals.net/councils/ecum12-2.htm",
  },
  augsburgCivil: {
    year: 1530,
    author: "Philip Melanchthon (Augsburg Confession)",
    tradition: "Lutheran",
    title: "Augsburg Confession · Civil Affairs",
    url: "https://bookofconcord.org/augsburg-confession/civil-affairs/",
  },
  cccMoral: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church",
    url: "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_3/i_freedom_and_responsibility.html",
  },
  cccPeace: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church · Safeguarding Peace",
    url: "https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_two/article_5/iii_safeguarding_peace.html",
  },
  summaLaw: {
    year: 1274,
    author: "Thomas Aquinas",
    tradition: "Roman Catholic",
    title: "Summa Theologiae · On Law",
    url: "https://www.newadvent.org/summa/2091.htm",
  },
  cccNaturalLaw: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church · The Moral Law",
    url: "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_1/i_the_natural_moral_law.html",
  },
  cccMarriage: {
    year: 1992,
    author: "Catholic Church",
    tradition: "Roman Catholic",
    title: "Catechism of the Catholic Church · Matrimony",
    url: "https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_two/article_6/iv_offenses_against_the_dignity_of_marriage.html",
  },
  concordLaw: {
    year: 1577,
    author: "Formula of Concord",
    tradition: "Lutheran",
    title: "Formula of Concord · Epitome",
    url: "https://bookofconcord.org/epitome/third-use-of-the-law/",
  },
  vatican1Faith: {
    year: 1870,
    author: "First Vatican Council",
    tradition: "Roman Catholic",
    title: "Dei Filius · On Faith and Reason",
    url: "https://www.papalencyclicals.net/councils/ecum20.htm",
  },
  origenCelsus: {
    year: 248,
    approximate: true,
    author: "Origen",
    tradition: "Early Church",
    title: "Contra Celsum",
    url: "https://www.newadvent.org/fathers/04161.htm",
  },
  wlcGod: {
    year: 1648,
    author: "Westminster Assembly",
    tradition: "Reformed",
    title: "Westminster Larger Catechism",
    url: "https://www.opc.org/lc.html",
  },
  calvinAngels: {
    year: 1559,
    author: "John Calvin",
    portrait: "calvin",
    tradition: "Reformed",
    title: "Institutes of the Christian Religion · Book I",
    url: "https://ccel.org/ccel/calvin/institutes/institutes.iii.xv.html",
  },
  // Expanded Eastern Orthodox, Early Church, Lutheran, Baptist, Roman Catholic, and Reformed sources
  damascus1: {
    year: 730,
    approximate: true,
    author: "John of Damascus",
    tradition: "Eastern Orthodox",
    title: "Exposition of the Orthodox Faith · Book I",
    url: "https://www.newadvent.org/fathers/33041.htm",
  },
  damascus2: {
    year: 730,
    approximate: true,
    author: "John of Damascus",
    tradition: "Eastern Orthodox",
    title: "Exposition of the Orthodox Faith · Book II",
    url: "https://www.newadvent.org/fathers/33042.htm",
  },
  damascus4: {
    year: 730,
    approximate: true,
    author: "John of Damascus",
    tradition: "Eastern Orthodox",
    title: "Exposition of the Orthodox Faith · Book IV",
    url: "https://www.newadvent.org/fathers/33044.htm",
  },
  const3: {
    year: 681,
    author: "Third Council of Constantinople",
    tradition: "Eastern Orthodox",
    title: "Exposition of Faith",
    url: "https://www.newadvent.org/fathers/3813.htm",
  },
  justinApol1: {
    year: 155,
    approximate: true,
    author: "Justin Martyr",
    tradition: "Early Church",
    title: "First Apology",
    context:
      "Justin Martyr wrote his First Apology in Rome around 155 to explain Christian faith and worship to Emperor Antoninus Pius.",
    url: "https://www.newadvent.org/fathers/0126.htm",
  },
  nyssaMan: {
    year: 379,
    approximate: true,
    author: "Gregory of Nyssa",
    tradition: "Early Church",
    title: "On the Making of Man",
    context:
      "Written around 379 as a sequel to Basil of Caesarea’s Hexaemeron, expounding human creation in God’s image.",
    url: "https://www.newadvent.org/fathers/2914.htm",
  },
  boethius: {
    year: 524,
    author: "Boethius",
    tradition: "Early Church",
    title: "The Consolation of Philosophy",
    context:
      "Composed while imprisoned in Pavia shortly before his execution; Book V shaped Western theology on divine eternity and foreknowledge.",
    url: "https://www.ccel.org/ccel/boethius/consolation/consolation.vi.html",
  },
  orange529: {
    year: 529,
    author: "Second Council of Orange",
    tradition: "Early Church",
    title: "Canons on Grace and Free Will",
    context:
      "Regional Gallic council ratified by Pope Boniface II in 531, rejecting Semi-Pelagianism on the initiative of grace.",
    url: "https://www.crivoice.org/creedorange.html",
  },
  lutherBondage: {
    year: 1525,
    author: "Martin Luther",
    portrait: "luther",
    tradition: "Lutheran",
    title: "The Bondage of the Will",
    url: "https://ccel.org/ccel/luther/bondage/bondage.ix.i.html",
  },
  epitomeFreeWill: {
    year: 1577,
    author: "Authors of the Formula of Concord",
    tradition: "Lutheran",
    title: "Formula of Concord · Epitome II (Free Will)",
    url: "https://bookofconcord.org/epitome/free-will/",
  },
  epitomeElection: {
    year: 1577,
    author: "Authors of the Formula of Concord",
    tradition: "Lutheran",
    title: "Formula of Concord · Epitome XI (Election)",
    url: "https://bookofconcord.org/epitome/election/",
  },
  lcmsScripture: {
    year: 1932,
    author: "Lutheran Church—Missouri Synod",
    tradition: "Lutheran",
    title: "Brief Statement · Holy Scriptures",
    url: "https://www.projectwittenberg.org/pub/resources/text/wittenberg/mosynod/web/doct-01.html",
  },
  lcmsCreation: {
    year: 1932,
    author: "Lutheran Church—Missouri Synod",
    tradition: "Lutheran",
    title: "Brief Statement · Creation",
    url: "https://www.projectwittenberg.org/pub/resources/text/wittenberg/mosynod/web/doct-03.html",
  },
  lcmsMillennium: {
    year: 1932,
    author: "Lutheran Church—Missouri Synod",
    tradition: "Lutheran",
    title: "Brief Statement · The Millennium",
    url: "https://www.projectwittenberg.org/pub/resources/text/wittenberg/mosynod/web/doct-16.html",
  },
  freewillBaptist: {
    year: 1834,
    author: "Free-Will Baptists",
    tradition: "Baptist",
    title: "Treatise on the Faith and Practice of the Free-Will Baptists",
    url: "https://ccel.org/ccel/schaff/creeds3/creeds3.v.ii.iii.html",
  },
  florence: {
    year: 1439,
    author: "Council of Florence",
    tradition: "Roman Catholic",
    title: "Decree of Union (Laetentur Caeli)",
    url: "https://www.papalencyclicals.net/councils/ecum17.htm",
  },
  vatican1: {
    year: 1870,
    author: "First Vatican Council",
    tradition: "Roman Catholic",
    title: "Dei Filius",
    url: "https://www.papalencyclicals.net/councils/ecum20.htm",
  },
  secondHelvetic: {
    year: 1566,
    author: "Heinrich Bullinger",
    tradition: "Reformed",
    title: "Second Helvetic Confession",
    url: "https://ccel.org/ccel/schaff/creeds3/creeds3.v.ix.html",
  },
  edwardsWill: {
    year: 1754,
    author: "Jonathan Edwards",
    tradition: "Reformed",
    title: "Freedom of the Will",
    url: "https://ccel.org/ccel/edwards/will/will.ii.v.html",
  },
  owenDeath: {
    year: 1647,
    author: "John Owen",
    tradition: "Reformed",
    title: "The Death of Death in the Death of Christ",
    url: "https://ccel.org/ccel/owen/deathofdeath/deathofdeath.i.vii.i.html",
  },
  // Anglican
  articles39: {
    year: 1571,
    author: "Church of England",
    tradition: "Anglican",
    title: "Thirty-Nine Articles of Religion",
    url: "https://ccel.org/ccel/schaff/creeds3/creeds3.iv.xi.html",
  },
  anglicanCat: {
    year: 1662,
    author: "Church of England",
    tradition: "Anglican",
    title: "The Anglican Catechism",
    url: "https://ccel.org/ccel/schaff/creeds3/creeds3.iv.xii.html",
  },
  // Anabaptist
  schleitheim: {
    year: 1527,
    author: "Swiss Brethren",
    tradition: "Anabaptist",
    title: "Schleitheim Confession",
    url: "https://courses.washington.edu/hist112/SCHLEITHEIM%20CONFESSION%20OF%20FAITH.htm",
  },
  dordrecht: {
    year: 1632,
    author: "Dutch Mennonites",
    tradition: "Anabaptist",
    title: "Dordrecht Confession of Faith",
    url: "https://en.wikisource.org/wiki/Dordrecht_Confession_of_Faith",
  },
  // Wesleyan
  methodistArticles: {
    year: 1784,
    author: "Methodist Episcopal Church",
    tradition: "Wesleyan",
    title: "Articles of Religion",
    url: "https://ccel.org/ccel/schaff/creeds3/creeds3.v.vi.html",
  },
  wesleyFreeGrace: {
    year: 1739,
    author: "John Wesley",
    tradition: "Wesleyan",
    title: "Sermon 128 · Free Grace",
    url: "https://wesley.nnu.edu/john-wesley/the-sermons-of-john-wesley-1872-edition/sermon-128-free-grace/",
  },
  wesleyJust: {
    year: 1746,
    author: "John Wesley",
    tradition: "Wesleyan",
    title: "Sermon 5 · Justification by Faith",
    url: "https://ccel.org/ccel/wesley/sermons/sermons.v.v.html",
  },
  wesleyAssize: {
    year: 1758,
    author: "John Wesley",
    tradition: "Wesleyan",
    title: "Sermon 15 · The Great Assize",
    url: "https://wesley.nnu.edu/john-wesley/the-sermons-of-john-wesley-1872-edition/sermon-15-the-great-assize/",
  },
  wesleyNewBirth: {
    year: 1760,
    author: "John Wesley",
    tradition: "Wesleyan",
    title: "Sermon 45 · The New Birth",
    url: "https://wesley.nnu.edu/john-wesley/the-sermons-of-john-wesley-1872-edition/sermon-45-the-new-birth/",
  },
  wesleyFall: {
    year: 1782,
    author: "John Wesley",
    tradition: "Wesleyan",
    title: "Sermon 57 · On the Fall of Man",
    url: "https://wesley.nnu.edu/john-wesley/the-sermons-of-john-wesley-1872-edition/sermon-57-on-the-fall-of-man/",
  },
  wesleyChurch: {
    year: 1785,
    author: "John Wesley",
    tradition: "Wesleyan",
    title: "Sermon 74 · Of the Church",
    url: "https://wesley.nnu.edu/john-wesley/the-sermons-of-john-wesley-1872-edition/sermon-74-of-the-church/",
  },
  // Pentecostal
  iphc: {
    year: 1911,
    author: "International Pentecostal Holiness Church",
    tradition: "Pentecostal",
    title: "Articles of Faith",
    url: "https://iphc.org/beliefs/",
  },
  cogDecl: {
    year: 1948,
    author: "Church of God (Cleveland)",
    tradition: "Pentecostal",
    title: "Declaration of Faith",
    url: "https://churchofgod.org/beliefs/declaration-of-faith/",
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
const angels = collection("angels");
const ethics = collection("ethics");
const apologetics = collection("apologetics");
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
  excerpt(
    "turretin",
    "II.16.28",
    "Sufficiency",
    "The perfection of Scripture asserted by us does not exclude either the ecclesiastical ministry (established by God for the setting forth and application of the word) or the internal power of the Holy Spirit necessary for conversion. It only excludes the necessity of another rule for external direction added to the Scriptures to make them perfect. A rule is not therefore imperfect because it requires the hand of the architect for its application.",
  ),
  excerpt(
    "turretin",
    "II.17.13",
    "Clarity",
    "The ignorance and blindness of man are not to be compounded with the obscurity of the Scriptures. The former is often pressed upon the Scriptures, but it is not so, nor can the latter be legitimately inferred from the former no more than that the sun is obscure because it cannot be seen by a blind man.",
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
  god(
    "tertullianPrax",
    "Ch. 2",
    "Trinity",
    "… three, however, not in condition, but in degree; not in substance, but in form; not in power, but in aspect; yet of one substance, and of one condition, and of one power, inasmuch as He is one God …",
  ),
  god(
    "anselmPros",
    "Ch. 2",
    "Knowing God",
    "… this being of which I speak—a being than which nothing greater can be conceived …",
  ),
  god(
    "summaExistence",
    "I, q. 2, a. 3",
    "Knowing God",
    "Therefore it is necessary to arrive at a first mover, put in motion by no other; and this everyone understands to be God.",
    "From Aquinas’s First Way, arguing from motion in the created world to an unmoved mover.",
  ),
  god(
    "largeCmd",
    "I.2",
    "Knowing God",
    "A god means that from which we are to expect all good and to which we are to take refuge in all distress, so that to have a God is nothing else than to trust and believe Him from the [whole] heart …",
  ),
  god(
    "institutesGod",
    "I.1.1",
    "Knowing God",
    "Our wisdom, in so far as it ought to be deemed true and solid Wisdom, consists almost entirely of two parts: the knowledge of God and of ourselves.",
  ),
  god(
    "dositheus",
    "Decree I",
    "Trinity",
    "We believe in one God, true, almighty, and infinite, the Father, the Son, and the Holy Spirit; the Father unbegotten; the Son begotten of the Father before the ages, and consubstantial with Him; and the Holy Spirit proceeding from the Father, and consubstantial with the Father and the Son.",
  ),
  god(
    "spurgeonGod",
    "Sermon No. 1",
    "Knowing God",
    "… the proper study of a Christian is the Godhead. The highest science, the loftiest speculation, the mightiest philosophy, which can ever engage the attention of a child of God, is the name, the nature, the person, the work, the doings, and the existence of the great God whom he calls his Father.",
  ),
  god(
    "turretin",
    "III.7.3",
    "Simplicity",
    "The simplicity of God considered not morally, but physically, is his incommunicable attribute by which the divine nature is conceived by us not only as free from all composition and division, but also as incapable of composition and divisibility.",
  ),
  god(
    "berkhofTrinity",
    "Part I, Ch. VIII",
    "Trinity",
    "The whole undivided essence of God belongs equally to each of the three persons. This means that the divine essence is not divided among the three persons, but is wholly with all its perfection in each one of the persons, so that they have a numerical unity of essence.",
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
  creation(
    "basilHex",
    "I.1",
    "Created order",
    "I am about to speak of the creation of heaven and earth, which was not spontaneous, as some have imagined, but drew its origin from God.",
  ),
  creation(
    "summaProvidence",
    "I, q. 22, a. 1",
    "Providence",
    "… it is necessary that the type of the order of things towards their end should pre-exist in the divine mind: and the type of things ordered towards an end is, properly speaking, providence.",
  ),
  creation(
    "summaImage",
    "I, q. 93, a. 4",
    "Image of God",
    "Since man is said to be the image of God by reason of his intellectual nature, he is the most perfectly like God according to that in which he can best imitate God in his intellectual nature.",
  ),
  creation(
    "smallCreed",
    "II.1",
    "Creator",
    "I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my limbs, my reason, and all my senses, and still preserves them …",
  ),
  creation(
    "augsburgCause",
    "XIX",
    "Providence",
    "… although God does create and preserve nature, yet the cause of sin is the will of the wicked …",
  ),
  creation(
    "heidelberg",
    "Q. 27",
    "Providence",
    "The almighty and ever present power of God by which God upholds, as with his hand, heaven and earth and all creatures, and so rules them … all things, in fact, come to us not by chance but by his fatherly hand.",
  ),
  creation(
    "abstract",
    "Art. IV",
    "Providence",
    "God from eternity, decrees or permits all things that come to pass, and perpetually upholds, directs and governs all creatures and all events; yet so as not in any wise to be the author or approver of sin nor to destroy the free will and responsibility of intelligent creatures.",
  ),
  creation(
    "berkhofProvidence",
    "Part I, Ch. VI",
    "Providence",
    "Providence may be defined as that continued exercise of the divine energy whereby the Creator preserves all His creatures, is operative in all that comes to pass in the world, and directs all things to their appointed end.",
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
  man(
    "irenaeus506",
    "V.6.1",
    "Body and soul",
    "… the perfect man consists in the commingling and the union of the soul receiving the spirit of the Father, and the admixture of that fleshly nature which was moulded after the image of God.",
  ),
  man(
    "irenaeus420",
    "IV.20.7",
    "Vocation",
    "For the glory of God is a living man; and the life of man consists in beholding God.",
  ),
  man(
    "augustineConf",
    "I.1",
    "Vocation",
    "… for You have made us for Yourself, and our hearts are restless until they rest in You.",
  ),
  man(
    "summaSoul",
    "I, q. 75, a. 2",
    "Body and soul",
    "It must necessarily be allowed that the principle of intellectual operation which we call the soul, is a principle both incorporeal and subsistent.",
  ),
  man(
    "smallCmd",
    "I.1",
    "Vocation",
    "We should fear, love, and trust in God above all things.",
    "Luther’s explanation of the First Commandment in the Small Catechism.",
  ),
  man(
    "augsburgFreeWill",
    "XVIII.1–2",
    "Vocation",
    "Of Free Will they teach that man’s will has some liberty to choose civil righteousness, and to work things subject to reason. But it has no power, without the Holy Ghost, to work the righteousness of God, that is, spiritual righteousness …",
  ),
  man(
    "institutesMan",
    "I.15.2",
    "Body and soul",
    "Moreover, there can be no question that man consists of a body and a soul; meaning by soul, an immortal though created essence, which is his nobler part.",
  ),
  man(
    "heidelberg",
    "Q. 1",
    "Vocation",
    "That I am not my own, but belong— body and soul, in life and in death— to my faithful Savior, Jesus Christ.",
    "The opening answer of the Heidelberg Catechism to the question, “What is your only comfort in life and in death?”",
  ),
  man(
    "concordSin",
    "Epitome I.2",
    "Body and soul",
    "We believe, teach, and confess that there is a distinction between man’s nature, not only as he was originally created by God pure and holy and without sin, but also as we have it [that nature] now after the Fall, namely, between the nature [itself], which even after the Fall is and remains a creature of God, and original sin …",
  ),
  man(
    "shorter",
    "Q. 1",
    "Vocation",
    "Man’s chief end is to glorify God, and to enjoy him forever.",
  ),
  man(
    "dositheus",
    "Decree XIV",
    "Body and soul",
    "We believe man in falling by the [original] transgression to have become comparable and similar to the beasts; that is, to have been utterly undone, and to have fallen from his perfection and impassibility, yet not to have lost the nature and power which he had received from the supremely good God. For otherwise he would not be rational, and consequently not a human.",
  ),
  man(
    "londonFreeWill",
    "9.1",
    "Vocation",
    "God has endued the will of man with that natural liberty and power of acting upon choice, that it is neither forced, nor by any necessity of nature determined to do good or evil.",
  ),
  man(
    "nhbc",
    "Art. III",
    "Vocation",
    "We believe that man was created in holiness, under the law of his Maker …",
  ),
  man(
    "catechism",
    "Q. 120",
    "Vocation",
    "With this, that he should know God, love, and glorify him, and so be happy forever.",
    "Philaret answers the question, “With what design did God create man?”",
  ),
  man(
    "abstract",
    "Art. II",
    "Vocation",
    "… to Him all creatures owe the highest love, reverence and obedience.",
  ),
  man(
    "baltimore",
    "Q. 6",
    "Vocation",
    "God made me to know Him, to love Him, and to serve Him in this world, and to be happy with Him forever in the next.",
    "Answering the classic catechism question, “Why did God make you?”",
  ),
  man(
    "gaudiumSpes",
    "§14",
    "Body and soul",
    "Though made of body and soul, man is one. Through his bodily composition he gathers to himself the elements of the material world; thus they reach their crown through him, and through him raise their voice in free praise of the Creator.",
  ),
  man(
    "ocaMan",
    "Vol. I",
    "Vocation",
    "Man is God’s special creature. He is the only one “created in the image and likeness of God” (Gen 1.26). … He is made to breathe “the breath of life” (Gen 2.7), to know God, to have dominion over all that God has made.",
  ),
  man(
    "boston",
    "State I · Man’s Original Righteousness",
    "Vocation",
    "The sum of what I have said, is, that the righteousness wherein man was created was the conformity of all the faculties and powers of his soul to the moral law. This is what we call original righteousness, which man was originally endued with.",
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
  sin(
    "incarnation",
    "§4.4",
    "The fall",
    "Thus, then, God has made man, and willed that he should abide in incorruption; but men, having despised and rejected the contemplation of God, and devised and contrived evil for themselves (as was said in the former treatise), received the condemnation of death with which they had been threatened …",
  ),
  sin(
    "augustineEnch",
    "Ch. 11",
    "Transgression",
    "For what is that which we call evil but the absence of good?",
  ),
  sin(
    "augustineCg14",
    "XIV.13",
    "The fall",
    "And what is pride but the craving for undue exaltation? And this is undue exaltation, when the soul abandons Him to whom it ought to cleave as its end, and becomes a kind of end to itself.",
  ),
  sin(
    "summaSin",
    "I-II, q. 71, a. 6",
    "Transgression",
    "… sin is nothing else than a bad human act. … Again, a human act is evil through lacking conformity with its due measure …",
  ),
  sin(
    "augsburgSin",
    "II.1–2",
    "The fall",
    "Also they teach that since the fall of Adam all men begotten in the natural way are born with sin, that is, without the fear of God, without trust in God, and with concupiscence; and that this disease, or vice of origin, is truly sin …",
  ),
  sin(
    "augsburgCause",
    "XIX",
    "Transgression",
    "Of the Cause of Sin they teach that, although God does create and preserve nature, yet the cause of sin is the will of the wicked, that is, of the devil and ungodly men; which will, unaided of God, turns itself from God …",
  ),
  sin(
    "smalcaldSin",
    "III.I.3",
    "The fall",
    "This hereditary sin is so deep [and horrible] a corruption of nature that no reason can understand it, but it must be [learned and] believed from the revelation of Scriptures …",
  ),
  sin(
    "trentSin",
    "Session V, Canon 1",
    "The fall",
    "… Adam, when he had transgressed the commandment of God in Paradise, immediately lost the holiness and justice wherein he had been constituted; and that he incurred, through the offence of that prevarication, the wrath and indignation of God, and consequently death …",
  ),
  sin(
    "institutesSin",
    "II.1.8",
    "The fall",
    "Original sin, then, may be defined a hereditary corruption and depravity of our nature, extending to all the parts of the soul, which first makes us obnoxious to the wrath of God, and then produces in us works which in Scripture are termed works of the flesh.",
  ),
  sin(
    "dort",
    "III/IV, Art. 1",
    "The fall",
    "Human beings were originally created in the image of God and were furnished in mind with a true and sound knowledge of the Creator and things spiritual, in will and heart with righteousness, and in all emotions with purity; indeed, the whole human being was holy. However, rebelling against God at the devil’s instigation and by their own free will, they deprived themselves of these outstanding gifts.",
  ),
  sin(
    "shorter",
    "Q. 14",
    "Transgression",
    "Sin is any want of conformity unto, or transgression of, the law of God.",
  ),
  sin(
    "dositheus",
    "Decree VI",
    "The fall",
    "We believe the first man created by God to have fallen in Paradise, when, disregarding the Divine commandment, he yielded to the deceitful counsel of the serpent. And as a result hereditary sin flowed to his posterity; so that everyone who is born after the flesh bears this burden, and experiences the fruits of it in this present world.",
  ),
  sin(
    "londonFall",
    "6.1",
    "The fall",
    "Although God created man upright and perfect, and gave him a righteous law, which had been unto life had he kept it, and threatened death upon the breach thereof, yet he did not long abide in this honor …",
  ),
  sin(
    "catechism",
    "Q. 158",
    "The fall",
    "The devil deceived Eve and Adam, and induced them to transgress God's commandment.",
    "Philaret answers how sin passed from the devil to human beings.",
  ),
  sin(
    "spurgeonSin",
    "Sermon No. 20",
    "Transgression",
    "… the best of men have been always the readiest to confess their depravity. The holiest men, the most free from impurity, have always felt it most.",
  ),
  sin(
    "abstract",
    "Art. VI",
    "The fall",
    "God originally created Man in His own image, and free from sin; but, through the temptation of Satan, he transgressed the command of God, and fell from his original holiness and righteousness; whereby his posterity inherit a nature corrupt and wholly opposed to God and His law, are under condemnation, and as soon as they are capable of moral action, become actual transgressors.",
  ),
  sin(
    "ocaSin",
    "Vol. I",
    "Transgression",
    "The word sin means literally “missing the mark.” It means the failure to be what one should be and to do what one should do.",
  ),
  sin(
    "cccSin",
    "§397",
    "The fall",
    "Man, tempted by the devil, let his trust in his Creator die in his heart and, abusing his freedom, disobeyed God's command. This is what man's first sin consisted of. All subsequent sin would be disobedience toward God and lack of trust in his goodness.",
  ),
  sin(
    "boston",
    "State II, Head I",
    "The fall",
    "We have seen what man was, as God made him, a lovely and happy creature; let us view him now as he hath unmade himself; and we shall see him a sinful and miserable creature. This is the sad state we were brought into by the fall; a state as black and doleful, as the former was glorious, and this we commonly call the state of nature, or man’s natural state …",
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
  christ(
    "ignatiusEph",
    "Ch. 7",
    "Incarnation",
    "There is one Physician who is possessed both of flesh and spirit; both made and not made; God existing in flesh; true life in death; both of Mary and of God; first passible and then impassible — even Jesus Christ our Lord.",
  ),
  christ(
    "incarnation",
    "§54.3",
    "Redemption",
    "For He was made man that we might be made God ; and He manifested Himself by a body that we might receive the idea of the unseen Father; and He endured the insolence of men that we might inherit immortality.",
  ),
  christ(
    "leoTome",
    "Ch. 4",
    "Incarnation",
    "For each form does what is proper to it with the co-operation of the other ; that is the Word performing what appertains to the Word, and the flesh carrying out what appertains to the flesh.",
  ),
  christ(
    "anselmCdh",
    "II.6",
    "Redemption",
    "If it be necessary, therefore, as it appears, that the heavenly kingdom be made up of men, and this cannot be effected unless the aforesaid satisfaction be made, which none but God can make and none but man ought to make, it is necessary for the God-man to make it.",
  ),
  christ(
    "summaPassion",
    "III, q. 48, a. 2",
    "Redemption",
    "But by suffering out of love and obedience, Christ gave more to God than was required to compensate for the offense of the whole human race.",
  ),
  christ(
    "smallCreed",
    "II.2",
    "Redemption",
    "I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord, who has redeemed me, a lost and condemned creature, purchased and won [delivered] me from all sins, from death, and from the power of the devil, not with gold or silver, but with His holy, precious blood and with His innocent suffering and death …",
  ),
  christ(
    "augsburgSon",
    "III.1–2",
    "Incarnation",
    "Also they teach that the Word, that is, the Son of God, did assume the human nature in the womb of the blessed Virgin Mary, so that there are two natures, the divine and the human, inseparably enjoined in one Person, one Christ, true God and true man …",
  ),
  christ(
    "institutesChrist",
    "II.12.2",
    "Redemption",
    "… the work to be performed by the Mediator was of no common description: being to restore us to the divine favour, so as to make us, instead of sons of men, sons of God; instead of heirs of hell, heirs of a heavenly kingdom. Who could do this unless the Son of God should also become the Son of man …",
  ),
  christ(
    "belgic",
    "Art. 19",
    "Incarnation",
    "We believe that by being thus conceived the person of the Son has been inseparably united and joined together with human nature, in such a way that there are not two Sons of God, nor two persons, but two natures united in a single person, with each nature retaining its own distinct properties.",
  ),
  christ(
    "belgic",
    "Art. 21",
    "Redemption",
    "We believe that Jesus Christ is a high priest forever according to the order of Melchizedek— made such by an oath— and that he presented himself in our name before his Father, to appease his Father’s wrath with full satisfaction by offering himself on the tree of the cross and pouring out his precious blood for the cleansing of our sins …",
  ),
  christ(
    "concordChrist",
    "Epitome VIII.5",
    "Incarnation",
    "That the divine and human natures in Christ are personally united, so that there are not two Christs, one the Son of God, the other the Son of man, but that one and the same is the Son of God and Son of man …",
  ),
  christ(
    "dositheus",
    "Decree VII",
    "Incarnation",
    "We believe the Son of God, Jesus Christ, to have emptied Himself, … that is, to have taken into His own Person human flesh, being conceived of the Holy Spirit, in the womb of the ever-virgin Mary …",
  ),
  christ(
    "dositheus",
    "Decree VIII",
    "Redemption",
    "We believe our Lord Jesus Christ to be the only mediator, and that in giving Himself a ransom for all He has through His own Blood made a reconciliation between God and man, and that Himself having a care for His own is advocate and propitiation for our sins.",
  ),
  christ(
    "londonChrist",
    "8.2",
    "Incarnation",
    "The Son of God, the second person in the Holy Trinity, being very and eternal God, the brightness of the Father's glory, of one substance and equal with Him who made the world, who upholds and governs all things He has made, did, when the fullness of time was complete, take upon Him man's nature, with all the essential properties and common infirmities of it, yet without sin …",
  ),
  christ(
    "spurgeonChrist",
    "Sermon No. 7",
    "Redemption",
    "But turn aside and see this great sight!—an incarnate God upon the cross; a substitute atoning for mortal guilt; a sacrifice satisfying the vengeance of Heaven, and delivering the rebellious sinner.",
  ),
  christ(
    "abstract",
    "Art. VII",
    "Redemption",
    "Jesus Christ, the only begotten Son of God, is the divinely appointed mediator between God and man. Having taken upon Himself human nature, yet without sin, He perfectly fulfilled the law; suffered and died upon the cross for the salvation of sinners.",
  ),
  christ(
    "ocaRedemption",
    "Vol. I",
    "Redemption",
    "Although Jesus did not sin and did not have to suffer and die, he voluntarily took upon himself the sins of the world and voluntarily gave himself up to suffering and death for the sake of salvation.",
  ),
  christ(
    "cccChrist",
    "§457",
    "Incarnation",
    'The Word became flesh for us in order to save us by reconciling us with God, who "loved us and sent his Son to be the expiation for our sins" …',
  ),
  christ(
    "boston",
    "State III, Head II",
    "Redemption",
    "Fix your thoughts upon him offered to thee in the gospel, as fully suited to thy case; having, by his obedience to the death, perfectly satisfied the justice of God, and brought in everlasting righteousness.",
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
  spirit(
    "cyrilSpirit",
    "XVI.16",
    "Work of the Spirit",
    "First, His coming is gentle; the perception of Him is fragrant; His burden most light; beams of light and knowledge gleam forth before His coming. He comes with the bowels of a true guardian: for He comes to save, and to heal, to teach, to admonish, to strengthen, to exhort, to enlighten the mind …",
  ),
  spirit(
    "basil",
    "IX.22",
    "Work of the Spirit",
    "… perfecting all other things, but Itself in nothing lacking; living not as needing restoration, but as Supplier of life; not growing by additions; but straightway full, self-established, omnipresent, origin of sanctification, light perceptible to the mind …",
    "Basil describes the divine perfection and sanctifying work of the Holy Spirit.",
  ),
  spirit(
    "nazianzus31",
    "§10",
    "Person of the Spirit",
    "What then? Is the Spirit God? Most certainly. Well then, is He Consubstantial? Yes, if He is God.",
  ),
  spirit(
    "summaSpirit",
    "I, q. 36, a. 2",
    "Person of the Spirit",
    "It must be said that the Holy Ghost is from the Son. For if He were not from Him, He could in no wise be personally distinguished from Him …",
    "Aquinas defends the Western Filioque clause by arguing from relations of origin within the Trinity.",
  ),
  spirit(
    "smallCreed",
    "II.3",
    "Work of the Spirit",
    "I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith …",
  ),
  spirit(
    "large",
    "II.36",
    "Person of the Spirit",
    "For as the Father is called Creator, the Son Redeemer, so the Holy Ghost, from His work, must be called Sanctifier, or One that makes holy.",
  ),
  spirit(
    "augsburgMin",
    "V.1–2",
    "Work of the Spirit",
    "For through the Word and Sacraments, as through instruments, the Holy Ghost is given, who works faith; where and when it pleases God, in them that hear the Gospel …",
  ),
  spirit(
    "institutesSpirit",
    "III.1.1",
    "Work of the Spirit",
    "… the Holy Spirit is the bond by which Christ effectually binds us to himself.",
  ),
  spirit(
    "heidelberg",
    "Q. 53",
    "Person of the Spirit",
    "First, that the Spirit, with the Father and the Son, is eternal God. Second, that the Spirit is given also to me, so that, through true faith, he makes me share in Christ and all his benefits, comforts me, and will remain with me forever.",
  ),
  spirit(
    "dort",
    "III/IV, Art. 11",
    "Work of the Spirit",
    "Moreover, when God carries out this good pleasure in the elect, or works true conversion in them, God not only sees to it that the gospel is proclaimed to them outwardly, and enlightens their minds powerfully by the Holy Spirit so that they may rightly understand and discern the things of the Spirit of God …",
  ),
  spirit(
    "dositheus",
    "Decree I",
    "Person of the Spirit",
    "… the Holy Spirit proceeding from the Father, and consubstantial with the Father and the Son.",
  ),
  spirit(
    "nhbc",
    "Art. VII",
    "Work of the Spirit",
    "We believe that, in order to be saved, sinners must be regenerated, or born again; … that regeneration consists in giving a holy disposition to the mind; … that it is effected in a manner above our comprehension by the power of the Holy Spirit …",
  ),
  spirit(
    "catechism",
    "Q. 241",
    "Person of the Spirit",
    "This we know from the following words of Jesus Christ himself: But when the Comforter is come, whom I will send unto you from the Father, even the Spirit of truth, which proceedeth from the Father, he shall testify of me.",
    "Philaret explains the biblical basis for the Eastern Orthodox teaching that the Spirit proceeds from the Father.",
  ),
  spirit(
    "spurgeonSpirit",
    "Sermon No. 4",
    "Person of the Spirit",
    "… the Holy Spirit is truly and actually a person—that he is a subsistence—an existence; or, as we Trinitarians usually say, one person in the essence of the Godhead.",
  ),
  spirit(
    "abstract",
    "Art. VIII",
    "Work of the Spirit",
    "Regeneration is a change of heart, wrought by the Holy Spirit, who quickeneth the dead in trespasses and sins enlightening their minds spiritually and savingly to understand the Word of God, and renewing their whole nature, so that they love and practice holiness.",
  ),
  spirit(
    "leoSpirit",
    "§6",
    "Person of the Spirit",
    "The Holy Ghost is the ultimate cause of all things, since, as the will and all other things finally rest in their end, so He, who is the Divine Goodness and the Mutual Love of the Father and Son, completes and perfects, by His strong yet gentle power, the secret work of man's eternal salvation.",
  ),
  spirit(
    "ocaSpirit",
    "Vol. I",
    "Person of the Spirit",
    "The Holy Spirit bears the title of Lord with God the Father and Christ the Son. He is the Spirit of God and Spirit of Christ. He is eternal, uncreated, and divine; always existing with the Father and the Son; perpetually worshipped and glorified with them in the oneness of the Holy Trinity.",
  ),
  spirit(
    "cccSpirit",
    "§683",
    "Work of the Spirit",
    "This knowledge of faith is possible only in the Holy Spirit: to be in touch with Christ, we must first have been touched by the Holy Spirit. He comes to meet us and kindles faith in us.",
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
  church(
    "ignatiusSmyr",
    "Ch. 8",
    "Headship",
    "… wherever Jesus Christ is, there is the Catholic Church.",
  ),
  church(
    "cyprianUnity",
    "§5",
    "Communion",
    "The Church also is one, which is spread abroad far and wide into a multitude by an increase of fruitfulness. As there are many rays of the sun, but one light; and many branches of a tree, but one strength based in its tenacious root …",
  ),
  church(
    "chrysostomEph",
    "Homily 3",
    "Headship",
    "As though he were lifting it up by some engine, he has raised it up to a vast height, and set it on yonder throne; for where the Head is, there is the body also.",
  ),
  church(
    "summaHead",
    "III, q. 8, a. 1",
    "Headship",
    "As the whole Church is termed one mystic body from its likeness to the natural body of a man, which in divers members has divers acts, … so likewise Christ is called the Head of the Church from a likeness with the human head, in which we may consider three things, viz. order, perfection, and power …",
  ),
  church(
    "augsburgChurch",
    "VII.1",
    "Communion",
    "Also they teach that one holy Church is to continue forever. The Church is the congregation of saints, in which the Gospel is rightly taught and the Sacraments are rightly administered.",
  ),
  church(
    "apologyChurch",
    "VII–VIII.5",
    "Headship",
    "… this Church alone is called the body of Christ, which Christ renews [Christ is its Head, and] sanctifies and governs by His Spirit …",
  ),
  church(
    "smalcaldChurch",
    "III.XII.2",
    "Headship",
    "For, thank God, [to-day] a child seven years old knows what the Church is, namely, the holy believers and lambs who hear the voice of their Shepherd.",
  ),
  church(
    "institutesChurch",
    "IV.1.4",
    "Communion",
    "… there is no other means of entering into life unless she conceive us in the womb and give us birth, unless she nourish us at her breasts, and, in short, keep us under her charge and government, until, divested of mortal flesh, we become like the angels …",
    "Calvin echoes Cyprian in describing the visible Church as the spiritual mother of believers.",
  ),
  church(
    "belgic",
    "Art. 27",
    "Communion",
    "We believe and confess one single catholic or universal church— a holy congregation and gathering of true Christian believers, awaiting their entire salvation in Jesus Christ, being washed by his blood, and sanctified and sealed by the Holy Spirit.",
  ),
  church(
    "heidelberg",
    "Q. 54",
    "Headship",
    "I believe that the Son of God through his Spirit and Word, out of the entire human race, from the beginning of the world to its end, gathers, protects, and preserves for himself a community chosen for eternal life and united in true faith.",
  ),
  church(
    "dositheus",
    "Decree X",
    "Communion",
    "We believe that what is called, or rather is, the Holy Catholic and Apostolic Church in which we have been taught to believe, contains generally all the Faithful in Christ, who, being still on their pilgrimage, have not yet reached their home in the Fatherland [heaven].",
  ),
  church(
    "londonChurch",
    "26.1",
    "Headship",
    "The catholic or universal church, which (with respect to the internal work of the Spirit and truth of grace) may be called invisible, consists of the whole number of the elect, that have been, are, or shall be gathered into one, under Christ, the head thereof; and is the spouse, the body, the fulness of him that fills all in all.",
  ),
  church(
    "nhbc",
    "Art. XIII",
    "Communion",
    "We believe that a visible Church of Christ is a congregation of baptized believers, … associated by covenant in the faith and fellowship of the gospel; … observing the ordinances of Christ …",
  ),
  church(
    "catechism",
    "Q. 253",
    "Headship",
    "It is piously to honor the true Church of Christ, and to obey her doctrine and commandments, from a conviction that grace ever abides in her, and works, teaches, and governs unto salvation, flowing from her one only everlasting Head, the Lord Jesus Christ.",
  ),
  church(
    "abstract",
    "Art. XIV",
    "Headship",
    "The Lord Jesus is the head of the Church, which is composed of all His true disciples, and in Him is invested supremely all power for its government.",
  ),
  church(
    "piusChurch",
    "§1",
    "Communion",
    "The doctrine of the Mystical Body of Christ, which is the Church, was first taught us by the Redeemer Himself. Illustrating as it does the great and inestimable privilege of our intimate union with so exalted a Head, this doctrine by its sublime dignity invites all those who are drawn by the Holy Spirit to study it …",
  ),
  church(
    "lumenGentium",
    "§1",
    "Communion",
    "Since the Church is in Christ like a sacrament or as a sign and instrument both of a very closely knit union with God and of the unity of the whole human race, it desires now to unfold more fully to the faithful of the Church and to the whole world its own inner nature and universal mission.",
  ),
  church(
    "ocaChurch",
    "Vol. I",
    "Communion",
    "The Church is one because God is one, and because Christ and the Holy Spirit are one. There can only be one Church and not many.",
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
  lastThings(
    "tertullianRes",
    "Ch. 8",
    "Resurrection",
    "… the flesh is the very condition on which salvation hinges. And since the soul is, in consequence of its salvation, chosen to the service of God, it is the flesh which actually renders it capable of such service.",
  ),
  lastThings(
    "augustineCg20",
    "XX.1",
    "Judgment",
    "… the last judgment, when Christ is to come from heaven to judge the quick and the dead. For that day is properly called the day of judgment, because in it there shall be no room left for the ignorant questioning why this wicked person is happy and that righteous man unhappy.",
  ),
  lastThings(
    "augustineCg22",
    "XXII.30",
    "Eternal life",
    "There we shall rest and see, see and love, love and praise. This is what shall be in the end without end. For what other end do we propose to ourselves than to attain to the kingdom of which there is no end?",
  ),
  lastThings(
    "summaResurrection",
    "Suppl., q. 75, a. 1, reply 2",
    "Resurrection",
    "Abraham's soul, properly speaking, is not Abraham himself, but a part of him (and the same as regards the others). … But there needs to be life in the whole composite, i.e. the soul and body …",
  ),
  lastThings(
    "summaVision",
    "Suppl., q. 92, a. 1",
    "Eternal life",
    "Consequently, according to us, it must be asserted that our intellect will at length attain to the vision of the Divine essence …",
  ),
  lastThings(
    "smallCreed",
    "II.3",
    "Resurrection",
    "… in which Christian Church He forgives daily and richly all sins to me and all believers, and at the last day will raise up me and all the dead, and will give to me and to all believers in Christ everlasting life.",
  ),
  lastThings(
    "large",
    "II.58",
    "Eternal life",
    "… until we attain to that life where there will be no more forgiveness, but only perfectly pure and holy people, full of godliness and righteousness, removed and free from sin, death, and all evil, in a new, immortal, and glorified body.",
  ),
  lastThings(
    "augsburgJudg",
    "XVII.1–3",
    "Judgment",
    "Also they teach that at the Consummation of the World Christ will appear for judgment, and will raise up all the dead; He will give to the godly and elect eternal life and everlasting joys, but ungodly men and the devils He will condemn to be tormented without end.",
  ),
  lastThings(
    "belgic",
    "Art. 37",
    "Judgment",
    "Finally we believe, according to God’s Word, that when the time appointed by the Lord is come (which is unknown to all creatures) and the number of the elect is complete, our Lord Jesus Christ will come from heaven, bodily and visibly, as he ascended, with great glory and majesty, to declare himself the judge of the living and the dead.",
  ),
  lastThings(
    "heidelberg",
    "Q. 57",
    "Resurrection",
    "Not only will my soul be taken immediately after this life to Christ its head, but also my very flesh will be raised by the power of Christ, reunited with my soul, and made like Christ’s glorious body.",
  ),
  lastThings(
    "heidelberg",
    "Q. 58",
    "Eternal life",
    "Even as I already now experience in my heart the beginning of eternal joy, so after this life I will have perfect blessedness such as no eye has seen, no ear has heard, no human heart has ever imagined: a blessedness in which to praise God forever.",
  ),
  lastThings(
    "dositheus",
    "Decree XVIII",
    "Judgment",
    "We believe that the souls of those that have fallen asleep are either at rest or in torment, according to what each has done; — for when they are separated from their bodies, they depart immediately either to joy, or to sorrow and lamentation; though confessedly neither their enjoyment nor condemnation are complete.",
  ),
  lastThings(
    "londonJudg",
    "32.1",
    "Judgment",
    "God has appointed a day wherein he will judge the world in righteousness, by Jesus Christ; to whom all power and judgment is given of the Father …",
  ),
  lastThings(
    "catechism",
    "Q. 380",
    "Eternal life",
    "From the contemplation of God in light and glory, and from union with him.",
    "Philaret answers whence the happiness of the world to come shall proceed.",
  ),
  lastThings(
    "spurgeonHeaven",
    "Sermon No. 39",
    "Eternal life",
    "“Many shall come from the east and west, and shall sit down with Abraham, and Isaac, and Jacob, in the kingdom of heaven.” I like that text, because it tells me what heaven is, and gives me a beautiful picture of it.",
  ),
  lastThings(
    "abstract",
    "Art. XIX",
    "Resurrection",
    "The bodies of men after death return to dust, but their spirits return immediately to God-the righteous to rest with Him; the wicked, to be reserved under darkness to the judgment. At the last day, the bodies of all the dead, both just and unjust, will be raised.",
  ),
  lastThings(
    "baltimore",
    "Q. 416",
    "Judgment",
    "There is need of a General Judgment, though every one is judged immediately after death, that the providence of God, which, on earth, often permits the good to suffer and the wicked to prosper, may in the end appear just before all men.",
  ),
  lastThings(
    "ocaEternal",
    "Vol. I",
    "Resurrection",
    "Following the Scriptures, Orthodox Christians believe in the goodness of the human body and of all material and physical creation. Thus, in its faith in resurrection and eternal life, the Orthodox Church looks not to some “other world” for salvation, but to this very world so loved by God, resurrected and glorified by Him …",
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
  salvation(
    "irenaeus318",
    "III.18.1",
    "Grace",
    "… when He became incarnate, and was made man, He commenced afresh the long line of human beings, and furnished us, in a brief, comprehensive manner, with salvation; so that what we had lost in Adam — namely, to be according to the image and likeness of God — that we might recover in Christ Jesus.",
  ),
  salvation(
    "augustineSpirit",
    "Ch. 34",
    "Grace",
    "The law was therefore given, in order that grace might be sought; grace was given, in order that the law might be fulfilled.",
  ),
  salvation(
    "augustineSpirit",
    "Ch. 59",
    "Saving faith",
    "… it believes in Him who justifies the ungodly, … and until it arrives at sight, it lives by faith — even the faith which works by love.",
  ),
  salvation(
    "summaGrace",
    "I-II, q. 109, a. 2",
    "Grace",
    "Now in both states human nature needs the help of God as First Mover, to do or wish any good whatsoever …",
    "Aquinas distinguishes human nature in its original integrity before the fall from its corrupted state after the fall.",
  ),
  salvation(
    "augsburgJust",
    "IV.1–3",
    "Saving faith",
    "Also they teach that men cannot be justified before God by their own strength, merits, or works, but are freely justified for Christ’s sake, through faith, when they believe that they are received into favor, and that their sins are forgiven for Christ’s sake, who, by His death, has made satisfaction for our sins. This faith God imputes for righteousness in His sight.",
  ),
  salvation(
    "augsburgRep",
    "XII.2–6",
    "Repentance",
    "Now, repentance consists properly of these two parts: One is contrition, that is, terrors smiting the conscience through the knowledge of sin; the other is faith, which is born of the Gospel, or of absolution, and believes that for Christ’s sake, sins are forgiven, comforts the conscience, and delivers it from terrors.",
  ),
  salvation(
    "smalcaldChief",
    "II.I.4",
    "Grace",
    "Now, since it is necessary to believe this, and it cannot be otherwise acquired or apprehended by any work, law, or merit, it is clear and certain that this faith alone justifies us …",
  ),
  salvation(
    "trentJust",
    "Session VI, Ch. 8",
    "Saving faith",
    "… faith is the beginning of human salvation, the foundation, and the root of all Justification; without which it is impossible to please God, and to come unto the fellowship of His sons: but we are therefore said to be justified freely, because that none of those things which precede justification-whether faith or works-merit the grace itself of justification.",
  ),
  salvation(
    "institutesRep",
    "III.3.5",
    "Repentance",
    "Wherefore, it seems to me, that repentance may be not inappropriately defined thus: A real conversion of our life unto God, proceeding from sincere and serious fear of God; and consisting in the mortification of our flesh and the old man, and the quickening of the Spirit.",
  ),
  salvation(
    "institutesJust",
    "III.11.2",
    "Grace",
    "Thus we simply interpret justification, as the acceptance with which God receives us into his favor as if we were righteous; and we say that this justification consists in the forgiveness of sins and the imputation of the righteousness of Christ …",
  ),
  salvation(
    "shorter",
    "Q. 86",
    "Saving faith",
    "Faith in Jesus Christ is a saving grace, whereby we receive and rest upon him alone for salvation, as he is offered to us in the gospel.",
  ),
  salvation(
    "dositheus",
    "Decree IX",
    "Saving faith",
    "We believe that no one can be saved without faith. By faith we mean the right notion that is in us concerning God and divine things, which, working by love, that is to say, by [keeping] the Divine commandments, justifies us with Christ; and without this [faith] it is impossible to please God.",
  ),
  salvation(
    "londonJust",
    "11.1",
    "Grace",
    "Those whom God effectually calls, he also freely justifies, not by infusing righteousness into them, but by pardoning their sins, and by accounting and accepting their persons as righteous; not for anything wrought in them, or done by them, but for Christ's sake alone …",
  ),
  salvation(
    "londonRep",
    "15.3",
    "Repentance",
    "This saving repentance is an evangelical grace, whereby a person, being by the Holy Spirit made sensible of the manifold evils of his sin, does, by faith in Christ, humble himself for it with godly sorrow, detestation of it, and self–abhorrancy, praying for pardon and strength of grace …",
  ),
  salvation(
    "catechism",
    "Q. 351",
    "Repentance",
    "Penitence is a Sacrament, in which he who confesses his sins is, on the outward declaration of pardon by the priest, inwardly loosed from his sins by Jesus Christ himself.",
  ),
  salvation(
    "abstract",
    "Art. X",
    "Saving faith",
    "Saving faith is the belief, on God’s authority, of whatsoever is revealed in His Word concerning Christ; accepting and resting upon Him alone for justification and eternal life. It is wrought in the heart by the Holy Spirit, and is accompanied by all other saving graces, and leads to a life of holiness.",
  ),
  salvation(
    "ocaFaith",
    "Vol. I",
    "Saving faith",
    "Faith is the foundation of Christian life. … The fundamental condition of the Christian life is faith, for with faith come hope and love …",
  ),
  salvation(
    "cccGrace",
    "§1996",
    "Grace",
    "Our justification comes from the grace of God. Grace is favor, the free and undeserved help that God gives us to respond to his call to become children of God, adoptive sons, partakers of the divine nature and of eternal life.",
  ),
  salvation(
    "berkhofJustification",
    "Part IV, Ch. IX",
    "Grace",
    "Justification is a judicial act of God, in which He declares, on the basis of the righteousness of Jesus Christ, that all the claims of the law are satisfied with respect to the sinner.",
  ),
  // Angels, Satan & Demons
  angels(
    "damascusAngels",
    "II.3",
    "Holy angels",
    "An angel, then, is an intelligent essence, in perpetual motion, with free-will, incorporeal, ministering to God, having obtained by grace an immortal nature.",
  ),
  angels(
    "lateranIV",
    "Canon 1",
    "Fallen angels",
    "The devil and other demons were created by God naturally good, but they became evil by their own doing.",
  ),
  angels(
    "calvinAngels",
    "I.14.9",
    "Holy angels",
    "Angels are the dispensers and administrators of the Divine beneficence toward us; they regard our safety, undertake our defense, direct our ways, and exercise a constant solicitude that no evil befall us.",
  ),
  angels(
    "catechism",
    "Q. 122",
    "Fallen angels",
    "Evil spirits are fallen angels, who did not keep their first estate, but voluntarily departed from obedience to God, and fell into malice and darkness.",
  ),
  angels(
    "westminster",
    "3.3",
    "Holy angels",
    "By the decree of God, for the manifestation of his glory, some men and angels are predestinated unto everlasting life; and others foreordained to everlasting death.",
  ),
  angels(
    "london",
    "3.3",
    "Holy angels",
    "By the decree of God, for the manifestation of his glory, some men and angels are predestinated, or foreordained to eternal life through Jesus Christ, to the praise of his glorious grace.",
  ),
  // Ethics
  ethics(
    "augsburgCivil",
    "Art. XVI",
    "Just war",
    "Lawful civil ordinances are good works of God, and it is right for Christians to bear civil office, to sit as judges, to judge matters by the Imperial and other existing laws, to award just punishments, and to engage in just wars.",
  ),
  ethics(
    "cccMoral",
    "§1734",
    "Conscience",
    "Freedom makes man responsible for his acts to the extent that they are voluntary.",
  ),
  ethics(
    "cccPeace",
    "§2313",
    "Just war",
    "Non-combatants, wounded soldiers, and prisoners must be respected and treated humanely.",
  ),
  ethics(
    "westminster",
    "9.1",
    "Conscience",
    "God hath endued the will of man with that natural liberty, that it is neither forced, nor, by any absolute necessity of nature, determined to good, or evil.",
  ),
  ethics(
    "londonFreeWill",
    "9.1",
    "Conscience",
    "God hath endued the will of man with that natural liberty and power of acting upon choice, that it is neither forced, nor by any necessity of nature determined to do good or evil.",
  ),
  ethics(
    "dositheus",
    "Decree XIV",
    "Conscience",
    "We believe man in falling by the transgression became comparable and like unto the beasts, that is, he was utterly undone, and fell from his perfection and impassibility, yet did not lose the nature and power which he had received from the supremely good God.",
  ),
  ethics(
    "summaLaw",
    "I-II, q. 91, a. 2",
    "Natural law",
    "… the natural law is nothing else than the rational creature’s participation of the eternal law.",
  ),
  ethics(
    "cccNaturalLaw",
    "§1954",
    "Natural law",
    "The natural law expresses the original moral sense which enables man to discern by reason the good and the evil, the truth and the lie.",
  ),
  ethics(
    "westminster",
    "19.2",
    "Natural law",
    "This law, after his fall, continued to be a perfect rule of righteousness; and, as such, was delivered by God upon Mount Sinai, in ten commandments, and written in two tables …",
  ),
  ethics(
    "westminster",
    "23.1",
    "Civil magistrate",
    "God, the supreme Lord and King of all the world, hath ordained civil magistrates, to be, under him, over the people, for his own glory, and the public good: and, to this end, hath armed them with the power of the sword …",
  ),
  ethics(
    "schleitheim",
    "Art. VI",
    "Civil magistrate",
    "The sword is ordained of God outside the perfection of Christ. It punishes and puts to death the wicked, and guards and protects the good. … Within the perfection of Christ, however, only the ban is used for a warning and for the exclusion of the one who has sinned …",
  ),
  ethics(
    "articles39",
    "Art. XXXVII",
    "Civil magistrate",
    "The King’s Majesty hath the chief power in this Realm of England, and other his Dominions … It is lawful for Christian men, at the commandment of the Magistrate, to wear weapons, and serve in the wars.",
  ),
  ethics(
    "concordLaw",
    "Epitome VI.1",
    "Moral law",
    "Although the truly believing and truly converted to God and justified Christians are liberated and made free from the curse of the Law, yet they should daily exercise themselves in the Law of the Lord …",
  ),
  ethics(
    "westminster",
    "19.6",
    "Moral law",
    "Although true believers be not under the law, as a covenant of works, to be thereby justified, or condemned; yet is it of great use to them, as well as to others; in that, as a rule of life informing them of the will of God, and their duty, it directs and binds them to walk accordingly …",
  ),
  ethics(
    "london",
    "19.5",
    "Moral law",
    "The moral law doth for ever bind all, as well justified persons as others, to the obedience thereof, and that not only in regard of the matter contained in it, but also in respect of the authority of God the Creator, who gave it …",
  ),
  ethics(
    "cccMarriage",
    "§2384",
    "Marriage & divorce",
    "Divorce is a grave offense against the natural law. It claims to break the contract, to which the spouses freely consented, to live with each other till death.",
  ),
  ethics(
    "westminster",
    "24.5–6",
    "Marriage & divorce",
    "In the case of adultery after marriage, it is lawful for the innocent party to sue out a divorce: and, after the divorce, to marry another, as if the offending party were dead. … nothing but adultery, or such willful desertion as can no way be remedied by the church, or civil magistrate, is cause sufficient of dissolving the bond of marriage.",
  ),
  ethics(
    "dordrecht",
    "Art. XII",
    "Marriage & divorce",
    "We also confess that there is in the church of God an honorable state of matrimony between two believers of the different sexes, as God first instituted the same in paradise between Adam and Eve …",
  ),
  // Apologetics
  apologetics(
    "damascusFaith",
    "I.3",
    "Theistic arguments",
    "But things that are created must be the work of some maker, and the maker cannot have been created.",
  ),
  apologetics(
    "summaExistence",
    "I, q. 2, a. 3",
    "Theistic arguments",
    "It is certain, and evident to our senses, that in the world some things are in motion. … Therefore it is necessary to arrive at a first mover, put in motion by no other; and this everyone understands to be God.",
  ),
  apologetics(
    "wlcGod",
    "Q. 2",
    "Natural knowledge",
    "The very light of nature in man, and the works of God, declare plainly that there is a God; but his Word and Spirit only do sufficiently and effectually reveal him unto men for their salvation.",
  ),
  apologetics(
    "london",
    "1.1",
    "Natural knowledge",
    "Although the light of nature, and the works of creation and providence do so far manifest the goodness, wisdom, and power of God, as to leave men inexcusable; yet are they not sufficient to give that knowledge of God and his will which is necessary unto salvation.",
  ),
  apologetics(
    "institutesGod",
    "I.3.1",
    "Natural knowledge",
    "That there exists in the human mind, and indeed by natural instinct, some sense of Deity, we hold to be beyond dispute, since God himself, to prevent any man from pretending ignorance, has endued all men with some idea of his Godhead.",
  ),
  apologetics(
    "catechism",
    "Q. 47",
    "Natural knowledge",
    "The contemplation of the visible world leads us to acknowledge the invisible Creator, though full saving knowledge is given by Divine Revelation.",
  ),
  apologetics(
    "vatican1Faith",
    "Ch. 4",
    "Apologetic method",
    "Even though faith is above reason, there can never be any real disagreement between faith and reason, since it is the same God who reveals the mysteries and infuses faith, and who has endowed the human mind with the light of reason.",
  ),
  apologetics(
    "institutes",
    "I.7.5",
    "Apologetic method",
    "Therefore, illumined by his power, we believe neither by our own nor by anyone else’s judgment that Scripture is from God; but above human judgment we affirm with utter certainty … that it has flowed to us from the very mouth of God by the ministry of men.",
  ),
  apologetics(
    "origenCelsus",
    "I.2",
    "Miracles & evidence",
    "Moreover, I have to say that the Gospel has a demonstration of its own, more divine than any established by Grecian dialectics. And this diviner method is called by the apostle the ‘manifestation of the Spirit and of power’: of ‘the Spirit,’ on account of the prophecies … and of ‘power,’ because of the signs and wonders which we must believe to have been performed.",
  ),
  apologetics(
    "vatican1Faith",
    "Ch. 3",
    "Miracles & evidence",
    "Nevertheless, in order that the submission of our faith should be in accordance with reason, it was God’s will that there should be linked to the internal assistance of the Holy Spirit external indications of his revelation, that is to say divine acts, and first and foremost miracles and prophecies.",
  ),
  apologetics(
    "justinApol1",
    "Ch. 46",
    "Other religions",
    "We have been taught that Christ is the first-born of God, and we have declared above that He is the Word of whom every race of men were partakers; and those who lived reasonably are Christians, even though they have been thought atheists …",
  ),
  apologetics(
    "lumenGentium",
    "§16",
    "Other religions",
    "Those also can attain to salvation who through no fault of their own do not know the Gospel of Christ or His Church, yet sincerely seek God and moved by grace strive by their deeds to do His will as it is known to them through the dictates of conscience.",
  ),
  apologetics(
    "westminster",
    "10.4",
    "Other religions",
    "Much less can men, not professing the Christian religion, be saved in any other way whatsoever, be they never so diligent to frame their lives according to the light of nature, and the laws of that religion they do profess.",
  ),
  apologetics(
    "articles39",
    "Art. XVIII",
    "Other religions",
    "They also are to be had accursed that presume to say, That every man shall be saved by the Law or Sect which he professeth, so that he be diligent to frame his life according to that Law, and the light of Nature. For holy Scripture doth set out unto us only the Name of Jesus Christ, whereby men must be saved.",
  ),
  // Expanded entries across all 10 doctrines and 10 traditions
  // Scripture
  excerpt(
    "damascus4",
    "IV.17",
    "Authority",
    "It is one and the same God Whom both the Old and the New Testament proclaim, Who is praised and glorified in the Trinity … For He Himself worked out our salvation for which all Scripture and all mystery exists.",
  ),
  excerpt(
    "secondHelvetic",
    "Ch. I",
    "Authority",
    "We believe and confess the Canonical Scriptures of the holy prophets and apostles of both Testaments to be the true Word of God, and to have sufficient authority of themselves, not of men.",
  ),
  excerpt(
    "articles39",
    "Art. VI",
    "Sufficiency",
    "Holy Scripture containeth all things necessary to salvation: so that whatsoever is not read therein, nor may be proved thereby, is not to be required of any man, that it should be believed as an article of the Faith, or be thought requisite or necessary to salvation.",
  ),
  excerpt(
    "dordrecht",
    "Art. V",
    "Authority",
    "… before His ascension He instituted His New Testament, and, since it was to be and remain an eternal Testament, that He confirmed and sealed the same with His precious blood, and gave and left it to His disciples, yea, charged them so highly with it, that neither angel nor man may alter it, nor add to it nor take away from it …",
  ),
  excerpt(
    "methodistArticles",
    "Art. V",
    "Sufficiency",
    "The Holy Scriptures contain all things necessary to salvation; so that whatsoever is not read therein, nor may be proved thereby, is not to be required of any man that it should be believed as an article of faith, or be thought requisite or necessary to salvation.",
  ),
  excerpt(
    "freewillBaptist",
    "Ch. I",
    "Inspiration",
    "These are the Old and New Testaments; they were written by holy men, inspired by the Holy Spirit, and contain God’s revealed will to man. They are a sufficient and infallible guide in religious faith and practice.",
  ),
  excerpt(
    "vatican1",
    "Ch. 2",
    "Inspiration",
    "These books the church holds to be sacred and canonical … because, being written under the inspiration of the holy Spirit, they have God as their author, and were as such committed to the church.",
  ),
  excerpt(
    "iphc",
    "Art. 5",
    "Inspiration",
    "We believe in the verbal and plenary inspiration of the Holy Scriptures, known as the Bible, composed of sixty-six books and divided into two departments, Old and New Testaments. We believe the Bible is the Word of God, the full and complete revelation of the plan and history of redemption.",
  ),
  excerpt(
    "lcmsScripture",
    "§1",
    "Inspiration",
    "We teach that the Holy Scriptures differ from all other books in the world in that they are the Word of God. They are the Word of God because the holy men of God who wrote the Scriptures wrote only that which the Holy Ghost communicated to them by inspiration …",
  ),
  // God
  god(
    "boethius",
    "V.6",
    "Attributes",
    "Eternity is the simultaneous and complete possession of infinite life.",
  ),
  god(
    "damascus1",
    "I.8",
    "Trinity",
    "We believe, then, in One God, one beginning, having no beginning, uncreate, unbegotten, imperishable and immortal, everlasting, infinite, uncircumscribed, boundless, of infinite power, simple, uncompound, incorporeal …",
  ),
  god(
    "damascus1",
    "I.3",
    "Knowing God",
    "For, as we said, the knowledge of the existence of God is implanted in us by nature.",
  ),
  god(
    "secondHelvetic",
    "Ch. III",
    "Unity",
    "We believe and teach that God is one in essence or nature, subsisting by himself, all-sufficient in himself, invisible, without a body, infinite, eternal, the Creator of all things both visible and invisible …",
  ),
  god(
    "articles39",
    "Art. I",
    "Trinity",
    "There is but one living and true God, everlasting, without body, parts, or passions; of infinite power, wisdom, and goodness; the Maker, and Preserver of all things both visible and invisible. And in unity of this Godhead there be three Persons, of one substance, power, and eternity; the Father, the Son, and the Holy Ghost.",
  ),
  god(
    "dordrecht",
    "Art. I",
    "Unity",
    "… we confess with the mouth, and believe with the heart, with all the pious, according to the holy Scriptures, in one eternal, almighty, and incomprehensible God, Father, Son, and Holy Ghost, and in none more, nor in any other …",
  ),
  god(
    "methodistArticles",
    "Art. I",
    "Trinity",
    "There is but one living and true God, everlasting, without body or parts, of infinite power, wisdom, and goodness; the Maker and Preserver of all things, visible and invisible. And in unity of this Godhead there are three persons, of one substance, power, and eternity, the Father, the Son, and the Holy Ghost.",
  ),
  god(
    "freewillBaptist",
    "Ch. II",
    "Attributes",
    "The Scriptures teach that there is only one true and living God, who is a Spirit, self-existent, eternal, immutable, omnipresent, omniscient, omnipotent, independent, good, wise, holy, just, and merciful; the Creator, Preserver, and Governor of the universe …",
  ),
  god(
    "vatican1",
    "Ch. 2",
    "Knowing God",
    "God, the source and end of all things, can be known with certainty from the consideration of created things, by the natural power of human reason …",
  ),
  god(
    "iphc",
    "Art. 1",
    "Trinity",
    "We believe there is but one living and true God, everlasting, of infinite power, wisdom and goodness; Maker and Preserver of all things, both visible and invisible. And in the unity of this Godhead, there are three Persons of one substance of eternal being, and equal in holiness, justice, wisdom, power, and dignity; the Father, the Son, and the Holy Ghost.",
  ),
  // Creation
  creation(
    "damascus2",
    "II.3",
    "Out of nothing",
    "He is Himself the Maker and Creator of the angels: for He brought them out of nothing into being and created them after His own image, an incorporeal race, a sort of spirit or immaterial fire …",
  ),
  creation(
    "secondHelvetic",
    "Ch. VII",
    "Creator",
    "This good and almighty God created all things, both visible and invisible, by his eternal Word, and preserves the same also by his eternal Spirit …",
  ),
  creation(
    "articles39",
    "Art. I",
    "Creator",
    "There is but one living and true God, everlasting, without body, parts, or passions; of infinite power, wisdom, and goodness; the Maker, and Preserver of all things both visible and invisible.",
  ),
  creation(
    "dordrecht",
    "Art. I",
    "Providence",
    "Of this same one God, who worketh all in all, we believe and confess that He is the Creator of all things visible and invisible; that He, in six days, created, made, and prepared, heaven and earth, and the sea, and all that in them is; and that He still governs and upholds the same and all His works through His wisdom, might, and the word of His power.",
  ),
  creation(
    "methodistArticles",
    "Art. I",
    "Providence",
    "There is but one living and true God, everlasting, without body or parts, of infinite power, wisdom, and goodness; the Maker and Preserver of all things, visible and invisible.",
  ),
  creation(
    "freewillBaptist",
    "Ch. III.1",
    "Providence",
    "God exercises a providential care and superintendence over all his creatures, and governs the world in wisdom and mercy, according to the testimony of his Word.",
  ),
  creation(
    "lcmsCreation",
    "§5",
    "Creator",
    "We teach that God has created heaven and earth, and that in the manner and in the space of time recorded in the Holy Scriptures, especially Gen. 1 and 2, namely, by His almighty creative word, and in six days.",
  ),
  creation(
    "iphc",
    "Art. 1",
    "Creator",
    "We believe there is but one living and true God, everlasting, of infinite power, wisdom and goodness; Maker and Preserver of all things, both visible and invisible.",
  ),
  // Man
  man(
    "nyssaMan",
    "Ch. V",
    "Vocation",
    "God is love, and the fount of love … the Fashioner of our nature has made this to be our feature too: for hereby, He says, shall all men know that you are my disciples, if you love one another …",
  ),
  man(
    "articles39",
    "Art. X",
    "Vocation",
    "The condition of Man after the fall of Adam is such, that he can not turn and prepare himself, by his own natural strength and good works, to faith, and calling upon God.",
  ),
  man(
    "dordrecht",
    "Art. I",
    "Body and soul",
    "He created the first man, the father of us all, Adam; whom He formed of the dust of the ground, and breathed into his nostrils the breath of life, so that he became a living soul, created by God in His own image and likeness, in righteousness and true holiness …",
  ),
  man(
    "wesleyFall",
    "I.1",
    "Body and soul",
    "God did not make him mere matter, a piece of senseless, unintelligent clay; but a spirit, like himself, although clothed with a material vehicle. As such he was endued with understanding; with a will including various affections; and with liberty …",
  ),
  man(
    "edwardsWill",
    "I.5",
    "Vocation",
    "… the plain and obvious meaning of the words Freedom and Liberty, in common speech, is power, opportunity, or advantage, that any one has, to do as he pleases. Or in other words, his being free from hindrance or impediment in the way of doing, or conducting in any respect, as he wills.",
  ),
  man(
    "cogDecl",
    "§7",
    "Vocation",
    "We believe … Holiness to be God’s standard of living for His people.",
  ),
  // Sin
  sin(
    "orange529",
    "Canon 1",
    "The fall",
    "If anyone denies that it is the whole man, that is, both body and soul, that was “changed for the worse” through the offense of Adam’s sin, but believes that the freedom of the soul remains unimpaired … he is deceived by the error of Pelagius …",
  ),
  sin(
    "lutherBondage",
    "Section IX",
    "The fall",
    "God foreknows nothing by contingency, but that He foresees, purposes, and does all things according to His immutable, eternal, and infallible will. By this thunderbolt, “Free-will” is thrown prostrate, and utterly dashed to pieces.",
  ),
  sin(
    "secondHelvetic",
    "Ch. VIII",
    "The fall",
    "Man was from the beginning created of God after the image of God, in righteousness and true holiness, good and upright; but by the instigation of the serpent and his own fault, falling from the goodness and uprightness, he became subject to sin, death, and divers calamities …",
  ),
  sin(
    "articles39",
    "Art. IX",
    "The fall",
    "Original Sin standeth not in the following of Adam (as the Pelagians do vainly talk); but it is the fault and corruption of the Nature of every man, that naturally is engendered of the offspring of Adam …",
  ),
  sin(
    "dordrecht",
    "Art. II",
    "The fall",
    "We believe and confess, according to the holy Scriptures, that these our first parents, Adam and Eve, did not continue long in this glorious state in which they were created, but that they, seduced by the subtlety and deceit of the serpent, and the envy of the devil, transgressed the high commandment of God and became disobedient to their Creator …",
  ),
  sin(
    "methodistArticles",
    "Art. VII",
    "The fall",
    "Original sin standeth not in the following of Adam (as the Pelagians do vainly talk), but it is the corruption of the nature of every man, that naturally is engendered of the offspring of Adam, whereby man is very far gone from original righteousness, and of his own nature inclined to evil, and that continually.",
  ),
  sin(
    "cogDecl",
    "§4",
    "Transgression",
    "We believe … That all have sinned and come short of the glory of God and that repentance is commanded of God for all and necessary for forgiveness of sins.",
  ),
  // Christ
  christ(
    "justinApol1",
    "Ch. 46",
    "Incarnation",
    "We have been taught that Christ is the first-born of God, and we have declared above that He is the Word of whom every race of men were partakers …",
  ),
  christ(
    "const3",
    "Exposition",
    "Incarnation",
    "For when we confess two natures and two natural wills, and two natural operations in our one Lord Jesus Christ, we do not assert that they are contrary or opposed one to the other … nor as though separated in two persons or subsistences …",
  ),
  christ(
    "articles39",
    "Art. II",
    "Incarnation",
    "The Son, which is the Word of the Father, begotten from everlasting of the Father, the very and eternal God, and of one substance with the Father, took Man’s nature in the womb of the blessed Virgin, of her substance: so that two whole and perfect Natures, that is to say, the Godhead and Manhood, were joined together in one Person, never to be divided, whereof is one Christ, very God, and very Man …",
  ),
  christ(
    "dordrecht",
    "Art. IV",
    "Incarnation",
    "… this previously promised Messiah, Redeemer, and Saviour, proceeded from God, was sent, and, according to the prediction of the prophets, and the testimony of the evangelists, came into the world, yea, into the flesh, was made manifest, and the Word Himself became flesh and man …",
  ),
  christ(
    "owenDeath",
    "I.1",
    "Redemption",
    "By the end of the death of Christ, we mean in general, both, — first, that which his Father and himself intended in it; and, secondly, that which was effectually fulfilled and accomplished by it.",
  ),
  christ(
    "methodistArticles",
    "Art. XX",
    "Redemption",
    "The offering of Christ, once made, is that perfect redemption, propitiation, and satisfaction for all the sins of the whole world, both original and actual; and there is none other satisfaction for sin but that alone.",
  ),
  christ(
    "freewillBaptist",
    "Ch. VI.1",
    "Redemption",
    "Christ gave himself a sacrifice for the sins of the world, and thus made salvation possible for all men. He died for us, suffering in our stead, to make known the righteousness of God, that he might be just in justifying sinners who believe in his Son.",
  ),
  christ(
    "iphc",
    "Art. 2",
    "Incarnation",
    "We believe that the Son, who is the Word of the Father, the very and eternal God, of one substance with the Father, took man’s nature in the womb of the blessed virgin; so that two whole and perfect natures, that is to say, the Godhead and the manhood were joined together in one Person, never to be divided, whereof is one Christ, very God and perfect man …",
  ),
  // The Holy Spirit
  spirit(
    "florence",
    "Session VI",
    "Person of the Spirit",
    "… the holy Spirit is eternally from the Father and the Son, and has his essence and his subsistent being from the Father together with the Son, and proceeds from both eternally as from one principle and a single spiration.",
  ),
  spirit(
    "articles39",
    "Art. V",
    "Person of the Spirit",
    "The Holy Ghost, proceeding from the Father and the Son, is of one substance, majesty, and glory, with the Father and the Son, very and eternal God.",
  ),
  spirit(
    "dordrecht",
    "Art. VII",
    "Work of the Spirit",
    "Concerning baptism we confess that all penitent believers, who, through faith, regeneration, and the renewing of the Holy Ghost, are made one with God, and are written in heaven, must, upon such Scriptural confession of faith, and renewing of life, be baptized with water …",
  ),
  spirit(
    "methodistArticles",
    "Art. IV",
    "Person of the Spirit",
    "The Holy Ghost, proceeding from the Father and the Son, is of one substance, majesty, and glory with the Father and the Son, very and eternal God.",
  ),
  spirit(
    "wesleyNewBirth",
    "II.5",
    "Work of the Spirit",
    "It is the change wrought in the whole soul by the almighty Spirit of God when it is “created anew in Christ Jesus;” when it is “renewed after the image of God, in righteousness and true holiness” …",
  ),
  spirit(
    "iphc",
    "Art. 4",
    "Person of the Spirit",
    "We believe the Holy Ghost, proceeding from the Father and the Son, is of one substance, majesty and glory with the Father and the Son, very and eternal God.",
  ),
  spirit(
    "iphc",
    "Art. 11",
    "Work of the Spirit",
    "We believe that the Pentecostal baptism of the Holy Ghost and fire is obtainable by a definite act of appropriating faith on the part of the fully cleansed believer, and the initial evidence of the reception of this experience is speaking with other tongues as the Spirit gives utterance …",
  ),
  // The Church
  church(
    "schleitheim",
    "Art. I",
    "Communion",
    "Baptism shall be given to all those who have learned repentance and amendment of life, and who believe truly that their sins are taken away by Christ, and to all those who walk in the resurrection of Jesus Christ … This excludes all infant baptism …",
  ),
  church(
    "secondHelvetic",
    "Ch. XVII",
    "Headship",
    "… therefore it is necessary that there always should have been, and should be at this day, and to the end of the world, a Church—that is, a company of the faithful called and gathered out of the world; a communion, I say, of all saints …",
  ),
  church(
    "articles39",
    "Art. XIX",
    "Communion",
    "The visible Church of Christ is a congregation of faithful men, in the which the pure Word of God is preached, and the Sacraments be duly ministered according to Christ’s ordinance, in all those things that of necessity are requisite to the same.",
  ),
  church(
    "anglicanCat",
    "On the Sacraments",
    "Communion",
    "The body and blood of Christ, which are verily and indeed taken and received by the faithful in the Lord’s Supper.",
  ),
  church(
    "dordrecht",
    "Art. VIII",
    "Communion",
    "We believe in, and confess a visible church of God, namely, those who, as has been said before, truly repent and believe, and are rightly baptized; who are one with God in heaven, and rightly incorporated into the communion of the saints here on earth.",
  ),
  church(
    "methodistArticles",
    "Art. XIII",
    "Communion",
    "The visible Church of Christ is a congregation of faithful men, in which the pure Word of God is preached, and the sacraments duly administered, according to Christ’s ordinance, in all those things that of necessity are requisite to the same.",
  ),
  church(
    "wesleyChurch",
    "I.5",
    "Headship",
    "… the catholic or universal Church; that is, all the Christians under heaven.",
  ),
  church(
    "iphc",
    "Art. 14",
    "Communion",
    "We believe it is the responsibility of every believer to dedicate his life to carrying out the work of the Great Commission …",
  ),
  // Last Things
  lastThings(
    "damascus4",
    "IV.27",
    "Resurrection",
    "We believe also in the resurrection of the dead. For there will be in truth, there will be, a resurrection of the dead, and by resurrection we mean resurrection of bodies.",
  ),
  lastThings(
    "articles39",
    "Art. IV",
    "Resurrection",
    "Christ did truly rise again from death, and took again his body, with flesh, bones, and all things appertaining to the perfection of Man’s nature; wherewith he ascended into Heaven, and there sitteth, until he return to judge all Men at the last day.",
  ),
  lastThings(
    "dordrecht",
    "Art. XVIII",
    "Judgment",
    "… in the last day all men who shall have died, and fallen asleep, shall be awaked and quickened, and shall rise again, through the incomprehensible power of God … and shall be placed before the judgment seat of Christ, and the good be separated from the wicked …",
  ),
  lastThings(
    "wesleyAssize",
    "II.1",
    "Judgment",
    "… “the dead, small and great:” all universally, all without exception, all of every age, sex, or degree; all that ever lived and died, or underwent such a change as will be equivalent with death.",
  ),
  lastThings(
    "lcmsMillennium",
    "§42",
    "Judgment",
    "With the Augsburg Confession (Art. XVII) we reject every type of millennialism, or Chiliasm … Over against this, Scripture clearly teaches, and we teach accordingly, that the kingdom of Christ on earth will remain under the cross until the end of the world …",
  ),
  lastThings(
    "iphc",
    "Art. 6",
    "Eternal life",
    "We believe that eternal life with God in heaven is a portion of the reward of the finally righteous; and that everlasting banishment from the presence of the Lord and unending torture in hell are the wages of the persistently wicked …",
  ),
  lastThings(
    "cogDecl",
    "§13",
    "Resurrection",
    "We believe … In the premillennial second coming of Jesus. First, to resurrect the righteous dead and to catch away the living saints to Him in the air. Second, to reign on the earth a thousand years.",
  ),
  // Salvation
  salvation(
    "orange529",
    "Canon 5",
    "Grace",
    "If anyone says that not only the increase of faith but also its beginning and the very desire for faith … belongs to us by nature and not by a gift of grace, that is, by the inspiration of the Holy Spirit amending our will and turning it from unbelief to faith … he is proved to be an adversary of the apostolic dogmas …",
  ),
  salvation(
    "articles39",
    "Art. XI",
    "Saving faith",
    "We are accounted righteous before God, only for the merit of our Lord and Saviour Jesus Christ by Faith, and not for our own works or deservings. Wherefore, that we are justified by Faith only, is a most wholesome Doctrine, and very full of comfort …",
  ),
  salvation(
    "epitomeFreeWill",
    "II.18",
    "Grace",
    "… man’s will in his conversion is pure passive, that is, that it does nothing whatever … when God’s Spirit, through the Word heard or the use of the holy Sacraments, lays hold upon man’s will, and works in man the new birth and conversion.",
  ),
  salvation(
    "epitomeElection",
    "XI.5",
    "Grace",
    "The predestination or eternal election of God, however, extends only over the godly, beloved children of God, being a cause of their salvation, which He also provides, as well as disposes what belongs thereto.",
  ),
  salvation(
    "dordrecht",
    "Art. VI",
    "Repentance",
    "We believe and confess, that, since the imagination of man’s heart is evil from his youth, and, therefore, prone to all unrighteousness, sin, and wickedness, the first lesson of the precious New Testament of the Son of God is repentance and reformation of life …",
  ),
  salvation(
    "wesleyFreeGrace",
    "§2–3",
    "Grace",
    "The grace or love of God, whence cometh our salvation, is FREE IN ALL, and FREE FOR ALL. First. It is free in all to whom it is given. It does not depend on any power or merit in man; no, not in any degree, neither in whole, nor in part.",
  ),
  salvation(
    "wesleyJust",
    "II.1",
    "Saving faith",
    "The plain scriptural notion of justification is pardon, the forgiveness of sins. It is that act of God the Father, hereby, for the sake of the propitiation made by the blood of his Son, he “showeth forth his righteousness (or mercy) by the remission of the sins that are past.”",
  ),
  salvation(
    "methodistArticles",
    "Art. VIII",
    "Grace",
    "The condition of man after the fall of Adam is such that he can not turn and prepare himself, by his own natural strength and works, to faith and calling upon God; wherefore we have no power to do good works, pleasant and acceptable to God, without the grace of God by Christ preventing us, that we may have a good will, and working with us, when we have that good will.",
  ),
  salvation(
    "freewillBaptist",
    "Ch. XV",
    "Grace",
    "There are strong grounds to hope that the truly regenerate will persevere unto the end and be saved, through the power of divine grace which is pledged for their support; but their future obedience and final salvation are neither determined nor certain; since, through infirmity and manifold temptations, they are in danger of falling …",
  ),
  salvation(
    "iphc",
    "Art. 8",
    "Saving faith",
    "We believe, teach and firmly maintain the scriptural doctrine of justification by faith alone …",
  ),
];
export type Entry = (typeof entries)[number];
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

function getAuthorityTier(workKey: string, title: string): AuthorityTier {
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
