import type { Tradition } from "./catalog";
import type { Study } from "./studies";

export type TaxonomyPosition = {
  id: string;
  label: string;
  summary: string;
};

export type WitnessAuthority =
  | "confessional"
  | "theologian"
  | "internal-debate"
  | "minority"
  | "limited-evidence";

const authorityLabels: Record<WitnessAuthority, string> = {
  confessional: "Confessional standard",
  theologian: "Individual theologians",
  "internal-debate": "Internal debate",
  minority: "Historical minority",
  "limited-evidence": "Limited formal witness",
};

export type StudyTaxonomy = {
  positions: readonly TaxonomyPosition[];
  mapping: Partial<Record<Tradition, string>>;
  authorityNotes?: Partial<
    Record<Tradition, { authority: WitnessAuthority; note?: string }>
  >;
};

export function classifyWitnessAuthority(
  study: Study,
  tradition: Tradition,
): { authority: WitnessAuthority; label: string; note?: string } {
  const override = studyTaxonomies[study.id]?.authorityNotes?.[tradition];
  if (override) {
    return {
      authority: override.authority,
      label: authorityLabels[override.authority],
      note: override.note,
    };
  }
  const view = study.views[tradition];
  if (!view || view.stance === "None") {
    return {
      authority: "limited-evidence",
      label: authorityLabels["limited-evidence"],
    };
  }
  const distinctStances = new Set(
    view.sources.map((s) => s.stance ?? view.stance),
  );
  if (distinctStances.size > 1) {
    return {
      authority: "internal-debate",
      label: authorityLabels["internal-debate"],
    };
  }
  if (view.sources.some((s) => s.standard)) {
    return {
      authority: "confessional",
      label: authorityLabels.confessional,
    };
  }
  return {
    authority: "theologian",
    label: authorityLabels.theologian,
  };
}

