import { getAuthorDossiers, type AuthorDossier } from "./catalog";
export const biographies: Record<string, string> = {
  anonymous:
    "The Didache is an early Christian manual of uncertain authorship and date. Its instructions for baptism, fasting, meals and traveling teachers give a glimpse of community life outside the New Testament.",
  "authors-of-the-formula-of-concord":
    "After Luther’s death, Lutheran teachers disputed free will, the Lord’s Supper and the use of the law. The authors of the 1577 Formula sought agreement by stating both what they affirmed and what they rejected.",
  boethius:
    "A Roman statesman and philosopher writing in Latin, Boethius helped transmit Greek philosophical distinctions to medieval theology. His discussion of eternity asks whether divine knowledge makes human actions necessary.",
  "catholic-church":
    "This collective attribution identifies Catholic teaching documents. Read the catechism’s synthesis alongside the councils and biblical texts cited in its notes to distinguish the immediate teaching from its sources.",
  "charles-spurgeon":
    "A nineteenth-century Baptist preacher in London, Spurgeon joined Calvinist convictions about grace with direct appeals for hearers to trust Christ. His sermons show how theological claims function in proclamation.",
  "church-of-england":
    "The English Reformation gave rise to articles of religion, a prayer book and a catechism. Compare what the articles define with how common prayer teaches a congregation to speak.",
  "church-of-god-cleveland":
    "This Pentecostal denomination grew from a holiness movement in the American South. Its declaration of faith places conversion, sanctification and baptism in the Spirit in a particular sequence.",
  "clement-of-rome":
    "The letter traditionally associated with Clement addresses division at Corinth from the church at Rome. Its appeal to order and humility is an early example of one Christian community advising another.",
  "council-of-chalcedon":
    "In 451 the council drew on earlier creeds and letters from Cyril and Leo to confess one Christ in two natures. Its reception divided churches over how best to safeguard the unity of Christ.",
  "council-of-florence":
    "This fifteenth-century council pursued reunion between Eastern and Western churches. Its agreement on procession had a contested reception, making it important to distinguish a signed decree from lasting ecclesial agreement.",
  "council-of-trent":
    "Meeting in sessions between 1545 and 1563, Trent responded to Protestant teaching and sought reform within the Catholic Church. Read its positive explanations together with the specific claims rejected in its canons.",
  "cyprian-of-carthage":
    "A bishop during third-century persecution, Cyprian faced questions about Christians who had denied the faith and sought restoration. His account of unity centers on communion with the bishops.",
  "cyril-of-jerusalem":
    "Cyril taught candidates preparing for baptism in fourth-century Jerusalem. His lectures show how a local creed, Scripture and instruction in Christian practice worked together.",
  "dositheos-of-jerusalem":
    "Patriarch Dositheos is associated with the confession received at the Synod of Jerusalem in 1672. Its treatment of grace, Scripture and sacraments responds to disputes involving Reformed ideas.",
  "dutch-mennonites":
    "The Dordrecht Confession of 1632 sought unity among Mennonite communities. It connects the profession of faith with baptism, discipline and the visible practice of discipleship.",
  "first-vatican-council":
    "The council of 1869–1870 addressed faith and reason as well as papal authority. Its teaching on revelation responds to debates about the powers and limits of natural reason.",
  "formula-of-concord":
    "This Lutheran confession of 1577 survives in a brief Epitome and a fuller Solid Declaration. Reading the corresponding articles together clarifies which questions divided Lutherans after the Reformation.",
  "fourth-lateran-council":
    "Meeting in 1215 under Innocent III, the council combined doctrinal definitions with reforms of medieval church life. Its opening confession connects the one Creator with the goodness of created spirits and matter.",
  "free-will-baptists":
    "Free Will Baptist confessions combine believers’ baptism with an account of grace that can be resisted. Compare their warnings about perseverance with the Particular Baptist tradition.",
  "guido-de-bres":
    "A Reformed pastor in the Low Countries, de Brès composed the Belgic Confession to explain the beliefs of persecuted congregations. The confession addresses civil authorities as well as the churches.",
  "heinrich-bullinger":
    "Zwingli’s successor in Zurich, Bullinger developed covenant themes and maintained an extensive correspondence across Europe. His Second Helvetic Confession became a shared standard in several Reformed churches.",
  "ignatius-of-antioch":
    "Writing to churches on the way to martyrdom, Ignatius insisted on the reality of Christ’s suffering and the importance of unity around the bishop and the common meal.",
  "international-pentecostal-holiness-church":
    "This denomination draws together Wesleyan holiness teaching and Pentecostal experience. Its articles distinguish sanctification from empowerment for witness.",
  "leo-the-great":
    "As bishop of Rome, Leo addressed the controversy over Eutyches in a letter to Flavian. The Tome became a central document in the deliberations at Chalcedon.",
  "lutheran-church-missouri-synod":
    "This American confessional Lutheran church body issued its Brief Statement in the context of twentieth-century disputes about doctrinal agreement. Compare its claims with the older Lutheran symbols.",
  "lutheran-princes":
    "The Augsburg Confession was presented in 1530 by rulers and representatives of cities. Melanchthon drafted the text, but its public presentation made it a corporate confession.",
  "methodist-episcopal-church":
    "Early American Methodists received an adaptation of Anglican articles prepared by John Wesley. Comparing the two sets of articles brings the movement’s emphases on grace and holiness into focus.",
  "new-hampshire-baptist-convention":
    "The nineteenth-century New Hampshire Confession offered Baptist congregations a concise statement of faith. Its treatment of election sits alongside an invitation to every hearer of the gospel.",
  "particular-baptists":
    "English Particular Baptists adapted earlier Reformed confessions in the Second London Confession. Changes in the articles on covenant, church membership and baptism reveal their distinctive convictions.",
  "philaret-of-moscow":
    "A nineteenth-century metropolitan of Moscow, Philaret organized his Longer Catechism around faith, hope and love. His explanations of the creed give an Orthodox account of creation and redemption.",
  "philip-melanchthon":
    "A Wittenberg humanist and colleague of Luther, Melanchthon helped organize Reformation teaching in his Loci Communes and drafted the Augsburg Confession.",
  "philip-melanchthon-augsburg-confession":
    "Melanchthon drafted the Augsburg Confession presented in 1530. These entries focus on its public account of Lutheran teaching, including Christian participation in civil life.",
  "pope-leo-xiii":
    "Leo XIII addressed industrial society, philosophy and biblical scholarship in the late nineteenth century. His encyclicals illustrate Catholic engagement with modern intellectual and social change.",
  "pope-pius-xii":
    "Pius XII addressed twentieth-century questions about biblical interpretation, human origins and the church. His encyclicals distinguish authorized inquiry from settled commitments.",
  "second-council-of-orange":
    "The council of 529 addressed disputes in southern Gaul about grace and human initiative. Its canons insist on divine grace even at the beginning of faith.",
  "second-vatican-council":
    "Meeting from 1962 to 1965, the council addressed revelation, worship and the church’s relation to the modern world. Dei Verbum treats Scripture and tradition within the communication of God’s saving purpose.",
  "southern-baptist-convention":
    "The Baptist Faith and Message expresses convictions shared across cooperating Southern Baptist churches. Successive editions reflect changing debates over biblical authority and public life.",
  "southern-baptist-theological-seminary":
    "The seminary’s Abstract of Principles is a teaching standard for its faculty. Its institutional setting matters when comparing it with broader Baptist statements.",
  "swiss-brethren":
    "The Schleitheim articles of 1527 addressed practical divisions among early Anabaptists. Baptism, discipline, the sword and oaths each raised questions about the boundaries of discipleship.",
  "synod-of-dort":
    "The international Reformed assembly of 1618–1619 answered the Remonstrants on election, redemption, conversion and perseverance. Its canons address particular objections within a wider confessional tradition.",
  "third-council-of-constantinople":
    "In 680–681 this council affirmed two natural wills and operations in Christ. Its definition applies the distinction between the two natures to the obedience of Jesus.",
  "third-plenary-council-of-baltimore":
    "This 1884 assembly of Catholic bishops in the United States called for a common catechism. The resulting questions and answers served generations of students.",
  "thomas-aquinas-supplementum":
    "The Supplement to the unfinished Summa draws on Thomas’s earlier commentary on the Sentences. Its editorial history matters when citing its account of resurrection and the final state.",
  "thomas-boston":
    "A Scottish minister involved in the Marrow controversy, Boston defended the free offer of Christ. His account of human nature follows creation, fall, renewal and final destiny.",
  "thomas-hopko":
    "An Orthodox priest and teacher at St Vladimir’s Seminary, Hopko wrote an accessible introduction to doctrine, worship and spiritual life. His work offers a modern catechetical perspective.",
  "westminster-assembly":
    "Convened by the English Parliament in 1643, the assembly produced a confession and two catechisms. Comparing the three reveals how an extended doctrinal argument became instruction for different audiences.",
  "zacharias-ursinus-and-caspar-olevianus":
    "These Palatinate reformers are traditionally associated with the Heidelberg Catechism. Its questions organize Christian instruction around misery, deliverance and gratitude, beginning with the believer’s comfort.",

  "irenaeus-of-lyons":
    "As bishop of Lyons, Irenaeus answered rival accounts of creation and salvation by tracing one divine plan from Adam to Christ. His account of recapitulation asks how the Son lives human history anew in obedience.",
  "athanasius-of-alexandria":
    "A fourth-century bishop repeatedly exiled during the Nicene disputes, Athanasius connected the eternal deity of the Son to humanity’s rescue from death. Read his treatment of creation alongside his defense of the incarnation.",
  "basil-of-caesarea":
    "A Cappadocian bishop and organizer of communal life, Basil argued from the church’s prayers and baptismal practice for the divine dignity of the Spirit. His sermons on Genesis also show how doctrine entered ordinary worship.",
  "augustine-of-hippo":
    "A teacher of rhetoric before becoming a North African bishop, Augustine brought questions of memory and desire into theology. His arguments with Donatists about ministry and with Pelagius about grace address different problems. Read each in its own setting.",
  "anselm-of-canterbury":
    "A monk at Bec and later archbishop of Canterbury, Anselm pursued understanding through prayer and argument. His account of satisfaction asks why reconciliation requires a mediator who is both God and human.",
  "thomas-aquinas":
    "A Dominican teacher in the medieval university, Thomas drew on Augustine and Aristotle while distinguishing what reason discovers from what revelation teaches. In a disputed article, follow the objections through to his own answer and replies.",
  "martin-luther":
    "This Wittenberg professor’s lectures on Scripture fed disputes over indulgences and justification. His catechisms bring the debates into the household through questions about commandments, promises, prayer and sacraments.",
  "john-calvin":
    "A French reformer based for much of his ministry in Geneva, Calvin paired biblical commentaries with successive editions of the Institutes. Read his teaching on union with Christ alongside his account of justification and renewal.",
  "john-owen":
    "An English Congregationalist and Oxford theologian, Owen explored the purpose of the atonement and the Spirit’s work against indwelling sin. His writing ranges from detailed controversy to counsel for believers.",
  "john-wesley":
    "An Anglican priest and organizer of Methodist societies, Wesley connected preaching on grace with mutual accountability. His disputes over election and his account of Christian perfection turn on what grace can accomplish in this life.",
  "jonathan-edwards":
    "A New England pastor and philosopher, Edwards assessed revival by its lasting fruits. His account of freedom asks how people can choose voluntarily when their strongest desires determine what they choose.",
  "abraham-kuyper":
    "A Dutch pastor, newspaper editor and prime minister, Kuyper developed a Reformed account of common grace and the distinct responsibilities of institutions. His public theology asks how Christians participate in a religiously plural society.",
  "herman-bavinck":
    "Teaching at Kampen and Amsterdam, Bavinck engaged modern philosophy alongside the older Reformed confessions. His Reformed Dogmatics connects revelation, creation and redemption through the theme of grace restoring nature.",
  "louis-berkhof":
    "A Dutch-born teacher at Calvin Seminary in Michigan, Berkhof organized Reformed doctrine for students in North America. Compare his definitions with Bavinck’s more extended historical discussions.",
  "john-of-damascus":
    "Writing in the Christian East under Muslim rule, John gathered earlier patristic teaching into an ordered exposition of the faith. He also defended sacred images by appealing to the incarnation.",
  "gregory-of-nazianzus":
    "A Cappadocian preacher whose theological orations helped shape the language of the Trinity, Gregory also defended the completeness of Christ’s human mind against Apollinaris.",
  "gregory-of-nyssa":
    "Basil’s younger brother explored the relation of divine infinity to human growth in knowledge and love. His writings on creation and resurrection examine the dignity of embodied life.",
  "justin-martyr":
    "A second-century Christian philosopher, Justin addressed Roman authorities in defense of Christian worship and conduct. His language about the Word connects the search for truth among the nations with Christ.",
  tertullian:
    "A North African author who wrote in Latin, Tertullian developed distinctions between substance and person while defending Christian claims about the Trinity and the flesh.",
  origen:
    "A teacher in Alexandria and Caesarea, Origen combined close comparison of biblical texts with spiritual interpretation. His speculative proposals became the subject of later disputes, so distinguish his questions from settled conclusions.",
  "john-chrysostom":
    "A preacher at Antioch and later bishop of Constantinople, John combined sustained exposition of Scripture with criticism of wealth and neglect of the poor.",
  "vincent-of-lerins":
    "A fifth-century monk in southern Gaul, Vincent proposed tests of continuity with the church’s inherited faith while allowing understanding to grow across generations.",
  "francis-turretin":
    "A Genevan professor of Reformed theology, Turretin organized doctrine around disputed questions. His distinctions often identify which sense of a term is actually at issue.",
};
const further: [string, string, string, string, string, string][] = [
  [
    "geerhardus-vos",
    "Geerhardus Vos",
    "Reformed",
    "Biblical Theology",
    "revelation",
    "A Dutch-born professor at Princeton, Vos traced revelation through successive epochs of redemption. Read his treatment of promise and fulfillment alongside the systematic account of covenant.",
  ],
  [
    "karl-barth",
    "Karl Barth",
    "Reformed",
    "Church Dogmatics",
    "revelation",
    "A Swiss Reformed theologian shaped by the crisis of European Protestantism during the First World War, Barth centered dogmatics on God’s self-revelation in Jesus Christ. Compare his approach with arguments from natural theology.",
  ],
  [
    "john-frame",
    "John Frame",
    "Reformed",
    "The Doctrine of the Knowledge of God",
    "natural",
    "An American Reformed teacher, Frame developed a threefold account of knowing. His normative, situational and existential perspectives ask what God says, what the circumstances require and how the knower responds.",
  ],
  [
    "wayne-grudem",
    "Wayne Grudem",
    "Evangelical",
    "Systematic Theology",
    "gifts",
    "An American evangelical theologian, Grudem organizes doctrine around questions about the whole teaching of Scripture. His case for continuing spiritual gifts offers a useful comparison with cessationist accounts.",
  ],
  [
    "gregg-allison",
    "Gregg Allison",
    "Baptist",
    "Historical Theology",
    "development-dogma",
    "A Baptist theologian and teacher, Allison traces the development of Christian doctrine topic by topic. Read a chapter alongside its systematic counterpart and ask which disputes prompted more precise language.",
  ],
];
export const profiles = [
  ...getAuthorDossiers().map((a) => ({
    ...a,
    study: "",
    bio: biographies[a.slug],
    reading: "",
  })),
  ...further.map(([slug, name, tradition, reading, study, bio]) => ({
    slug,
    name,
    tradition,
    reading,
    study,
    bio,
    entries: [] as AuthorDossier["entries"],
    yearRange: "",
  })),
].sort((a, b) => a.name.localeCompare(b.name));
