export type ScriptureRole = "primary" | "supporting" | "tension";

export type ScriptureRef = {
  ref: string;
  book: string;
  testament: "Old Testament" | "New Testament";
  role: ScriptureRole;
  note: string;
};

const OT_BOOKS = [
  "Genesis",
  "Exodus",
  "Deuteronomy",
  "1 Kings",
  "Job",
  "Psalms",
  "Proverbs",
  "Isaiah",
  "Ezekiel",
  "Daniel",
  "Zechariah",
] as const;

const NT_BOOKS = [
  "Matthew",
  "Mark",
  "Luke",
  "John",
  "Acts",
  "Romans",
  "1 Corinthians",
  "2 Corinthians",
  "Galatians",
  "Ephesians",
  "Philippians",
  "Colossians",
  "1 Thessalonians",
  "2 Thessalonians",
  "1 Timothy",
  "2 Timothy",
  "Titus",
  "Hebrews",
  "James",
  "1 Peter",
  "2 Peter",
  "1 John",
  "Jude",
  "Revelation",
] as const;

const CANON_ORDER: readonly string[] = [...OT_BOOKS, ...NT_BOOKS];
const otSet = new Set<string>(OT_BOOKS);

function s(ref: string, role: ScriptureRole, note: string): ScriptureRef {
  const book =
    CANON_ORDER.find((b) => ref.startsWith(b + " ")) ??
    ref.replace(/\s+\d.*$/, "");
  return {
    ref,
    book,
    testament: otSet.has(book) ? "Old Testament" : "New Testament",
    role,
    note,
  };
}

