import Link from "../../components/Link";
import { profiles } from "../../profiles";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_URL,
} from "../../lib/seo";

const title = "Theologians & councils · Theochron";
const description =
  "Historical authors, confessions and councils with linked readings.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/theologians/",
});

export default function Page() {
  const url = `${SITE_URL}/theologians/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Theologians & councils",
        description,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          name: "Historical Theologians, Confessions & Councils",
          numberOfItems: profiles.length,
          itemListElement: profiles.map((a, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: a.name,
            ...(a.bio ? { description: a.bio } : {}),
            url: `${SITE_URL}/theologians/${a.slug}/`,
          })),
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
            name: "Theologians & councils",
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
      <main id="main-content" className="wrap ref-page flow">
        <div className="ref-header">
          <h1>Theologians &amp; councils</h1>
          <p>
            Browse individual writers, the communities that issued confessions,
            and suggested authors for further reading. Dates refer to works in
            the collection.
          </p>
        </div>
        <div className="ref-grid">
          {profiles.map((a) => (
            <Link
              prefetch={false}
              className="ref-card flow"
              href={`/theologians/${a.slug}/`}
              key={a.slug}
            >
              <span className="field-name">{a.tradition}</span>
              <h2>{a.name}</h2>
              <p>
                {a.yearRange
                  ? a.yearRange + " · " + a.entries.length + " excerpts"
                  : "Further reading"}
              </p>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
