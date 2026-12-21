export type ReadingPath = {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  studies: readonly string[];
};

export const readingPaths: readonly ReadingPath[] = [
  {
    id: "foundations",
    title: "Foundations of Systematic Theology",
    subtitle: "Core Christian consensus",
    duration: "6 studies",
    description:
      "Start with the pillars shared across historic Christianity: revelation, the\u00a0Trinity, creation from nothing, the\u00a0two natures of\u00a0Christ, redemption, and the\u00a0resurrection.",
    studies: [
      "revelation",
      "trinity",
      "ex-nihilo",
      "union",
      "redemption",
      "resurrection",
    ],
  },
  {
    id: "reformation",
    title: "The Reformation Fault Lines",
    subtitle: "16th-century debates",
    duration: "6 studies",
    description:
      "Trace why Western Christianity fractured in\u00a0the\u00a01500s—from Scripture alone and justification by\u00a0faith to\u00a0grace, baptism, the\u00a0Lord’s Supper, and church\u00a0governance.",
    studies: [
      "authority",
      "canon",
      "justification",
      "regeneration",
      "supper",
      "baptism",
    ],
  },
  {
    id: "east-west",
    title: "East & West: Nicene to Modern",
    subtitle: "The Great Schism & beyond",
    duration: "5 studies",
    description:
      "Compare Greek Patristic and Eastern Orthodox theology with the\u00a0Latin West across the\u00a0Filioque, original sin, grace, ecclesiology, and the\u00a0state after\u00a0death.",
    studies: ["filioque", "imputation", "grace", "episcopal", "intermediate"],
  },
  {
    id: "protestant-debates",
    title: "Inside Protestant Theology",
    subtitle: "Lutheran, Reformed & Baptist",
    duration: "6 studies",
    description:
      "Dig into the questions that divide Protestant confessions from one another: definite atonement, perseverance, spiritual gifts, infant baptism, polity, and the\u00a0millennium.",
    studies: [
      "extent",
      "security",
      "gifts",
      "baptism",
      "episcopal",
      "millennium",
    ],
  },
];
