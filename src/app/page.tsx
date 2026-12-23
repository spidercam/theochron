import { App } from "../App";
import { doctrines } from "../catalog";
import { areas, fields } from "../studies";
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
const description =
  "Theochron Systematic Theology compares Early Church, Lutheran, Reformed, Baptist, Roman Catholic, and Eastern Orthodox primary witnesses across 13 doctrinal areas and 84 studies.";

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
          name: "Thirteen Areas of Systematic Theology",
          numberOfItems: areas.length,
          itemListElement: areas.map((area, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${fields[area][0]} (${fields[area][1]})`,
            description: doctrines[area].description,
            url: `${SITE_URL}/doctrines/${area}/`,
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
