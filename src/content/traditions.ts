import { traditionClass } from "../lib/source";
import { traditions, type Tradition } from "./outline";

export interface TraditionProfile {
  name: Tradition;
  slug: string;
  era: string;
  summary: string;
  emphases: string[];
  keyStandards: string[];
}

const profiles: Record<Tradition, Omit<TraditionProfile, "name" | "slug">> = {
  "Early Church": {
    era: "1st–8th centuries",
    summary:
      "The apostolic and patristic witnesses of the first Christian centuries, spanning the Apostolic Fathers, apologists, ecumenical councils, and both Eastern and Western church fathers.",
    emphases: [
      "Formation of the New Testament canon and the rule of faith",
      "Trinitarian orthodoxy (Nicaea, 325; Constantinople, 381) and Chalcedonian Christology (451)",
      "Early liturgical, sacramental, and catechetical consensus across East and West",
    ],
    keyStandards: [
      "Apostles’ Creed",
      "Nicene-Constantinopolitan Creed (381)",
      "Definition of Chalcedon (451)",
    ],
  },
  Lutheran: {
    era: "16th century–present",
    summary:
      "Confessional Protestantism rooted in Martin Luther and the Book of Concord (1580), centered on the distinction between Law and Gospel and justification by grace through faith alone.",
    emphases: [
      "Justification by grace alone through faith alone on account of Christ alone",
      "Real presence of Christ’s body and blood in, with, and under the bread and wine",
      "Scripture as the sole norming norm (norma normans) alongside the ecumenical creeds",
    ],
    keyStandards: [
      "Augsburg Confession (1530)",
      "Small & Large Catechisms (1529)",
      "Formula of Concord (1577)",
    ],
  },
  Reformed: {
    era: "16th century–present",
    summary:
      "The Swiss, Continental, and British confessional tradition shaped by Ulrich Zwingli, John Calvin, and the Westminster and Three Forms of Unity standards.",
    emphases: [
      "Absolute sovereignty of God in creation, providence, and electing grace",
      "Covenant theology uniting Old and New Testament redemptive history",
      "Spiritual real presence in the Lord’s Supper and the regulative principle of worship",
    ],
    keyStandards: [
      "Heidelberg Catechism (1563)",
      "Belgic Confession (1561) & Canons of Dort (1619)",
      "Westminster Confession of Faith (1646)",
    ],
  },
  Anglican: {
    era: "16th century–present",
    summary:
      "The English Reformation tradition anchored in the Thirty-Nine Articles, the Book of Common Prayer, and the historic episcopate, balancing Reformed doctrine with patristic catholicity.",
    emphases: [
      "Sufficiency of Holy Scripture read in conversation with the early councils and fathers",
      "Common prayer, liturgical continuity, and historic episcopal order",
      "Broad pastoral comprehension between Reformed and Anglo-Catholic emphases",
    ],
    keyStandards: [
      "Thirty-Nine Articles of Religion (1571)",
      "Book of Common Prayer",
      "Homilies & Lambeth Quadrilateral",
    ],
  },
  Anabaptist: {
    era: "16th century–present",
    summary:
      "The Radical Reformation heritage emphasizing voluntary believer’s baptism, discipleship in the pattern of the Sermon on the Mount, and the separation of church and state.",
    emphases: [
      "Believer’s baptism as a conscious pledge of faith and discipleship",
      "Nonresistance, peacemaking, and visible congregational accountability",
      "Freedom of conscience and independence of the church from civil coercion",
    ],
    keyStandards: [
      "Schleitheim Confession (1527)",
      "Dordrecht Confession of Faith (1632)",
    ],
  },
  Baptist: {
    era: "17th century–present",
    summary:
      "Congregational Protestant churches—both Particular (Reformed) and General (Arminian)—united by regenerate church membership, believer’s baptism by immersion, and soul liberty.",
    emphases: [
      "Believer’s baptism by immersion for those who profess repentance and faith",
      "Autonomy of the local congregation and priesthood of all believers",
      "Religious liberty and the supremacy of Scripture in faith and practice",
    ],
    keyStandards: [
      "Second London Baptist Confession (1689)",
      "New Hampshire Confession (1833)",
      "Baptist Faith and Message",
    ],
  },
  Wesleyan: {
    era: "18th century–present",
    summary:
      "The Methodist and Holiness tradition flowing from John and Charles Wesley, pairing Reformation faith with prevenient grace, personal assurance, and pursuit of Christian perfection.",
    emphases: [
      "Prevenient grace enabling every person to respond freely to the gospel",
      "Witness of the Spirit and the pursuit of entire sanctification in love",
      "Scripture as primary authority illuminated by tradition, reason, and experience",
    ],
    keyStandards: [
      "Articles of Religion of the Methodist Church (1784)",
      "Standard Sermons of John Wesley",
      "Explanatory Notes Upon the New Testament",
    ],
  },
  Pentecostal: {
    era: "20th century–present",
    summary:
      "Global renewal Christianity emphasizing the continuing gifts of the Holy Spirit, Spirit baptism for empowered witness, divine healing, and expectant eschatology.",
    emphases: [
      "Continuation of apostolic spiritual gifts (charismata) in the life of the church",
      "Baptism in the Holy Spirit empowering believers for mission and holiness",
      "Dynamic Christ-centered worship, healing prayer, and imminent return of Christ",
    ],
    keyStandards: [
      "Statement of Fundamental Truths (Assemblies of God, 1916)",
      "Declaration of Faith (Church of God)",
    ],
  },
  "Roman Catholic": {
    era: "1st century–present",
    summary:
      "The Western apostolic communion in union with the Bishop of Rome, teaching through Scripture, Sacred Tradition, and the living Magisterium across ecumenical councils and papal definitions.",
    emphases: [
      "Unity of Scripture, Sacred Tradition, and the teaching office of the Magisterium",
      "Seven sacraments as efficacious signs of grace, including transubstantiation in the Eucharist",
      "Synergistic justification as both forgiveness of sin and interior renewal by grace",
    ],
    keyStandards: [
      "Council of Trent (1545–1563)",
      "Second Vatican Council (1962–1965)",
      "Catechism of the Catholic Church (1992)",
    ],
  },
  "Eastern Orthodox": {
    era: "1st century–present",
    summary:
      "The Eastern conciliar communion grounded in the Seven Ecumenical Councils, patristic theology, and liturgical life, viewing salvation as participation in the divine life (theosis).",
    emphases: [
      "Theosis (deification) and the distinction between God’s unknowable essence and uncreated energies",
      "Monarchy of the Father in the Trinity and rejection of the unilateral Filioque addition",
      "Continuity of Holy Tradition lived in the Divine Liturgy, iconography, and conciliar episcopacy",
    ],
    keyStandards: [
      "Seven Ecumenical Councils (325–787)",
      "Confession of Dositheus (1672)",
      "Longer Catechism of Philaret of Moscow (1839)",
    ],
  },
};

export const traditionProfiles: readonly TraditionProfile[] = traditions.map(
  (name) => ({
    name,
    slug: traditionClass(name),
    ...profiles[name],
  }),
);

export function getTraditionBySlug(slug: string): TraditionProfile | undefined {
  return traditionProfiles.find((t) => t.slug === slug);
}
