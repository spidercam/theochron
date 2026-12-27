import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_URL,
} from "../../lib/seo";
import { Learning } from "../../components/Learning";
import { courses } from "../../content/curriculum";

const title = "Courses & study guides · Theochron";
const description =
  "Trace biblical themes, explore doctrinal connections and read primary witnesses in eight courses.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/learn/",
});

export default function Page() {
  const url = `${SITE_URL}/learn/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Courses & study guides",
        description,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          name: "Systematic Theology Courses & Learning Guides",
          numberOfItems: courses.length + 2,
          itemListElement: [
            ...courses.map((c, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: c.title,
              description: c.goal,
              url: `${SITE_URL}/learn/#courses`,
            })),
            {
              "@type": "ListItem",
              position: courses.length + 1,
              name: "The Biblical Story",
              description:
                "Ten stages of redemptive history from creation to new creation.",
              url: `${SITE_URL}/biblical-story/`,
            },
            {
              "@type": "ListItem",
              position: courses.length + 2,
              name: "Historical Controversies",
              description:
                "Seventeen major doctrinal debates and church councils from the early church to modern theology.",
              url: `${SITE_URL}/controversies/`,
            },
          ],
        },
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
            name: "Learn",
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <Learning />
      <SiteFooter />
    </>
  );
}
