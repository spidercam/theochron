import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  displayYear,
  entries,
  getCanonicalWorks,
  traditionClass,
} from "../../../catalog";
import { areas, fields, studies } from "../../../studies";
import { getTraditionBySlug, traditionProfiles } from "../../../traditions";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { Badge } from "../../../components/Badge";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_URL,
} from "../../../lib/seo";

const allWorks = getCanonicalWorks();

export function generateStaticParams() {
  return traditionProfiles.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const profile = getTraditionBySlug(slug);
  if (!profile) return {};

  const traditionStudies = studies.filter((s) =>
    Boolean(s.views[profile.name]),
  );
  const title = `${profile.name} Theology · Primary Sources & Doctrinal Studies · Theochron`;
  const description = `Explore ${profile.name} theology across ${traditionStudies.length} systematic theology studies and primary historical sources. ${profile.summary}`;

  return pageMetadata({
    title,
    description,
    path: `/traditions/${profile.slug}/`,
    keywords: [
      `${profile.name} theology`,
      `${profile.name} doctrine`,
      ...profile.keyStandards,
      "systematic theology",
      "historical theology",
    ],
  });
}

export default async function TraditionHubPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const profile = getTraditionBySlug(slug);
  if (!profile) notFound();

  const traditionStudies = studies.filter((s) =>
    Boolean(s.views[profile.name]),
  );
  const traditionWorks = allWorks.filter((w) => w.tradition === profile.name);
  const traditionEntries = entries.filter((e) => e.tradition === profile.name);
  const url = `${SITE_URL}/traditions/${profile.slug}/`;

  const studiesByArea = areas
    .map((area) => ({
      area,
      label: fields[area][0],
      discipline: fields[area][1],
      items: traditionStudies.filter((s) => s.area === area),
    }))
    .filter((g) => g.items.length > 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${profile.name} Theology`,
        description: profile.summary,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          name: `${profile.name} Doctrinal Studies`,
          numberOfItems: traditionStudies.length,
          itemListElement: traditionStudies.map((s, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: s.title,
            description: s.views[profile.name]?.summary ?? s.claim,
            url: `${SITE_URL}/studies/${s.id}/`,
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
            item: `${SITE_URL}/traditions/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: profile.name,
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
          <Link href="/traditions/">Traditions</Link>
          <ChevronRight aria-hidden="true" />
          <span>{profile.name}</span>
        </nav>

        <div className="ref-header">
          <div style={{ display: "inline-flex", gap: 8, marginBottom: 12 }}>
            <Badge name={profile.name} />
            <span className="tag">{profile.era}</span>
          </div>
          <h1>{profile.name} Theology</h1>
          <p>{profile.summary}</p>
          <p className="tradition-stats">
            {traditionStudies.length} doctrinal studies ·{" "}
            {traditionWorks.length} primary works · {traditionEntries.length}{" "}
            curated excerpts
          </p>
        </div>

        <section
          className="tradition-overview"
          aria-label="Distinctive emphases and confessional standards"
        >
          <div className="prose-card">
            <h2>Distinctive Emphases</h2>
            <ul className="tradition-list">
              {profile.emphases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="prose-card">
            <h2>Key Confessions &amp; Standards</h2>
            <ul className="tradition-list">
              {profile.keyStandards.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {traditionWorks.length > 0 && (
          <section
            className="tradition-section"
            aria-labelledby="tradition-sources-heading"
          >
            <div className="tradition-section-head">
              <h2 id="tradition-sources-heading">Primary Sources</h2>
              <Link href="/sources/">All Primary Sources →</Link>
            </div>
            <div className="ref-grid">
              {traditionWorks.map((w) => (
                <article key={w.slug} className="ref-card">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <span className="tag">{displayYear(w)}</span>
                    <span className="tag">
                      {w.entries.length}{" "}
                      {w.entries.length === 1 ? "excerpt" : "excerpts"}
                    </span>
                  </div>
                  <h3>
                    <Link href={`/sources/${w.slug}/`}>{w.title}</Link>
                  </h3>
                  <p>{w.author}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section
          className="tradition-section"
          aria-labelledby="tradition-studies-heading"
        >
          <div className="tradition-section-head">
            <h2 id="tradition-studies-heading">
              {profile.name} Positions Across {traditionStudies.length} Studies
            </h2>
          </div>
          {studiesByArea.map((group) => (
            <div key={group.area} className="tradition-area-group">
              <div className="tradition-area-head">
                <h3>
                  <Link href={`/doctrines/${group.area}/`}>{group.label}</Link>
                </h3>
                <span className="tag">{group.discipline}</span>
              </div>
              <div className="ref-grid">
                {group.items.map((study) => {
                  const view = study.views[profile.name];
                  if (!view) return null;
                  return (
                    <article
                      key={study.id}
                      className={`ref-card ${traditionClass(profile.name)}`}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          marginBottom: 4,
                        }}
                      >
                        <span className="tag">{study.group}</span>
                        <span className="stance">{view.stance}</span>
                      </div>
                      <h4>
                        <Link href={`/studies/${study.id}/`}>
                          {study.title}
                        </Link>
                      </h4>
                      <p>{view.summary}</p>
                      <div className="ref-links">
                        <Link
                          href={`/studies/${study.id}/`}
                          className="ref-link-pill"
                        >
                          Read study <ArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <section
          className="tradition-section"
          aria-label="Other Christian traditions"
        >
          <h2>Explore Other Traditions</h2>
          <div className="ref-links">
            {traditionProfiles
              .filter((t) => t.slug !== profile.slug)
              .map((t) => (
                <Link
                  key={t.slug}
                  href={`/traditions/${t.slug}/`}
                  className="ref-link-pill"
                >
                  {t.name}
                </Link>
              ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
