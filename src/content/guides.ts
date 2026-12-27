import type { Area } from "../studies";
export const guides = {
  prolegomena: {
    history:
      "Augustine’s guide to teaching Scripture asks how a reader becomes a trustworthy teacher. Aquinas later asks how theology can reason from revealed principles. Reformation confessions press a further question about who can correct the church’s teachers.",
    positions:
      "Christians seek to teach faithfully. They differ over the authority of received tradition alongside Scripture.",
    practice:
      "How would you explain a difficult teaching to a child without losing its meaning?",
    to: "scripture",
    relation: "Depends on",
    why: "A method needs a standard for judging its conclusions.",
  },
  "historical-theology": {
    history:
      "At Nicaea in 325, bishops chose language that excluded a created Son. In 451 Chalcedon addressed a different question about the union of humanity and divinity. Reformation confessions later appealed to those councils while challenging other inherited practices.",
    positions:
      "Continuity matters across traditions. The authority to decide what counts as faithful development remains disputed.",
    practice:
      "Which words in your church’s confession respond to an older controversy?",
    to: "trinitarian-theology",
    relation: "Clarifies",
    why: "The Nicene dispute explains why the church speaks of one essence.",
  },
  epistemology: {
    history:
      "Augustine approached understanding through faith. Anselm turned that pattern into prayerful argument. Aquinas distinguished what reason can learn from creatures from mysteries known through revelation. Modern presuppositionalists ask how allegiance shapes reasoning itself.",
    positions:
      "The question is how far shared reasoning can take us when our starting commitments differ.",
    practice:
      "Name an assumption you would need to reconsider if your reading were wrong.",
    to: "apologetics",
    relation: "Shapes",
    why: "A view of knowledge influences what counts as persuasive evidence.",
  },
  apologetics: {
    history:
      "Justin Martyr addressed Roman readers using the language of reason. Medieval arguments explored the dependence of the world on God. Modern debates about miracles shifted attention to what historical evidence can establish.",
    positions:
      "Christians defend the faith through evidence, arguments about first principles, or both.",
    practice:
      "Restate a skeptical friend’s concern in terms they would recognize before responding.",
    to: "divine-revelation",
    relation: "Draws on",
    why: "Creation and history provide different kinds of testimony.",
  },
  "divine-revelation": {
    history:
      "Against teachers who separated the Creator from the Father of Jesus, Irenaeus traced one divine purpose through Israel and Christ. Later confessions distinguished the witness of creation from the promises announced in the gospel.",
    positions:
      "Christians see revelation culminating in Christ. They differ on the scope of continuing prophetic speech.",
    practice:
      "What could a neighbor learn from creation that would still leave the gospel unexplained?",
    to: "scripture",
    relation: "Grounds",
    why: "The doctrine of Scripture asks how God’s speech reaches later readers.",
  },
  scripture: {
    history:
      "Early churches read apostolic writings alongside Israel’s Scriptures. Athanasius listed the familiar 27 New Testament books in his Easter letter of 367. Reformation debates brought differences over the Old Testament canon and interpretive authority into sharper focus.",
    positions:
      "Inspiration is widely affirmed. The boundaries of the canon and the church’s role in recognizing it remain disputed.",
    practice:
      "How would you explain the difference between recognizing a book and giving it authority?",
    to: "hermeneutics",
    relation: "Requires",
    why: "An authoritative text still requires careful interpretation.",
  },
  hermeneutics: {
    history:
      "Augustine weighed authorial intention alongside growth in love. Medieval interpreters distinguished literal and spiritual senses. Reformers emphasized comparing difficult passages with clearer ones, a practice later readers brought into dialogue with historical investigation.",
    positions:
      "Readers seek faithful understanding but weigh literary, historical and theological context differently.",
    practice:
      "Read a familiar promise in its whole chapter. Who first heard it?",
    to: "christ",
    relation: "Intersects with",
    why: "Reading Israel’s Scriptures in light of Christ raises questions about fulfillment.",
  },
  god: {
    history:
      "Early Christians defended the unity of the Creator. Medieval discussions of simplicity asked how many names can describe the one God. Reformed confessions joined this inherited vocabulary to assurances of God’s faithfulness in covenant.",
    positions:
      "Traditions affirm divine perfection while debating how language about change and suffering applies to God.",
    practice:
      "What difference does God’s constancy make to a prayer of lament?",
    to: "decrees-providence",
    relation: "Grounds",
    why: "Providence asks how divine goodness and power bear on particular events.",
  },
  "trinitarian-theology": {
    history:
      "Nicaea in 325 rejected a created Son. The Cappadocians helped distinguish essence from person, and Constantinople in 381 affirmed the Spirit’s divinity. Later disagreement over the Western addition to the creed concerned both procession and authority to alter a shared text.",
    positions:
      "East and West confess one God in three persons. They differ over how to express the Spirit’s eternal relation to the Son.",
    practice:
      "Trace the roles of Father, Son and Spirit in a prayer from Ephesians.",
    to: "holy-spirit",
    relation: "Informs",
    why: "The identity of the Spirit shapes Christian worship.",
  },
  "decrees-providence": {
    history:
      "Augustine defended divine goodness against accounts of evil as an independent power. Aquinas distinguished the Creator’s action from creaturely causes. Reformed confessions and their critics debated how a divine decree relates to willing human action.",
    positions:
      "God’s governance and human accountability are affirmed together. The meaning of freedom under providence divides interpreters.",
    practice:
      "What could you say to someone grieving without claiming to know why a particular loss happened?",
    to: "sin",
    relation: "Raises questions about",
    why: "Permission and moral responsibility meet in accounts of the fall.",
  },
  creation: {
    history:
      "Irenaeus defended the goodness of matter against accounts that blamed an inferior maker. Basil preached on the days of Genesis. Later debates over natural history made the time scale of the account a separate question from its claim about the Creator.",
    positions:
      "Creation depends on God. Interpretations of the creation days and the means of creation vary.",
    practice:
      "What responsibility follows from calling the earth God’s possession?",
    to: "last-things",
    relation: "Finds fulfillment in",
    why: "The promise of renewal returns to the goodness of the created world.",
  },
  angels: {
    history:
      "Early Christian teachers warned against worshipping heavenly messengers. John of Damascus described their service across nations, and Aquinas examined the narrower question of individual guardians. Reformation teaching often emphasized comfort under providence.",
    positions:
      "Angelic service has wider agreement than theories about ranks or personal guardians.",
    practice:
      "How can a teaching about protection direct gratitude toward God?",
    to: "decrees-providence",
    relation: "Illustrates",
    why: "Angels are one example of God acting through created agents.",
  },
  man: {
    history:
      "Irenaeus linked human destiny to the incarnate Son. Later debates about body and soul asked what survives death. Reformation accounts of the image of God asked what the fall damaged and what grace restores.",
    positions:
      "Human dignity is grounded in creation. Christians differ over the image’s precise content and the origin of the soul.",
    practice:
      "Whose worth is easiest to overlook when productivity becomes the measure of dignity?",
    to: "christ",
    relation: "Illuminated by",
    why: "The humanity of Christ tests what counts as fully human.",
  },
  sin: {
    history:
      "Augustine and Pelagius disagreed over what the human will can do without healing grace. The Council of Orange in 529 addressed the beginning of faith. Later Protestant accounts of Adam’s representative role distinguished guilt from corruption.",
    positions:
      "The need for grace is widely confessed. The inheritance of guilt and the extent of moral inability remain contested.",
    practice:
      "How do confession and restitution address different consequences of wrongdoing?",
    to: "salvation",
    relation: "Shapes",
    why: "A diagnosis of sin affects how one understands the need for regeneration.",
  },
  "covenant-theology": {
    history:
      "Irenaeus traced God’s dealings from Adam through the gospel. Reformed theologians later organized that history around works and grace. Seventeenth-century Baptist confessions retained covenant language while reconsidering the membership of the new covenant.",
    positions:
      "Christ fulfills God’s promises. The continuity of Israel and the church and the place of believers’ children remain disputed.",
    practice:
      "What promises would you explain to parents presenting a child to the church?",
    to: "means-of-grace",
    relation: "Shapes",
    why: "The identity of covenant members bears on who receives baptism.",
  },
  christ: {
    history:
      "Ephesus in 431 contested language that appeared to divide Christ. Chalcedon in 451 confessed one person in two natures. Constantinople in 680–681 defended the reality of both his human and divine willing.",
    positions:
      "Chalcedonian Christians confess full deity and humanity. Other ancient churches use different formulas whose intended meanings require careful comparison.",
    practice:
      "How does Jesus’ human experience of temptation shape your approach to prayer?",
    to: "redemption-accomplished",
    relation: "Grounds",
    why: "The identity of the mediator explains how he can represent humanity.",
  },
  "redemption-accomplished": {
    history:
      "Athanasius connected the cross with victory over corruption. Anselm asked how humanity’s debt could be answered. Reformers explored judgment and substitution. These accounts often use several biblical images together.",
    positions:
      "Christians confess that Christ died for sins. They differ over how his death saves and whom it was intended to redeem.",
    practice:
      "Which image of the cross would you use to speak to someone burdened by guilt?",
    to: "salvation",
    relation: "Distinguished from",
    why: "Christ’s finished work raises the question of how its benefits become ours.",
  },
  "holy-spirit": {
    history:
      "Basil defended the worship of the Spirit in the fourth century. Later disputes about procession concerned the Spirit’s eternal origin. Pentecostal movements brought renewed attention to experience, gifts and mission.",
    positions:
      "Traditions recognize the Spirit’s work in believers while differing over the continuation and testing of particular gifts.",
    practice:
      "How would a church test a claimed gift while protecting the people affected?",
    to: "church",
    relation: "Equips",
    why: "Gifts are given for the building up of a body.",
  },
  salvation: {
    history:
      "Augustine’s debates over grace concerned the beginning of faith. The Reformation sharpened questions about justification, and Trent responded with an account joining forgiveness and renewal. Wesley later pressed questions of holiness and assurance.",
    positions:
      "Divine grace is central. The relationship between justification, inward renewal and perseverance is contested.",
    practice:
      "What comfort would you offer a believer discouraged by slow growth?",
    to: "spirituality-vocation",
    relation: "Bears fruit in",
    why: "Sanctification becomes visible in ordinary habits and relationships.",
  },
  church: {
    history:
      "Ignatius emphasized unity around the bishop. The Donatist dispute asked whether an unworthy minister invalidates the church’s ministry. Reformation confessions debated how preaching, sacraments and discipline identify a church.",
    positions:
      "Christians gather under Christ’s authority but locate oversight in different offices and assemblies.",
    practice: "Who can correct a leader in your congregation, and how?",
    to: "means-of-grace",
    relation: "Practices",
    why: "Churches express membership and fellowship through baptism and the Supper.",
  },
  "means-of-grace": {
    history:
      "Early baptismal instruction prepared candidates for worship. Medieval accounts of the Eucharist explored how Christ is present. At Marburg in 1529 Luther and Zwingli disagreed about the words of institution despite agreement on many other matters.",
    positions:
      "Christians receive commands to baptize and share the meal. They disagree about recipients, presence and efficacy.",
    practice:
      "Which promise does your church emphasize when it celebrates the Supper?",
    to: "covenant-theology",
    relation: "Interprets",
    why: "A sign points beyond itself to the promise it signifies.",
  },
  ethics: {
    history:
      "Early manuals such as the Didache taught through two ways of life. Medieval accounts brought virtues and natural law together. Reformation catechisms used the Ten Commandments to expose sin and teach grateful obedience.",
    positions:
      "Christians appeal to love of God and neighbor. They differ over the continuing force of particular Mosaic commands.",
    practice:
      "Choose a commandment and identify a positive duty it implies toward a neighbor.",
    to: "man",
    relation: "Depends on",
    why: "Human dignity informs judgments about life, work and justice.",
  },
  "spirituality-vocation": {
    history:
      "Monastic rules ordered prayer and work through a common rhythm. Reformers stressed the calling of people in household and trade. Later debates about culture asked how believers could seek public goods alongside neighbors of other faiths.",
    positions:
      "Faith should shape daily conduct. Christians differ over when cultural involvement calls for cooperation or dissent.",
    practice:
      "Name one practice that would change how you treat a colleague this week.",
    to: "creation",
    relation: "Draws on",
    why: "The commission to cultivate the earth gives ordinary labor theological meaning.",
  },
  "last-things": {
    history:
      "Early Christians defended bodily resurrection against accounts of salvation as escape from matter. Augustine read the millennium in relation to the present church. Modern premillennial movements renewed debates about Israel and the order of Christ’s return.",
    positions:
      "The return of Christ and judgment anchor historic Christian hope. The millennium and nature of final punishment remain disputed.",
    practice:
      "How does bodily resurrection change what you say at a graveside?",
    to: "creation",
    relation: "Completes",
    why: "The destiny of embodied creatures connects Christian hope with the goodness of creation.",
  },
} satisfies Record<
  Area,
  {
    history: string;
    positions: string;
    practice: string;
    to: Area;
    relation: string;
    why: string;
  }
