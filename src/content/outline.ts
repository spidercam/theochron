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
export const divisions = {
  foundations: {
    roman: "I",
    number: 1,
    title: "Foundations of Theology",
    label: "Foundations",
    summary:
      "The nature, method, history, epistemology, and defense of Christian theology.",
    description:
      "Explore how Christian traditions define theology, trace doctrinal history, ground religious knowledge, and engage worldviews and apologetics.",
    doctrines: [
      "prolegomena",
      "historical-theology",
      "epistemology",
      "apologetics",
    ],
  },
  "doctrine-of-revelation": {
    roman: "II",
    number: 2,
    title: "The Doctrine of Revelation",
    label: "Revelation",
    summary:
      "God’s self-disclosure in creation and history, the inspired Scriptures, and biblical interpretation.",
    description:
      "Compare how Christian traditions understand general and special revelation, the canon and authority of Scripture, and the principles of hermeneutics.",
    doctrines: ["divine-revelation", "scripture", "hermeneutics"],
  },
  "doctrine-of-god": {
    roman: "III",
    number: 3,
    title: "The Doctrine of God",
    label: "God",
    summary:
      "The being and attributes of God, the mystery of the Trinity, and divine decrees and providence.",
    description:
      "Read classical witnesses on God’s essence and attributes, the triune life of Father, Son, and Holy Spirit, and God’s sovereign rule over history.",
    doctrines: ["god", "trinitarian-theology", "decrees-providence"],
  },
  "creation-humanity-fall": {
    roman: "IV",
    number: 4,
    title: "Creation, Humanity and the Fall",
    label: "Creation & Humanity",
    summary:
      "The created cosmos, angels and demons, human nature in God’s image, and the origin and effects of sin.",
    description:
      "Trace Christian teaching on creation out of nothing, spiritual beings, the image of God, and the fall of humanity into sin.",
    doctrines: ["creation", "angels", "man", "sin"],
  },
  "covenant-redemption": {
    roman: "V",
    number: 5,
    title: "Covenant and Redemption",
    label: "Covenant & Redemption",
    summary:
      "Biblical covenants, the person and work of Jesus Christ, and the person and ministry of the Holy Spirit.",
    description:
      "Examine how God’s redemptive covenants culminate in the incarnation, atonement, and exaltation of Christ and the outpouring of the Holy Spirit.",
    doctrines: [
      "covenant-theology",
      "christ",
      "redemption-accomplished",
      "holy-spirit",
    ],
  },
  "application-of-redemption": {
    roman: "VI",
    number: 6,
    title: "The Application of Redemption",
    label: "Application of Redemption",
    summary:
      "Saving grace, union with Christ, regeneration, faith, justification, adoption, sanctification, and perseverance.",
    description:
      "Explore how the redemption accomplished by Christ is applied to believers by the Holy Spirit across the order of salvation.",
    doctrines: ["salvation"],
  },
  "church-means-of-grace": {
    roman: "VII",
    number: 7,
    title: "The Church and the Means of Grace",
    label: "Church & Means of Grace",
    summary:
      "The nature, marks, and polity of the church alongside the Word, sacraments, worship, and prayer.",
    description:
      "Compare historic Christian views of ecclesiology, church government, baptism, the Lord’s Supper, corporate worship, and prayer.",
    doctrines: ["church", "means-of-grace"],
  },
  "christian-life": {
    roman: "VIII",
    number: 8,
    title: "The Christian Life",
    label: "The Christian Life",
    summary:
      "Christian moral theology, biblical law, spiritual formation, virtues, culture, and vocation.",
    description:
      "Examine Christian teaching on ethics, conscience, civil authority, spiritual disciplines, and faithful engagement with work and culture.",
    doctrines: ["ethics", "spirituality-vocation"],
  },
  consummation: {
    roman: "IX",
    number: 9,
    title: "The Consummation of All Things",
    label: "Consummation",
    summary:
      "Death, the intermediate state, the return of Christ, the millennium, resurrection, final judgment, and the new creation.",
    description:
      "Trace Christian hope regarding the return of Christ, the resurrection of the dead, final judgment, and the renewal of all things.",
    doctrines: ["last-things"],
  },
} as const;

