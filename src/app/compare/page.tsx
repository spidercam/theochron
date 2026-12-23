import { studies } from "../../studies";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ComparisonMatrixClient } from "../../components/ComparisonMatrixClient";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_URL,
} from "../../lib/seo";

const title = "Doctrinal Comparison Matrix · Theochron Systematic Theology";
const description = `Compare two or more Christian traditions side by side across all ${studies.length} doctrinal studies. Filter to agreements or divergences and inspect supporting primary sources.`;

export const metadata = pageMetadata({
  title,
  description,
  path: "/compare/",
  keywords: [
    "Christian denomination comparison",
    "Lutheran vs Reformed",
    "Catholic vs Orthodox",
    "doctrinal comparison matrix",
    "systematic theology",
  ],
});

export default function ComparePage() {
  const url = `${SITE_URL}/compare/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Doctrinal Comparison Matrix",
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
            name: "Comparison Matrix",
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="compare" />
      <ComparisonMatrixClient />
      <SiteFooter />
    </>
  );
}