export const studyScriptures: Record<string, readonly ScriptureRef[]> = {
  inerrancy: [
    s(
      "2 Timothy 3:16",
      "primary",
      "All Scripture is God-breathed and profitable for teaching and reproof.",
    ),
    s(
      "John 10:35",
      "supporting",
      "Jesus affirms that Scripture cannot be broken.",
    ),
    s(
      "2 Peter 1:21",
      "supporting",
      "Prophets spoke from God as they were carried along by the Holy Spirit.",
    ),
    s(
      "Matthew 27:9",
      "tension",
      "Often cited in debates over citation attribution and ancient literary conventions.",
    ),
  ],
  authority: [
    s(
      "2 Timothy 3:15–17",
      "primary",
      "Protestant anchor for the sufficiency of Scripture to equip the believer.",
    ),
    s(
      "2 Thessalonians 2:15",
      "tension",
      "Catholic and Orthodox anchor for holding fast to both written and oral apostolic traditions.",
    ),
    s(
      "Mark 7:8–13",
      "supporting",
      "Jesus critiques human traditions that nullify the word of God.",
    ),
    s(
      "1 Timothy 3:15",
      "tension",
      "Describes the church as pillar and buttress of the truth.",
    ),
  ],
  revelation: [
    s(
      "Psalm 19:1–4",
      "primary",
      "The heavens declare the glory of God in universal, non-verbal witness.",
    ),
    s(
      "Romans 1:19–20",
      "primary",
      "God’s eternal power and divine nature are clearly perceived in created things.",
    ),
    s(
      "Hebrews 1:1–2",
      "supporting",
      "Special revelation culminates in God speaking definitively by his Son.",
    ),
  ],
  inspiration: [
    s(
      "2 Timothy 3:16",
      "primary",
      "Scripture is theopneustos—breathed out by God.",
    ),
    s(
      "2 Peter 1:20–21",
      "primary",
      "Human writers spoke as carried along by the Holy Spirit.",
    ),
    s(
      "Luke 1:1–4",
      "supporting",
      "Demonstrates ordinary historical research operating within divine inspiration.",
    ),
  ],
  canon: [
    s(
      "Luke 24:44",
      "primary",
      "Jesus refers to the tripartite Hebrew Scriptures: Law, Prophets, and Psalms.",
    ),
    s(
      "Romans 3:2",
      "supporting",
      "Paul notes that the Jews were entrusted with the oracles of God.",
    ),
    s(
      "Hebrews 11:35",
      "tension",
      "Often linked to the martyrdoms in 2 Maccabees 7 in deuterocanon discussions.",
    ),
  ],
  illumination: [
    s(
      "1 Corinthians 2:12–14",
      "primary",
      "Spiritual realities are spiritually discerned through the Spirit of God.",
    ),
    s(
      "John 16:13",
      "supporting",
      "The Spirit of truth guides believers into truth.",
    ),
    s(
      "Psalm 119:18",
      "supporting",
      "Prayer for God to open the eyes to behold wondrous things in his law.",
    ),
  ],
  interpretation: [
    s(
      "2 Peter 3:16",
      "primary",
      "Acknowledges some things in Paul are hard to understand and easily twisted.",
    ),
    s(
      "Luke 24:27",
      "supporting",
      "Jesus interprets all the Scriptures concerning himself.",
    ),
    s(
      "Acts 8:30–35",
      "tension",
      "Illustrates the role of a teacher in guiding right understanding of Scripture.",
    ),
  ],
  omniscience: [
    s(
      "Psalm 139:1–4",
      "primary",
      "God knows every thought, word, and path before it is formed.",
    ),
    s(
      "1 John 3:20",
      "primary",
      "God is greater than our heart, and he knows everything.",
    ),
    s(
      "Isaiah 46:9–10",
      "supporting",
      "God declares the end from the beginning.",
    ),
    s(
      "Genesis 22:12",
      "tension",
      "“Now I know” raises discussions of anthropomorphic language vs. openness.",
    ),
  ],
  trinity: [
    s(
      "Deuteronomy 6:4",
      "primary",
      "The Shema: the Lord our God, the Lord is one.",
    ),
    s(
      "Matthew 28:19",
      "primary",
      "Baptism into the singular name of Father, Son, and Holy Spirit.",
    ),
    s(
      "John 1:1–14",
      "supporting",
      "The Word was with God and was God, and became flesh.",
    ),
    s(
      "2 Corinthians 13:14",
      "supporting",
      "Apostolic triadic benediction of grace, love, and fellowship.",
    ),
  ],
  existence: [
    s(
      "Romans 1:20",
      "primary",
      "Invisible attributes perceived through the things that have been made.",
    ),
    s(
      "Acts 14:17",
      "supporting",
      "God did not leave himself without witness in creation’s provision.",
    ),
  ],
  decrees: [
    s(
      "Ephesians 1:11",
      "primary",
      "God works all things according to the counsel of his will.",
    ),
    s(
      "Acts 2:23",
      "primary",
      "Christ was delivered up by God’s definite plan yet killed by lawless hands.",
    ),
    s(
      "Deuteronomy 30:19",
      "tension",
      "Genuine moral call to choose life alongside divine sovereignty.",
    ),
  ],
  evil: [
    s(
      "Genesis 50:20",
      "primary",
      "What humans meant for evil, God meant for good.",
    ),
    s(
      "James 1:13",
      "primary",
      "God cannot be tempted with evil, and he himself tempts no one.",
    ),
    s(
      "Isaiah 45:7",
      "tension",
      "God forms light and creates darkness, makes well-being and creates calamity.",
    ),
  ],
  "ex-nihilo": [
    s(
      "Genesis 1:1",
      "primary",
      "In the beginning God created the heavens and the earth.",
    ),
    s(
      "Hebrews 11:3",
      "primary",
      "What is seen was not made out of things that are visible.",
    ),
    s(
      "Romans 4:17",
      "supporting",
      "God calls into existence the things that do not exist.",
    ),
  ],
  providence: [
    s("Colossians 1:17", "primary", "In Christ all things hold together."),
    s(
      "Hebrews 1:3",
      "primary",
      "The Son upholds the universe by the word of his power.",
    ),
    s(
      "Matthew 10:29–30",
      "supporting",
      "Not a sparrow falls apart from the Father.",
    ),
  ],
  responsibility: [
    s(
      "Romans 2:6–11",
      "primary",
      "God renders to each one according to his works.",
    ),
    s(
      "Ezekiel 18:20",
      "supporting",
      "Each person bears moral responsibility for their own sin.",
    ),
    s(
      "Romans 9:19–21",
      "tension",
      "Paul addresses the tension between divine sovereignty and human accountability.",
    ),
  ],
  body: [
    s(
      "Genesis 2:7",
      "primary",
      "God formed man from dust and breathed life, becoming a living soul.",
    ),
    s(
      "Matthew 10:28",
      "primary",
      "Distinguishes those who kill the body from the one who can destroy both soul and body.",
    ),
    s(
      "1 Thessalonians 5:23",
      "tension",
      "“Spirit and soul and body” is the chief text cited for trichotomy.",
    ),
  ],
  origins: [
    s(
      "Genesis 1:27",
      "primary",
      "God created humanity in his image, male and female.",
    ),
    s(
      "Acts 17:26",
      "supporting",
      "From one man God made every nation of mankind.",
    ),
    s(
      "Romans 5:12–19",
      "primary",
      "Paul’s Adam–Christ parallel treats Adam as historical head of humanity.",
    ),
  ],
  image: [
    s(
      "Genesis 1:26–27",
      "primary",
      "Humanity is created in God’s image and likeness.",
    ),
    s(
      "Genesis 9:6",
      "primary",
      "Post-fall humanity still bears the image of God.",
    ),
    s(
      "James 3:9",
      "supporting",
      "Human beings remain made in the likeness of God.",
    ),
    s(
      "Colossians 3:10",
      "supporting",
      "The image is being renewed in knowledge after the Creator.",
    ),
  ],
  soul: [
    s(
      "Zechariah 12:1",
      "primary",
      "The Lord forms the spirit of man within him (cited for creationism).",
    ),
    s("Hebrews 12:9", "supporting", "Calls God the Father of spirits."),
    s(
      "Hebrews 7:9–10",
      "tension",
      "Levi “in the loins of his ancestor” is cited for traducianism.",
    ),
  ],
  gender: [
    s(
      "Galatians 3:28",
      "primary",
      "Equal standing and heirship of male and female in Christ.",
    ),
    s(
      "Ephesians 5:21–33",
      "primary",
      "Mutual submission and Christ–church pattern of marriage.",
    ),
    s(
      "1 Timothy 2:12–14",
      "tension",
      "Central contested text in complementarian vs. egalitarian readings.",
    ),
  ],
  depravity: [
    s(
      "Ephesians 2:1–3",
      "primary",
      "Humanity outside Christ is dead in trespasses and sins.",
    ),
    s(
      "Romans 3:10–12",
      "primary",
      "None is righteous, no one understands, no one seeks for God.",
    ),
    s(
      "Romans 8:7–8",
      "supporting",
      "The mind set on the flesh cannot submit to God’s law.",
    ),
    s(
      "Romans 2:14–15",
      "tension",
      "Gentiles show the work of the law written on their hearts.",
    ),
  ],
  fall: [
    s(
      "Genesis 3:1–19",
      "primary",
      "The temptation, disobedience, and curse entering creation.",
    ),
    s(
      "Romans 5:12",
      "primary",
      "Sin came into the world through one man, and death through sin.",
    ),
  ],
  "nature-sin": [
    s(
      "1 John 3:4",
      "primary",
      "Everyone who makes a practice of sinning also practices lawlessness.",
    ),
    s(
      "Romans 7:15–20",
      "supporting",
      "Sin as an indwelling power corrupting desire and will.",
    ),
    s(
      "John 8:34",
      "supporting",
      "Everyone who practices sin is a slave to sin.",
    ),
  ],
  imputation: [
    s(
      "Romans 5:12–19",
      "primary",
      "By the one man’s disobedience the many were made sinners (debated: federal vs. realist vs. mortality).",
    ),
    s("Psalm 51:5", "supporting", "Brought forth in iniquity from conception."),
    s(
      "Ezekiel 18:20",
      "tension",
      "The son shall not suffer for the iniquity of the father.",
    ),
  ],
  union: [
    s(
      "John 1:14",
      "primary",
      "The eternal Word became flesh and dwelt among us.",
    ),
    s(
      "Colossians 2:9",
      "primary",
      "In Christ the whole fullness of deity dwells bodily.",
    ),
    s(
      "Hebrews 2:14–17",
      "supporting",
      "Christ shared fully in flesh and blood, made like his brothers in every respect.",
    ),
  ],
  redemption: [
    s(
      "Isaiah 53:5–6",
      "primary",
      "Pierced for our transgressions; the Lord laid on him the iniquity of us all.",
    ),
    s(
      "Mark 10:45",
      "primary",
      "The Son of Man came to give his life as a ransom for many.",
    ),
    s(
      "Colossians 2:15",
      "supporting",
      "Christ disarmed the rulers and authorities, triumphing over them in the cross.",
    ),
    s(
      "2 Corinthians 5:21",
      "primary",
      "For our sake he made him to be sin who knew no sin.",
    ),
  ],
  incarnation: [
    s(
      "John 1:1–3",
      "primary",
      "The Son existed eternally before creation as agent of creation.",
    ),
    s("John 8:58", "supporting", "“Before Abraham was, I am.”"),
    s("Colossians 1:15–17", "supporting", "He is before all things."),
  ],
  kenosis: [
    s(
      "Philippians 2:6–8",
      "primary",
      "Christ emptied himself by taking the form of a servant.",
    ),
    s(
      "2 Corinthians 8:9",
      "supporting",
      "Though he was rich, yet for your sake he became poor.",
    ),
  ],
  impeccability: [
    s(
      "Hebrews 4:15",
      "primary",
      "Tempted in every respect as we are, yet without sin.",
    ),
    s("2 Corinthians 5:21", "supporting", "He knew no sin."),
    s(
      "Matthew 4:1–11",
      "tension",
      "Debated whether genuine temptation requires the logical possibility of sinning.",
    ),
  ],
  states: [
    s(
      "Philippians 2:8–11",
      "primary",
      "Moves from humble obedience unto death to supreme exaltation.",
    ),
    s(
      "1 Peter 3:18–22",
      "supporting",
      "Christ’s suffering, resurrection, ascension, and session at God’s right hand.",
    ),
  ],
  offices: [
    s(
      "Deuteronomy 18:15",
      "supporting",
      "Promise of the great Prophet to come.",
    ),
    s(
      "Hebrews 4:14",
      "primary",
      "Jesus as our great High Priest who passed through the heavens.",
    ),
    s("Revelation 19:16", "supporting", "King of kings and Lord of lords."),
  ],
  gifts: [
    s(
      "1 Corinthians 12:4–11",
      "primary",
      "The Spirit distributes diverse gifts to each for the common good.",
    ),
    s(
      "1 Corinthians 13:8–12",
      "tension",
      "Debated whether “when the perfect comes” refers to the canon or Christ’s return.",
    ),
    s(
      "Ephesians 2:20",
      "tension",
      "Foundational role of apostles and prophets cited for cessationism.",
    ),
    s(
      "1 Thessalonians 5:19–21",
      "supporting",
      "Do not quench the Spirit or despise prophecies, but test everything.",
    ),
  ],
  filioque: [
    s(
      "John 15:26",
      "primary",
      "The Spirit of truth “who proceeds from the Father” (Eastern anchor).",
    ),
    s(
      "John 16:14–15",
      "supporting",
      "The Spirit takes what is Christ’s and declares it (Western anchor).",
    ),
    s(
      "Romans 8:9",
      "supporting",
      "The Spirit is called both the Spirit of God and the Spirit of Christ.",
    ),
  ],
  personhood: [
    s("Acts 5:3–4", "primary", "Lying to the Holy Spirit is lying to God."),
    s(
      "Ephesians 4:30",
      "supporting",
      "The Spirit can be grieved, showing personal agency.",
    ),
    s(
      "John 14:16–17",
      "primary",
      "The Spirit is “another Helper” (Paraclete) sent personally to abide with believers.",
    ),
  ],
  indwelling: [
    s(
      "1 Corinthians 12:13",
      "primary",
      "In one Spirit all believers were baptized into one body.",
    ),
    s(
      "Romans 8:9",
      "primary",
      "Anyone who does not have the Spirit of Christ does not belong to him.",
    ),
    s(
      "Acts 8:14–17",
      "tension",
      "Samaritans believed and received the Spirit later via laying on of hands.",
    ),
  ],
  episcopal: [
    s(
      "Titus 1:5–7",
      "tension",
      "Uses elder (presbyteros) and overseer (episkopos) interchangeably.",
    ),
    s(
      "1 Timothy 3:1–13",
      "primary",
      "Qualifications for overseers and deacons.",
    ),
    s(
      "Acts 15:6–22",
      "supporting",
      "Apostles and elders gather in council at Jerusalem.",
    ),
  ],
  baptism: [
    s(
      "Matthew 28:19",
      "primary",
      "Make disciples of all nations, baptizing them.",
    ),
    s(
      "Acts 2:38–39",
      "tension",
      "“Repent and be baptized” alongside “the promise is for you and for your children.”",
    ),
    s(
      "Colossians 2:11–12",
      "supporting",
      "Links circumcision and baptism in covenantal arguments.",
    ),
    s(
      "Acts 16:15",
      "tension",
      "Household baptisms cited for infant inclusion; disputed by credobaptists.",
    ),
  ],
  marks: [
    s(
      "Ephesians 4:4–6",
      "primary",
      "One body and one Spirit, one Lord, one faith, one baptism.",
    ),
    s(
      "Acts 2:42",
      "supporting",
      "Devoted to apostolic teaching, fellowship, breaking of bread, and prayers.",
    ),
  ],
  supper: [
    s(
      "Matthew 26:26–28",
      "primary",
      "“This is my body… this is my blood of the covenant.”",
    ),
    s(
      "1 Corinthians 10:16",
      "primary",
      "The cup and bread are a participation (koinonia) in Christ’s blood and body.",
    ),
    s(
      "1 Corinthians 11:23–29",
      "primary",
      "Proclaiming the Lord’s death and discerning the body.",
    ),
    s(
      "John 6:53–63",
      "tension",
      "Eating Christ’s flesh and drinking his blood vs. “the Spirit gives life.”",
    ),
  ],
  missions: [
    s(
      "Matthew 28:18–20",
      "primary",
      "The Great Commission to disciple all nations.",
    ),
    s(
      "Acts 1:8",
      "supporting",
      "Witnesses in Jerusalem, Judea, Samaria, and to the end of the earth.",
    ),
  ],
  millennium: [
    s(
      "Revelation 20:1–6",
      "primary",
      "The thousand-year binding of Satan and reign of the saints.",
    ),
    s(
      "Matthew 25:31–46",
      "tension",
      "Single final gathering of all nations at Christ’s return (amillennial anchor).",
    ),
    s(
      "Isaiah 65:17–25",
      "supporting",
      "Prophetic vision of renewed peace debated as millennial or eternal.",
    ),
  ],
  resurrection: [
    s(
      "1 Corinthians 15:20–23",
      "primary",
      "Christ is the firstfruits; at his coming those who belong to him will be raised.",
    ),
    s(
      "John 5:28–29",
      "primary",
      "All in the tombs will hear his voice and come out to resurrection.",
    ),
    s(
      "Daniel 12:2",
      "supporting",
      "Old Testament promise of awakening from the dust.",
    ),
  ],
  intermediate: [
    s(
      "Philippians 1:23",
      "primary",
      "To depart and be with Christ is far better.",
    ),
    s(
      "2 Corinthians 5:8",
      "primary",
      "Away from the body and at home with the Lord.",
    ),
    s(
      "1 Corinthians 3:13–15",
      "tension",
      "Saved “as through fire” is cited in Catholic teaching on purification.",
    ),
  ],
  rapture: [
    s(
      "1 Thessalonians 4:16–17",
      "primary",
      "Believers caught up together in the clouds to meet the Lord in the air.",
    ),
    s(
      "Matthew 24:29–31",
      "tension",
      "Gathering of the elect occurs “immediately after the tribulation.”",
    ),
    s(
      "Revelation 3:10",
      "supporting",
      "Promise to keep from the hour of trial (cited for pre-tribulation view).",
    ),
  ],
  judgment: [
    s(
      "Matthew 25:46",
      "primary",
      "Eternal punishment and eternal life placed in direct parallel.",
    ),
    s(
      "Revelation 20:11–15",
      "primary",
      "The great white throne judgment according to deeds and the book of life.",
    ),
    s(
      "2 Thessalonians 1:9",
      "supporting",
      "Punishment of eternal destruction away from the presence of the Lord.",
    ),
  ],
  justification: [
    s(
      "Romans 3:28",
      "primary",
      "One is justified by faith apart from works of the law.",
    ),
    s(
      "Galatians 2:16",
      "primary",
      "Justified through faith in Jesus Christ, not by works of the law.",
    ),
    s(
      "James 2:24",
      "tension",
      "“A person is justified by works and not by faith alone”—central East/West/Reformation debate.",
    ),
    s(
      "Romans 4:3–5",
      "supporting",
      "Abraham believed God and it was counted (imputed) to him as righteousness.",
    ),
  ],
  grace: [
    s(
      "Ephesians 2:8–9",
      "primary",
      "By grace you have been saved through faith, not your own doing.",
    ),
    s(
      "John 6:44",
      "primary",
      "No one can come to Christ unless the Father draws him.",
    ),
    s(
      "Philippians 2:12–13",
      "tension",
      "Work out your salvation, for it is God who works in you.",
    ),
  ],
  regeneration: [
    s(
      "John 3:3–8",
      "primary",
      "One must be born again of water and the Spirit to see God’s kingdom.",
    ),
    s(
      "Titus 3:5",
      "primary",
      "God saved us by the washing of regeneration and renewal of the Holy Spirit.",
    ),
    s(
      "Acts 7:51",
      "tension",
      "“You always resist the Holy Spirit” cited in synergistic accounts.",
    ),
  ],
  extent: [
    s(
      "John 10:11–15",
      "primary",
      "The Good Shepherd lays down his life for his sheep.",
    ),
    s(
      "1 John 2:2",
      "tension",
      "Christ is the propitiation not for our sins only, but also for the sins of the whole world.",
    ),
    s("1 Timothy 2:6", "tension", "Christ gave himself as a ransom for all."),
    s(
      "Ephesians 5:25",
      "supporting",
      "Christ loved the church and gave himself up for her.",
    ),
  ],
  security: [
    s(
      "John 10:28–29",
      "primary",
      "No one will snatch Christ’s sheep out of his hand.",
    ),
    s(
      "Romans 8:38–39",
      "primary",
      "Nothing in all creation can separate believers from the love of God.",
    ),
    s(
      "Hebrews 6:4–6",
      "tension",
      "Warning against falling away after tasting the heavenly gift.",
    ),
  ],
  "creation-days": [
    s(
      "Genesis 1:1–2:3",
      "primary",
      "Six days of work lead to a seventh day that God blesses and sets apart.",
    ),
    s(
      "Exodus 20:8–11",
      "supporting",
      "The Sabbath command draws a parallel between Israel’s week and creation week.",
    ),
    s(
      "Genesis 1:14–19",
      "tension",
      "The lights that mark days and years appear on the fourth day. How should readers count the first three?",
    ),
  ],
  renewal: [
    s(
      "Romans 8:19–23",
      "primary",
      "Creation awaits freedom from decay alongside the redemption of human bodies.",
    ),
    s(
      "Revelation 21:1–5",
      "primary",
      "John sees the first earth pass away and hears God promise to make all things new.",
    ),
    s(
      "2 Peter 3:5–13",
      "tension",
      "Peter compares the coming fire with the flood. Does the comparison imply that the earth survives judgment?",
    ),
  ],
  "guardian-angels": [
    s(
      "Matthew 18:10",
      "primary",
      "Jesus warns against despising little ones because their angels see the Father’s face.",
    ),
    s(
      "Acts 12:13–16",
      "supporting",
      "When Rhoda recognizes Peter’s voice, the others suggest it is his angel. Luke records their guess before revealing their mistake.",
    ),
    s(
      "Psalms 91:11–12",
      "tension",
      "The psalm speaks of several angels guarding one person on the way.",
    ),
  ],
  ministry: [
    s(
      "Hebrews 1:14",
      "primary",
      "Angels are ministering spirits sent out to serve those who inherit salvation.",
    ),
    s(
      "Psalm 103:20",
      "supporting",
      "Mighty angels who do God’s word and obey his voice.",
    ),
  ],
  satan: [
    s(
      "John 8:44",
      "primary",
      "The devil was a murderer from the beginning and does not stand in the truth.",
    ),
    s(
      "1 John 3:8",
      "supporting",
      "The devil has been sinning from the beginning.",
    ),
    s(
      "Luke 10:18",
      "supporting",
      "Jesus saw Satan fall like lightning from heaven.",
    ),
  ],
  demons: [
    s("2 Peter 2:4", "primary", "God did not spare angels when they sinned."),
    s(
      "Jude 6",
      "primary",
      "Angels who did not stay within their own position of authority.",
    ),
    s(
      "Mark 5:1–13",
      "supporting",
      "Christ exercises sovereign authority over unclean spirits.",
    ),
  ],
  conduct: [
    s(
      "Romans 13:1–4",
      "primary",
      "Civil authority does not bear the sword in vain to punish wrongdoers.",
    ),
    s(
      "Matthew 5:38–44",
      "tension",
      "Turn the other cheek and love your enemies (Anabaptist/pacifist anchor).",
    ),
    s(
      "Luke 3:14",
      "supporting",
      "John the Baptist tells soldiers not to extort or falsely accuse, rather than leave service.",
    ),
  ],
  voluntary: [
    s(
      "Romans 14:23",
      "primary",
      "Whatever does not proceed from faith is sin; conscience binds.",
    ),
    s(
      "James 4:17",
      "primary",
      "Whoever knows the right thing to do and fails to do it, for him it is sin.",
    ),
    s(
      "Luke 12:47–48",
      "supporting",
      "Moral culpability corresponds to knowledge and will.",
    ),
  ],
  cosmological: [
    s(
      "Hebrews 3:4",
      "primary",
      "Every house is built by someone, but the builder of all things is God.",
    ),
    s(
      "Romans 1:20",
      "primary",
      "Creation points intelligibly to an eternal, uncreated Maker.",
    ),
  ],
  natural: [
    s(
      "Romans 1:19–21",
      "primary",
      "What can be known about God is plain in creation, leaving humanity without excuse.",
    ),
    s(
      "Acts 17:24–28",
      "supporting",
      "Paul appeals to creation and Greek poets at the Areopagus.",
    ),
    s(
      "1 Corinthians 1:21",
      "tension",
      "The world did not know God through wisdom; saving knowledge comes through the cross.",
    ),
  ],
  "natural-law": [
    s(
      "Romans 2:14–15",
      "primary",
      "Gentiles who do not have the law show the work of the law written on their hearts, their conscience bearing witness.",
    ),
    s(
      "Psalm 19:1–4",
      "supporting",
      "Creation’s universal speech testifies to the Creator’s moral and rational order.",
    ),
    s(
      "Ephesians 4:17–18",
      "tension",
      "Fallen human understanding is darkened, raising debate over how reliable unaided moral reason remains.",
    ),
  ],
  magistrate: [
    s(
      "Romans 13:1–4",
      "primary",
      "Governing authorities are instituted by God and bear the sword as God’s servant for good.",
    ),
    s(
      "1 Peter 2:13–14",
      "supporting",
      "Believers honor civil rulers sent to punish wrongdoers and praise those who do good.",
    ),
    s(
      "Matthew 5:38–44",
      "tension",
      "Jesus’ command not to resist an evil person and to love enemies anchors Anabaptist nonresistance.",
    ),
  ],
  "third-use": [
    s(
      "Matthew 5:17–19",
      "primary",
      "Jesus came not to abolish the Law or the Prophets but to fulfill them.",
    ),
    s(
      "Romans 7:12",
      "supporting",
      "The law is holy, and the commandment is holy and righteous and good.",
    ),
    s(
      "Galatians 3:24–25",
      "tension",
      "Now that faith has come, believers are no longer under a guardian—cited in debates over Law and Gospel.",
    ),
  ],
  divorce: [
    s(
      "Matthew 19:4–9",
      "primary",
      "What God has joined together let not man separate—with the Matthean exception clause for sexual immorality.",
    ),
    s(
      "1 Corinthians 7:10–15",
      "supporting",
      "Paul upholds lifelong marriage while addressing abandonment by an unbelieving spouse.",
    ),
    s(
      "Mark 10:11–12",
      "tension",
      "States Jesus’ prohibition of remarriage after divorce without an exception clause.",
    ),
  ],
  "apologetic-method": [
    s(
      "1 Peter 3:15",
      "primary",
      "Always be prepared to make a defense (apologia) for the hope within you with gentleness and respect.",
    ),
    s(
      "Acts 17:22–31",
      "supporting",
      "Paul appeals to shared creation and Athenian poets before proclaiming the risen Christ.",
    ),
    s(
      "1 Corinthians 2:14",
      "tension",
      "The natural person does not accept the things of the Spirit of God—key to presuppositional critiques of neutral reason.",
    ),
  ],
  "miracles-evidence": [
    s(
      "1 Corinthians 15:3–8",
      "primary",
      "Paul cites named eyewitnesses to Christ’s bodily resurrection as public historical grounding for faith.",
    ),
    s(
      "John 20:30–31",
      "supporting",
      "Jesus’ signs are written so that readers may believe that he is the Christ, the Son of God.",
    ),
    s(
      "Luke 16:31",
      "tension",
      "If they do not hear Moses and the Prophets, neither will they be convinced if someone should rise from the dead.",
    ),
  ],
  inclusivism: [
    s(
      "Acts 4:12",
      "primary",
      "There is salvation in no one else, for there is no other name under heaven given among men by which we must be saved.",
    ),
    s(
      "Romans 10:13–15",
      "supporting",
      "Links calling on the Lord to hearing the preached Gospel.",
    ),
    s(
      "Acts 10:34–35",
      "tension",
      "In every nation anyone who fears God and does what is right is acceptable to him—cited in inclusivist discussions.",
    ),
  ],
};

export type ScriptureIndexEntry = {
  ref: string;
  book: string;
  testament: "Old Testament" | "New Testament";
  studies: { studyId: string; role: ScriptureRole; note: string }[];
};

export function buildScriptureIndex(): ScriptureIndexEntry[] {
  const byRef = new Map<string, ScriptureIndexEntry>();
  for (const [studyId, refs] of Object.entries(studyScriptures)) {
    for (const item of refs) {
      const existing = byRef.get(item.ref);
      if (existing) {
        existing.studies.push({ studyId, role: item.role, note: item.note });
      } else {
        byRef.set(item.ref, {
          ref: item.ref,
          book: item.book,
          testament: item.testament,
          studies: [{ studyId, role: item.role, note: item.note }],
        });
      }
    }
  }
  return [...byRef.values()].sort((a, b) => {
    const ba = CANON_ORDER.indexOf(a.book);
    const bb = CANON_ORDER.indexOf(b.book);
    if (ba !== bb) return (ba === -1 ? 999 : ba) - (bb === -1 ? 999 : bb);
    return a.ref.localeCompare(b.ref, undefined, { numeric: true });
  });
}
