import Link from "../../components/Link";
import { ChevronRight } from "lucide-react";
import {
  doctrineKeys,
  displayYear,
  getCanonicalWorks,
  traditionClass,
  traditions,
} from "../../catalog";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { Badge } from "../../components/Badge";
import { isIndexedWork, JsonLd, pageMetadata, SITE_URL } from "../../lib/seo";

const title =
  "Primary Theological Sources · Creeds, Confessions & Fathers · Theochron";
const description =
  "Browse primary-source theological works, creeds, confessions, church councils, and patristic writings across Early Church, Lutheran, Reformed, Baptist, Roman Catholic, and Eastern Orthodox traditions.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/sources/",
  keywords: [
    "Christian primary sources",
    "church fathers quotes",
    "reformed confessions",
    "lutheran confessions",
    "catholic councils",
    "eastern orthodox theology",
    "historical theology",
  ],
});

export default function SourcesIndexPage() {
  const works = getCanonicalWorks();
  const indexedWorks = works.filter(isIndexedWork);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Primary Theological Sources",
        description,
        url: `${SITE_URL}/sources/`,
        isPartOf: {
          "@type": "WebSite",
          name: "Theochron",
          url: `${SITE_URL}/`,
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: indexedWorks.length,
          itemListElement: indexedWorks.map((w, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${w.title} — ${w.author}`,
            url: `${SITE_URL}/sources/${w.slug}/`,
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
            name: "Primary Sources",
            item: `${SITE_URL}/sources/`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="library" />
      <main className="guide wrap ref-page" id="main-content">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Doctrines</Link>
          <ChevronRight aria-hidden="true" />
          <span>Primary Sources</span>
        </nav>
        <div className="ref-header">
          <h1>Primary Sources</h1>
          <Link className="ref-link-pill" href="/theologians/">
            Browse authors &amp; councils →
          </Link>
          <p>
            {works.length} historical works, confessions, councils, and
            theological treatises cited across Theochron’s {doctrineKeys.length}{" "}
            doctrinal disciplines.
          </p>
        </div>
        {traditions.map((tradition) => {
          const group = works.filter((w) => w.tradition === tradition);
          if (!group.length) return null;
          return (
            <section
              key={tradition}
              style={{ marginBottom: 36 }}
              aria-labelledby={`sources-${tradition.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <h2
                  id={`sources-${tradition.toLowerCase().replace(/\s+/g, "-")}`}
                  style={{ margin: 0 }}
                >
                  <Link
                    prefetch={false}
                    href={`/traditions/${traditionClass(tradition)}/`}
                  >
                    {tradition}
                  </Link>
                </h2>
                <span className="tag">{group.length}</span>
              </div>
              <div className="ref-grid">
                {group.map((w) => (
                  <article key={w.slug} className="ref-card">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <Badge name={w.tradition} />
                      <span className="tag">{displayYear(w)}</span>
                    </div>
                    <h3>
                      <Link prefetch={false} href={`/sources/${w.slug}/`}>
                        {w.title}
                      </Link>
                    </h3>
                    <p>
                      {w.author} · {w.entries.length}{" "}
                      {w.entries.length === 1 ? "excerpt" : "excerpts"}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
