import Link from "../../components/Link";
import { ChevronRight } from "lucide-react";
import { story } from "../../content/curriculum";
import { studies } from "../../studies";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_URL,
} from "../../lib/seo";

const title =
  "The Biblical Story · Ten Stages of Redemptive History · Theochron";
const description =
  "Trace ten stages of the biblical storyline from Creation and Fall through Covenant, Incarnation, Resurrection, Church, and New Creation, linked to systematic theology studies.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/biblical-story/",
  keywords: [
    "biblical theology",
    "redemptive history",
    "story of the Bible",
    "creation fall redemption new creation",
    "covenant theology",
    "systematic theology",
  ],
});

const byId = new Map(studies.map((s) => [s.id, s]));

export default function BiblicalStoryPage() {
  const url = `${SITE_URL}/biblical-story/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "The Biblical Story",
        description,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          name: "Ten Stages of Redemptive History",
          numberOfItems: story.length,
          itemListElement: story.map(([name, ref, note], index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `Stage ${index + 1}: ${name} (${ref})`,
            description: note,
            url: `${url}#stage-${index + 1}`,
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
            name: "Learn",
            item: `${SITE_URL}/learn/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "The Biblical Story",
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
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Doctrines</Link>
          <ChevronRight aria-hidden="true" />
          <Link href="/learn/">Learn</Link>
          <ChevronRight aria-hidden="true" />
          <span>The Biblical Story</span>
        </nav>

        <div className="ref-header flow">
          <h1>The Biblical Story</h1>
          <p>
            Trace ten stages of redemptive history from creation to new
            creation, pairing anchor passages of Scripture with systematic
            theology studies.
          </p>
          <div className="ref-links">
            <Link className="ref-link-pill" href="/learn/#story">
              Interactive study view →
            </Link>
            <Link className="ref-link-pill" href="/scripture/">
              Browse Scripture Index
            </Link>
          </div>
        </div>

        <div className="prose-sections">
          {story.map(([name, ref, note, ids], index) => (
            <article
              key={name}
              id={`stage-${index + 1}`}
              className="prose-card flow"
            >
              <div className="ref-card-meta">
                <span className="tag">
                  Stage {String(index + 1).padStart(2, "0")}
                </span>
                <span className="field-name">{ref}</span>
              </div>
              <h2>{name}</h2>
              <p>{note}</p>
              <div className="ref-links">
                <Link
                  className="ref-link-pill"
                  href={`/scripture/#q=${encodeURIComponent(ref.split(":")[0])}`}
                >
                  Scripture: {ref}
                </Link>
                {ids.split(" ").map((id) => {
                  const study = byId.get(id);
                  if (!study) return null;
                  return (
                    <Link
                      key={id}
                      className="ref-link-pill"
                      href={`/studies/${id}/`}
                    >
                      {study.title}
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