export type Division = keyof typeof divisions;
export const divisionKeys = Object.keys(divisions) as Division[];

export const doctrines = {
  prolegomena: {
    division: "foundations" as Division,
    number: 1,
    title: "Prolegomena",
    label: "Prolegomena",
    summary:
      "The nature, purpose, sources, principles, and method of Christian theology.",
    description:
      "Explore how Christian theologians define theology and dogmatics, order its sources and principia, and relate doctrine to life and the church.",
    topics: ["Nature of theology", "Sources & principia", "Theological method"],
  },
  "historical-theology": {
    division: "foundations" as Division,
    number: 2,
    title: "Historical Theology",
    label: "Historical Theology",
    summary:
      "The development of dogma, ecumenical councils, historic traditions, and doctrinal boundaries.",
    description:
      "Trace how the church formulated orthodoxy through patristic councils, creeds, confessions, and Reformation and post-Reformation debates.",
    topics: [
      "Development of dogma",
      "Creeds & confessions",
      "Orthodoxy & heresy",
    ],
  },
  epistemology: {
    division: "foundations" as Division,
    number: 3,
    title: "Theological Epistemology",
    label: "Epistemology",
    summary:
      "The possibility and foundations of religious knowledge, faith and reason, and the noetic effects of sin.",
    description:
      "Compare classical accounts of how creatures know God, how faith relates to reason, and how sin and renewal shape human understanding.",
    topics: ["Natural knowledge", "Faith & reason", "Knowability of God"],
  },
  apologetics: {
    division: "foundations" as Division,
    number: 4,
    title: "Religion, Worldview and Apologetics",
    label: "Apologetics",
    summary:
      "Human religiosity, Christian worldview, arguments for God’s existence, and the defense of the faith.",
    description:
      "Trace classical arguments from creation and miracles alongside confessional accounts of apologetic method, worldview, and other religions.",
    topics: [
      "Theistic arguments",
      "Apologetic method",
      "Miracles & evidence",
      "Other religions",
    ],
  },
  "divine-revelation": {
    division: "doctrine-of-revelation" as Division,
    number: 5,
    title: "Revelation",
    label: "Revelation",
    summary:
      "God’s self-disclosure through creation, conscience, redemptive history, and Jesus Christ.",
    description:
      "Explore how Christian traditions distinguish general and special revelation, divine accommodation, and the culmination of revelation in Christ.",
    topics: [
      "General revelation",
      "Special revelation",
      "Progressive revelation",
    ],
  },
  scripture: {
    division: "doctrine-of-revelation" as Division,
    number: 6,
    title: "Bibliology",
    label: "Bibliology",
    summary:
      "The formation, canon, inspiration, authority, inerrancy, and sufficiency of Holy Scripture.",
    description:
      "Explore how Christian traditions understand Scripture’s divine and human authorship, canonicity, authority, and relationship to tradition.",
    topics: ["Authority", "Inspiration", "Canon", "Sufficiency", "Tradition"],
  },
  hermeneutics: {
    division: "doctrine-of-revelation" as Division,
    number: 7,
    title: "Hermeneutics",
    label: "Hermeneutics",
    summary:
      "Biblical interpretation, clarity of Scripture, the analogy of faith, and the Spirit’s illumination.",
    description:
      "Compare how Christian traditions interpret biblical texts, relate the Testaments, and understand the Spirit’s illumination in the church.",
    topics: ["Clarity", "Interpretation", "Illumination"],
  },
  god: {
    division: "doctrine-of-god" as Division,
    number: 8,
    title: "Theology Proper",
    label: "Theology Proper",
    summary:
      "The being, names, and incommunicable and communicable attributes of the one true God.",
    description:
      "How can we speak truthfully of God? Read how Christians confess God’s unity, simplicity, aseity, holiness, wisdom, and covenant lordship.",
    topics: ["Knowing God", "Unity", "Attributes", "Simplicity"],
  },
  "trinitarian-theology": {
    division: "doctrine-of-god" as Division,
    number: 9,
    title: "Trinitarian Theology",
    label: "Trinitarian Theology",
    summary:
      "One divine essence in three distinct persons—Father, Son, and Holy Spirit—and their eternal relations.",
    description:
      "Trace Nicene orthodoxy on the consubstantiality of the persons, eternal generation and procession, the Filioque, and inseparable operations.",
    topics: ["Trinity", "Eternal relations"],
  },
  "decrees-providence": {
    division: "doctrine-of-god" as Division,
    number: 10,
    title: "Divine Decrees, Providence and Sovereignty",
    label: "Decrees & Providence",
    summary:
      "God’s eternal counsel, predestination, providence, human freedom, miracles, and the problem of evil.",
    description:
      "Examine classical witnesses on divine sovereignty, preservation and concurrence, election, compatibilism and freedom, and theodicy.",
    topics: ["Providence", "Divine decrees", "Problem of evil"],
  },
  creation: {
    division: "creation-humanity-fall" as Division,
    number: 11,
    title: "Cosmology",
    label: "Cosmology",
    summary:
      "Creation out of nothing, the Genesis days, the created order, and the stewardship and renewal of the cosmos.",
    description:
      "Trace what Christians have taught about creation out of nothing, the six days of Genesis, creation ordinances, and the renewal of creation.",
    topics: ["Creator", "Out of nothing", "Created order"],
  },
  angels: {
    division: "creation-humanity-fall" as Division,
    number: 12,
    title: "Angelology and Demonology",
    label: "Angelology",
    summary:
      "Angelic ranks and ministry, guardian angels, the fall of Satan, demons, and spiritual warfare.",
    description:
      "Read how Christian creeds and theologians describe created spirits, angelic ministry, and the origin and limits of fallen angels.",
    topics: ["Holy angels", "Angelic ministry", "Fallen angels"],
  },
  man: {
    division: "creation-humanity-fall" as Division,
    number: 13,
    title: "Anthropology",
    label: "Anthropology",
    summary:
      "Human origins, the image of God, body and soul, origin of the soul, and human life as male and female.",
    description:
      "What does it mean to be human? Read how Christians describe the image of God, human constitution, freedom, and marriage.",
    topics: ["Image of God", "Body and soul"],
  },
  sin: {
    division: "creation-humanity-fall" as Division,
    number: 14,
    title: "Hamartiology",
    label: "Hamartiology",
    summary:
      "The historical fall, the essence of sin, original sin and imputation, total depravity, and its consequences.",
    description:
      "How did sin enter human life? Explore the fall, Adam’s headship, inherited corruption, and the bondage of the will.",
    topics: ["The fall", "Transgression"],
  },
  "covenant-theology": {
    division: "covenant-redemption" as Division,
    number: 15,
    title: "Covenant Theology",
    label: "Covenant Theology",
    summary:
      "The covenants of redemption, works, and grace, the biblical covenants, and continuity between Testaments.",
    description:
      "Explore how historic confessions trace God’s covenantal dealings from Adam, Noah, Abraham, Moses, and David to fulfillment in Christ.",
    topics: [
      "Covenant of redemption",
      "Covenant of works",
      "Covenant of grace",
      "Biblical covenants",
    ],
  },
  christ: {
    division: "covenant-redemption" as Division,
    number: 16,
    title: "Christology",
    label: "Christology",
    summary:
      "The eternal Sonship, incarnation, two natures, hypostatic union, sinlessness, and Chalcedonian orthodoxy.",
    description:
      "How can Jesus Christ be both truly God and truly man? Read how Christians confess his incarnation and unified person.",
    topics: ["Incarnation"],
  },
  "redemption-accomplished": {
    division: "covenant-redemption" as Division,
    number: 17,
    title: "Christ’s Work and Redemption Accomplished",
    label: "Work of Christ",
    summary:
      "Christ’s threefold office, humiliation and exaltation, the nature and extent of the atonement, and resurrection.",
    description:
      "Examine classical teaching on Christ as Prophet, Priest, and King, substitutionary atonement, definite and universal extent, and his exaltation.",
    topics: ["Redemption", "Atonement"],
  },
  "holy-spirit": {
    division: "covenant-redemption" as Division,
    number: 18,
    title: "Pneumatology",
    label: "Pneumatology",
    summary:
      "The person and deity of the Holy Spirit, his work in redemptive history and believers, and spiritual gifts.",
    description:
      "Who is the Holy Spirit? Compare accounts of his divine personhood, indwelling, fruit, and the exercise of spiritual gifts in the church.",
    topics: ["Person of the Spirit", "Work of the Spirit"],
  },
  salvation: {
    division: "application-of-redemption" as Division,
    number: 19,
    title: "Soteriology",
    label: "Soteriology",
    summary:
      "Saving grace, union with Christ, calling, regeneration, faith, justification, adoption, sanctification, and perseverance.",
    description:
      "How are sinners reconciled to God? Read how Christians understand grace, monergism and synergism, justification by faith, and perseverance.",
    topics: ["Grace", "Repentance", "Saving faith"],
  },
  church: {
    division: "church-means-of-grace" as Division,
    number: 20,
    title: "Ecclesiology",
    label: "Ecclesiology",
    summary:
      "The nature, attributes, marks, purposes, membership, government, offices, and mission of the church.",
    description:
      "What makes the Church one? Consider how Christians describe its marks, apostolicity, polity, headship of Christ, and mission.",
    topics: ["Communion", "Headship"],
  },
  "means-of-grace": {
    division: "church-means-of-grace" as Division,
    number: 21,
    title: "Means of Grace, Sacraments and Worship",
    label: "Means of Grace",
    summary:
      "Word and sacrament, sacramental theology, baptism, the Lord’s Supper, corporate worship, and prayer.",
    description:
      "Compare Christian confessions on how God administers grace through preaching, baptism, the Eucharist, worship, and prayer.",
    topics: ["Sacraments", "Baptism", "Lord’s Supper", "Worship & prayer"],
  },
  ethics: {
    division: "christian-life" as Division,
    number: 22,
    title: "Christian Ethics",
    label: "Christian Ethics",
    summary:
      "Moral foundations, biblical law, conscience, civil authority, sanctity of life, marriage, justice, and truth.",
    description:
      "Examine classical Christian teaching on natural law, conscience, the uses of the moral law, civil authority, marriage, and restraint in war.",
    topics: [
      "Conscience",
      "Just war",
      "Natural law",
      "Civil magistrate",
      "Moral law",
      "Marriage & divorce",
    ],
  },
  "spirituality-vocation": {
    division: "christian-life" as Division,
    number: 23,
    title: "Christian Spirituality, Culture and Vocation",
    label: "Spirituality & Vocation",
    summary:
      "Spiritual formation, Christian virtues, Christ and culture, calling, ordinary work, and public life.",
    description:
      "Read how historic Christianity connects glorifying God with spiritual disciplines, virtue, cultural engagement, and daily vocation.",
    topics: ["Vocation", "Spiritual formation", "Culture & public life"],
  },
  "last-things": {
    division: "consummation" as Division,
    number: 24,
    title: "Eschatology",
    label: "Eschatology",
    summary:
      "Death, the intermediate state, the return of Christ, the millennium, resurrection, final judgment, and the eternal state.",
    description:
      "What hope lies beyond death? Explore Christian teaching on the intermediate state, the return of Christ, resurrection, judgment, and new creation.",
    topics: ["Resurrection", "Judgment", "Eternal life"],
  },
} as const;
export type Doctrine = keyof typeof doctrines;
export const doctrineKeys = Object.keys(doctrines) as Doctrine[];
export function divisionForDoctrine(doctrine: Doctrine): Division {
  return doctrines[doctrine].division;
}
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
