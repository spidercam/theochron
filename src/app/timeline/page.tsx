import { studies } from "../../studies";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { HistoricalTimelineClient } from "../../components/HistoricalTimelineClient";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_URL,
} from "../../lib/seo";

const title = "Historical Theology Timeline · Theochron Systematic Theology";
const description = `Explore 2,000 years of Christian theological history across parallel tradition tracks—ecumenical councils, historic confessions, and primary witnesses linked to ${studies.length} doctrinal studies.`;

export const metadata = pageMetadata({
  title,
  description,
  path: "/timeline/",
  keywords: [
    "church history timeline",
    "historical theology timeline",
    "ecumenical councils",
    "Christian confessions",
    "doctrinal development",
  ],
});

export default function TimelinePage() {
  const url = `${SITE_URL}/timeline/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Historical Theology Timeline",
        description,
        url,
        inLanguage: "en",
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Historical Timeline",
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="timeline" />
      <HistoricalTimelineClient />
      <SiteFooter />
    </>
  );
}
