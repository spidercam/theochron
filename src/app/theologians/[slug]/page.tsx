import Link from "../../../components/Link";
function notFound(): never {
  throw new Error("Not found");
}
import { profiles } from "../../../profiles";
import { getCanonicalWorks, displayYear, sourceLink } from "../../../catalog";
import { fields, studies } from "../../../studies";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_MODIFIED,
  SITE_URL,
} from "../../../lib/seo";
import { auditLabel } from "../../../lib/audit";

const canonicalWorks = getCanonicalWorks();

const ORG_PATTERN =
  /\b(council|synod|assembly|church|convention|seminary|baptists|mennonites|brethren|princes|formula of concord|authors of)\b/i;

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return profiles.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return profiles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(p: Props) {
  const a = await lookup(p);
  return pageMetadata({
    title: a.name + " · Theochron",
    description: a.bio ?? "Read works and theological excerpts from " + a.name,
    path: `/theologians/${a.slug}/`,
  });
}
export default async function Page(p: Props) {
  const a = await lookup(p);
  const works = canonicalWorks.filter((w) =>
    w.entries.some((e) => e.author === a.name),
  );
  const areas = [...new Set(a.entries.map((e) => e.doctrine))];
  const related = studies.filter(
    (s) =>
      s.id === a.study ||
      Object.values(s.views).some((v) =>
        v?.sources.some(
          (c) =>
            c.source.includes(a.name) ||
            a.entries.some((e) => e.id === c.entryId),
        ),
      ),
  );
  const url = `${SITE_URL}/theologians/${a.slug}/`;
  const description =
    a.bio ?? `Read works and theological excerpts from ${a.name}.`;
  const entityType = ORG_PATTERN.test(a.name) ? "Organization" : "Person";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        name: `${a.name} · Theochron`,
        description,
        url,
        inLanguage: "en",
        dateModified: SITE_MODIFIED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": entityType,
          name: a.name,
          description,
          url,
          ...(a.tradition ? { knowsAbout: a.tradition } : {}),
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
            item: `${SITE_URL}/theologians/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: a.name,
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
        <nav className="crumbs">
          <Link href="/theologians/">Theologians &amp; councils</Link> /{" "}
          {a.tradition}
        </nav>
        <div className="ref-header">
          <h1>{a.name}</h1>
          {a.bio && <p>{a.bio}</p>}
        </div>
        <div className="prose-sections">
          <section className="prose-card">
            <h2>{a.reading ? "Further reading" : "Collected works"}</h2>
            {a.reading && (
              <p>
                <em>{a.reading}</em> · Recommended reading only. No excerpts
                from this author are in the catalog.
              </p>
            )}
            {works.map((w) => (
              <Link key={w.slug} href={`/sources/${w.slug}/`}>
                {w.title} · {w.year}
              </Link>
            ))}
            <div className="ref-links">
              {areas.map((area) => (
                <Link
                  className="ref-link-pill"
                  key={area}
                  href={`/doctrines/${area}/`}
                >
                  {fields[area][0]}
                </Link>
              ))}
            </div>
          </section>
          {!!related.length && (
            <section className="prose-card">
              <h2>Related studies</h2>
              <div className="ref-links">
                {related.map((s) => (
                  <Link
                    className="ref-link-pill"
                    key={s.id}
                    href={`/studies/${s.id}/`}
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </section>
          )}
          {a.entries.map((e) => (
            <section key={e.id} className="prose-card">
              <h2>{e.topic}</h2>
              <p>“{e.quote}”</p>
              <a href={sourceLink(e)}>
                {e.title} · {e.section} · {displayYear(e)} ↗
              </a>
              <small className="audit-note">{auditLabel(e)}</small>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
