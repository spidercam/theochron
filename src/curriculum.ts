export const courses = [
  [
    "Introduction to Christian Doctrine",
    "Read the main Christian confessions in light of the biblical story.",
    "revelation inspiration trinity ex-nihilo image fall incarnation redemption grace marks resurrection judgment",
  ],
  [
    "Foundations of Systematic Theology",
    "Visit each of the 24 disciplines and trace how its central claims fit together.",
    "theology-method creeds-authority natural apologetic-method revelation authority interpretation aseity trinity providence ex-nihilo ministry image fall covenant-grace union redemption personhood justification marks supper third-use vocation-calling resurrection",
  ],
  [
    "Systematic Theology in a Year",
    "Follow the full outline, from the sources of theology to the resurrection and final judgment.",
    "theology-method sources-theology teacher-character creeds-authority development-dogma natural cosmological apologetic-method revelation inspiration canon authority illumination interpretation aseity simplicity immutability goodness trinity filioque decrees providence evil ex-nihilo creation-days ministry body image responsibility fall depravity imputation covenant-works covenant-grace pactum-salutis incarnation union offices redemption extent personhood gifts grace justification security marks baptism supper third-use vocation-calling resurrection judgment",
  ],
  [
    "Historical Theology",
    "Trace the reception of Scripture through ancient councils, medieval disputes, confessional divisions and modern movements.",
    "canon nicene-language trinity personhood union nature-sin grace marks filioque cosmological redemption authority justification episcopal reformation-rites baptism supper regeneration extent security gifts common-good creation-days millennium",
  ],
  [
    "Early Church & Councils",
    "Explain why early debates required precise language about God and Christ.",
    "canon creeds-authority nicene-language trinity personhood incarnation union grace",
  ],
  [
    "Reformation Theology",
    "Compare reform movements on authority, salvation, church and vocation.",
    "authority canon reformation-rites justification grace imputation regeneration baptism supper episcopal third-use vocation-calling",
  ],
  [
    "Understanding Christian Traditions",
    "Locate shared convictions and identify the limits of each comparison.",
    "creeds-authority filioque authority grace justification baptism supper episcopal gifts millennium",
  ],
  [
    "Reformed Theology in Depth",
    "Test the connections between covenant, grace, worship and public life.",
    "sources-theology natural decrees providence covenant-works pactum-salutis covenant-grace covenant-children imputation regeneration justification extent security marks third-use common-good",
  ],
].map(([title, goal, list]) => ({ title, goal, ids: list.split(" ") }));

