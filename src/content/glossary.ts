import { readingStudies } from "./readingStudies";
import { languageTerms } from "./languageTerms";
import type { Area } from "../studies";

export type GlossaryTerm = {
  id: string;
  term: string;
  original?: string;
  language?: "Greek" | "Latin" | "Hebrew";
  area: Area;
  definition: string;
  studies: readonly string[];
};

export const glossaryTerms: readonly GlossaryTerm[] = [
  {
    id: "sola-scriptura",
    term: "Sola Scriptura",
    original: "sola Scriptura",
    language: "Latin",
    area: "scripture",
    definition:
      "“By Scripture alone.” The Reformation principle that canonical Scripture is the sole infallible norm (norma normans) for Christian faith and practice, to which church councils, creeds, and traditions remain subordinate.",
    studies: ["authority", "interpretation", "canon"],
  },
  {
    id: "theopneustos",
    term: "Verbal & Plenary Inspiration",
    original: "θεόπνευστος (theopneustos)",
    language: "Greek",
    area: "scripture",
    definition:
      "From 2 Timothy 3:16 (“God-breathed”). The teaching that God superintended the human authors of Scripture so that the whole text, down to its words, carries divine authority without overriding human personality.",
    studies: ["inspiration", "inerrancy"],
  },
  {
    id: "perspicuity",
    term: "Perspicuity (Clarity) of Scripture",
    original: "perspicuitas Scripturae",
    language: "Latin",
    area: "hermeneutics",
    definition:
      "The doctrine that while not all passages are equally plain, everything necessary for salvation is sufficiently clear in Scripture to be understood through ordinary reading and the illumination of the Spirit.",
    studies: ["interpretation", "illumination", "authority"],
  },
  {
    id: "analogia-scripturae",
    term: "Analogy of Scripture",
    original: "analogia Scripturae",
    language: "Latin",
    area: "hermeneutics",
    definition:
      "The hermeneutical rule that Scripture interprets Scripture: obscure or contested passages are read in the light of clearer, fuller biblical teaching.",
    studies: ["interpretation", "inerrancy"],
  },
  {
    id: "deuterocanon",
    term: "Deuterocanon / Apocrypha",
    original: "δευτεροκανονικά",
    language: "Greek",
    area: "scripture",
    definition:
      "Books included in the Greek Septuagint and affirmed as canonical by Roman Catholic and Eastern Orthodox traditions, but excluded from the Hebrew Bible and Protestant Old Testament canon.",
    studies: ["canon", "authority"],
  },
  {
    id: "incommunicable-attributes",
    term: "Incommunicable Attributes",
    original: "attributa incommunicabilia",
    language: "Latin",
    area: "god",
    definition:
      "Divine perfections that belong uniquely to God and are not shared by creatures in the same way—such as aseity, simplicity, infinity, eternity, immutability, omnipresence, omniscience, and omnipotence—highlighting God’s transcendence.",
    studies: [
      "aseity",
      "simplicity",
      "infinity",
      "eternity",
      "immutability",
      "omnipresence",
      "omniscience",
      "omnipotence",
    ],
  },
  {
    id: "communicable-attributes",
    term: "Communicable Attributes",
    original: "attributa communicabilia",
    language: "Latin",
    area: "god",
    definition:
      "Divine perfections that God shares analogically with rational creatures made in his image—such as spirituality, wisdom, truthfulness, goodness, love, mercy, holiness, righteousness, and blessedness—though in God they exist infinitely and perfectly.",
    studies: [
      "spirituality",
      "wisdom",
      "truthfulness",
      "goodness",
      "love",
      "mercy-grace",
      "holiness",
      "righteousness",
      "wrath",
      "blessedness",
    ],
  },
  {
    id: "aseity",
    term: "Divine Aseity",
    original: "a se",
    language: "Latin",
    area: "god",
    definition:
      "God’s self-existence and complete independence: God has life in himself and depends on nothing outside himself for his being, wisdom, or blessedness.",
    studies: ["aseity", "omniscience", "cosmological", "ex-nihilo"],
  },
  {
    id: "divine-simplicity",
    term: "Divine Simplicity",
    original: "simplicitas Dei",
    language: "Latin",
    area: "god",
    definition:
      "The classical theistic doctrine that God is not composed of parts, matter, or separable properties; God’s attributes are identical with his one indivisible essence.",
    studies: ["simplicity", "trinity", "omniscience"],
  },
  {
    id: "impassibility",
    term: "Divine Impassibility",
    original: "impassibilitas",
    language: "Latin",
    area: "god",
    definition:
      "The classical doctrine that God cannot be overwhelmed, harmed, or involuntarily altered by external forces or unstable creaturely passions, securing his steadfast love and faithfulness.",
    studies: ["immutability", "wrath", "love"],
  },
  {
    id: "homoousios",
    term: "Homoousios",
    original: "ὁμοούσιος",
    language: "Greek",
    area: "trinitarian-theology",
    definition:
      "“Of the same substance / consubstantial.” Adopted at the Council of Nicaea (325) to confess that the Son is fully God, sharing the one divine essence of the Father rather than being a creature.",
    studies: ["trinity", "incarnation", "union"],
  },
  {
    id: "hypostasis",
    term: "Hypostasis & Ousia",
    original: "ὑπόστασις / οὐσία",
    language: "Greek",
    area: "trinitarian-theology",
    definition:
      "The Cappadocian Fathers’ distinction used in Nicene Trinitarianism: God is one essence (ousia) subsisting eternally in three distinct persons (hypostaseis)—Father, Son, and Holy Spirit.",
    studies: ["trinity", "personhood", "union"],
  },
  {
    id: "perichoresis",
    term: "Perichoresis",
    original: "περιχώρησις",
    language: "Greek",
    area: "trinitarian-theology",
    definition:
      "Mutual indwelling or coinherence of the three divine persons in the Trinity, such that Father, Son, and Spirit dwell in one another without confusion of persons or division of essence.",
    studies: ["trinity", "filioque"],
  },
  {
    id: "theodicy",
    term: "Theodicy",
    original: "θεός + δίκη",
    language: "Greek",
    area: "decrees-providence",
    definition:
      "An account seeking to vindicate God’s goodness, justice, and sovereignty in the face of moral and natural evil.",
    studies: ["evil", "decrees", "providence"],
  },
  {
    id: "creatio-ex-nihilo",
    term: "Creatio ex Nihilo",
    original: "creatio ex nihilo",
    language: "Latin",
    area: "creation",
    definition:
      "“Creation out of nothing.” The confession that God freely brought the entire visible and invisible universe into being without pre-existing matter.",
    studies: ["ex-nihilo", "cosmological"],
  },
  {
    id: "concurrence",
    term: "Divine Concurrence",
    original: "concursus divinus",
    language: "Latin",
    area: "decrees-providence",
    definition:
      "The providential teaching that God cooperates with secondary causes so that every creaturely action happens under divine governance without erasing creaturely agency or making God the author of sin.",
    studies: ["providence", "decrees", "evil"],
  },
  {
    id: "imago-dei",
    term: "Imago Dei",
    original: "imago Dei",
    language: "Latin",
    area: "man",
    definition:
      "“Image of God” (Gen 1:26–27). Humanity’s distinctive dignity, relationality, moral vocation, and dominion before God—traditions debate how severely the fall marred or effaced it.",
    studies: ["image", "responsibility", "origins"],
  },
  {
    id: "dichotomy-trichotomy",
    term: "Dichotomy & Trichotomy",
    original: "διχοτομία / τριχοτομία",
    language: "Greek",
    area: "man",
    definition:
      "Accounts of human constitution: dichotomy views human beings as a unity of body and soul/spirit, whereas trichotomy distinguishes soul (psyche) and spirit (pneuma) as separate components.",
    studies: ["body", "intermediate", "resurrection"],
  },
  {
    id: "traducianism",
    term: "Traducianism & Creationism",
    original: "tradux (“shoot, branch”)",
    language: "Latin",
    area: "man",
    definition:
      "Two views of the soul’s origin: creationism holds that God immediately creates each individual soul, while traducianism holds that the soul is transmitted alongside the body from parents.",
    studies: ["soul", "imputation"],
  },
  {
    id: "original-sin",
    term: "Original Sin",
    original: "peccatum originale",
    language: "Latin",
    area: "sin",
    definition:
      "The inherited corruption—and in Western Augustinian theology, inherited guilt—deriving from Adam’s transgression that affects all humanity from birth.",
    studies: ["fall", "imputation", "depravity"],
  },
  {
    id: "total-depravity",
    term: "Total Depravity",
    original: "incapacitas spiritualis",
    language: "Latin",
    area: "sin",
    definition:
      "Not that people are as wicked as possible, but that sin pervades every faculty (mind, will, affections), leaving fallen humanity unable to turn to God apart from prevenient or regenerating grace.",
    studies: ["depravity", "nature-sin", "grace"],
  },
  {
    id: "hypostatic-union",
    term: "Hypostatic Union",
    original: "ἕνωσις καθ᾽ ὑπόστασιν",
    language: "Greek",
    area: "christ",
    definition:
      "Defined at Chalcedon (451): the union of full deity and full humanity in the one person (hypostasis) of Jesus Christ, “without confusion, without change, without division, without separation.”",
    studies: ["union", "incarnation", "impeccability"],
  },
  {
    id: "communicatio-idiomatum",
    term: "Communicatio Idiomatum",
    original: "communicatio idiomatum",
    language: "Latin",
    area: "christ",
    definition:
      "“Communication of properties.” What belongs to Christ’s divine or human nature is truly predicated of his one person; Lutheran and Reformed Christologies diverge over whether divine attributes such as ubiquity are shared directly with his human nature.",
    studies: ["union", "supper", "states"],
  },
  {
    id: "kenosis",
    term: "Kenosis",
    original: "κένωσις (from κενόω)",
    language: "Greek",
    area: "christ",
    definition:
      "“Self-emptying” (Phil 2:7). Classical orthodoxy reads it as Christ’s voluntary veiling of glory and assumption of a servant’s form, not the surrender of divine attributes.",
    studies: ["kenosis", "states", "union"],
  },
  {
    id: "munus-triplex",
    term: "Munus Triplex (Threefold Office)",
    original: "munus triplex",
    language: "Latin",
    area: "redemption-accomplished",
    definition:
      "Christ’s mediatorial work organized into three anointed offices: Prophet (revealing God’s word), Priest (offering himself and interceding), and King (ruling and defending his people).",
    studies: ["offices", "redemption", "states"],
  },
  {
    id: "penal-substitution",
    term: "Penal Substitution & Christus Victor",
    original: "satisfactio vicaria",
    language: "Latin",
    area: "redemption-accomplished",
    definition:
      "Major atonement motifs: Christus Victor emphasizes Christ’s triumph over sin, death, and Satan; penal substitution emphasizes Christ bearing the righteous penalty of sin in the place of sinners.",
    studies: ["redemption", "extent", "justification"],
  },
  {
    id: "filioque",
    term: "Filioque",
    original: "Filioque (“and the Son”)",
    language: "Latin",
    area: "trinitarian-theology",
    definition:
      "The Western addition to the Nicene-Constantinopolitan Creed stating that the Holy Spirit proceeds from the Father “and the Son,” a central theological and conciliar point of division with Eastern Orthodoxy.",
    studies: ["filioque", "trinity", "personhood"],
  },
  {
    id: "charismata",
    term: "Charismata",
    original: "χαρίσματα",
    language: "Greek",
    area: "holy-spirit",
    definition:
      "Spiritual gifts bestowed by the Holy Spirit to build up the church (1 Cor 12–14). Traditions debate whether revelatory and sign gifts (prophecy, tongues, healing) ceased with the apostolic era.",
    studies: ["gifts", "indwelling"],
  },
  {
    id: "ordo-salutis",
    term: "Ordo Salutis",
    original: "ordo salutis",
    language: "Latin",
    area: "salvation",
    definition:
      "“Order of salvation.” The logical sequence by which the Spirit applies Christ’s redemption to believers (calling, regeneration, faith, justification, adoption, sanctification, glorification).",
    studies: ["justification", "regeneration", "grace"],
  },
  {
    id: "imputation",
    term: "Imputation & Forensic Justification",
    original: "λογίζομαι (logizomai)",
    language: "Greek",
    area: "salvation",
    definition:
      "Reckoning or crediting to another’s account. Protestant theology teaches forensic justification—God declares believers righteous by imputing Christ’s righteousness through faith—whereas Catholic theology integrates forgiveness with inward renewal.",
    studies: ["justification", "imputation", "grace"],
  },
  {
    id: "monergism-synergism",
    term: "Monergism & Synergism",
    original: "μόνος + ἔργον / σύν + ἔργον",
    language: "Greek",
    area: "salvation",
    definition:
      "Monergism holds that God alone works regeneration in a spiritually dead sinner; synergism holds that human free will cooperates with divine grace in conversion.",
    studies: ["regeneration", "grace", "depravity"],
  },
  {
    id: "theosis",
    term: "Theosis (Deification)",
    original: "θέωσις",
    language: "Greek",
    area: "salvation",
    definition:
      "Prominent in Patristic and Eastern Orthodox soteriology (cf. 2 Pet 1:4): believers’ participation by grace in the divine energies and likeness, without ever becoming God by essence.",
    studies: ["grace", "justification", "image"],
  },
  {
    id: "perseverance",
    term: "Perseverance of the Saints",
    original: "perseverantia sanctorum",
    language: "Latin",
    area: "salvation",
    definition:
      "The teaching that those truly regenerated and united to Christ are preserved by God’s power to final salvation, contrasting with views that genuine believers may fatally apostatize.",
    studies: ["security", "regeneration", "extent"],
  },
  {
    id: "paedobaptism",
    term: "Paedobaptism & Credobaptism",
    original: "παῖς / credo + βάπτισμα",
    language: "Greek",
    area: "means-of-grace",
    definition:
      "Paedobaptism baptizes infants of believers (grounded in covenant continuity or baptismal regeneration); credobaptism reserves baptism for those making a personal profession of faith.",
    studies: ["baptism", "marks"],
  },
  {
    id: "real-presence",
    term: "Transubstantiation & Real Presence",
    original: "transsubstantiatio",
    language: "Latin",
    area: "means-of-grace",
    definition:
      "Accounts of Christ’s presence in the Eucharist: Catholic transubstantiation (substance becomes body and blood), Lutheran sacramental union (in, with, and under), Reformed spiritual presence, and Baptist/Zwinglian memorial.",
    studies: ["supper", "marks"],
  },
  {
    id: "episcopacy",
    term: "Episcopal, Presbyterian & Congregational Polity",
    original: "ἐπίσκοπος / πρεσβύτερος",
    language: "Greek",
    area: "church",
    definition:
      "Three historic forms of church governance: bishops over dioceses (episcopal), graded assemblies of elders (presbyterian), or autonomous local congregations (congregational).",
    studies: ["episcopal", "marks"],
  },
  {
    id: "four-marks",
    term: "The Four Marks (Notae Ecclesiae)",
    original: "una, sancta, catholica, apostolica",
    language: "Latin",
    area: "church",
    definition:
      "Confessed in the Nicene Creed: the church is One, Holy, Catholic (universal), and Apostolic. Reformers also highlighted the pure preaching of the Word and right administration of the sacraments.",
    studies: ["marks", "episcopal", "missions"],
  },
  {
    id: "angelology",
    term: "Ministering Spirits & Fallen Angels",
    original: "ἄγγελος (angelos, “messenger”)",
    language: "Greek",
    area: "angels",
    definition:
      "Created, rational, incorporeal beings made good by God: elect angels worship God and serve believers, while Satan and fallen angels rebelled and oppose God’s kingdom under divine restraint.",
    studies: ["ministry", "satan", "demons"],
  },
  {
    id: "parousia",
    term: "Parousia",
    original: "παρουσία (“presence, arrival”)",
    language: "Greek",
    area: "last-things",
    definition:
      "The visible, personal, bodily return of Jesus Christ in glory to raise the dead, judge the living and the dead, and renew creation.",
    studies: ["resurrection", "millennium", "rapture"],
  },
  {
    id: "millennialism",
    term: "Amillennialism, Postmillennialism & Premillennialism",
    original: "χίλια ἔτη (chilia etē, “thousand years”)",
    language: "Greek",
    area: "last-things",
    definition:
      "Three readings of Revelation 20: amillennialism sees the thousand years as Christ’s present heavenly reign; postmillennialism expects gospel advance before Christ’s return; premillennialism places Christ’s return before an earthly millennial kingdom.",
    studies: ["millennium", "rapture", "resurrection"],
  },
  {
    id: "intermediate-state",
    term: "Intermediate State",
    original: "status intermedius",
    language: "Latin",
    area: "last-things",
    definition:
      "The condition of human souls between physical death and the general resurrection—variously described as conscious fellowship with Christ, purification (purgatory), or soul sleep.",
    studies: ["intermediate", "body", "resurrection"],
  },
  {
    id: "jus-in-bello",
    term: "Jus ad Bellum & Jus in Bello",
    original: "ius ad bellum / ius in bello",
    language: "Latin",
    area: "ethics",
    definition:
      "The two halves of classical Just War ethics: just cause and legitimate authority for entering war (jus ad bellum), and proportionality plus non-combatant immunity in conducting war (jus in bello).",
    studies: ["conduct", "voluntary", "magistrate"],
  },
  {
    id: "natural-law",
    term: "Natural Law",
    original: "lex naturalis",
    language: "Latin",
    area: "ethics",
    definition:
      "The universal moral order inscribed by God on human nature and discernible by reason—defined by Thomas Aquinas as the rational creature’s participation in the eternal law.",
    studies: ["natural-law", "voluntary", "third-use"],
  },
  {
    id: "third-use-of-the-law",
    term: "Third Use of the Law",
    original: "tertius usus legis",
    language: "Latin",
    area: "ethics",
    definition:
      "The Reformation teaching that beyond restraining evil (first use) and exposing sin (second use), God’s moral law serves regenerate believers as a positive guide for holy living.",
    studies: ["third-use", "natural-law"],
  },
  {
    id: "oikonomia",
    term: "Oikonomia (Pastoral Economy)",
    original: "οἰκονομία",
    language: "Greek",
    area: "ethics",
    definition:
      "In Eastern Orthodox theology, pastoral stewardship that applies canonical norms with mercy in tragic human situations—such as allowing limited remarriage after marital breakdown without abandoning the ideal of lifelong union.",
    studies: ["divorce"],
  },
  {
    id: "natural-theology",
    term: "Natural Theology",
    original: "theologia naturalis",
    language: "Latin",
    area: "epistemology",
    definition:
      "Knowledge of God’s existence and attributes accessible through created order and human reason apart from special revelation—debated across Catholic, Reformed, Lutheran, and Orthodox thinkers.",
    studies: [
      "natural",
      "cosmological",
      "apologetic-method",
      "revelation",
      "existence",
    ],
  },
  {
    id: "presuppositionalism",
    term: "Presuppositional Apologetics",
    original: "apologetica",
    language: "Latin",
    area: "apologetics",
    definition:
      "An apologetic method rooted in Reformed theology holding that human reason is never religiously neutral and that Christian defense must begin from the self-attesting authority of Scripture rather than autonomous proofs.",
    studies: ["apologetic-method", "miracles-evidence", "natural"],
  },
  {
    id: "logos-spermatikos",
    term: "Logos Spermatikos",
    original: "λόγος σπερματικός",
    language: "Greek",
    area: "apologetics",
    definition:
      "Justin Martyr’s phrase (“seed-bearing Word”) describing how Christ, the eternal Logos, scattered sparks of truth across all humanity before the incarnation—often cited in debates over general revelation and inclusivism.",
    studies: ["inclusivism", "natural", "apologetic-method"],
  },
  ...languageTerms,
  ...readingStudies.map(({ area, id, term, definition, study }) => ({
    area,
    id,
    term,
    definition,
    studies: [study],
  })),
];

export function glossaryForStudy(studyId: string): GlossaryTerm[] {
  return glossaryTerms.filter((t) => t.studies.includes(studyId));
}