export const studyTaxonomies: Record<string, StudyTaxonomy> = {
  authority: {
    positions: [
      {
        id: "sola",
        label: "Sola Scriptura",
        summary:
          "Scripture alone is the final infallible authority; creeds and traditions are subordinate norms.",
      },
      {
        id: "prima-tradition",
        label: "Scripture within Holy Tradition",
        summary:
          "Scripture is the heart of the Church’s apostolic Tradition, interpreted within conciliar consensus.",
      },
      {
        id: "magisterium",
        label: "Scripture, Tradition & Magisterium",
        summary:
          "Scripture and Sacred Tradition form one deposit of faith authentically interpreted by the Magisterium.",
      },
    ],
    mapping: {
      "Early Church": "prima-tradition",
      Lutheran: "sola",
      Reformed: "sola",
      Anglican: "sola",
      Anabaptist: "sola",
      Baptist: "sola",
      Wesleyan: "sola",
      Pentecostal: "sola",
      "Roman Catholic": "magisterium",
      "Eastern Orthodox": "prima-tradition",
    },
  },
  inerrancy: {
    positions: [
      {
        id: "plenary-inerrant",
        label: "Plenary Inerrancy",
        summary:
          "Scripture is wholly truthful and without error in all that it affirms across doctrine, history, and creation.",
      },
      {
        id: "salvific-infallibility",
        label: "Truth for Salvation",
        summary:
          "Scripture teaches firmly, faithfully, and without error the truth God willed to put down for our salvation.",
      },
      {
        id: "inspired-witness",
        label: "Inspired Ecclesiastical Witness",
        summary:
          "Scripture is divinely inspired within the Church’s life without adopting modern scholastic categories of inerrancy.",
      },
    ],
    mapping: {
      "Early Church": "plenary-inerrant",
      Lutheran: "plenary-inerrant",
      Reformed: "plenary-inerrant",
      Anglican: "plenary-inerrant",
      Anabaptist: "plenary-inerrant",
      Baptist: "plenary-inerrant",
      Wesleyan: "plenary-inerrant",
      Pentecostal: "plenary-inerrant",
      "Roman Catholic": "salvific-infallibility",
      "Eastern Orthodox": "inspired-witness",
    },
  },
  revelation: {
    positions: [
      {
        id: "two-books",
        label: "General & Special Revelation",
        summary:
          "Creation reveals God’s existence and attributes to all, while Scripture and Christ alone reveal saving grace.",
      },
    ],
    mapping: {
      Lutheran: "two-books",
      Reformed: "two-books",
      Anglican: "two-books",
      Baptist: "two-books",
      Wesleyan: "two-books",
      Pentecostal: "two-books",
      "Roman Catholic": "two-books",
      "Eastern Orthodox": "two-books",
    },
  },
  inspiration: {
    positions: [
      {
        id: "confluent-authorship",
        label: "Dual Divine & Human Authorship",
        summary:
          "God superintended human authors through their own personalities and languages so that their words are fully God’s Word.",
      },
    ],
    mapping: {
      Lutheran: "confluent-authorship",
      Reformed: "confluent-authorship",
      Baptist: "confluent-authorship",
      Pentecostal: "confluent-authorship",
      "Roman Catholic": "confluent-authorship",
      "Eastern Orthodox": "confluent-authorship",
    },
  },
  canon: {
    positions: [
      {
        id: "hebrew-canon",
        label: "39-Book Hebrew Canon",
        summary:
          "Only the 39 books of the Hebrew Bible are canonical Old Testament Scripture; the Apocrypha may be read for edification but not doctrine.",
      },
      {
        id: "deuterocanonical",
        label: "Deuterocanonical / Septuagint Canon",
        summary:
          "The Old Testament canon includes the deuterocanonical books received in the Septuagint and affirmed by historic councils.",
      },
    ],
    mapping: {
      Reformed: "hebrew-canon",
      Anglican: "hebrew-canon",
      Baptist: "hebrew-canon",
      Wesleyan: "hebrew-canon",
      Pentecostal: "hebrew-canon",
      "Roman Catholic": "deuterocanonical",
      "Eastern Orthodox": "deuterocanonical",
    },
  },
  illumination: {
    positions: [
      {
        id: "spirit-illumination",
        label: "Necessary Illumination of the Spirit",
        summary:
          "Human reason grasps Scripture’s grammar, yet the Holy Spirit must enlighten the heart to receive its saving truth.",
      },
    ],
    mapping: {
      "Early Church": "spirit-illumination",
      Lutheran: "spirit-illumination",
      Reformed: "spirit-illumination",
      Baptist: "spirit-illumination",
      Wesleyan: "spirit-illumination",
    },
  },
  interpretation: {
    positions: [
      {
        id: "analogy-of-scripture",
        label: "Scripture Interprets Scripture",
        summary:
          "Clearer passages of Scripture are the primary rule for interpreting obscure texts, aided by historical and grammatical study.",
      },
      {
        id: "ecclesial-hermeneutic",
        label: "Scripture Read Within the Church",
        summary:
          "Scripture is interpreted in harmony with the Rule of Faith, patristic consensus, and the Church’s living magisterial or conciliar witness.",
      },
    ],
    mapping: {
      Reformed: "analogy-of-scripture",
      Baptist: "analogy-of-scripture",
      Anglican: "analogy-of-scripture",
      "Roman Catholic": "ecclesial-hermeneutic",
      "Eastern Orthodox": "ecclesial-hermeneutic",
    },
  },
  omniscience: {
    positions: [
      {
        id: "classical-omniscience",
        label: "Exhaustive Classical Omniscience",
        summary:
          "God eternally and infallibly knows all past, present, and future events, including every free human action.",
      },
    ],
    mapping: {
      "Early Church": "classical-omniscience",
      Lutheran: "classical-omniscience",
      Reformed: "classical-omniscience",
      Anglican: "classical-omniscience",
      Anabaptist: "classical-omniscience",
      Baptist: "classical-omniscience",
      Wesleyan: "classical-omniscience",
      Pentecostal: "classical-omniscience",
      "Roman Catholic": "classical-omniscience",
      "Eastern Orthodox": "classical-omniscience",
    },
  },
  aseity: {
    positions: [
      {
        id: "classical-aseity",
        label: "Absolute Self-Existence",
        summary:
          "God has all life, glory, and blessedness in himself and depends on nothing outside himself.",
      },
    ],
    mapping: {
      "Early Church": "classical-aseity",
      Reformed: "classical-aseity",
      Baptist: "classical-aseity",
      "Roman Catholic": "classical-aseity",
      "Eastern Orthodox": "classical-aseity",
    },
  },
  simplicity: {
    positions: [
      {
        id: "classical-simplicity",
        label: "Classical Divine Simplicity",
        summary:
          "God is utterly non-composite; his attributes are identical with his one indivisible essence.",
      },
      {
        id: "essence-energies",
        label: "Simplicity with Essence–Energies Distinction",
        summary:
          "God’s essence is utterly simple and unknowable, yet he truly communicates himself through his uncreated divine energies.",
      },
    ],
    mapping: {
      Lutheran: "classical-simplicity",
      Reformed: "classical-simplicity",
      Anglican: "classical-simplicity",
      Baptist: "classical-simplicity",
      Wesleyan: "classical-simplicity",
      "Roman Catholic": "classical-simplicity",
      "Eastern Orthodox": "essence-energies",
    },
  },
  infinity: {
    positions: [
      {
        id: "apprehensible-incomprehensible",
        label: "Truly Knowable yet Incomprehensible",
        summary:
          "God is infinite in perfection; creatures truly apprehend him through revelation without ever exhaustively comprehending his essence.",
      },
    ],
    mapping: {
      "Early Church": "apprehensible-incomprehensible",
      Reformed: "apprehensible-incomprehensible",
      Anabaptist: "apprehensible-incomprehensible",
      Baptist: "apprehensible-incomprehensible",
      "Roman Catholic": "apprehensible-incomprehensible",
      "Eastern Orthodox": "apprehensible-incomprehensible",
    },
  },
  eternity: {
    positions: [
      {
        id: "classical-eternity",
        label: "Classical Divine Eternity",
        summary:
          "God has no beginning, end, or succession of moments, possessing unending life simultaneously while ruling over time.",
      },
    ],
    mapping: {
      "Early Church": "classical-eternity",
      Lutheran: "classical-eternity",
      Reformed: "classical-eternity",
      Anglican: "classical-eternity",
      Baptist: "classical-eternity",
      "Roman Catholic": "classical-eternity",
      "Eastern Orthodox": "classical-eternity",
    },
  },
  immutability: {
    positions: [
      {
        id: "classical-immutability",
        label: "Classical Immutability & Impassibility",
        summary:
          "God is unchanging in being, perfection, and will, and is free from involuntary creaturely passions.",
      },
      {
        id: "qualified-passibility",
        label: "Immutable Essence, Qualified Passibility",
        summary:
          "God never changes in nature or faithfulness, while some theologians allow voluntary divine sympathy or omit “without passions.”",
      },
    ],
    mapping: {
      "Early Church": "classical-immutability",
      Reformed: "classical-immutability",
      Anglican: "classical-immutability",
      Baptist: "classical-immutability",
      Wesleyan: "qualified-passibility",
      "Roman Catholic": "classical-immutability",
      "Eastern Orthodox": "classical-immutability",
    },
  },
  omnipresence: {
    positions: [
      {
        id: "classical-omnipresence",
        label: "Immensity & Universal Presence",
        summary:
          "God transcends all space while being wholly present in every place by his essence, knowledge, and power.",
      },
    ],
    mapping: {
      "Early Church": "classical-omnipresence",
      Lutheran: "classical-omnipresence",
      Reformed: "classical-omnipresence",
      Baptist: "classical-omnipresence",
      "Roman Catholic": "classical-omnipresence",
      "Eastern Orthodox": "classical-omnipresence",
    },
  },
  omnipotence: {
    positions: [
      {
        id: "classical-omnipotence",
        label: "Consistent Almighty Power",
        summary:
          "God can accomplish everything consistent with his holy nature and logical coherence.",
      },
    ],
    mapping: {
      "Early Church": "classical-omnipotence",
      Lutheran: "classical-omnipotence",
      Reformed: "classical-omnipotence",
      Anglican: "classical-omnipotence",
      Baptist: "classical-omnipotence",
      Pentecostal: "classical-omnipotence",
      "Roman Catholic": "classical-omnipotence",
      "Eastern Orthodox": "classical-omnipotence",
    },
  },
  spirituality: {
    positions: [
      {
        id: "incorporeal-spirit",
        label: "Pure Incorporeal Spirit",
        summary:
          "God is a living, invisible, personal spirit without physical body or material parts.",
      },
    ],
    mapping: {
      "Early Church": "incorporeal-spirit",
      Lutheran: "incorporeal-spirit",
      Reformed: "incorporeal-spirit",
      Baptist: "incorporeal-spirit",
      "Roman Catholic": "incorporeal-spirit",
      "Eastern Orthodox": "incorporeal-spirit",
    },
  },
  wisdom: {
    positions: [
      {
        id: "perfect-wisdom",
        label: "Unerring Divine Wisdom",
        summary:
          "God orders creation, providence, and redemption toward the highest ends by the best means.",
      },
    ],
    mapping: {
      "Early Church": "perfect-wisdom",
      Lutheran: "perfect-wisdom",
      Reformed: "perfect-wisdom",
      Baptist: "perfect-wisdom",
      "Roman Catholic": "perfect-wisdom",
      "Eastern Orthodox": "perfect-wisdom",
    },
  },
  truthfulness: {
    positions: [
      {
        id: "veracity-faithfulness",
        label: "Unfailing Truth & Covenant Faithfulness",
        summary:
          "God is truth itself, cannot deceive, and fulfills every word and covenant promise.",
      },
    ],
    mapping: {
      "Early Church": "veracity-faithfulness",
      Reformed: "veracity-faithfulness",
      Baptist: "veracity-faithfulness",
      "Roman Catholic": "veracity-faithfulness",
      "Eastern Orthodox": "veracity-faithfulness",
    },
  },
  goodness: {
    positions: [
      {
        id: "supreme-goodness",
        label: "Supreme & Overflowing Goodness",
        summary:
          "God is the standard of goodness in himself and the fountain of every good gift to creatures.",
      },
    ],
    mapping: {
      "Early Church": "supreme-goodness",
      Lutheran: "supreme-goodness",
      Reformed: "supreme-goodness",
      Anglican: "supreme-goodness",
      Wesleyan: "supreme-goodness",
      "Roman Catholic": "supreme-goodness",
      "Eastern Orthodox": "supreme-goodness",
    },
  },
  love: {
    positions: [
      {
        id: "triune-love",
        label: "Eternal Triune & Benevolent Love",
        summary:
          "God’s very being is an eternal exchange of love within the Trinity, overflowing in care and redemption toward creation.",
      },
    ],
    mapping: {
      "Early Church": "triune-love",
      Reformed: "triune-love",
      Baptist: "triune-love",
      Wesleyan: "triune-love",
      "Roman Catholic": "triune-love",
      "Eastern Orthodox": "triune-love",
    },
  },
  "mercy-grace": {
    positions: [
      {
        id: "abundant-mercy-grace",
        label: "Abundant Mercy, Grace & Patience",
        summary:
          "God freely shows compassion to the suffering, unmerited favor to the guilty, and patient forbearance toward sinners.",
      },
    ],
    mapping: {
      "Early Church": "abundant-mercy-grace",
      Reformed: "abundant-mercy-grace",
      Baptist: "abundant-mercy-grace",
      "Roman Catholic": "abundant-mercy-grace",
    },
  },
  holiness: {
    positions: [
      {
        id: "transcendent-holiness",
        label: "Transcendent Majesty & Moral Purity",
        summary:
          "God is uniquely set apart above creation and spotless in moral perfection, calling his people to share his holiness.",
      },
    ],
    mapping: {
      "Early Church": "transcendent-holiness",
      Reformed: "transcendent-holiness",
      Baptist: "transcendent-holiness",
      "Roman Catholic": "transcendent-holiness",
    },
  },
  righteousness: {
    positions: [
      {
        id: "perfect-justice",
        label: "Perfect Moral Righteousness & Justice",
        summary:
          "God’s character and rule are wholly upright, rewarding obedience and judging sin in harmony with his mercy.",
      },
    ],
    mapping: {
      "Early Church": "perfect-justice",
      Reformed: "perfect-justice",
      Baptist: "perfect-justice",
      "Roman Catholic": "perfect-justice",
      "Eastern Orthodox": "perfect-justice",
    },
  },
  wrath: {
    positions: [
      {
        id: "holy-wrath",
        label: "Settled Holy Opposition to Sin",
        summary:
          "God’s wrath is not capricious passion but his righteous, covenantal opposition to evil and idolatry.",
      },
    ],
    mapping: {
      "Early Church": "holy-wrath",
      Reformed: "holy-wrath",
      Baptist: "holy-wrath",
    },
  },
  blessedness: {
    positions: [
      {
        id: "self-sufficient-glory",
        label: "Self-Sufficient Blessedness & Glory",
        summary:
          "God possesses complete joy and radiant perfection in himself, inviting creatures to glorify and enjoy him forever.",
      },
    ],
    mapping: {
      "Early Church": "self-sufficient-glory",
      Reformed: "self-sufficient-glory",
      Baptist: "self-sufficient-glory",
      "Roman Catholic": "self-sufficient-glory",
      "Eastern Orthodox": "self-sufficient-glory",
    },
  },
  trinity: {
    positions: [
      {
        id: "nicene-trinity",
        label: "Nicene Trinitarianism",
        summary:
          "One eternal God in one divine essence (ousia) subsisting eternally in three coequal, coeternal persons (hypostases): Father, Son, and Holy Spirit.",
      },
    ],
    mapping: {
      "Early Church": "nicene-trinity",
      Lutheran: "nicene-trinity",
      Reformed: "nicene-trinity",
      Anglican: "nicene-trinity",
      Anabaptist: "nicene-trinity",
      Baptist: "nicene-trinity",
      Wesleyan: "nicene-trinity",
      Pentecostal: "nicene-trinity",
      "Roman Catholic": "nicene-trinity",
      "Eastern Orthodox": "nicene-trinity",
    },
  },
  existence: {
    positions: [
      {
        id: "natural-evidence",
        label: "Creation Testifies to the Creator",
        summary:
          "The ordered cosmos provides genuine evidence of God’s eternal power and deity, though saving faith requires special revelation.",
      },
    ],
    mapping: {
      Reformed: "natural-evidence",
      Baptist: "natural-evidence",
      "Roman Catholic": "natural-evidence",
      "Eastern Orthodox": "natural-evidence",
    },
  },
  decrees: {
    positions: [
      {
        id: "unconditional-decree",
        label: "Unconditional Eternal Decree",
        summary:
          "God sovereignly ordains all that comes to pass without doing violence to creaturely will or becoming the author of sin.",
      },
      {
        id: "single-predestination",
        label: "Single Predestination / Gospel Mystery",
        summary:
          "Salvation is wholly of God’s eternal election in Christ, while damnation rests solely on human unbelief rather than a decree of reprobation.",
      },
      {
        id: "foreknown-synergy",
        label: "Foreknowledge & Libertarian Freedom",
        summary:
          "God desires all to be saved and predestines in light of foreknown faith and free human response to prevenient grace.",
      },
    ],
    mapping: {
      Reformed: "unconditional-decree",
      Anglican: "unconditional-decree",
      Baptist: "unconditional-decree",
      Lutheran: "single-predestination",
      "Eastern Orthodox": "foreknown-synergy",
      Wesleyan: "foreknown-synergy",
    },
  },
  evil: {
    positions: [
      {
        id: "privation-permission",
        label: "Evil as Privation Permitted by God",
        summary:
          "God is wholly good and not the author of sin; evil is a corruption of created goodness permitted for higher redemptive ends.",
      },
    ],
    mapping: {
      Lutheran: "privation-permission",
      Reformed: "privation-permission",
      Baptist: "privation-permission",
      Anabaptist: "privation-permission",
      "Roman Catholic": "privation-permission",
      "Eastern Orthodox": "privation-permission",
    },
  },
  "ex-nihilo": {
    positions: [
      {
        id: "creatio-ex-nihilo",
        label: "Creation Out of Nothing",
        summary:
          "God freely brought all visible and invisible reality into existence out of nothing, without pre-existent matter.",
      },
      {
        id: "assumed-creedal",
        label: "Creedally Assumed (Not Formulaically Specified)",
        summary:
          "Confesses God as Maker of heaven and earth while not using the explicit Latin phrase ex nihilo in the cited standard.",
      },
    ],
    mapping: {
      "Early Church": "creatio-ex-nihilo",
      Reformed: "creatio-ex-nihilo",
      Anglican: "creatio-ex-nihilo",
      Anabaptist: "creatio-ex-nihilo",
      Wesleyan: "creatio-ex-nihilo",
      Pentecostal: "creatio-ex-nihilo",
      "Roman Catholic": "creatio-ex-nihilo",
      "Eastern Orthodox": "creatio-ex-nihilo",
      Lutheran: "assumed-creedal",
      Baptist: "assumed-creedal",
    },
  },
  providence: {
    positions: [
      {
        id: "universal-providence",
        label: "Universal Sustaining & Governing Providence",
        summary:
          "God continuously upholds, directs, and governs every creature and event toward his wise and holy ends.",
      },
    ],
    mapping: {
      "Early Church": "universal-providence",
      Lutheran: "universal-providence",
      Reformed: "universal-providence",
      Anglican: "universal-providence",
      Anabaptist: "universal-providence",
      Baptist: "universal-providence",
      Wesleyan: "universal-providence",
      Pentecostal: "universal-providence",
      "Roman Catholic": "universal-providence",
      "Eastern Orthodox": "universal-providence",
    },
  },
  responsibility: {
    positions: [
      {
        id: "accountable-agency",
        label: "Real Human Moral Accountability",
        summary:
          "Human beings remain genuinely accountable for their choices and deeds under God’s righteous law and judgment.",
      },
    ],
    mapping: {
      "Early Church": "accountable-agency",
      Lutheran: "accountable-agency",
      Reformed: "accountable-agency",
      Anglican: "accountable-agency",
      Anabaptist: "accountable-agency",
      Baptist: "accountable-agency",
      Wesleyan: "accountable-agency",
      Pentecostal: "accountable-agency",
      "Roman Catholic": "accountable-agency",
      "Eastern Orthodox": "accountable-agency",
    },
  },
  body: {
    positions: [
      {
        id: "psychosomatic-unity",
        label: "Embodied Soul & Goodness of the Body",
        summary:
          "Human persons are created as a unified union of material body and spiritual soul, both redeemed in Christ.",
      },
    ],
    mapping: {
      "Early Church": "psychosomatic-unity",
      Lutheran: "psychosomatic-unity",
      Reformed: "psychosomatic-unity",
      Anglican: "psychosomatic-unity",
      Anabaptist: "psychosomatic-unity",
      Baptist: "psychosomatic-unity",
      Wesleyan: "psychosomatic-unity",
      Pentecostal: "psychosomatic-unity",
      "Roman Catholic": "psychosomatic-unity",
      "Eastern Orthodox": "psychosomatic-unity",
    },
  },
  origins: {
    positions: [
      {
        id: "historical-adam-eve",
        label: "Historical First Human Pair",
        summary:
          "Humanity descends from an actual historical Adam and Eve created directly by God in his image.",
      },
    ],
    mapping: {
      Lutheran: "historical-adam-eve",
      Reformed: "historical-adam-eve",
      Anabaptist: "historical-adam-eve",
      Baptist: "historical-adam-eve",
      "Roman Catholic": "historical-adam-eve",
      "Eastern Orthodox": "historical-adam-eve",
    },
  },
  image: {
    positions: [
      {
        id: "marred-retained",
        label: "Retained Structurally, Marred Morally",
        summary:
          "The divine image remains in fallen humanity as rational and moral dignity, though its original righteousness is lost until renewed in Christ.",
      },
      {
        id: "lost-righteousness",
        label: "Original Righteousness Lost",
        summary:
          "Defines the image primarily as original holiness and righteousness, which was lost in the Fall and must be restored by the Spirit.",
      },
    ],
    mapping: {
      Baptist: "marred-retained",
      "Roman Catholic": "marred-retained",
      "Eastern Orthodox": "marred-retained",
      Lutheran: "lost-righteousness",
      Wesleyan: "lost-righteousness",
    },
  },
  soul: {
    positions: [
      {
        id: "creationism",
        label: "Immediate Creation of Each Soul",
        summary:
          "God directly creates each individual human soul at conception rather than transmitting it biologically from parents.",
      },
      {
        id: "open-question",
        label: "Unsettled / Open Confessional Question",
        summary:
          "Confessions affirm the spiritual soul and inherited sin without dogmatically deciding between creationism and traducianism.",
      },
    ],
    mapping: {
      "Roman Catholic": "creationism",
      Reformed: "open-question",
      Baptist: "open-question",
    },
  },
  gender: {
    positions: [
      {
        id: "complementarian",
        label: "Complementarian Order in Marriage",
        summary:
          "Men and women share equal dignity and worth in God’s image while fulfilling distinct, complementary roles in marriage.",
      },
      {
        id: "sacramental-mutual",
        label: "Covenantal / Sacramental Mutual Fidelity",
        summary:
          "Emphasizes marriage as a lifelong covenant of mutual love and fidelity without framing the cited text around modern role labels.",
      },
    ],
    mapping: {
      Baptist: "complementarian",
      Anabaptist: "sacramental-mutual",
      "Roman Catholic": "sacramental-mutual",
    },
  },
  depravity: {
    positions: [
      {
        id: "total-inability",
        label: "Total Depravity & Spiritual Inability",
        summary:
          "Sin corrupts every faculty of human nature so that apart from regenerating grace, sinners cannot turn to God.",
      },
      {
        id: "wounded-will",
        label: "Wounded Nature with Remaining Freedom",
        summary:
          "The Fall severely wounded human nature and inclined it toward sin, yet free will is not extinguished and can cooperate with grace.",
      },
      {
        id: "patristic-spectrum",
        label: "Early Spectrum (Augustinian vs. Eastern)",
        summary:
          "Early Fathers affirmed universal sinfulness while differing between Augustine’s bondage of the will and Eastern emphasis on weakened freedom.",
      },
    ],
    mapping: {
      "Early Church": "patristic-spectrum",
      Lutheran: "total-inability",
      Reformed: "total-inability",
      Anglican: "total-inability",
      Anabaptist: "total-inability",
      Baptist: "total-inability",
      Wesleyan: "total-inability",
      Pentecostal: "total-inability",
      "Roman Catholic": "wounded-will",
      "Eastern Orthodox": "wounded-will",
    },
  },
  fall: {
    positions: [
      {
        id: "universal-fall",
        label: "Universal Ruin from the Fall",
        summary:
          "Adam and Eve’s disobedience plunged humanity into sin, corruption, and death, requiring redemption in Christ.",
      },
    ],
    mapping: {
      "Early Church": "universal-fall",
      Lutheran: "universal-fall",
      Reformed: "universal-fall",
      Anglican: "universal-fall",
      Anabaptist: "universal-fall",
      Baptist: "universal-fall",
      Wesleyan: "universal-fall",
      Pentecostal: "universal-fall",
      "Roman Catholic": "universal-fall",
      "Eastern Orthodox": "universal-fall",
    },
  },
  "nature-sin": {
    positions: [
      {
        id: "bondage-of-will",
        label: "Corrupt Nature & Bound Will",
        summary:
          "Original sin is both inherited corruption and active concupiscence that holds the unregenerate will in spiritual bondage.",
      },
      {
        id: "privation-concupiscence",
        label: "Loss of Original Justice (Concupiscence Not Sin)",
        summary:
          "Original sin is the privation of original holiness; post-baptismal concupiscence is an inclination toward sin, not itself formal sin.",
      },
    ],
    mapping: {
      Lutheran: "bondage-of-will",
      Reformed: "bondage-of-will",
      Anglican: "bondage-of-will",
      Baptist: "bondage-of-will",
      Wesleyan: "bondage-of-will",
      "Roman Catholic": "privation-concupiscence",
    },
  },
  imputation: {
    positions: [
      {
        id: "guilt-and-corruption",
        label: "Imputed Guilt & Inherited Corruption",
        summary:
          "Adam acted as humanity’s federal or seminal head so that both his guilt and corrupted nature pass to all his descendants.",
      },
      {
        id: "ancestral-mortality",
        label: "Ancestral Sin (Mortality, Not Personal Guilt)",
        summary:
          "Descendants inherit mortality, corruption, and a broken world from Adam, but do not bear personal legal guilt for his act.",
      },
    ],
    mapping: {
      "Early Church": "guilt-and-corruption",
      Lutheran: "guilt-and-corruption",
      Reformed: "guilt-and-corruption",
      Baptist: "guilt-and-corruption",
      "Roman Catholic": "guilt-and-corruption",
      "Eastern Orthodox": "ancestral-mortality",
    },
  },
  union: {
    positions: [
      {
        id: "chalcedonian-union",
        label: "Chalcedonian Hypostatic Union",
        summary:
          "Jesus Christ is one divine Person in two complete natures—fully divine and fully human—without confusion, change, division, or separation.",
      },
    ],
    mapping: {
      "Early Church": "chalcedonian-union",
      Lutheran: "chalcedonian-union",
      Reformed: "chalcedonian-union",
      Anglican: "chalcedonian-union",
      Anabaptist: "chalcedonian-union",
      Baptist: "chalcedonian-union",
      Wesleyan: "chalcedonian-union",
      Pentecostal: "chalcedonian-union",
      "Roman Catholic": "chalcedonian-union",
      "Eastern Orthodox": "chalcedonian-union",
    },
  },
  incarnation: {
    positions: [
      {
        id: "eternal-son-incarnate",
        label: "Eternal Son Made Flesh",
        summary:
          "The pre-existent, eternally begotten Son of God assumed true human nature from the Virgin Mary for our salvation.",
      },
    ],
    mapping: {
      "Early Church": "eternal-son-incarnate",
      Lutheran: "eternal-son-incarnate",
      Reformed: "eternal-son-incarnate",
      Anglican: "eternal-son-incarnate",
      Anabaptist: "eternal-son-incarnate",
      Baptist: "eternal-son-incarnate",
      Pentecostal: "eternal-son-incarnate",
      "Eastern Orthodox": "eternal-son-incarnate",
    },
  },
  kenosis: {
    positions: [
      {
        id: "addition-not-subtraction",
        label: "Self-Emptying by Addition of Humanity",
        summary:
          "Christ’s kenosis (Phil 2:7) meant taking the form of a servant and veiling his glory, never divesting himself of divine attributes.",
      },
      {
        id: "patristic-debate",
        label: "Careful Distinction of Veiled Glory",
        summary:
          "Early writers guarded against divestment theories while debating how Christ’s divine attributes operated during his earthly humiliation.",
      },
    ],
    mapping: {
      "Early Church": "patristic-debate",
      Reformed: "addition-not-subtraction",
      Anglican: "addition-not-subtraction",
      Baptist: "addition-not-subtraction",
      "Eastern Orthodox": "addition-not-subtraction",
    },
  },
  impeccability: {
    positions: [
      {
        id: "strict-impeccability",
        label: "Strict Impeccability (Unable to Sin)",
        summary:
          "Because Christ’s human will is united to the divine Person of the Son, he not only did not sin but could not sin.",
      },
      {
        id: "sinlessness-affirmed",
        label: "Actual Sinlessness Affirmed (Modal Question Open)",
        summary:
          "Confessions emphatically affirm Christ was without sin, while leaving the modal question of whether he could have sinned to theological debate.",
      },
    ],
    mapping: {
      "Roman Catholic": "strict-impeccability",
      "Eastern Orthodox": "strict-impeccability",
      "Early Church": "sinlessness-affirmed",
      Reformed: "sinlessness-affirmed",
      Baptist: "sinlessness-affirmed",
    },
  },
  states: {
    positions: [
      {
        id: "humiliation-exaltation",
        label: "Two States: Humiliation & Exaltation",
        summary:
          "Christ’s mediatorial work progresses from incarnation, suffering, and burial to resurrection, ascension, session, and return.",
      },
    ],
    mapping: {
      "Early Church": "humiliation-exaltation",
      Reformed: "humiliation-exaltation",
      Anglican: "humiliation-exaltation",
      Baptist: "humiliation-exaltation",
      Wesleyan: "humiliation-exaltation",
      Pentecostal: "humiliation-exaltation",
    },
  },
  offices: {
    positions: [
      {
        id: "munus-triplex",
        label: "Threefold Office (Munus Triplex)",
        summary:
          "Christ fulfills the anointed offices of Prophet (revealing God), Priest (atoning and interceding), and King (ruling and defending his people).",
      },
    ],
    mapping: {
      Reformed: "munus-triplex",
      Baptist: "munus-triplex",
      "Roman Catholic": "munus-triplex",
    },
  },
  personhood: {
    positions: [
      {
        id: "divine-person",
        label: "Coequal Third Person of the Trinity",
        summary:
          "The Holy Spirit is not an impersonal force, but a distinct divine Person worshiped and glorified with the Father and the Son.",
      },
    ],
    mapping: {
      "Early Church": "divine-person",
      Lutheran: "divine-person",
      Reformed: "divine-person",
      Anglican: "divine-person",
      Baptist: "divine-person",
      Wesleyan: "divine-person",
      Pentecostal: "divine-person",
      "Eastern Orthodox": "divine-person",
    },
  },
  indwelling: {
    positions: [
      {
        id: "at-conversion",
        label: "Spirit Baptism at Conversion",
        summary:
          "Every believer is baptized in and permanently indwelt by the Holy Spirit at regeneration and union with Christ.",
      },
      {
        id: "subsequent-empowerment",
        label: "Subsequent Baptism in the Spirit",
        summary:
          "Distinguishes a subsequent crisis of Spirit baptism (often evidenced by tongues or sanctifying power) from initial conversion.",
      },
      {
        id: "entire-sanctification",
        label: "Second Work of Sanctifying Grace",
        summary:
          "Affirms initial indwelling at new birth while emphasizing a subsequent crisis of full cleansing and empowerment by the Spirit.",
      },
    ],
    mapping: {
      Lutheran: "at-conversion",
      Reformed: "at-conversion",
      Baptist: "at-conversion",
      Wesleyan: "entire-sanctification",
      Pentecostal: "subsequent-empowerment",
    },
  },
  redemption: {
    positions: [
      {
        id: "penal-substitution",
        label: "Penal Substitution & Satisfaction",
        summary:
          "Christ bore the righteous judgment of God’s law in our place, satisfying divine justice and securing forgiveness.",
      },
      {
        id: "christus-victor",
        label: "Christus Victor & Recapitulation",
        summary:
          "By uniting humanity to God and trampling down death by death, Christ liberates creation from sin, Satan, and corruption.",
      },
      {
        id: "sacrificial-merit",
        label: "Sacrificial Merit & Satisfaction",
        summary:
          "Christ’s loving obedience on the cross offers superabundant satisfaction to the Father and opens the fountain of grace.",
      },
    ],
    mapping: {
      "Early Church": "christus-victor",
      Lutheran: "penal-substitution",
      Reformed: "penal-substitution",
      Anglican: "penal-substitution",
      Anabaptist: "penal-substitution",
      Baptist: "penal-substitution",
      Wesleyan: "penal-substitution",
      Pentecostal: "penal-substitution",
      "Roman Catholic": "sacrificial-merit",
      "Eastern Orthodox": "christus-victor",
    },
  },
  gifts: {
    positions: [
      {
        id: "cessationist",
        label: "Cessationism",
        summary:
          "Apostolic sign and revelatory gifts (prophecy, tongues, miraculous healing) ceased with the closing of the canon.",
      },
      {
        id: "continuationist",
        label: "Continuationism",
        summary:
          "All spiritual gifts remain available for the edification of the church until Christ returns, subordinate to Scripture.",
      },
      {
        id: "cautious-open",
        label: "Open but Cautious / Sacramental Focus",
        summary:
          "God may grant extraordinary charisms at any time, yet ordinary Christian life centers on Word, Sacrament, and tested discernment.",
      },
    ],
    mapping: {
      "Early Church": "cautious-open",
      Lutheran: "cautious-open",
      Reformed: "cessationist",
      Baptist: "continuationist",
      Pentecostal: "continuationist",
      "Roman Catholic": "cautious-open",
      "Eastern Orthodox": "cautious-open",
    },
  },
  filioque: {
    positions: [
      {
        id: "monopatrism",
        label: "From the Father Alone (Monarchy of the Father)",
        summary:
          "The Spirit proceeds eternally from the Father alone as sole hypostatic source, while being sent temporally through the Son.",
      },
      {
        id: "double-procession",
        label: "From the Father and the Son (Filioque)",
        summary:
          "The Spirit proceeds eternally from the Father and the Son as from one principle, reflecting the eternal relation of Son and Spirit.",
      },
    ],
    mapping: {
      "Early Church": "monopatrism",
      "Eastern Orthodox": "monopatrism",
      "Roman Catholic": "double-procession",
      Lutheran: "double-procession",
      Reformed: "double-procession",
      Anglican: "double-procession",
      Baptist: "double-procession",
      Wesleyan: "double-procession",
    },
  },
  episcopal: {
    positions: [
      {
        id: "episcopal",
        label: "Historic Episcopate",
        summary:
          "Bishops stand in apostolic succession as a distinct office of oversight above presbyters and deacons.",
      },
      {
        id: "presbyterian",
        label: "Presbyterian / Synodal",
        summary:
          "Bishops and elders are one office; churches are governed by parity of elders in graded councils.",
      },
      {
        id: "congregational",
        label: "Congregational",
        summary:
          "Each local gathered church governs itself under Christ through its elders and congregation.",
      },
      {
        id: "adiaphora",
        label: "Gospel-Normed / Flexible Polity",
        summary:
          "Polity serves the preaching of Word and Sacrament; historic episcopacy is retained where it serves the gospel, not by divine necessity.",
      },
    ],
    mapping: {
      "Early Church": "episcopal",
      "Roman Catholic": "episcopal",
      "Eastern Orthodox": "episcopal",
      Anglican: "episcopal",
      Lutheran: "adiaphora",
      Reformed: "presbyterian",
      Baptist: "congregational",
      Anabaptist: "congregational",
    },
  },
  baptism: {
    positions: [
      {
        id: "sacramental-infant",
        label: "Regenerative Infant Baptism",
        summary:
          "Infants are baptized for the remission of sin and incorporation into Christ by the Spirit through the sacrament.",
      },
      {
        id: "covenant-infant",
        label: "Covenant Infant Baptism",
        summary:
          "Children of believers receive baptism as the New Covenant sign and seal corresponding to circumcision.",
      },
      {
        id: "credobaptism",
        label: "Believer’s Baptism (Credobaptism)",
        summary:
          "Baptism is reserved exclusively for those who personally repent and profess faith in Christ.",
      },
    ],
    mapping: {
      "Early Church": "sacramental-infant",
      "Roman Catholic": "sacramental-infant",
      "Eastern Orthodox": "sacramental-infant",
      Lutheran: "sacramental-infant",
      Anglican: "covenant-infant",
      Reformed: "covenant-infant",
      Wesleyan: "covenant-infant",
      Anabaptist: "credobaptism",
      Baptist: "credobaptism",
      Pentecostal: "credobaptism",
    },
  },
  supper: {
    positions: [
      {
        id: "transubstantiation",
        label: "Transubstantiation / Real Change",
        summary:
          "The bread and wine truly become the body and blood of Christ (defined metaphysically as transubstantiation in the West; as mystery/metabole in the East).",
      },
      {
        id: "sacramental-union",
        label: "Sacramental Union",
        summary:
          "Christ’s true body and blood are genuinely present in, with, and under the bread and wine without ceasing to be bread and wine.",
      },
      {
        id: "spiritual-presence",
        label: "Spiritual Real Presence",
        summary:
          "Christ’s body remains in heaven, yet believers truly feed upon him spiritually by faith through the power of the Holy Spirit.",
      },
      {
        id: "memorial",
        label: "Symbolic Memorial & Spiritual Fellowship",
        summary:
          "The elements remain symbols appointed to proclaim Christ’s death and nourish faith without any localized bodily presence.",
      },
    ],
    mapping: {
      "Early Church": "transubstantiation",
      "Roman Catholic": "transubstantiation",
      "Eastern Orthodox": "transubstantiation",
      Lutheran: "sacramental-union",
      Reformed: "spiritual-presence",
      Anglican: "spiritual-presence",
      Wesleyan: "spiritual-presence",
      Anabaptist: "memorial",
      Baptist: "memorial",
      Pentecostal: "memorial",
    },
  },
  marks: {
    positions: [
      {
        id: "nicene-marks",
        label: "Nicene Four Marks (One, Holy, Catholic, Apostolic)",
        summary:
          "Identifies the true Church by the four creedal notes rooted in apostolic continuity and sacramental communion.",
      },
      {
        id: "reformation-marks",
        label: "Word, Sacraments & Discipline",
        summary:
          "Affirms the Nicene notes while diagnosing visible churches by faithful preaching of the gospel, right administration of sacraments, and church discipline.",
      },
    ],
    mapping: {
      "Early Church": "nicene-marks",
      "Roman Catholic": "nicene-marks",
      "Eastern Orthodox": "nicene-marks",
      Anglican: "nicene-marks",
      Wesleyan: "nicene-marks",
      Lutheran: "reformation-marks",
      Reformed: "reformation-marks",
      Anabaptist: "reformation-marks",
    },
  },
  missions: {
    positions: [
      {
        id: "great-commission",
        label: "Universal Gospel Mission & Discipleship",
        summary:
          "The Church is sent into all nations to proclaim the gospel, baptize, make disciples, and bear witness to Christ’s kingdom.",
      },
    ],
    mapping: {
      Reformed: "great-commission",
      Baptist: "great-commission",
      Pentecostal: "great-commission",
      "Roman Catholic": "great-commission",
    },
  },
  millennium: {
    positions: [
      {
        id: "amillennial",
        label: "Amillennialism",
        summary:
          "The thousand years of Revelation 20 symbolize Christ’s present heavenly reign between his ascension and return.",
      },
      {
        id: "historic-premill",
        label: "Historic Premillennialism",
        summary:
          "Christ returns visibly after tribulation to establish a literal earthly millennial reign prior to the final judgment.",
      },
      {
        id: "postmillennial",
        label: "Postmillennialism",
        summary:
          "Christ returns after an era of widespread gospel blessing and kingdom growth in history.",
      },
    ],
    mapping: {
      "Early Church": "historic-premill",
      Lutheran: "amillennial",
      Reformed: "amillennial",
      Anglican: "amillennial",
      Baptist: "historic-premill",
      Pentecostal: "historic-premill",
      "Roman Catholic": "amillennial",
      "Eastern Orthodox": "amillennial",
    },
  },
  resurrection: {
    positions: [
      {
        id: "bodily-resurrection",
        label: "General Bodily Resurrection",
        summary:
          "At Christ’s return all the dead will be raised bodily—the righteous to everlasting life in a renewed creation, the wicked to judgment.",
      },
    ],
    mapping: {
      "Early Church": "bodily-resurrection",
      Lutheran: "bodily-resurrection",
      Reformed: "bodily-resurrection",
      Anglican: "bodily-resurrection",
      Anabaptist: "bodily-resurrection",
      Baptist: "bodily-resurrection",
      Wesleyan: "bodily-resurrection",
      Pentecostal: "bodily-resurrection",
      "Roman Catholic": "bodily-resurrection",
      "Eastern Orthodox": "bodily-resurrection",
    },
  },
  intermediate: {
    positions: [
      {
        id: "immediate-presence",
        label: "Immediate Presence with Christ",
        summary:
          "Souls of believers pass immediately into conscious fellowship with Christ at death while awaiting bodily resurrection.",
      },
      {
        id: "purification",
        label: "Purification & Prayers for the Departed",
        summary:
          "Those who die in grace yet imperfectly purified undergo final cleansing (purgatory in Rome; mercy aided by the Church’s prayers in the East).",
      },
    ],
    mapping: {
      "Early Church": "purification",
      Lutheran: "immediate-presence",
      Reformed: "immediate-presence",
      Baptist: "immediate-presence",
      "Roman Catholic": "purification",
      "Eastern Orthodox": "purification",
    },
  },
  rapture: {
    positions: [
      {
        id: "single-return",
        label: "Single Visible Return (No Secret Pre-Trib Rapture)",
        summary:
          "Believers meet Christ in the air at his one public, glorious Second Coming at the end of the age.",
      },
      {
        id: "pre-trib-rapture",
        label: "Pre-Tribulation Rapture",
        summary:
          "Christ catches up the Church prior to a future seven-year tribulation before returning visibly to earth.",
      },
      {
        id: "not-formulated",
        label: "Not Formulated in Early Witness",
        summary:
          "Early Christian writers expected the Church to endure final tribulation before Christ’s single visible return.",
      },
    ],
    mapping: {
      "Early Church": "not-formulated",
      Lutheran: "single-return",
      Reformed: "single-return",
      Baptist: "pre-trib-rapture",
      Pentecostal: "pre-trib-rapture",
    },
  },
  judgment: {
    positions: [
      {
        id: "eternal-conscious",
        label: "Everlasting Punishment",
        summary:
          "Final judgment issues in eternal life for the redeemed and unending separation and punishment for the impenitent.",
      },
    ],
    mapping: {
      Lutheran: "eternal-conscious",
      Reformed: "eternal-conscious",
      Anabaptist: "eternal-conscious",
      Baptist: "eternal-conscious",
      Pentecostal: "eternal-conscious",
      "Roman Catholic": "eternal-conscious",
    },
  },
  justification: {
    positions: [
      {
        id: "forensic-imputed",
        label: "Forensic Imputation (Sola Fide)",
        summary:
          "God declares sinners righteous solely on the ground of Christ’s imputed righteousness received by faith alone.",
      },
      {
        id: "infused-renewal",
        label: "Forgiveness & Inward Renewal",
        summary:
          "Justification encompasses both remission of sins and actual interior sanctification wrought by grace working through love.",
      },
      {
        id: "theosis-synergy",
        label: "Transformative Union (Theosis)",
        summary:
          "Salvation is healed communion and participation in God’s life through grace, faith, and sacramental obedience.",
      },
    ],
    mapping: {
      "Early Church": "theosis-synergy",
      Lutheran: "forensic-imputed",
      Reformed: "forensic-imputed",
      Anglican: "forensic-imputed",
      Baptist: "forensic-imputed",
      Wesleyan: "forensic-imputed",
      Pentecostal: "forensic-imputed",
      "Roman Catholic": "infused-renewal",
      "Eastern Orthodox": "theosis-synergy",
    },
  },
  grace: {
    positions: [
      {
        id: "necessary-grace",
        label: "Absolute Necessity of Grace",
        summary:
          "Fallen humanity cannot initiate or accomplish salvation by natural strength; divine grace is indispensable from first to last.",
      },
    ],
    mapping: {
      "Early Church": "necessary-grace",
      Lutheran: "necessary-grace",
      Reformed: "necessary-grace",
      Anglican: "necessary-grace",
      Anabaptist: "necessary-grace",
      Baptist: "necessary-grace",
      Wesleyan: "necessary-grace",
      Pentecostal: "necessary-grace",
      "Roman Catholic": "necessary-grace",
      "Eastern Orthodox": "necessary-grace",
    },
  },
  regeneration: {
    positions: [
      {
        id: "monergism",
        label: "Monergism",
        summary:
          "God alone regenerates the spiritually dead heart, creating the very faith by which the sinner embraces Christ.",
      },
      {
        id: "synergism",
        label: "Grace-Initiated Synergism",
        summary:
          "God’s prevenient grace initiates salvation and heals the will so the human person can freely consent and cooperate.",
      },
    ],
    mapping: {
      "Early Church": "synergism",
      Lutheran: "monergism",
      Reformed: "monergism",
      Baptist: "monergism",
      Wesleyan: "synergism",
      "Roman Catholic": "synergism",
      "Eastern Orthodox": "synergism",
    },
  },
  extent: {
    positions: [
      {
        id: "definite",
        label: "Definite (Particular) Redemption",
        summary:
          "Christ’s atonement is sufficient for all, yet designed specifically to secure the actual salvation of the elect.",
      },
      {
        id: "universal-provision",
        label: "Universal Provision",
        summary:
          "Christ died genuinely for every human being, making salvation available to all who believe through Word and Sacrament.",
      },
    ],
    mapping: {
      "Early Church": "universal-provision",
      Lutheran: "universal-provision",
      Reformed: "definite",
      Baptist: "definite",
      Wesleyan: "universal-provision",
      "Roman Catholic": "universal-provision",
      "Eastern Orthodox": "universal-provision",
    },
  },
  security: {
    positions: [
      {
        id: "perseverance",
        label: "Perseverance of the Saints",
        summary:
          "Those truly united to Christ by effectual calling and regeneration are kept by God’s power and can never finally fall away.",
      },
      {
        id: "conditional-perseverance",
        label: "Conditional Perseverance (Apostasy Possible)",
        summary:
          "God faithfully preserves believers in grace, yet genuine Christians can tragically forfeit saving faith through persistent unbelief or mortal sin.",
      },
    ],
    mapping: {
      Reformed: "perseverance",
      Baptist: "perseverance",
      Lutheran: "conditional-perseverance",
      Wesleyan: "conditional-perseverance",
      "Roman Catholic": "conditional-perseverance",
    },
  },
  "creation-days": {
    positions: [
      {
        id: "six-days",
        label: "Six successive days",
        summary: "God performed the work over six days in succession.",
      },
      {
        id: "symbolic-week",
        label: "Symbolic week",
        summary:
          "The week expresses the order of God’s work and rest while leaving elapsed time open.",
      },
    ],
    mapping: {
      "Early Church": "six-days",
      Reformed: "six-days",
      "Roman Catholic": "symbolic-week",
    },
    authorityNotes: {
      "Roman Catholic": {
        authority: "confessional",
        note: "The catechism describes the sequence as symbolic in §337.",
      },
    },
  },
  renewal: {
    positions: [
      {
        id: "transformation",
        label: "Transformation of creation",
        summary:
          "God frees the created world from corruption so that it shares in the life of the world to come.",
      },
    ],
    mapping: {
      "Early Church": "transformation",
      Reformed: "transformation",
      Wesleyan: "transformation",
      "Roman Catholic": "transformation",
    },
    authorityNotes: { "Roman Catholic": { authority: "confessional" } },
  },
  "guardian-angels": {
    positions: [
      {
        id: "personal-guardian",
        label: "Personal guardian",
        summary:
          "Each believer has a particular angel entrusted with their care.",
      },
      {
        id: "assignment-open",
        label: "Individual assignment left open",
        summary:
          "Angels protect believers, but the evidence leaves the number assigned to each person uncertain.",
      },
    ],
    mapping: {
      "Roman Catholic": "personal-guardian",
      "Eastern Orthodox": "personal-guardian",
      Reformed: "assignment-open",
    },
    authorityNotes: {
      Reformed: {
        authority: "theologian",
        note: "Calvin explicitly reserves judgment on individual assignments.",
      },
      "Roman Catholic": {
        authority: "confessional",
        note: "Catechism §336 speaks of each believer. Aquinas extends guardianship to everyone.",
      },
    },
  },
  ministry: {
    positions: [
      {
        id: "ministering-spirits",
        label: "Created Ministering Spirits",
        summary:
          "Angels are created, personal spiritual beings who worship God and serve as his messengers and protectors of the saints.",
      },
    ],
    mapping: {
      Reformed: "ministering-spirits",
      Wesleyan: "ministering-spirits",
      "Roman Catholic": "ministering-spirits",
      "Eastern Orthodox": "ministering-spirits",
    },
  },
  satan: {
    positions: [
      {
        id: "fallen-angel",
        label: "Created Good, Fallen by Pride",
        summary:
          "Satan is not an eternal evil principle, but a created angel who rebelled freely against God and stands under Christ’s decisive defeat.",
      },
    ],
    mapping: {
      Reformed: "fallen-angel",
      Baptist: "fallen-angel",
      Wesleyan: "fallen-angel",
      "Roman Catholic": "fallen-angel",
      "Eastern Orthodox": "fallen-angel",
    },
  },
  demons: {
    positions: [
      {
        id: "rebellious-angels",
        label: "Rebellious Fallen Angels",
        summary:
          "Demons are fallen angels who joined Satan’s rebellion, operating only under God’s sovereign restraint until final judgment.",
      },
    ],
    mapping: {
      Reformed: "rebellious-angels",
      Wesleyan: "rebellious-angels",
      "Roman Catholic": "rebellious-angels",
      "Eastern Orthodox": "rebellious-angels",
    },
  },
  conduct: {
    positions: [
      {
        id: "just-war",
        label: "Just War Restraint (Jus in Bello)",
        summary:
          "Magistrates may wage defensive war only as a last resort and under strict moral limits protecting non-combatants and proportionality.",
      },
      {
        id: "christian-pacifism",
        label: "Nonresistance / Christian Pacifism",
        summary:
          "Disciples of Christ renounce the sword entirely, obeying Jesus’ command to love enemies and refuse lethal violence.",
      },
      {
        id: "pastoral-reserve",
        label: "Pastoral Reserve / Uncodified",
        summary:
          "Recognizes civil authority while treating war as a tragic evil rather than codifying detailed battlefield rules in the cited standard.",
      },
    ],
    mapping: {
      "Early Church": "just-war",
      Reformed: "just-war",
      Baptist: "just-war",
      "Roman Catholic": "just-war",
      Anabaptist: "christian-pacifism",
      Lutheran: "pastoral-reserve",
      Anglican: "pastoral-reserve",
      "Eastern Orthodox": "pastoral-reserve",
    },
  },
  voluntary: {
    positions: [
      {
        id: "voluntary-agency",
        label: "Moral Responsibility Requires Voluntary Will",
        summary:
          "True moral praise or blame attaches to voluntary, willing action rather than external coercion.",
      },
      {
        id: "nuanced-patristic",
        label: "Voluntary Will & Original Corruption",
        summary:
          "Affirms voluntary consent in personal sin while weighing how inherited corruption shapes the fallen will.",
      },
    ],
    mapping: {
      "Early Church": "nuanced-patristic",
      Lutheran: "voluntary-agency",
      Reformed: "voluntary-agency",
      Anglican: "voluntary-agency",
      Anabaptist: "voluntary-agency",
      Baptist: "voluntary-agency",
      Wesleyan: "voluntary-agency",
      Pentecostal: "voluntary-agency",
      "Roman Catholic": "voluntary-agency",
      "Eastern Orthodox": "voluntary-agency",
    },
  },
  cosmological: {
    positions: [
      {
        id: "first-cause-valid",
        label: "Valid Rational Argument to First Cause",
        summary:
          "Philosophical reasoning from contingency, motion, and causation legitimately demonstrates a necessary First Cause.",
      },
      {
        id: "cautious-presuppositional",
        label: "Cautious / Subordinate to Revelation",
        summary:
          "Recognizes creation’s testimony while warning that autonomous reason cannot bring sinners to saving knowledge without grace.",
      },
      {
        id: "not-codified",
        label: "Not Formally Codified",
        summary:
          "Confessions affirm God as Creator without formally endorsing philosophical proofs in the cited standard.",
      },
    ],
    mapping: {
      "Early Church": "first-cause-valid",
      "Roman Catholic": "first-cause-valid",
      "Eastern Orthodox": "first-cause-valid",
      Reformed: "cautious-presuppositional",
      Lutheran: "not-codified",
      Baptist: "not-codified",
    },
  },
  natural: {
    positions: [
      {
        id: "genuine-natural-knowledge",
        label: "Genuine Natural Knowledge of God",
        summary:
          "Creation and conscience impart real knowledge of God’s existence and moral law, leaving humanity without excuse yet insufficient for salvation.",
      },
      {
        id: "law-without-gospel",
        label: "Natural Knowledge Limited to Law",
        summary:
          "Reason discerns a Creator and civic righteousness, but remains blind to God’s gracious heart apart from the gospel.",
      },
    ],
    mapping: {
      "Early Church": "genuine-natural-knowledge",
      Reformed: "genuine-natural-knowledge",
      Baptist: "genuine-natural-knowledge",
      "Roman Catholic": "genuine-natural-knowledge",
      "Eastern Orthodox": "genuine-natural-knowledge",
      Lutheran: "law-without-gospel",
    },
  },
  "natural-law": {
    positions: [
      {
        id: "universal-natural-law",
        label: "Universal Natural Moral Law",
        summary:
          "God’s eternal moral order is inscribed on human nature and genuinely accessible to reason apart from special revelation.",
      },
      {
        id: "civic-and-revelatory",
        label: "Civic Natural Order / Christocentric Ethic",
        summary:
          "Recognizes natural moral awareness for civil life while insisting that saving obedience and Christian discipleship must be governed by the Gospel.",
      },
    ],
    mapping: {
      "Early Church": "universal-natural-law",
      Reformed: "universal-natural-law",
      Anglican: "universal-natural-law",
      Baptist: "universal-natural-law",
      "Roman Catholic": "universal-natural-law",
      "Eastern Orthodox": "universal-natural-law",
      Lutheran: "civic-and-revelatory",
      Anabaptist: "civic-and-revelatory",
    },
  },
  magistrate: {
    positions: [
      {
        id: "lawful-vocation",
        label: "Civil Office as Lawful Christian Vocation",
        summary:
          "Civil government is ordained by God for public justice, and Christians may lawfully serve as magistrates, judges, and defenders of the peace.",
      },
      {
        id: "nonresistant-separation",
        label: "Nonresistance / Separation from the Sword",
        summary:
          "Civil government belongs to the fallen order outside the perfection of Christ; believers pray for rulers but refuse coercive office and the sword.",
      },
      {
        id: "patristic-tension",
        label: "Patristic Tension (Civic Loyalty vs. Sword)",
        summary:
          "Early writers honored imperial order and prayed for rulers while debating whether disciples could bear lethal weapons.",
      },
    ],
    mapping: {
      "Early Church": "patristic-tension",
      Lutheran: "lawful-vocation",
      Reformed: "lawful-vocation",
      Anglican: "lawful-vocation",
      Baptist: "lawful-vocation",
      Wesleyan: "lawful-vocation",
      "Roman Catholic": "lawful-vocation",
      "Eastern Orthodox": "lawful-vocation",
      Anabaptist: "nonresistant-separation",
    },
  },
  "third-use": {
    positions: [
      {
        id: "enduring-moral-rule",
        label: "Decalogue as Enduring Moral Rule",
        summary:
          "Freed from the law’s curse, believers remain bound to the moral law of the Ten Commandments as a Spirit-enabled guide for holy living.",
      },
      {
        id: "christocentric-new-covenant",
        label: "Law of Christ / New Covenant Focus",
        summary:
          "Subordinates Old Covenant codes directly to the explicit commands and example of Christ in the New Testament.",
      },
    ],
    mapping: {
      "Early Church": "enduring-moral-rule",
      Lutheran: "enduring-moral-rule",
      Reformed: "enduring-moral-rule",
      Anglican: "enduring-moral-rule",
      Baptist: "enduring-moral-rule",
      Wesleyan: "enduring-moral-rule",
      "Roman Catholic": "enduring-moral-rule",
      "Eastern Orthodox": "enduring-moral-rule",
      Anabaptist: "christocentric-new-covenant",
    },
  },
  divorce: {
    positions: [
      {
        id: "indissoluble-bond",
        label: "Sacramental / Lifelong Indissolubility",
        summary:
          "A valid marriage bond cannot be dissolved except by death; separation may be permitted for grave cause, but not remarriage.",
      },
      {
        id: "biblical-exceptions",
        label: "Biblical Exceptions (Adultery & Desertion)",
        summary:
          "Permits divorce and remarriage for an innocent spouse on the explicit biblical grounds of sexual immorality or willful desertion.",
      },
      {
        id: "pastoral-oikonomia",
        label: "Lifelong Norm with Pastoral Economy",
        summary:
          "Upholds lifelong covenant marriage as the norm while exercising pastoral mercy (oikonomia) in tragic breakdowns.",
      },
    ],
    mapping: {
      "Early Church": "indissoluble-bond",
      "Roman Catholic": "indissoluble-bond",
      Anabaptist: "indissoluble-bond",
      Lutheran: "biblical-exceptions",
      Reformed: "biblical-exceptions",
      Baptist: "pastoral-oikonomia",
      "Eastern Orthodox": "pastoral-oikonomia",
    },
  },
  "apologetic-method": {
    positions: [
      {
        id: "classical-preambles",
        label: "Classical / Shared Rational Preambles",
        summary:
          "Engages unbelievers from shared reason, causality, and moral reality to establish rational preambles before appealing to special revelation.",
      },
      {
        id: "presuppositional-witness",
        label: "Self-Attesting Scripture & Spirit’s Witness",
        summary:
          "Insists that no reason is neutral and grounds ultimate certainty in the self-attesting Word of God illuminated by the Holy Spirit.",
      },
      {
        id: "balanced-word-and-reason",
        label: "Word-Centered with Limited Natural Witness",
        summary:
          "Acknowledges creation’s testimony to reason while keeping saving certainty strictly anchored in revealed Word and spiritual renewal.",
      },
    ],
    mapping: {
      "Early Church": "classical-preambles",
      "Roman Catholic": "classical-preambles",
      Reformed: "presuppositional-witness",
      Lutheran: "balanced-word-and-reason",
      Baptist: "balanced-word-and-reason",
      "Eastern Orthodox": "balanced-word-and-reason",
    },
  },
  "miracles-evidence": {
    positions: [
      {
        id: "external-signs-warrant",
        label: "Miracles & History as Rational Warrant",
        summary:
          "Public historical evidence—chiefly prophecy, miracles, and Christ’s bodily resurrection—provides genuine rational credibility for Christian faith.",
      },
      {
        id: "spirit-primary-evidence-secondary",
        label: "Spirit’s Inward Witness Primary",
        summary:
          "Affirms Christ’s historical miracles and resurrection while maintaining that saving assurance rests primarily on the Holy Spirit’s witness to the Word.",
      },
    ],
    mapping: {
      "Early Church": "external-signs-warrant",
      "Roman Catholic": "external-signs-warrant",
      "Eastern Orthodox": "external-signs-warrant",
      Anglican: "external-signs-warrant",
      Lutheran: "spirit-primary-evidence-secondary",
      Reformed: "spirit-primary-evidence-secondary",
      Baptist: "spirit-primary-evidence-secondary",
    },
  },
  inclusivism: {
    positions: [
      {
        id: "explicit-faith-exclusivism",
        label: "Exclusivism (Explicit Faith in Christ)",
        summary:
          "General revelation leaves humanity without excuse, and salvation requires explicit faith in Jesus Christ through the proclaimed Gospel.",
      },
      {
        id: "christocentric-inclusivism",
        label: "Christocentric Inclusivism",
        summary:
          "Christ is the sole Savior, yet his grace may save those who through no fault of their own have not heard the Gospel and sincerely seek God.",
      },
      {
        id: "pastoral-agnosticism",
        label: "Christ Alone, Final Judgment Left to Mercy",
        summary:
          "Confesses Christ as the only way of salvation while refusing to limit God’s uncovenanted mercy toward those outside visible boundaries.",
      },
    ],
    mapping: {
      "Early Church": "christocentric-inclusivism",
      "Roman Catholic": "christocentric-inclusivism",
      Lutheran: "explicit-faith-exclusivism",
      Reformed: "explicit-faith-exclusivism",
      Anglican: "explicit-faith-exclusivism",
      Baptist: "explicit-faith-exclusivism",
      "Eastern Orthodox": "pastoral-agnosticism",
      Wesleyan: "pastoral-agnosticism",
    },
  },
  "theology-method": {
    positions: [
      {
        id: "scripture-principium",
        label: "Scripture as Sole Normative Principium",
        summary:
          "Theology synthesizes revealed truth from Scripture alone by good and necessary consequence, illuminated by the Spirit.",
      },
      {
        id: "sacred-science-tradition",
        label: "Sacred Science Within Tradition",
        summary:
          "Theology proceeds as a reverent science from divine revelation received and guarded within the church’s living tradition.",
      },
    ],
    mapping: {
      "Early Church": "sacred-science-tradition",
      "Roman Catholic": "sacred-science-tradition",
      "Eastern Orthodox": "sacred-science-tradition",
      Lutheran: "scripture-principium",
      Reformed: "scripture-principium",
    },
  },
  "creeds-authority": {
    positions: [
      {
        id: "subordinate-standards",
        label: "Subordinate Standards (Norma Normata)",
        summary:
          "Historic creeds and confessions carry real ecclesiastical authority as faithful witnesses, yet remain fallible and subordinate to Scripture.",
      },
      {
        id: "infallible-magisterium",
        label: "Infallible Ecumenical & Conciliar Authority",
        summary:
          "Ecumenical councils and dogmatic definitions of the Church are preserved from error by the Spirit and carry irreformable authority.",
      },
    ],
    mapping: {
      "Early Church": "infallible-magisterium",
      Lutheran: "subordinate-standards",
      Reformed: "subordinate-standards",
      Anglican: "subordinate-standards",
      "Roman Catholic": "infallible-magisterium",
      "Eastern Orthodox": "infallible-magisterium",
    },
  },
  "covenant-grace": {
    positions: [
      {
        id: "one-covenant-administrations",
        label: "One Covenant of Grace, Varied Administrations",
        summary:
          "The Old and New Testaments administer one unified covenant of grace in substance, with Christ as its sole Mediator.",
      },
      {
        id: "new-covenant-distinct",
        label: "Progressive Promise, Distinct New Covenant",
        summary:
          "Promises of grace unfold progressively across the Old Testament, while the New Covenant is newly inaugurated in Christ’s blood for regenerate believers.",
      },
    ],
    mapping: {
      "Early Church": "one-covenant-administrations",
      Reformed: "one-covenant-administrations",
      Anglican: "one-covenant-administrations",
      Baptist: "new-covenant-distinct",
      Anabaptist: "new-covenant-distinct",
    },
  },
  "vocation-calling": {
    positions: [
      {
        id: "universal-vocation",
        label: "Ordinary Work as Divine Calling",
        summary:
          "Every lawful earthly calling—family, labor, civic life, and culture—is an arena for glorifying God and serving one’s neighbor.",
      },
    ],
    mapping: {
      Lutheran: "universal-vocation",
      Reformed: "universal-vocation",
      Baptist: "universal-vocation",
      "Roman Catholic": "universal-vocation",
    },
  },
  "sources-theology": {
    positions: [
      {
        id: "scriptural-sufficiency",
        label: "Scriptural sufficiency",
        summary:
          "A doctrine may be established by inference if the conclusion necessarily follows from Scripture.",
      },
      {
        id: "one-deposit-of-faith",
        label: "One deposit of faith",
        summary:
          "The church draws certainty about revelation from Scripture and apostolic tradition together.",
      },
    ],
    mapping: {
      Reformed: "scriptural-sufficiency",
      "Roman Catholic": "one-deposit-of-faith",
    },
  },
  "philosophy-theology": {
    positions: [
      {
        id: "discerning-appropriation",
        label: "Discerning appropriation",
        summary:
          "Weigh a claim on its merits even when its author put it to a different use.",
      },
      {
        id: "clarifying-a-teaching",
        label: "Clarifying a teaching",
        summary:
          "Philosophy serves the explanation of doctrine without furnishing its first principles.",
      },
    ],
    mapping: {
      "Early Church": "discerning-appropriation",
      "Roman Catholic": "clarifying-a-teaching",
    },
  },
  "teacher-character": {
    positions: [
      {
        id: "credibility-of-the-teacher",
        label: "Credibility of the teacher",
        summary:
          "Conduct gives hearers a living example of what obedience would look like.",
      },
      {
        id: "reliability-of-the-promise",
        label: "Reliability of the promise",
        summary:
          "A minister’s failure cannot undo what Christ promises to those receiving his ministry.",
      },
    ],
    mapping: {
      "Early Church": "credibility-of-the-teacher",
      Lutheran: "reliability-of-the-promise",
    },
  },
  "nicene-language": {
    positions: [
      {
        id: "clarifying-sonship",
        label: "Clarifying sonship",
        summary:
          "The council’s language distinguishes the Son’s eternal relation to the Father from the dependence of creatures on their Maker.",
      },
      {
        id: "receiving-a-common-confession",
        label: "Receiving a common confession",
        summary:
          "A later confession uses an earlier council to identify the faith it shares with the historic church.",
      },
    ],
    mapping: {
      "Early Church": "clarifying-sonship",
      Lutheran: "receiving-a-common-confession",
    },
  },
  "development-dogma": {
    positions: [
      {
        id: "continuity-through-growth",
        label: "Continuity through growth",
        summary:
          "Compare a mature formulation with the earlier faith to see whether its meaning has been preserved.",
      },
      {
        id: "reception-in-the-church",
        label: "Reception in the church",
        summary:
          "Study and lived experience contribute to the church’s understanding of what it has received.",
      },
    ],
    mapping: {
      "Early Church": "continuity-through-growth",
      "Roman Catholic": "reception-in-the-church",
    },
  },
  "reformation-rites": {
    positions: [
      {
        id: "limits-of-required-agreement",
        label: "Limits of required agreement",
        summary:
          "Locally inherited rites need not be shared everywhere for churches to recognize one another.",
      },
      {
        id: "elements-and-circumstances",
        label: "Elements and circumstances",
        summary:
          "Choosing when to gather differs from establishing a new act of worship.",
      },
    ],
    mapping: {
      Lutheran: "limits-of-required-agreement",
      Reformed: "elements-and-circumstances",
    },
  },
  "covenant-works": {
    positions: [
      {
        id: "representative-obedience",
        label: "Representative obedience",
        summary:
          "Adam stands for those who come after him in the first covenant.",
      },
      {
        id: "the-test-in-eden",
        label: "The test in Eden",
        summary:
          "A particular prohibition puts the general duty of obedience to the test.",
      },
    ],
    mapping: {
      Reformed: "representative-obedience",
      Baptist: "the-test-in-eden",
    },
  },
  "pactum-salutis": {
    positions: [
      {
        id: "eternal-appointment",
        label: "Eternal appointment",
        summary:
          "The text affirms an eternal purpose and a mission carried out in time, leaving the terminology open.",
      },
      {
        id: "explicit-covenant-language",
        label: "Explicit covenant language",
        summary:
          "The promise made known to sinners rests on an eternal covenant concerning their redemption.",
      },
    ],
    mapping: {
      Reformed: "eternal-appointment",
      Baptist: "explicit-covenant-language",
    },
    authorityNotes: { Reformed: { authority: "confessional" } },
  },
  "covenant-children": {
    positions: [
      {
        id: "household-inclusion",
        label: "Household inclusion",
        summary:
          "Membership in the visible community can precede an individual profession of faith.",
      },
      {
        id: "membership-by-profession",
        label: "Membership by profession",
        summary:
          "The child enters the congregation as a member upon professing faith and receiving baptism.",
      },
    ],
    mapping: {
      Reformed: "household-inclusion",
      Baptist: "membership-by-profession",
    },
  },
  "fasting-prayer": {
    positions: [
      {
        id: "a-common-rule-of-practice",
        label: "A common rule of practice",
        summary:
          "A community can teach its members devotion through shared times of fasting and prayer.",
      },
      {
        id: "freedom-of-conscience",
        label: "Freedom of conscience",
        summary:
          "A useful discipline becomes harmful when keeping it is treated as a condition of forgiveness.",
      },
    ],
    mapping: {
      "Early Church": "a-common-rule-of-practice",
      Lutheran: "freedom-of-conscience",
    },
    authorityNotes: { Lutheran: { authority: "confessional" } },
  },
  "love-enemies": {
    positions: [
      {
        id: "prayer-for-persecutors",
        label: "Prayer for persecutors",
        summary:
          "Intercession gives believers a way to seek the good of a person who wishes them harm.",
      },
      {
        id: "common-and-particular-duties",
        label: "Common and particular duties",
        summary:
          "The duty to love everyone leaves room for differences in intimacy and personal service.",
      },
    ],
    mapping: {
      "Early Church": "prayer-for-persecutors",
      "Roman Catholic": "common-and-particular-duties",
    },
  },
  "common-good": {
    positions: [
      {
        id: "earthly-peace",
        label: "Earthly peace",
        summary:
          "People with different ultimate hopes can still agree about the necessities of daily life.",
      },
      {
        id: "cooperation-in-reform",
        label: "Cooperation in reform",
        summary:
          "A shared undertaking can serve justice while participants retain distinct religious commitments.",
      },
    ],
    mapping: {
      "Early Church": "earthly-peace",
      Baptist: "cooperation-in-reform",
    },
  },
};

// Distinguish what the evidence establishes from the authority of its author.
export function witnessPosition(study: Study, tradition: Tradition) {
  const v = study.views[tradition];
  if (!v) return "No cited witness";
  const distinct = new Set(v.sources.map((s) => s.stance ?? v.stance));
  if (distinct.size > 1) return "Divided witnesses";
  if (v.stance === "None") return "Insufficient evidence";
  if (v.stance === "For") return "Affirms";
  if (v.stance === "Against") return "Denies";
  if (study.id === "inerrancy" && tradition === "Roman Catholic")
    return "Qualified affirmation";
  if (study.id === "episcopal" && tradition === "Wesleyan")
    return "Historical development";
  if (study.id === "fasting-prayer" && tradition === "Lutheran")
    return "Qualified affirmation";
  if (study.id === "pactum-salutis" && tradition === "Reformed")
    return "No explicit formulation";
  return "Alternative formulation";
}
