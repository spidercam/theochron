import { App } from "../App";
import { divisions, divisionKeys } from "../catalog";
import { areas, studies } from "../studies";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_FULL_NAME,
  SITE_NAME,
  SITE_URL,
} from "../lib/seo";

const title = "Theochron Systematic Theology · Historical Christian Doctrine";
const description = `Theochron Systematic Theology compares Early Church, Lutheran, Reformed, Baptist, Roman Catholic, and Eastern Orthodox primary witnesses across ${divisionKeys.length} parts, ${areas.length} doctrinal disciplines, and ${studies.length} studies.`;

export const metadata = pageMetadata({
  title,
  description,
  path: "/",
  keywords: [
    "Theochron Systematic Theology",
    "systematic theology",
    "historical theology",
    "Christian doctrine comparison",
    "Early Church Fathers",
    "Reformed theology",
    "Lutheran theology",
    "Roman Catholic doctrine",
    "Eastern Orthodox theology",
    "Baptist theology",
    "theological timeline",
  ],
});

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_FULL_NAME,
        alternateName: SITE_NAME,
        url: `${SITE_URL}/`,
        description,
        inLanguage: "en",
        author: AUTHOR_PERSON,
        creator: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
      },
      {
        "@type": "CollectionPage",
        name: title,
        description,
        url: `${SITE_URL}/`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          name: "Nine Parts of Systematic Theology",
          numberOfItems: divisionKeys.length,
          itemListElement: divisionKeys.map((divKey, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${divisions[divKey].roman}. ${divisions[divKey].title}`,
            description: divisions[divKey].description,
            url: `${SITE_URL}/doctrines/${divKey}/`,
          })),
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <App />
    </>
  );
}
