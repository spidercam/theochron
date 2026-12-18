import type { Tradition } from "./catalog";

export type TaxonomyPosition = {
  id: string;
  label: string;
  summary: string;
};

export type StudyTaxonomy = {
  positions: readonly TaxonomyPosition[];
  mapping: Partial<Record<Tradition, string>>;
};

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
      Baptist: "sola",
      "Roman Catholic": "magisterium",
      "Eastern Orthodox": "prima-tradition",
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
      Baptist: "memorial",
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
      Reformed: "covenant-infant",
      Baptist: "credobaptism",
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
      Lutheran: "adiaphora",
      Reformed: "presbyterian",
      Baptist: "congregational",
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
      Baptist: "forensic-imputed",
      "Roman Catholic": "infused-renewal",
      "Eastern Orthodox": "theosis-synergy",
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
      Baptist: "historic-premill",
      "Roman Catholic": "amillennial",
      "Eastern Orthodox": "amillennial",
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
      "Roman Catholic": "cautious-open",
      "Eastern Orthodox": "cautious-open",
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
      Baptist: "penal-substitution",
      "Roman Catholic": "sacrificial-merit",
      "Eastern Orthodox": "christus-victor",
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
      "Roman Catholic": "universal-provision",
      "Eastern Orthodox": "universal-provision",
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
      Baptist: "double-procession",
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
};