>;

type Edge = { from: Area; to: Area; relation: string; why: string };
export const connections: Edge[] = [
  ...Object.entries(guides).map(([from, { to, relation, why }]) => ({
    from: from as Area,
    to,
    relation,
    why,
  })),
  {
    from: "historical-theology",
    to: "prolegomena",
    relation: "Tests",
    why: "History shows how inherited assumptions shape theological method.",
  },
  {
    from: "epistemology",
    to: "god",
    relation: "Depends on",
    why: "A creature’s knowledge of God depends on the kind of God who makes himself known.",
  },
  {
    from: "divine-revelation",
    to: "creation",
    relation: "Includes",
    why: "The ordered world bears witness to its Maker.",
  },
  {
    from: "trinitarian-theology",
    to: "god",
    relation: "Specifies",
    why: "Confessing three persons requires an account of divine unity.",
  },
  {
    from: "trinitarian-theology",
    to: "christ",
    relation: "Grounds",
    why: "The eternal relation of the Son to the Father precedes the incarnation.",
  },
  {
    from: "decrees-providence",
    to: "creation",
    relation: "Sustains",
    why: "The Creator continues to uphold what he has made.",
  },
  {
    from: "holy-spirit",
    to: "salvation",
    relation: "Applies",
    why: "The Spirit joins believers to Christ and renews their lives.",
  },
  {
    from: "man",
    to: "sin",
    relation: "Frames",
    why: "A judgment about what sin damages requires an account of humanity’s original calling.",
  },
  {
    from: "sin",
    to: "covenant-theology",
    relation: "Raises questions about",
    why: "How can one person’s disobedience affect descendants across generations?",
  },
  {
    from: "covenant-theology",
    to: "christ",
    relation: "Finds fulfillment in",
    why: "The promises to David shape the confession of Jesus as king.",
  },
  {
    from: "church",
    to: "ethics",
    relation: "Practices",
    why: "Discipline and restoration give communal form to moral teaching.",
  },
  {
    from: "last-things",
    to: "salvation",
    relation: "Completes",
    why: "The resurrection of the body brings renewal to completion.",
  },
];
