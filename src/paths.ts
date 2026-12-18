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
      "Start with the pillars shared across historic Christianity: revelation, the Trinity, creation from nothing, the two natures of Christ, redemption, and the resurrection.",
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
      "Trace why Western Christianity fractured in the 1500s—from Scripture alone and justification by faith to grace, baptism, the Lord’s Supper, and church governance.",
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
      "Compare Greek Patristic and Eastern Orthodox theology with the Latin West across the Filioque, original sin, grace, ecclesiology, and the state after death.",
    studies: ["filioque", "imputation", "grace", "episcopal", "intermediate"],
  },
  {
    id: "protestant-debates",
    title: "Inside Protestant Theology",
    subtitle: "Lutheran, Reformed & Baptist",
    duration: "6 studies",
    description:
      "Dig into the questions that divide Protestant confessions from one another: definite atonement, perseverance, spiritual gifts, infant baptism, polity, and the millennium.",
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