export const controversies = [
  [
    "Gnostic movements",
    "2nd century",
    "Irenaeus challenged teachers who separated the world’s maker from the Father revealed by Christ. His defense of one Creator tied the goodness of matter to the hope of bodily resurrection.",
    "ex-nihilo resurrection",
  ],
  [
    "Marcion and the Old Testament",
    "2nd century",
    "Marcion rejected Israel’s Scriptures and received a restricted collection of Christian writings. Opponents defended the continuity of the covenants and had to explain what made a text apostolic.",
    "canon covenant-grace",
  ],
  [
    "Arius and Nicaea",
    "325",
    "Arius distinguished the Son from the uncreated Father by giving the Son a beginning. Nicaea excluded that account. Athanasius later argued that a creature could not give the life of God.",
    "nicene-language trinity",
  ],
  [
    "Apollinaris and Christ’s humanity",
    "381",
    "Apollinaris gave the divine Word the place of a human rational mind in Christ. Gregory of Nazianzus asked how the human mind could be healed if the Son never assumed it.",
    "incarnation union",
  ],
  [
    "Donatist controversy",
    "4th–5th centuries",
    "Disputed ordinations after persecution divided North African churches. Augustine grounded baptism in Christ’s action even when the minister was unworthy. The dispute also raised enduring questions about coercion.",
    "teacher-character marks baptism",
  ],
  [
    "Pelagius and Augustine",
    "5th century",
    "Pelagius stressed accountability and the possibility of obedience. Augustine insisted that grace heals the will and precedes its good response. Later debates turned to the very beginning of faith.",
    "depravity grace regeneration",
  ],
  [
    "Nestorius and Ephesus",
    "431",
    "Cyril defended the title Theotokos for Mary to safeguard the identity of the one born of her. Nestorius feared confusion of the natures. Later labels can obscure the difference between a person’s words and a condemned formula.",
    "union incarnation",
  ],
  [
    "Eutyches and Chalcedon",
    "451",
    "Dispute over how Christ’s humanity endures after the union led Chalcedon to confess two natures in one person. Equating every critic of Chalcedon with Eutyches misrepresents ancient divisions.",
    "union kenosis",
  ],
  [
    "One will or two?",
    "680–681",
    "Maximus the Confessor defended Christ’s human willing as essential to human obedience. The third council at Constantinople affirmed two natural wills acting in harmony.",
    "union impeccability",
  ],
  [
    "Images and iconoclasm",
    "787",
    "Opponents of images appealed to the prohibition of idolatry. The second council at Nicaea distinguished honor shown through an image from worship due to God. Reformers later reopened the question.",
    "incarnation reformation-rites",
  ],
  [
    "The Filioque",
    "Medieval East and West",
    "The addition of words meaning ‘and the Son’ to the Western creed raised two questions. How does the Spirit proceed eternally, and who may amend an ecumenical text?",
    "filioque creeds-authority",
  ],
  [
    "The Eucharistic controversies",
    "1529 and after",
    "At Marburg, Luther and Zwingli divided over Christ’s words at the meal. Calvin later emphasized communion with Christ through the Spirit. The manner of presence continues to divide churches.",
    "supper union",
  ],
  [
    "Justification at the Reformation",
    "16th century",
    "Luther’s appeal to righteousness received by faith and Trent’s teaching on justification and renewal gave different answers about the basis of acceptance. Compare how each uses the word righteousness.",
    "justification imputation",
  ],
  [
    "Remonstrants and Dort",
    "1618–1619",
    "The Remonstrance and the Synod of Dort disputed election, the intent of the atonement, the action of grace and perseverance. Read the opposing positions before applying later shorthand.",
    "decrees extent regeneration security",
  ],
  [
    "The Marrow controversy",
    "18th-century Scotland",
    "Thomas Boston and fellow ministers defended a free gospel offer amid concern that unconditional invitations weakened the call to holiness. Consider where repentance belongs in proclaiming grace.",
    "grace third-use",
  ],
  [
    "Modernism and fundamentalism",
    "19th–20th centuries",
    "Historical criticism and naturalistic explanations of miracles challenged received readings of Scripture. Early fundamentalists defended supernatural claims. Disagreement over method often preceded disagreement about a particular event.",
    "miracles-evidence inerrancy",
  ],
  [
    "Open theism",
    "Contemporary debate",
    "Open theists argue that future free acts are possibilities until chosen. Classical critics maintain that knowing an act does not cause it. Compare the readings of prophecy and divine response.",
    "omniscience providence responsibility",
  ],
];
export const story = [
  [
    "Creation",
    "Genesis 1:26–31",
    "An ordered world becomes a home for creatures who bear God’s image. Compare the task of ruling with the care of a garden in Genesis 2.",
    "image",
  ],
  [
    "Fall",
    "Genesis 3:1–24",
    "Distrust leads to exile from the garden. Paul returns to Adam to explain the reach of death and the gift of life in Romans 5.",
    "fall",
  ],
  [
    "Promise",
    "Genesis 12:1–3",
    "The calling of one family opens toward blessing for the nations. Compare Paul’s reading in Galatians 3.",
    "covenant-grace",
  ],
  [
    "Exodus and covenant",
    "Exodus 19:3–6",
    "Rescue precedes the summons to obedience. Peter draws on the language of a priestly people in 1 Peter 2.",
    "third-use",
  ],
  [
    "Kingdom",
    "2 Samuel 7:8–16",
    "David proposes a house for God and receives a promise about his dynasty. Luke 1 takes up that royal hope.",
    "offices",
  ],
  [
    "Exile and return",
    "Jeremiah 31:31–34",
    "In a book marked by loss, Jeremiah announces forgiveness and inward renewal. Hebrews 8 asks what this means for the earlier covenant.",
    "covenant-children",
  ],
  [
    "Incarnation",
    "John 1:1–18",
    "John echoes the opening of Genesis and the tabernacle in the wilderness to identify the Word who dwells among us.",
    "incarnation",
  ],
  [
    "Cross and resurrection",
    "1 Corinthians 15:1–28",
    "Paul moves from received testimony to the future resurrection of believers. His firstfruits image links a past event to a coming harvest.",
    "resurrection",
  ],
  [
    "Church and mission",
    "Acts 2:1–41",
    "Peter reads Pentecost through Joel’s promise. The languages of gathered pilgrims anticipate the outward movement of Acts.",
    "missions",
  ],
  [
    "New creation",
    "Revelation 21:1–5",
    "The closing vision brings the city and God’s dwelling together. Read on into chapter 22 for the return of the tree of life.",
    "renewal",
  ],
];
