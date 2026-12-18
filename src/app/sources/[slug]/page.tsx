import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import {
  displayYear,
  doctrines,
  getCanonicalWorks,
  sourceLink,
  traditionClass,
} from "../../../catalog";
import { SiteHeader } from "../../../components/SiteHeader";
import { Badge } from "../../../components/Badge";
import {
  JsonLd,
  OG_IMAGE,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
} from "../../../lib/seo";

const canonicalWorks = getCanonicalWorks();

export function generateStaticParams() {
  return canonicalWorks.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const work = canonicalWorks.find((w) => w.slug === slug);
  if (!work) return {};
  const title = `${work.title} · ${work.author} · Theochron`;
  const description = `${work.entries.length} primary-source theological excerpts from ${work.author}’s ${work.title} (${displayYear(work)}) in the ${work.tradition} tradition.`;
  return pageMetadata({
    title,
    description,
    path: `/sources/${work.slug}/`,
    type: "article",
    keywords: [
      work.title,
      work.author,
      work.tradition,
      "historical theology",
      "primary sources",
    ],
  });
}

export default async function WorkDossierPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const work = canonicalWorks.find((w) => w.slug === slug);
  if (!work) notFound();
  const byDoctrine = [...new Set(work.entries.map((e) => e.doctrine))];
  const url = `${SITE_URL}/sources/${work.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${work.title} — ${work.author}`,
        description: `${work.entries.length} primary-source theological excerpts from ${work.author}’s ${work.title} (${displayYear(work)}).`,
        url,
        mainEntityOfPage: url,
        image: OG_IMAGE.url,
        inLanguage: "en",
        about: {
          "@type": "Book",
          name: work.title,
          author: { "@type": "Person", name: work.author },
          datePublished: String(work.year),
          sameAs: work.url,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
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
          { "@type": "ListItem", position: 3, name: work.title, item: url },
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
          <Link href="/sources/">Sources</Link>
          <ChevronRight aria-hidden="true" />
          <span>{work.title}</span>
        </nav>
        <div className="ref-header">
          <div style={{ display: "inline-flex", gap: 8, marginBottom: 12 }}>
            <Badge name={work.tradition} />
            <span className="tag">{work.tier.replace("-", " ")}</span>
          </div>
          <h1>{work.title}</h1>
          <p>
            {work.author} · {displayYear(work)} · {work.entries.length}{" "}
            {work.entries.length === 1 ? "excerpt" : "excerpts"} across{" "}
            {byDoctrine.length}{" "}
            {byDoctrine.length === 1 ? "doctrine" : "doctrines"}
          </p>
          {work.context && (
            <p className="study-context" style={{ marginTop: 14 }}>
              {work.context}
            </p>
          )}
          <div className="study-actions-bar">
            <a
              className="pill-btn"
              href={work.url}
              target="_blank"
              rel="noreferrer"
            >
              Read original text <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="timeline">
          {work.entries.map((e) => (
            <article key={e.id} className={traditionClass(e.tradition)}>
              <div className="date">
                {e.section}
                <span className="date-dot" aria-hidden="true" />
              </div>
              <div className="paper">
                <div className="author">
                  <h3>{doctrines[e.doctrine].label}</h3>
                  <span className="tag">{e.topic}</span>
                </div>
                <blockquote>“{e.quote}”</blockquote>
                <footer>
                  <a href={sourceLink(e)} target="_blank" rel="noreferrer">
                    {e.title}, {e.section} <ArrowUpRight aria-hidden="true" />
                  </a>
                  <Link
                    href={`/?doctrine=${e.doctrine}&quote=${encodeURIComponent(e.id)}`}
                    className="ref-link-pill"
                    style={{ marginLeft: "auto" }}
                  >
                    Open in Library
                  </Link>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
