import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { entries, getCanonicalWorks } from "../../catalog";
import { studies } from "../../studies";
import { traditionProfiles } from "../../traditions";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { Badge } from "../../components/Badge";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_URL,
} from "../../lib/seo";

const title =
  "Christian Traditions · Systematic & Historical Theology · Theochron";
const description =
  "Compare Early Church, Lutheran, Reformed, Anglican, Anabaptist, Baptist, Wesleyan, Pentecostal, Roman Catholic, and Eastern Orthodox theology across 64 doctrinal studies and primary sources.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/traditions/",
  keywords: [
    "Christian traditions comparison",
    "Early Church theology",
    "Lutheran theology",
    "Reformed theology",
    "Baptist theology",
    "Roman Catholic theology",
    "Eastern Orthodox theology",
    "systematic theology",
  ],
});

export default function TraditionsIndexPage() {
  const works = getCanonicalWorks();
  const url = `${SITE_URL}/traditions/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Christian Traditions",
        description,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: traditionProfiles.length,
          itemListElement: traditionProfiles.map((t, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${t.name} Theology`,
            description: t.summary,
            url: `${SITE_URL}/traditions/${t.slug}/`,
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
            name: "Traditions",
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="traditions" />
      <main className="guide wrap ref-page" id="main-content">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Doctrines</Link>
          <ChevronRight aria-hidden="true" />
          <span>Traditions</span>
        </nav>

        <div className="ref-header">
          <h1>Christian Traditions</h1>
          <p>
            Explore distinctive theological emphases, historic confessions, and
            primary-source witnesses across {traditionProfiles.length} Christian
            traditions.
          </p>
        </div>

        <div className="ref-grid">
          {traditionProfiles.map((profile) => {
            const studyCount = studies.filter((s) =>
              Boolean(s.views[profile.name]),
            ).length;
            const workCount = works.filter(
              (w) => w.tradition === profile.name,
            ).length;
            const entryCount = entries.filter(
              (e) => e.tradition === profile.name,
            ).length;

            return (
              <article key={profile.slug} className="ref-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <Badge name={profile.name} />
                  <span className="tag">{profile.era}</span>
                </div>
                <h2>
                  <Link href={`/traditions/${profile.slug}/`}>
                    {profile.name} Theology
                  </Link>
                </h2>
                <p>{profile.summary}</p>
                <div className="ref-links">
                  <span className="tag">{studyCount} studies</span>
                  <span className="tag">{workCount} works</span>
                  <span className="tag">{entryCount} excerpts</span>
                  <Link
                    href={`/traditions/${profile.slug}/`}
                    className="ref-link-pill"
                    style={{ marginLeft: "auto" }}
                  >
                    Explore <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
