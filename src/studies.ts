import { additionalStudies, chalcedon, nicene } from "./topics";
import {
  traditions,
  entriesById,
  displayYear,
  sourceLink,
  isStandardWork,
  type Doctrine,
  type Tradition,
} from "./catalog";

export type Area = Doctrine;
export const fields: Record<Area, [string, string]> = {
  scripture: ["Scripture", "Bibliology"],
  god: ["God", "Theology Proper"],
  christ: ["Christ", "Christology"],
  "holy-spirit": ["The Holy Spirit", "Pneumatology"],
  man: ["Humanity", "Anthropology"],
  sin: ["Sin", "Hamartiology"],
  salvation: ["Salvation", "Soteriology"],
  angels: ["Angels, Satan & Demons", "Angelology"],
  church: ["The Church", "Ecclesiology"],
  "last-things": ["End Times", "Eschatology"],
  creation: ["Creation", "Doctrine of Creation"],
  ethics: ["Ethics", "Moral Theology"],
  apologetics: ["Apologetics", "Defense of the Faith"],
};
export const areas = Object.keys(fields) as Area[];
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
): Views {
  return {
    "Early Church": early,
    Lutheran: lutheran,
    Reformed: reformed,
    Baptist: baptist,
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
const fathers = "https://www.newadvent.org/fathers/";
const concord = "https://bookofconcord.org/";
const vatican = "https://www.vatican.va/content/catechism/en/";
const lumen =
  "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_en.html";
const west = "https://opc.org/wcf.html";
const dos = "https://www.crivoice.org/creeddositheus.html";
const sbc = "https://bfm.sbc.net/bfm2000/";
const peace = cite(
  "1992",
  "Catechism of the Catholic Church §2313",
  "Non-combatants, wounded soldiers, and prisoners must be respected and treated humanely.",
  vatican +
    "part_three/section_two/chapter_two/article_5/iii_safeguarding_peace.html",
  undefined,
  true,
  "ethics-cccPeace-§2313",
);
const freedom = cite(
  "1992",
  "Catechism of the Catholic Church §1734",
  "Freedom makes man responsible for his acts to the extent that they are voluntary.",
  vatican +
    "part_three/section_one/chapter_one/article_3/i_freedom_and_responsibility.html",
  undefined,
  true,
  "ethics-cccMoral-§1734",
);
const damascus = cite(
  "c. 730",
  "John of Damascus · Exposition of the Orthodox Faith I.3",
  "But things that are created must be the work of some maker, and the maker cannot have been created.",
  fathers + "33041.htm",
  undefined,
  false,
  "apologetics-damascusFaith-I.3",
);
export const studies: Study[] = [
  study(
    "scripture",
    "inerrancy",
    "Inerrancy & Infallibility",
    "Biblical Inerrancy",
    "Everything Scripture affirms is true, including its historical claims.",
    "If God speaks truthfully through human authors, their intended assertions deserve trust. Genre helps distinguish an assertion from an image or parable.",
    "Parallel narratives sometimes differ in order or detail. Critics ask whether imposing modern precision misses what ancient writers meant to teach.",
    "Augustine defends the canonical authors. Later confessions differ over the scope of that claim and who determines the intended sense.",
    views(
      pro(
        "Augustine distinguishes mistakes in copying or interpretation from error by the canonical authors.",
        "irenaeus-II.28.2",
        cite(
          "405",
          "Augustine · Letter 82.3",
          "of these alone do I most firmly believe that the authors were completely free from error.",
          fathers + "1102082.htm",
        ),
      ),
      pro(
        "The Missouri Synod extends biblical inerrancy to historical and geographical matters.",
        cite(
          "1932",
          "Lutheran Church—Missouri Synod · Brief Statement §1",
          "the infallible truth, also in those parts which treat of historical, geographical, and other secular matters",
          "https://www.projectwittenberg.org/pub/resources/text/wittenberg/mosynod/web/doct-01.html",
        ),
      ),
      pro(
        "Westminster grounds trust in the truthfulness of God, the author of Scripture.",
        cite(
          "1646",
          "Westminster Confession 1.4–5",
          "our full persuasion and assurance of the infallible truth and divine authority thereof",
          west,
          undefined,
          true,
        ),
      ),
      pro(
        "The Southern Baptist confession expressly excludes error from Scripture.",
        cite(
          "2000",
          "Baptist Faith and Message I",
          "truth, without any mixture of error, for its matter",
          sbc,
          undefined,
          true,
        ),
      ),
      mixed(
        "Leo XIII affirms full inspiration. Vatican II frames biblical truth in terms of God’s saving purpose.",
        "leo-§20",
        cite(
          "1965",
          "Vatican II · Dei Verbum 11",
          "that truth which God wanted put into sacred writings for the sake of salvation",
          "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html",
        ),
      ),
      none(
        "Jerusalem affirms divine teaching within the Church’s interpretation without defining this modern test.",
        "jerusalem-Decree II",
      ),
    ),
  ),
  study(
    "scripture",
    "authority",
    "Rule of Faith",
    "Scripture Alone",
    "Scripture is the only infallible rule by which the Church judges doctrine.",
    "A public written standard lets the Church test even venerable traditions against the apostolic witness.",
    "The Church transmitted the canon and taught the faith before the New Testament was collected. A text still needs interpretation.",
    "The Reformation dispute concerns the final court of appeal. All six streams read Scripture.",
    views(
      mixed(
        "Cyril appeals to biblical proof while Basil also defends unwritten practices.",
        "cyril-IV.17",
        "basil-XXVII.66",
      ),
      pro(
        "Confessions answer to the prophetic and apostolic writings.",
        "smalcald-II.II.15",
        "concord-Epitome, Rule and Norm §7",
      ),
      pro(
        "Scripture’s authority rests on God’s speech and the Spirit’s witness.",
        "institutes-I.7.2",
        "institutes-I.7.4",
        "turretin-II.16.28",
      ),
      pro(
        "The London confession calls Scripture the sufficient rule and its own interpreter.",
        "london-1.1",
        "london-1.9",
      ),
      con(
        "Scripture and sacred tradition form one deposit entrusted to the Church.",
        "vatican-§10",
      ),
      con(
        "The Church receives Scripture together with its authoritative interpretation.",
        "jerusalem-Decree II",
        "catechism-Q. 23",
      ),
    ),
  ),
  study(
    "god",
    "omniscience",
    "Attributes of God",
    "Omniscience",
    "God knows every truth, including what free creatures will choose.",
    "Knowing an act and causing it are distinct. On a timeless account, God sees the choice without forcing the chooser.",
    "If tomorrow’s choice is already infallibly known, in what sense could the person choose otherwise?",
    "Omniscience, aseity, immutability and omnipresence are commonly called incommunicable attributes. Love, holiness, justice and mercy are described as communicable. The dispute concerns how certainty relates to freedom, not a formal church division.",
    views(
      pro(
        "Augustine includes human choices within divine foreknowledge.",
        cite(
          "c. 415",
          "Augustine · City of God V.9",
          "He who foreknew all the causes of things would certainly among those causes not have been ignorant of our wills.",
          fathers + "120105.htm",
        ),
      ),
      pro(
        "The Formula of Concord includes future events, even evil acts, within foreknowledge.",
        cite(
          "1577",
          "Formula of Concord · Epitome XI",
          "the foreknowledge of God is nothing else than that God knows all things before they happen",
          concord + "epitome/",
          undefined,
          true,
        ),
      ),
      pro(
        "Westminster describes God’s knowledge as infinite and independent of creatures.",
        "god-westminster-2.2",
      ),
      pro(
        "The London confession rules out uncertainty in God’s knowledge.",
        cite(
          "1689",
          "Second London Confession 2.2",
          "His knowledge is infinite, infallible, and independent upon the creature",
          "https://www.the1689confession.com/1689/chapter-2",
          undefined,
          true,
        ),
      ),
      pro(
        "Aquinas explains how God knows contingent events in the eternal present.",
        cite(
          "c. 1268",
          "Thomas Aquinas · Summa Theologiae I.14.13",
          "all things that are in time are present to God from eternity",
          "https://www.newadvent.org/summa/1014.htm#article13",
        ),
      ),
      pro(
        "Philaret names omniscience among the divine attributes.",
        "god-catechism-Q. 86",
      ),
    ),
  ),
  study(
    "god",
    "trinity",
    "Trinitarianism",
    "One God in Three Persons",
    "Father, Son and Holy Spirit are distinct persons sharing one undivided divine being.",
    "The formula preserves worship of the Son and Spirit alongside biblical monotheism.",
    "Personal distinction is difficult to explain without suggesting three beings or reducing the persons to roles.",
    "Early arguments about the divinity of the Spirit lead into broad agreement here. Eternal generation describes the Son’s relation to the Father. The Spirit’s procession remains a separate dispute.",
    views(
      pro(
        "Tertullian distinguishes the three while guarding divine unity.",
        nicene(
          "",
          "For",
          "The Son shares the Father’s being and the Spirit is worshipped with both.",
        ).citation,
        "god-tertullianPrax-Ch. 2",
        "god-cyril-IV.16",
      ),
      pro(
        "The Augsburg Confession pairs one essence with three persons.",
        "god-large-II.7",
        "god-augsburg-I.3",
      ),
      pro(
        "Each person possesses the whole divine essence.",
        "god-westminster-2.3",
        "god-berkhofTrinity-Part I, Ch. VIII",
      ),
      pro("The three share the whole, undivided essence.", "god-londonGod-2.3"),
      pro(
        "The Baltimore Catechism affirms equality of the Spirit with Father and Son.",
        "holy-spirit-baltimore-Q. 96",
      ),
      pro(
        "Philaret and Jerusalem confess one God in three persons.",
        "god-dositheus-Decree I",
        "god-catechism-Q. 95",
      ),
    ),
  ),
  study(
    "creation",
    "ex-nihilo",
    "Origins",
    "Creation out of Nothing",
    "God created the world without any pre-existing material.",
    "If all being depends on God, even matter cannot be a second eternal principle.",
    "Ordinary making always starts with something. Critics ask what it means to speak of making without any material.",
    "The ancient dispute concerned eternal matter. The sources below address dependence on God, not the age of the earth.",
    views(
      pro(
        "Athanasius contrasts divine creation with the rearrangement of matter.",
        "creation-incarnation-§3.1",
      ),
      none(
        "Luther confesses God as maker without detailing the material question here.",
        "creation-smallCreed-II.1",
      ),
      pro(
        "Westminster explicitly says God made the world from nothing.",
        "creation-westminster-4.1",
      ),
      none(
        "London names all created things without specifying prior material in this excerpt.",
        "creation-londonCreation-4.1",
      ),
      pro(
        "Aquinas distinguishes producing all being from changing an existing thing.",
        "creation-creating-I, q. 45, a. 4, reply 3",
      ),
      pro(
        "Philaret teaches that even the beginning of the world depends on God.",
        "creation-catechism-Q. 111",
      ),
    ),
  ),
  study(
    "creation",
    "providence",
    "Divine Providence",
    "God’s Continuing Care",
    "God actively sustains and governs creation after bringing it into being.",
    "Dependence on God would not end at the first moment of existence. Ordinary causes can themselves be means of care.",
    "Suffering raises a difficulty for a doctrine of universal, benevolent governance.",
    "The traditions distinguish governance from responsibility for evil in different ways. The record shows agreement on continuing care.",
    views(
      pro(
        "Augustine extends providence even to the rise and fall of human kingdoms.",
        cite(
          "c. 415",
          "Augustine · City of God V.11",
          "God can never be believed to have left the kingdoms of men, their dominations and servitudes, outside of the laws of His providence.",
          fathers + "120105.htm",
        ),
      ),
      pro(
        "Luther links creation to God’s daily provision.",
        "creation-large-II.17",
        "creation-augsburgCause-XIX",
      ),
      pro(
        "All things remain under God’s government, down to ordinary events.",
        "creation-westminster-5.1",
        "creation-heidelberg-Q. 27",
        "creation-berkhofProvidence-Part I, Ch. VI",
      ),
      pro(
        "God works through ordinary means while remaining free to act beyond them.",
        "creation-londonProvidence-5.3",
        "creation-abstract-Art. IV",
      ),
      pro(
        "Aquinas grounds the order of things in divine wisdom.",
        "creation-summaProvidence-I, q. 22, a. 1",
      ),
      pro(
        "Philaret describes providence as God’s continuing activity.",
        "creation-catechism-Q. 127",
      ),
    ),
  ),
  study(
    "man",
    "responsibility",
    "Imago Dei (Image of God)",
    "Moral Responsibility",
    "Humans remain responsible for voluntary choices despite the fall.",
    "Reason and will belong to human dignity. A wounded will can still act intentionally.",
    "Coercion, ignorance and impaired judgment can limit freedom. An account of responsibility must distinguish them.",
    "The confessions differ on what human freedom can achieve without grace. Civil accountability and the ability to save oneself are separate questions.",
    views(
      pro(
        "Cyril treats sin as a voluntary act for which the sinner is responsible.",
        cite(
          "c. 350",
          "Cyril of Jerusalem · Catechetical Lecture II",
          "For that we sin of our own free will the Prophet says plainly",
          fathers + "310102.htm",
        ),
      ),
      pro(
        "Augsburg distinguishes civil freedom from spiritual dependence.",
        "man-augsburgFreeWill-XVIII.1–2",
      ),
      pro(
        "The image includes moral knowledge. Sin is measured against God’s law.",
        "creation-westminster-4.2",
        "sin-shorter-Q. 14",
      ),
      pro(
        "The will acts by choice, and accountability accompanies moral agency.",
        "man-londonFreeWill-9.1",
        "sin-abstract-Art. VI",
      ),
      pro(
        "Responsibility increases with the voluntary character of an act.",
        freedom,
      ),
      pro(
        "The fall damages human life without erasing rational agency.",
        "man-dositheus-Decree XIV",
        "man-ocaMan-Vol. I",
      ),
    ),
  ),
  study(
    "man",
    "body",
    "Constitutional Nature",
    "Body and Soul",
    "Embodied life is part of what makes a human being complete.",
    "Bodily resurrection makes sense if the body belongs to personal identity rather than merely housing it.",
    "Accounts of a soul surviving death must explain how personal identity persists apart from the body.",
    "Dichotomy distinguishes body and soul or spirit. Trichotomy distinguishes body, soul and spirit. Both can affirm bodily resurrection.",
    views(
      pro(
        "Irenaeus insists that the whole person includes flesh.",
        "man-cyril-IV.18",
        "man-irenaeus506-V.6.1",
      ),
      pro(
        "Luther’s creed includes the body among God’s gifts.",
        "creation-smallCreed-II.1",
        "last-things-smallCreed-II.3",
      ),
      pro(
        "Body and soul belong together in creation and resurrection.",
        "man-westminster-4.2",
        "man-institutesMan-I.15.2",
        "last-things-heidelberg-Q. 57",
      ),
      pro(
        "The confession expects the resurrection of the body.",
        "last-things-londonResurrection-31.3",
        "last-things-abstract-Art. XIX",
      ),
      pro(
        "Vatican II stresses the unity of the embodied person.",
        "man-baltimore-Q. 3",
        "man-gaudiumSpes-§14",
      ),
      pro(
        "The catechism pairs an immortal soul with bodily resurrection.",
        "man-catechism-Q. 115",
        "last-things-catechism-Q. 366",
      ),
    ),
  ),
  study(
    "sin",
    "depravity",
    "Total Depravity",
    "Total Depravity",
    "The fall affects every human faculty and leaves us unable to turn to God without grace.",
    "Even desires and judgment can be disordered. On this reading grace must reach the will itself.",
    "Critics argue that a wounded will still responds to grace and retains real natural goods. Total depravity need not mean maximum wickedness.",
    "The point of division is the extent of corruption and human cooperation. All these traditions teach a need for grace.",
    views(
      mixed(
        "Augustine emphasizes dependence on grace without using the later confessional formula.",
        "salvation-augustineSpirit-Ch. 34",
      ),
      pro(
        "Lutheran teaching denies unaided spiritual righteousness while preserving civil agency.",
        "man-augsburgFreeWill-XVIII.1–2",
        "sin-augsburgSin-II.1–2",
        "sin-smalcaldSin-III.I.3",
      ),
      pro(
        "Sin reaches every faculty of body and soul.",
        "sin-institutesSin-II.1.8",
        "sin-westminster-6.2",
      ),
      pro(
        "The Abstract describes inherited opposition to God before individual acts.",
        "sin-londonFall-6.2",
        "sin-abstract-Art. VI",
      ),
      con(
        "The catechism describes nature as wounded and rejects total corruption while insisting on grace.",
        "sin-trentSin-Session V, Canon 1",
        cite(
          "1992",
          "Catechism of the Catholic Church §405",
          "human nature has not been totally corrupted: it is wounded in the natural powers proper to it",
          vatican +
            "part_one/section_two/chapter_one/article_1/paragraph_7_the_fall.index.html",
        ),
      ),
      con(
        "Jerusalem insists that fallen people retain natural powers while suffering ancestral sin.",
        "sin-dositheus-Decree VI",
        "man-dositheus-Decree XIV",
      ),
    ),
  ),
  study(
    "sin",
    "fall",
    "Origin of Sin",
    "The Fall of Humanity",
    "Human sin began in a turning away from God that affected later generations.",
    "A common fall explains the shared experience of disorder alongside the goodness of creation.",
    "A common inheritance raises questions about justice. How can one generation bear consequences for another’s choices?",
    "Traditions share a story of rupture while distinguishing inherited guilt, mortality and corruption.",
    views(
      pro(
        "Athanasius connects transgression with corruption and death.",
        "sin-incarnation-§4.4",
        "sin-augustineCg14-XIV.13",
      ),
      pro(
        "Augsburg describes sin as present from birth.",
        "sin-augsburgSin-II.1–2",
      ),
      pro(
        "The original loss extends to every faculty.",
        "sin-westminster-6.2",
        "sin-dort-III/IV, Art. 1",
      ),
      pro(
        "The London confession speaks of solidarity with the first parents.",
        "sin-londonFall-6.2",
        "sin-londonFall-6.1",
      ),
      pro(
        "Trent describes the loss of original justice and the onset of death.",
        "sin-trentSin-Session V, Canon 1",
        "sin-cccSin-§397",
      ),
      pro(
        "Jerusalem distinguishes the first transgression from the burden inherited by descendants.",
        "sin-dositheus-Decree VI",
        "sin-catechism-Q. 158",
      ),
    ),
  ),
  study(
    "christ",
    "union",
    "Hypostatic Union",
    "Hypostatic Union",
    "Jesus Christ is one person in two complete natures, divine and human.",
    "One personal subject can truly suffer as a human and still act with divine authority. Both natures matter for redemption.",
    "How can one subject grow in knowledge or suffer while remaining divine? The formula requires careful distinctions between person and nature.",
    "Leo’s account of two sets of actions anticipates Chalcedon in 451. The traditions sampled here converge on the union.",
    views(
      pro(
        "Ignatius and Leo ascribe human and divine acts to the same Christ.",
        "christ-ignatiusEph-Ch. 7",
        "christ-leoTome-Ch. 4",
        chalcedon(
          "",
          "For",
          "The council confesses one Christ in two natures without confusion or division.",
        ).citation,
      ),
      pro(
        "Two inseparably joined natures belong to one Christ.",
        "christ-augsburgSon-III.1–2",
        "christ-concordChrist-Epitome VIII.5",
      ),
      pro(
        "Neither nature changes into the other in the union.",
        "christ-belgic-Art. 19",
        "christ-westminster-8.2",
      ),
      pro(
        "The eternal Son takes a complete human nature without sin.",
        "christ-londonChrist-8.2",
      ),
      pro(
        "The catechism distinguishes the two natures in the one Jesus.",
        "christ-baltimore-Q. 65",
        "christ-cccChrist-§457",
      ),
      pro(
        "The Son assumes flesh into his own person.",
        "christ-dositheus-Decree VII",
        "christ-catechism-Q. 178",
      ),
    ),
  ),
  study(
    "christ",
    "redemption",
    "Atonement Theories",
    "Christ the Mediator",
    "Christ’s work reconciles humanity to God.",
    "A mediator sharing divine and human life can heal the rupture between them.",
    "Accounts of mediation must explain why forgiveness involves suffering and how one can act on behalf of others.",
    "Satisfaction and penal substitution address what is owed for sin. Ransom and Christus Victor emphasize liberation and victory. Moral influence emphasizes the response to Christ’s love.",
    views(
      pro(
        "Athanasius speaks of sharing in divine life through the incarnation.",
        "christ-incarnation-§54.3",
      ),
      pro(
        "Luther describes redemption as deliverance by Christ.",
        "christ-large-II.31",
        "christ-smallCreed-II.2",
      ),
      pro(
        "The mediator acts as priest on behalf of sinners.",
        "christ-institutesChrist-II.12.2",
        "christ-belgic-Art. 21",
      ),
      pro(
        "Obedience and sacrifice secure reconciliation.",
        "christ-londonChrist-8.5",
        "christ-abstract-Art. VII",
      ),
      pro(
        "Anselm and Aquinas explain how Christ makes satisfaction.",
        "christ-anselmCdh-II.6",
        "christ-summaPassion-III, q. 48, a. 2",
      ),
      pro(
        "Christ alone mediates and enters human suffering.",
        "christ-dositheus-Decree VIII",
        "christ-ocaRedemption-Vol. I",
      ),
    ),
  ),
  study(
    "holy-spirit",
    "gifts",
    "Charismata (Spiritual Gifts)",
    "Cessationism vs. Continuationism",
    "Prophetic gifts may continue in the Church after the apostolic age.",
    "Reports of prophecy after the apostles suggest that gifts can serve later communities under discernment.",
    "If revelatory gifts authenticated the founding apostolic witness, their purpose may have been temporary. New claims also need a standard of judgment.",
    "Irenaeus reports gifts and Chrysostom describes their disappearance in his setting. Later debates distinguish prophecy from new binding revelation.",
    views(
      mixed(
        "Patristic observers report different experiences in different centuries.",
        cite(
          "c. 180",
          "Irenaeus · Against Heresies V.6.1",
          "we do also hear many brethren in the Church, who possess prophetic gifts",
          fathers + "0103506.htm",
          "For",
        ),
        cite(
          "c. 390",
          "John Chrysostom · Homily 29 on 1 Corinthians",
          "their cessation, being such as then used to occur but now no longer take place",
          fathers + "220129.htm",
          "Against",
        ),
      ),
      none(
        "Augsburg describes how the Spirit gives faith without dating the end of prophecy.",
        "holy-spirit-augsburgMin-V.1–2",
      ),
      con(
        "A Presbyterian committee reads the closure of revelation as including prophecy and tongues.",
        cite(
          "1978",
          "Orthodox Presbyterian Church · Committee report",
          "prophecy and tongues are intended to cease prior to the parousia, and have in fact ceased",
          "https://www.opc.org/GA/giftsHS.html",
        ),
        cite(
          "1646",
          "Westminster Confession 1.1",
          "those former ways of God’s revealing his will unto his people being now ceased",
          west,
          "Neutral",
          true,
        ),
      ),
      pro(
        "Baptist pastor John Piper reads Paul as allowing prophecy until Christ returns. Baptists differ on this question.",
        cite(
          "1990",
          "John Piper · When Will Prophecy Cease?",
          "the natural understanding of the text is that the gifts will continue until Jesus comes.",
          "https://www.desiringgod.org/messages/when-will-prophecy-cease",
        ),
      ),
      pro(
        "Vatican II welcomes extraordinary as well as ordinary charisms under ecclesial discernment.",
        cite(
          "1964",
          "Vatican II · Lumen Gentium 12",
          "he distributes special graces among the faithful of every rank",
          lumen,
        ),
      ),
      none(
        "The catechism describes the Spirit’s life-giving work without resolving this narrower question.",
        "holy-spirit-catechism-Q. 240",
      ),
    ),
  ),
  study(
    "holy-spirit",
    "filioque",
    "Filioque Clause",
    "The Filioque",
    "The Spirit proceeds eternally from the Father and the Son.",
    "Western accounts distinguish Son and Spirit by their eternal relations and emphasize the unity of Father and Son.",
    "Eastern accounts preserve the Father as the single personal source and distinguish eternal origin from sending in time.",
    "The words “and the Son” became a point of division between East and West. The controversy developed over centuries, beyond the events of 1054.",
    views(
      none(
        "Gregory’s defense of the Spirit’s divinity does not decide the later wording.",
        "holy-spirit-nazianzus31-§10",
        nicene(
          "",
          "None",
          "The Greek text names the Father as the source of procession without the later Western addition.",
        ).citation,
      ),
      pro(
        "The Lutheran confessions retain the Western form of the Nicene Creed.",
        cite(
          "1580",
          "Book of Concord · Nicene Creed",
          "who proceedeth from the Father and the Son",
          concord + "ecumenical-creeds/nicene-creed/",
          undefined,
          true,
        ),
      ),
      pro(
        "Westminster explicitly confesses procession from both.",
        "holy-spirit-westminster-2.3",
      ),
      pro(
        "The London confession uses the Western formula.",
        cite(
          "1689",
          "Second London Confession 2.3",
          "the Holy Spirit proceeding from the Father and the Son",
          "https://www.the1689confession.com/1689/chapter-2",
          undefined,
          true,
        ),
      ),
      pro(
        "Aquinas argues from the personal distinction of Son and Spirit.",
        "holy-spirit-summaSpirit-I, q. 36, a. 2",
      ),
      con(
        "Jerusalem and Philaret retain the wording “from the Father.”",
        "holy-spirit-dositheus-Decree I",
        "holy-spirit-catechism-Q. 241",
      ),
    ),
  ),
  study(
    "church",
    "episcopal",
    "Church Polity (Governance)",
    "Episcopal Polity",
    "Oversight by bishops above local presbyters is essential to church order.",
    "A visible office of oversight can preserve continuity of teaching and communion across congregations.",
    "Shared authority among elders can protect local accountability. Critics dispute whether the earliest offices were distinct in this way.",
    "Ignatius emphasizes the bishop. Presbyterian polity places authority in assemblies of elders. Congregational polity emphasizes local autonomy.",
    views(
      pro(
        "Ignatius treats the bishop as central to local unity.",
        cite(
          "c. 110",
          "Ignatius · To the Smyrnaeans 8",
          "Let no man do anything connected with the Church without the bishop.",
          fathers + "0109.htm",
        ),
      ),
      mixed(
        "The Apology favors preserving bishops without making the arrangement universally necessary.",
        cite(
          "1531",
          "Apology of the Augsburg Confession XIV",
          "it is our greatest wish to maintain church-polity and the grades in the Church",
          concord + "defense/of-ecclesiastical-order/",
          undefined,
          true,
        ),
      ),
      con(
        "The Belgic Confession places ministers on an equal footing.",
        cite(
          "1561",
          "Belgic Confession 31",
          "they all have the same power and authority",
          "https://www.crcna.org/sites/default/files/BelgicConfession.pdf#page=33",
          undefined,
          true,
        ),
      ),
      con(
        "The congregation governs its affairs under Christ.",
        "church-nhbc-Art. XIII",
        cite(
          "2000",
          "Baptist Faith and Message VI",
          "an autonomous local congregation of baptized believers",
          sbc,
          undefined,
          true,
        ),
      ),
      pro(
        "Bishops govern particular churches in communion with one another and Rome.",
        cite(
          "1964",
          "Vatican II · Lumen Gentium 23",
          "exercise their pastoral government over the portion of the People of God committed to their care",
          lumen,
        ),
      ),
      pro(
        "The episcopate transmits apostolic oversight in succession.",
        cite(
          "1672",
          "Confession of Dositheos X",
          "this great mystery and dignity of the Episcopate has come down to us by a continued succession",
          dos,
          undefined,
          true,
        ),
      ),
    ),
  ),
  study(
    "church",
    "baptism",
    "Ordinances / Sacraments",
    "Infant Baptism (Paedobaptism)",
    "The Church should baptize the infant children of believers.",
    "Infants can receive gifts before they can describe them. Covenant and sacramental accounts both make room for the faith of the community.",
    "New Testament baptism often follows repentance and profession of faith. Critics reserve the sign for those able to make that response.",
    "Credobaptism reserves baptism for those who profess faith. Debates about immersion, pouring and sprinkling concern mode. The sharpest divide here appears between Reformed and Particular Baptist confessions that otherwise share much language.",
    views(
      mixed(
        "Tertullian recommends delay. Cyprian argues that even newborns should receive grace.",
        cite(
          "c. 200",
          "Tertullian · On Baptism 18",
          "the delay of baptism is preferable; principally, however, in the case of little children.",
          fathers + "0321.htm",
          "Against",
        ),
        cite(
          "c. 253",
          "Cyprian · Letter to Fidus",
          "how much rather ought we to shrink from hindering an infant",
          fathers + "050658.htm",
          "For",
        ),
      ),
      pro(
        "Children belong to the promise of redemption.",
        cite(
          "1537",
          "Smalcald Articles III.V",
          "Of the baptism of children we hold that children ought to be baptized.",
          concord + "smalcald-articles/iii/of-baptism/",
          undefined,
          true,
        ),
      ),
      pro(
        "Westminster includes children of at least one believing parent.",
        cite(
          "1646",
          "Westminster Confession 28.4",
          "the infants of one, or both, believing parents, are to be baptized",
          west,
          undefined,
          true,
        ),
      ),
      con(
        "Particular Baptists reserve baptism for those personally professing faith and repentance.",
        cite(
          "1689",
          "Second London Confession 29.2",
          "Those who do actually profess repentance towards God, faith in, and obedience to, our Lord Jesus Christ, are the only proper subjects of this ordinance.",
          "https://www.the1689confession.com/1689/chapter-29",
          undefined,
          true,
        ),
      ),
      pro(
        "The catechism locates infant baptism in the Church’s ancient practice.",
        cite(
          "1992",
          "Catechism of the Catholic Church §1252",
          "The practice of infant Baptism is an immemorial tradition of the Church.",
          vatican +
            "part_two/section_two/chapter_one/article_1/iv_who_can_receive_baptism.index.html",
        ),
      ),
      pro(
        "Jerusalem explicitly includes infants in the need for baptism.",
        cite(
          "1672",
          "Confession of Dositheos XVI",
          "baptism is necessary even for infants",
          dos,
          undefined,
          true,
        ),
      ),
    ),
  ),
  study(
    "last-things",
    "millennium",
    "Millennial Views",
    "Premillennialism",
    "Christ will return before a future earthly millennium.",
    "A sequential reading of Revelation 19–20 places the return before the thousand years and distinguishes two resurrections.",
    "Revelation often returns to the same events through different visions. The millennium may picture Christ’s present reign.",
    "Justin and Augustine offer contrasting readings well before the Reformation. Historic and dispensational premillennialism place the return first. Amillennialism reads the millennium as a present reign, while postmillennialism expects Christ after an era of gospel flourishing.",
    views(
      mixed(
        "Justin expects an earthly reign but acknowledges dissent. Augustine identifies the Church with the present kingdom.",
        cite(
          "c. 155",
          "Justin Martyr · Dialogue with Trypho 80",
          "there will be a resurrection of the dead, and a thousand years in Jerusalem",
          fathers + "01286.htm",
          "For",
        ),
        cite(
          "c. 426",
          "Augustine · City of God XX.9",
          "Therefore the Church even now is the kingdom of Christ, and the kingdom of heaven.",
          fathers + "120120.htm",
          "Against",
        ),
      ),
      con(
        "The Missouri Synod explicitly rejects a return before an earthly millennium.",
        cite(
          "1932",
          "Lutheran Church—Missouri Synod · Brief Statement",
          "we reject every type of millennialism, or Chiliasm",
          "https://www.projectwittenberg.org/pub/resources/text/wittenberg/mosynod/web/doct-16.html",
        ),
      ),
      none(
        "Westminster affirms final judgment without specifying a millennium in this passage.",
        "last-things-westminster-33.1",
      ),
      pro(
        "Spurgeon personally favors a return before the millennium. This is one Baptist voice.",
        cite(
          "1865",
          "Charles Spurgeon · Justification and Glory",
          "he will come first; and then will come the millennium as the result of his personal reign upon earth",
          "https://www.spurgeon.org/sermons/justification-and-glory",
        ),
      ),
      con(
        "The catechism rejects attempts to realize the messianic kingdom within history.",
        cite(
          "1992",
          "Catechism of the Catholic Church §676",
          "rejected even modified forms of this falsification of the kingdom to come under the name of millenarianism",
          vatican +
            "part_one/section_two/chapter_two/article_7/i-he-will-come-again-in-glory.html",
        ),
      ),
      none(
        "The Orthodox account here describes a renewed world without dating a thousand-year reign.",
        "last-things-ocaEternal-Vol. I",
      ),
    ),
  ),
  study(
    "last-things",
    "resurrection",
    "Second Coming & Resurrection",
    "Resurrection of the Body",
    "The final hope of believers includes a bodily resurrection.",
    "The resurrection of Jesus and the goodness of creation suggest a future for the whole person.",
    "Continuity through decay is hard to explain. In what sense is a transformed body the same body?",
    "The return of Christ and the bodily resurrection of the righteous and the wicked frame the question of embodied life.",
    views(
      pro(
        "Cyril connects bodily resurrection to accountability.",
        "last-things-tertullianRes-Ch. 8",
        "last-things-cyril-IV.30",
        nicene(
          "",
          "For",
          "The creed looks forward to the resurrection of the dead and life in the age to come.",
        ).citation,
      ),
      pro(
        "Luther expects the raising of the body on the last day.",
        "last-things-large-II.57",
        "last-things-smallCreed-II.3",
      ),
      pro(
        "Heidelberg expects reunion with one’s own transformed flesh.",
        "last-things-heidelberg-Q. 57",
      ),
      pro(
        "The London confession distinguishes resurrection from the intermediate state.",
        "last-things-londonResurrection-31.3",
        "last-things-abstract-Art. XIX",
      ),
      pro(
        "For Aquinas, the separated soul alone is not the whole person.",
        "last-things-summaResurrection-Suppl., q. 75, a. 1, reply 2",
      ),
      pro(
        "Resurrection restores bodies and renews creation.",
        "last-things-catechism-Q. 366",
        "last-things-ocaEternal-Vol. I",
      ),
    ),
  ),
  study(
    "salvation",
    "justification",
    "Ordo Salutis (Order of Salvation)",
    "Justification by Faith",
    "Faith alone is the instrument by which a sinner is justified.",
    "If acceptance rests on Christ’s righteousness, faith receives a gift. Good works follow as fruit and cannot earn it.",
    "James describes a faith without works as dead. Critics question whether faith can be isolated from love in justification itself.",
    "One Reformed ordering runs from election and calling through regeneration, conversion (faith and repentance), justification, adoption, sanctification, perseverance and glorification. Augsburg and Trent differ over justification. Jerusalem later emphasizes faith working through love.",
    views(
      mixed(
        "Augustine links trust in the God who justifies with faith active in love.",
        "salvation-augustineSpirit-Ch. 59",
      ),
      pro(
        "Faith receives forgiveness for Christ’s sake apart from merit.",
        "salvation-augsburgJust-IV.1–3",
        "salvation-smalcaldChief-II.I.4",
      ),
      pro(
        "Faith alone receives Christ’s righteousness. The verdict is judicial.",
        "salvation-westminster-11.2",
        "salvation-institutesJust-III.11.2",
        "salvation-berkhofJustification-Part IV, Ch. IX",
      ),
      pro(
        "Faith rests on Christ alone and leads to holiness.",
        "salvation-londonFaith-14.2",
        "salvation-londonJust-11.1",
        "salvation-abstract-Art. X",
      ),
      con(
        "Trent calls faith the beginning and root of justification. Grace initiates the whole process.",
        "salvation-trentJust-Session VI, Ch. 8",
        "salvation-cccGrace-§1996",
      ),
      con(
        "Jerusalem describes justifying faith as active through love and obedience.",
        "salvation-dositheus-Decree IX",
        "salvation-ocaFaith-Vol. I",
      ),
    ),
  ),
  study(
    "salvation",
    "grace",
    "Grace and Conversion",
    "The Necessity of Grace",
    "Human effort alone cannot bring about salvation.",
    "If sin has touched the will, even the first movement toward God needs divine help.",
    "Critics ask how dependence on grace leaves room for a genuine human response and moral accountability.",
    "Agreement on the need for grace leaves open disputes about whether and how people can resist it.",
    views(
      pro(
        "Augustine sees the law as pointing people toward grace.",
        "salvation-augustineSpirit-Ch. 34",
      ),
      pro(
        "Luther denies that reason alone can bring a person to faith.",
        "holy-spirit-smallCreed-II.3",
      ),
      pro(
        "Dort describes conversion as God’s work within the person.",
        "holy-spirit-dort-III/IV, Art. 11",
      ),
      pro(
        "Regeneration is a change worked by the Spirit.",
        "holy-spirit-nhbc-Art. VII",
        "holy-spirit-abstract-Art. VIII",
      ),
      pro(
        "Aquinas and the catechism affirm the priority of divine help.",
        "salvation-summaGrace-I-II, q. 109, a. 2",
        "salvation-baltimore-Q. 111",
        "salvation-cccGrace-§1996",
      ),
      pro(
        "Jerusalem locates salvation in the mediation of Christ.",
        "christ-dositheus-Decree VIII",
        "salvation-dositheus-Decree IX",
      ),
    ),
  ),
  study(
    "ethics",
    "conduct",
    "Just War Theory",
    "Jus in Bello (Conduct in War)",
    "Moral duties to civilians and captives remain binding even in a just cause.",
    "Human dignity does not depend on allegiance. A just cause cannot erase duties of mercy toward the defenseless.",
    "Appeals to necessity can challenge absolute limits in emergencies. Critics of just war theory also fear that regulating war can normalize it.",
    "Augustine singles out mercy to captives. Later texts distinguish the legitimacy of a cause from obligations toward people during war.",
    views(
      pro(
        "Augustine insists that a defeated or captive enemy deserves mercy.",
        cite(
          "418",
          "Augustine · Letter 189.6",
          "mercy is due to the vanquished or the captive",
          fathers + "1102189.htm",
        ),
      ),
      none(
        "Augsburg allows just wars but this clause gives no separate rule for captives.",
        cite(
          "1530",
          "Augsburg Confession XVI",
          "to engage in just wars, to serve as soldiers",
          concord + "augsburg-confession/of-civil-affairs/",
          undefined,
          true,
        ),
      ),
      pro(
        "A Presbyterian guide makes protection of noncombatants a condition of just conduct.",
        cite(
          "2026",
          "Presbyterian Church (USA) · About Just War",
          "the immunity of noncombatants, especially civilians, from the violence of war",
          "https://pcusa.org/sites/default/files/2026-04/2026_0422_Conscientious_Objection_About-Just-War.pdf#page=1",
        ),
      ),
      pro(
        "Southern Baptist messengers explicitly affirm protection for civilians.",
        cite(
          "2024",
          "Southern Baptist Convention · On Just War and the Pursuit of Peace",
          "civilians may not be deliberately targeted for attack",
          "https://www.sbc.net/resource-library/resolutions/on-just-war-and-the-pursuit-of-peace/",
        ),
      ),
      pro(
        "The catechism expressly protects civilians, prisoners and the wounded.",
        peace,
        cite(
          "2001",
          "US Catholic Bishops · Living With Faith and Hope",
          "civilians may not be the object of direct attack",
          "https://www.usccb.org/resources/pastoral-message-living-faith-and-hope-after-september-11",
        ),
      ),
      none(
        "Metropolitan Tikhon calls attention to innocent suffering without setting out a rule for prisoners.",
        cite(
          "2022",
          "Metropolitan Tikhon · Statement on war in Ukraine",
          "distressing developments in Ukraine affecting millions of innocent people",
          "https://www.oca.org/holy-synod/statements/his-beatitude-metropolitan-tikhon/statement-on-war-in-ukraine",
        ),
      ),
    ),
  ),
  study(
    "ethics",
    "voluntary",
    "Conscience",
    "Voluntary Action",
    "A person’s freedom to choose matters when assessing personal guilt.",
    "Coercion or ignorance can limit consent. The same outward act may express different intentions.",
    "A focus on individual intent can overlook negligence and obligations to repair harm.",
    "Writers distinguish disordered human nature from particular acts for which a person bears responsibility.",
    views(
      mixed(
        "Augustine traces pride to a disordered desire for autonomy.",
        "sin-augustineCg14-XIV.13",
      ),
      pro(
        "Augsburg distinguishes civil choice from spiritual inability.",
        "man-augsburgFreeWill-XVIII.1–2",
        "sin-augsburgCause-XIX",
      ),
      none(
        "The definition here identifies a breach of law without grading personal responsibility.",
        "sin-shorter-Q. 14",
      ),
      pro(
        "The confession connects agency with action free from compulsion.",
        "man-londonFreeWill-9.1",
        "sin-abstract-Art. VI",
      ),
      pro(
        "The catechism explicitly links responsibility and voluntariness.",
        "sin-baltimore-Q. 52",
        freedom,
      ),
      pro(
        "Jerusalem retains rational agency despite the damage of the fall.",
        "man-dositheus-Decree XIV",
      ),
    ),
  ),
  study(
    "apologetics",
    "cosmological",
    "Theistic Arguments",
    "Cosmological Argument",
    "Reasoning from change or dependence can establish an uncaused source.",
    "A chain of things that borrow their power to act appears to require a source that does not borrow its power.",
    "Critics question whether an infinite chain is impossible and whether a first cause establishes the God of Christian worship.",
    "John of Damascus reasons from created things to their maker. Aquinas develops a distinct argument from motion. Neither requires a date for the universe’s beginning.",
    views(
      none(
        "Athanasius teaches creation without presenting a first-cause proof here.",
        "creation-incarnation-§3.1",
      ),
      none(
        "Luther confesses a creator without arguing from a causal series.",
        "creation-smallCreed-II.1",
      ),
      mixed(
        "Westminster accepts natural knowledge of God without requiring this particular proof.",
        cite(
          "1648",
          "Westminster Larger Catechism 2",
          "The very light of nature in man, and the works of God, declare plainly that there is a God",
          "https://www.opc.org/lc.html",
        ),
      ),
      none(
        "The London confession names the source of being without giving the inference.",
        "god-londonGod-2.2",
      ),
      pro(
        "Aquinas argues from motion to a mover that is not moved by another.",
        "god-summaExistence-I, q. 2, a. 3",
      ),
      pro(
        "John of Damascus reasons from mutable things to an uncreated maker.",
        damascus,
      ),
    ),
  ),
  study(
    "apologetics",
    "natural",
    "Faith and Reason",
    "Natural Knowledge of God",
    "Creation can give people some knowledge of God apart from Scripture.",
    "Order and dependence are available to ordinary experience across languages and cultures.",
    "The same world admits competing interpretations. Recognizing a cause need not reveal its character or saving purposes.",
    "Some witnesses make an argument from creation while others simply confess its maker. The distinction matters when comparing claims about proof.",
    views(
      none(
        "Basil confesses the Creator in exposition of Genesis.",
        "creation-basilHex-I.1",
      ),
      none(
        "Luther’s creed describes personal trust without arguing from nature alone.",
        "creation-smallCreed-II.1",
      ),
      pro(
        "Westminster distinguishes knowledge of existence from saving knowledge.",
        cite(
          "1648",
          "Westminster Larger Catechism 2",
          "The very light of nature in man, and the works of God, declare plainly that there is a God",
          "https://www.opc.org/lc.html",
        ),
      ),
      pro(
        "The London confession treats creation as a public witness.",
        cite(
          "1689",
          "Second London Confession 1.1",
          "the light of nature, and the works of creation and providence",
          "https://www.the1689confession.com/1689/chapter-1",
          undefined,
          true,
        ),
      ),
      pro(
        "Aquinas begins with motion observable in the world.",
        "god-summaExistence-I, q. 2, a. 3",
      ),
      pro("John reasons from change to the maker of created things.", damascus),
    ),
  ),
  ...additionalStudies,
];

export function witnesses(study: Study) {
  return traditions
    .flatMap((name) => {
      const view = study.views[name];
      return view
        ? view.sources.map((source) => ({
            name,
            source,
            stance: source.stance ?? view.stance,
          }))
        : [];
    })
    .sort((a, b) => a.source.year - b.source.year);
}
