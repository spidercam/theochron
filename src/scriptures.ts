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
  "Leviticus",
  "Numbers",
  "Deuteronomy",
  "Judges",
  "1 Samuel",
  "2 Samuel",
  "1 Kings",
  "Job",
  "Psalm",
  "Psalms",
  "Proverbs",
  "Ecclesiastes",
  "Isaiah",
  "Jeremiah",
  "Ezekiel",
  "Daniel",
  "Nahum",
  "Habakkuk",
  "Zechariah",
  "Malachi",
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

export function testamentFor(ref: string) {
  return s(ref, "primary", "").testament;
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
  aseity: [
    s(
      "Exodus 3:14",
      "primary",
      "God reveals his covenant name: “I AM WHO I AM,” self-existent and uncaused.",
    ),
    s(
      "Acts 17:24–25",
      "primary",
      "God is not served by human hands, as though he needed anything, since he gives life and breath to all.",
    ),
    s(
      "John 5:26",
      "supporting",
      "The Father has life in himself, and has granted the Son also to have life in himself.",
    ),
    s(
      "Romans 11:35–36",
      "supporting",
      "No one has ever given a gift to God that he might be repaid; from him and through him and to him are all things.",
    ),
  ],
  simplicity: [
    s(
      "Deuteronomy 6:4",
      "primary",
      "The Shema confesses the absolute unity and indivisibility of the Lord.",
    ),
    s(
      "1 John 1:5",
      "supporting",
      "“God is light, and in him is no darkness at all”—identifying God with his perfection rather than a mixture of qualities.",
    ),
    s(
      "1 John 4:8",
      "supporting",
      "“God is love”—classical theology reads this as identifying God’s essence with his attributes.",
    ),
  ],
  infinity: [
    s(
      "1 Kings 8:27",
      "primary",
      "Even the highest heaven cannot contain God, much less any earthly temple.",
    ),
    s(
      "Psalm 145:3",
      "primary",
      "Great is the Lord, and greatly to be praised, and his greatness is unsearchable.",
    ),
    s(
      "Romans 11:33",
      "supporting",
      "Paul marvels at the unsearchable judgments and inscrutable ways of God’s wisdom and knowledge.",
    ),
    s(
      "Job 11:7–9",
      "supporting",
      "Can finite humans find out the deep things of God or the limit of the Almighty?",
    ),
  ],
  eternity: [
    s(
      "Psalm 90:2",
      "primary",
      "From everlasting to everlasting, you are God—before the mountains were brought forth.",
    ),
    s(
      "Isaiah 57:15",
      "primary",
      "The High and Lofty One who inhabits eternity.",
    ),
    s(
      "Revelation 1:8",
      "supporting",
      "“I am the Alpha and the Omega,” who is and who was and who is to come.",
    ),
    s(
      "2 Peter 3:8",
      "supporting",
      "With the Lord one day is as a thousand years, and a thousand years as one day.",
    ),
  ],
  immutability: [
    s(
      "Malachi 3:6",
      "primary",
      "“For I the Lord do not change; therefore you, O children of Jacob, are not consumed.”",
    ),
    s(
      "James 1:17",
      "primary",
      "With the Father of lights there is no variation or shadow due to change.",
    ),
    s(
      "Psalm 102:25–27",
      "supporting",
      "Creation wears out like a garment, but “you are the same, and your years have no end.”",
    ),
    s(
      "Genesis 6:6",
      "tension",
      "Scripture speaks of the Lord regretting and being grieved, prompting reflection on divine impassibility and accommodation.",
    ),
  ],
  omnipresence: [
    s(
      "Psalm 139:7–10",
      "primary",
      "Nowhere in heaven, Sheol, or the farthest sea lies beyond God’s immediate presence.",
    ),
    s(
      "Jeremiah 23:23–24",
      "primary",
      "“Do I not fill heaven and earth? declares the Lord.”",
    ),
    s(
      "Acts 17:27–28",
      "supporting",
      "He is not far from each one of us, for in him we live and move and have our being.",
    ),
  ],
  omnipotence: [
    s(
      "Jeremiah 32:17",
      "primary",
      "“Nothing is too hard for you”—grounded in God’s creation of heaven and earth.",
    ),
    s(
      "Job 42:2",
      "primary",
      "“I know that you can do all things, and that no purpose of yours can be thwarted.”",
    ),
    s("Luke 1:37", "supporting", "Nothing will be impossible with God."),
    s(
      "2 Timothy 2:13",
      "tension",
      "“He cannot deny himself”—showing omnipotence always operates in harmony with God’s nature.",
    ),
  ],
  spirituality: [
    s(
      "John 4:24",
      "primary",
      "“God is spirit, and those who worship him must worship in spirit and truth.”",
    ),
    s(
      "1 Timothy 1:17",
      "primary",
      "To the King of the ages, immortal, invisible, the only God, be honor and glory forever.",
    ),
    s(
      "Exodus 20:4",
      "supporting",
      "The second commandment forbids carving physical images to represent the invisible God.",
    ),
    s(
      "Colossians 1:15",
      "supporting",
      "Christ is the visible image of the invisible God.",
    ),
  ],
  wisdom: [
    s(
      "Romans 11:33",
      "primary",
      "Oh, the depth of the riches and wisdom and knowledge of God!",
    ),
    s(
      "Psalm 104:24",
      "primary",
      "In wisdom God has made all his manifold works across creation.",
    ),
    s(
      "1 Corinthians 1:24",
      "supporting",
      "Christ crucified is proclaimed as the power of God and the wisdom of God.",
    ),
    s(
      "Proverbs 3:19",
      "supporting",
      "The Lord by wisdom founded the earth and by understanding established the heavens.",
    ),
  ],
  truthfulness: [
    s(
      "Numbers 23:19",
      "primary",
      "God is not man, that he should lie, or change his mind; what he speaks he fulfills.",
    ),
    s(
      "Titus 1:2",
      "primary",
      "Eternal life promised before the ages began by God, who never lies.",
    ),
    s(
      "Deuteronomy 7:9",
      "supporting",
      "The Lord your God is the faithful God who keeps covenant and steadfast love.",
    ),
    s(
      "John 17:17",
      "supporting",
      "God’s word is truth, reflecting his own truthful nature.",
    ),
  ],
  goodness: [
    s(
      "Psalm 119:68",
      "primary",
      "“You are good and do good”—linking God’s essential goodness with his benevolent works.",
    ),
    s(
      "Mark 10:18",
      "primary",
      "Jesus declares that no one is good except God alone.",
    ),
    s(
      "Psalm 145:9",
      "supporting",
      "The Lord is good to all, and his mercy is over all that he has made.",
    ),
    s(
      "James 1:17",
      "supporting",
      "Every good gift and every perfect gift is from above, coming down from the Father.",
    ),
  ],
  love: [
    s(
      "1 John 4:8–10",
      "primary",
      "“God is love”—manifested supremely in sending his Son to be the propitiation for our sins.",
    ),
    s(
      "John 3:16",
      "primary",
      "God so loved the world that he gave his only Son.",
    ),
    s(
      "John 17:24",
      "supporting",
      "The Father loved the Son before the foundation of the world.",
    ),
    s(
      "Romans 5:8",
      "supporting",
      "God shows his love for us in that while we were still sinners, Christ died for us.",
    ),
  ],
  "mercy-grace": [
    s(
      "Exodus 34:6–7",
      "primary",
      "The Lord proclaims his name: merciful and gracious, slow to anger, abounding in steadfast love and faithfulness.",
    ),
    s(
      "Ephesians 2:4–7",
      "primary",
      "God, being rich in mercy, makes sinners alive with Christ by grace.",
    ),
    s(
      "2 Peter 3:9",
      "supporting",
      "The Lord is patient toward you, not wishing that any should perish, but that all should reach repentance.",
    ),
    s(
      "Psalm 103:8–12",
      "supporting",
      "God does not deal with us according to our sins, removing transgressions as far as east is from west.",
    ),
  ],
  holiness: [
    s(
      "Isaiah 6:3",
      "primary",
      "The seraphim cry “Holy, holy, holy is the Lord of hosts; the whole earth is full of his glory.”",
    ),
    s(
      "1 Peter 1:15–16",
      "primary",
      "Echoing Leviticus 11:44: “You shall be holy, for I am holy.”",
    ),
    s(
      "1 Samuel 2:2",
      "supporting",
      "There is none holy like the Lord; there is none besides him.",
    ),
    s(
      "Habakkuk 1:13",
      "supporting",
      "God is of purer eyes than to see evil and cannot look with approval on wrong.",
    ),
  ],
  righteousness: [
    s(
      "Deuteronomy 32:4",
      "primary",
      "All his ways are justice; a God of faithfulness and without iniquity, just and upright is he.",
    ),
    s(
      "Romans 3:25–26",
      "primary",
      "In the cross God shows his righteousness so that he might be just and the justifier of the one who has faith in Jesus.",
    ),
    s(
      "Genesis 18:25",
      "supporting",
      "Abraham’s foundational appeal: “Shall not the Judge of all the earth do what is just?”",
    ),
    s(
      "Psalm 89:14",
      "supporting",
      "Righteousness and justice are the foundation of God’s throne.",
    ),
  ],
  wrath: [
    s(
      "Romans 1:18",
      "primary",
      "The wrath of God is revealed from heaven against all ungodliness and unrighteousness.",
    ),
    s(
      "Exodus 34:14",
      "primary",
      "“The Lord, whose name is Jealous, is a jealous God,” demanding exclusive covenant devotion.",
    ),
    s(
      "Nahum 1:2–3",
      "supporting",
      "The Lord is jealous and avenging, yet slow to anger and great in power, and will by no means clear the guilty.",
    ),
    s(
      "John 3:36",
      "supporting",
      "Whoever believes in the Son has eternal life; whoever does not obey the Son remains under God’s wrath.",
    ),
  ],
  blessedness: [
    s(
      "1 Timothy 1:11",
      "primary",
      "Paul speaks of the gospel of the glory of the blessed God.",
    ),
    s(
      "1 Timothy 6:15–16",
      "primary",
      "The blessed and only Sovereign, dwelling in unapproachable light.",
    ),
    s(
      "Psalm 19:1",
      "supporting",
      "The heavens declare the glory of God, radiating his beauty and majesty.",
    ),
    s(
      "Isaiah 48:11",
      "supporting",
      "“My glory I will not give to another”—affirming God’s supreme zeal for his own honor.",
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
  "theology-method": [
    s(
      "2 Timothy 3:16–17",
      "primary",
      "All Scripture is breathed out by God and profitable for teaching, reproof, correction, and training in righteousness.",
    ),
    s(
      "Deuteronomy 29:29",
      "supporting",
      "The secret things belong to the Lord, but the things revealed belong to us and our children forever.",
    ),
    s(
      "1 Corinthians 2:10–14",
      "supporting",
      "Spiritual truth is discerned by the Spirit of God rather than autonomous human wisdom.",
    ),
  ],
  "creeds-authority": [
    s(
      "Jude 3",
      "primary",
      "Contend for the faith that was once for all delivered to the saints.",
    ),
    s(
      "2 Timothy 1:13–14",
      "primary",
      "Follow the pattern of the sound words and guard the good deposit entrusted by the Holy Spirit.",
    ),
    s(
      "Acts 15:28",
      "tension",
      "The Jerusalem council declares “it has seemed good to the Holy Spirit and to us”—cited in debates over conciliar authority.",
    ),
  ],
  "covenant-grace": [
    s(
      "Genesis 17:7",
      "primary",
      "God establishes an everlasting covenant with Abraham and his offspring to be God to them.",
    ),
    s(
      "Jeremiah 31:31–34",
      "primary",
      "Promise of a new covenant written on the heart with full forgiveness of sins.",
    ),
    s(
      "Galatians 3:16–18",
      "supporting",
      "The promises made to Abraham and his offspring find their fulfillment in Christ.",
    ),
    s(
      "Hebrews 8:6–13",
      "tension",
      "Christ mediates a better covenant enacted on better promises, rendering the first obsolete.",
    ),
  ],
  "sources-theology": [
    s(
      "2 Timothy 3:14–17",
      "primary",
      "Paul recalls Timothy’s teachers and describes how the sacred writings equip him for every good work.",
    ),
    s(
      "2 Thessalonians 2:15",
      "tension",
      "Paul gives his teaching by letter and by spoken word the same claim on his hearers.",
    ),
    s(
      "Acts 17:11",
      "supporting",
      "The Bereans examine the Scriptures daily to test what Paul says.",
    ),
  ],
  "philosophy-theology": [
    s(
      "Acts 17:24–29",
      "primary",
      "Paul quotes Greek poets while challenging the Athenians’ understanding of divine images.",
    ),
    s(
      "Colossians 2:8–10",
      "tension",
      "Paul warns against a philosophy that takes people captive and draws them away from Christ.",
    ),
    s(
      "1 Corinthians 2:1–5",
      "supporting",
      "Paul asks what kind of foundation persuasive speech can give to faith.",
    ),
  ],
  "teacher-character": [
    s(
      "1 Timothy 4:12–16",
      "primary",
      "Timothy must attend both to his teaching and to his example in speech, love, faith, and purity.",
    ),
    s(
      "Matthew 23:2–4",
      "tension",
      "Jesus distinguishes instruction his hearers should follow from conduct they should refuse to imitate.",
    ),
    s(
      "James 3:1",
      "supporting",
      "Teachers face a stricter judgment for the responsibility they assume.",
    ),
  ],
  "nicene-language": [
    s(
      "John 1:1–3",
      "primary",
      "The Word is with God, is God, and stands on the creating side of the distinction between Creator and creature.",
    ),
    s(
      "Hebrews 1:3",
      "supporting",
      "The image of radiance helps explain why Athanasius can speak of distinction without separation.",
    ),
    s(
      "Colossians 1:15–17",
      "tension",
      "How should the title firstborn of all creation be read alongside the claim that all things were created through the Son?",
    ),
  ],
  "development-dogma": [
    s(
      "Jude 3",
      "tension",
      "The author describes the faith as already entrusted to the saints once for all.",
    ),
    s(
      "Acts 15:6–21",
      "primary",
      "The apostles and elders interpret Scripture together in response to Gentile conversion.",
    ),
    s(
      "John 16:12–15",
      "supporting",
      "Jesus promises that the Spirit will guide his disciples into truth by taking what belongs to Christ.",
    ),
  ],
  "reformation-rites": [
    s(
      "Romans 14:5–9",
      "primary",
      "Paul asks people with different convictions about days to honor the Lord in what they do.",
    ),
    s(
      "1 Corinthians 14:40",
      "supporting",
      "The assembly is responsible for arranging its common life in an orderly way.",
    ),
    s(
      "Galatians 2:3–5",
      "tension",
      "Paul resists a requirement imposed on Titus when the freedom of the gospel is at stake.",
    ),
  ],
  "covenant-works": [
    s(
      "Genesis 2:16–17",
      "primary",
      "God permits the fruit of the garden with one exception and announces the consequence of disobedience.",
    ),
    s(
      "Romans 5:15–19",
      "supporting",
      "Paul contrasts the far-reaching effects of Adam’s trespass and Christ’s obedience.",
    ),
    s(
      "Genesis 3:22–24",
      "tension",
      "Access to the tree of life is barred after the fall. What can we infer about the life offered before it?",
    ),
  ],
  "pactum-salutis": [
    s(
      "John 17:1–6",
      "primary",
      "Jesus prays about a completed work, a people entrusted to him, and glory shared before creation.",
    ),
    s(
      "Ephesians 1:3–10",
      "supporting",
      "Paul places election in Christ before creation and the fulfillment of God’s plan in history.",
    ),
    s(
      "John 10:17–18",
      "supporting",
      "Jesus describes laying down his life as both a free act and a charge received from his Father.",
    ),
  ],
  "covenant-children": [
    s(
      "Genesis 17:7–12",
      "supporting",
      "God extends the covenant sign to boys born into Abraham’s household.",
    ),
    s(
      "Acts 2:38–41",
      "primary",
      "Peter addresses the promise to his hearers and their children, and Luke describes the baptism of those who received the word.",
    ),
    s(
      "Jeremiah 31:31–34",
      "tension",
      "The promise that all will know the Lord raises the question of what distinguishes new covenant membership.",
    ),
  ],
  "fasting-prayer": [
    s(
      "Matthew 6:16–18",
      "primary",
      "Jesus tells those who fast to direct their attention to the Father and avoid public display.",
    ),
    s(
      "Acts 13:1–3",
      "supporting",
      "The church at Antioch fasts and prays together before sending Barnabas and Saul.",
    ),
    s(
      "Colossians 2:16–23",
      "tension",
      "Paul questions the power of regulations about food and days to overcome disordered desires.",
    ),
  ],
  "love-enemies": [
    s(
      "Matthew 5:43–48",
      "primary",
      "Jesus connects prayer for persecutors with the Father’s provision of rain and sunshine.",
    ),
    s(
      "Romans 12:17–21",
      "supporting",
      "Paul replaces personal vengeance with a command to feed a hungry enemy.",
    ),
    s(
      "Luke 6:27–36",
      "supporting",
      "Jesus asks what distinguishes mercy from kindness offered in expectation of repayment.",
    ),
  ],
  "common-good": [
    s(
      "Jeremiah 29:4–7",
      "primary",
      "The exiles must seek the welfare of the city that holds them captive and pray for it.",
    ),
    s(
      "Galatians 6:10",
      "supporting",
      "Paul extends the call to do good to everyone while acknowledging special responsibilities within the church.",
    ),
    s(
      "Acts 5:27–29",
      "tension",
      "The apostles identify a limit to cooperation when an authority tells them to stop teaching in Jesus’ name.",
    ),
  ],
  "vocation-calling": [
    s(
      "Genesis 1:28",
      "primary",
      "The cultural mandate to fill the earth, subdue it, and exercise faithful stewardship.",
    ),
    s(
      "1 Corinthians 10:31",
      "primary",
      "Whether you eat or drink, or whatever you do, do all to the glory of God.",
    ),
    s(
      "Colossians 3:23–24",
      "supporting",
      "Whatever you do, work heartily as for the Lord and not for men.",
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
