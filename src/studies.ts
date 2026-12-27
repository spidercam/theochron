import type { Study } from "./lib/study";
export type { Study, Stance, Citation } from "./lib/study";
export { studies } from "./content/studies";
import {
  divisions,
  divisionKeys,
  divisionForDoctrine,
  traditions,
  type Division,
  type Doctrine,
} from "./content/outline";

export { divisions, divisionKeys, divisionForDoctrine, type Division };

export type Area = Doctrine;
export const fields: Record<Area, [string, string]> = {
  prolegomena: ["Prolegomena", "Theology & Method"],
  "historical-theology": ["Historical Theology", "Development of Dogma"],
  epistemology: ["Theological Epistemology", "Knowledge & Faith"],
  apologetics: ["Religion, Worldview & Apologetics", "Apologetics"],
  "divine-revelation": ["Revelation", "General & Special Revelation"],
  scripture: ["Bibliology", "Doctrine of Scripture"],
  hermeneutics: ["Hermeneutics", "Biblical Interpretation"],
  god: ["Theology Proper", "Being & Attributes of God"],
  "trinitarian-theology": ["Trinitarian Theology", "The Triune God"],
  "decrees-providence": [
    "Divine Decrees & Providence",
    "Sovereignty & Providence",
  ],
  creation: ["Cosmology", "Doctrine of Creation"],
  angels: ["Angelology & Demonology", "Created Spirits"],
  man: ["Anthropology", "Doctrine of Humanity"],
  sin: ["Hamartiology", "Doctrine of Sin"],
  "covenant-theology": ["Covenant Theology", "Biblical Covenants"],
  christ: ["Christology", "Person of Christ"],
  "redemption-accomplished": [
    "Christ’s Work & Redemption",
    "Redemption Accomplished",
  ],
  "holy-spirit": ["Pneumatology", "Doctrine of the Holy Spirit"],
  salvation: ["Soteriology", "Application of Redemption"],
  church: ["Ecclesiology", "Doctrine of the Church"],
  "means-of-grace": [
    "Means of Grace & Sacraments",
    "Sacraments, Worship & Prayer",
  ],
  ethics: ["Christian Ethics", "Moral Theology"],
  "spirituality-vocation": [
    "Spirituality, Culture & Vocation",
    "Christian Life & Calling",
  ],
  "last-things": ["Eschatology", "Last Things"],
};
export const areas = Object.keys(fields) as Area[];
// These studies explain a shared teaching or framework. Their questions
// concern its meaning or application rather than a competing position.
const overviewIds = new Set([
  "omniscience",
  "aseity",
  "infinity",
  "eternity",
  "omnipresence",
  "omnipotence",
  "spirituality",
  "wisdom",
  "truthfulness",
  "goodness",
  "love",
  "mercy-grace",
  "holiness",
  "righteousness",
  "wrath",
  "blessedness",
  "trinity",
  "ex-nihilo",
  "providence",
  "responsibility",
  "body",
  "fall",
  "union",
  "redemption",
  "resurrection",
  "grace",
  "voluntary",
  "inspiration",
  "illumination",
  "interpretation",
  "evil",
  "incarnation",
  "states",
  "offices",
  "personhood",
  "ministry",
  "satan",
  "demons",
  "marks",
  "missions",
  "theology-method",
  "philosophy-theology",
  "teacher-character",
  "nicene-language",
  "development-dogma",
  "reformation-rites",
  "covenant-works",
  "love-enemies",
  "common-good",
  "vocation-calling",
]);

export function hasDebate(study: Study) {
  return !overviewIds.has(study.id);
}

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
