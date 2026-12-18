import { App } from "../App";
import { doctrines } from "../catalog";
import { areas, fields } from "../studies";
import { JsonLd, pageMetadata, SITE_NAME, SITE_URL } from "../lib/seo";

const title = "Theochron · Systematic & Historical Christian Theology";
const description =
  "Explore 13 areas of Christian doctrine, compare Early Church, Lutheran, Reformed, Baptist, Catholic, and Orthodox traditions across 57 studies, and read 2,000 years of primary quotations.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/",
  keywords: [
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
        name: SITE_NAME,
        alternateName: "Theochron Systematic Theology",
        url: `${SITE_URL}/`,
        description,
        inLanguage: "en",
      },
      {
        "@type": "CollectionPage",
        name: title,
        description,
        url: `${SITE_URL}/`,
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
