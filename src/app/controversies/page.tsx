import Link from "../../components/Link";
import { ChevronRight } from "lucide-react";
import { controversies } from "../../content/curriculum";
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
  "Historical Controversies · Church Councils & Doctrinal Debates · Theochron";
const description =
  "Explore 17 major theological controversies from the Early Church, Medieval councils, the Reformation, and modern debates with linked primary-source studies.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/controversies/",
  keywords: [
    "historical theology controversies",
    "early church heresies",
    "Arius and Nicaea",
    "Pelagius and Augustine",
    "Council of Chalcedon",
    "Filioque controversy",
    "Reformation justification debate",
    "Synod of Dort",
    "church history debates",
  ],
});

const byId = new Map(studies.map((s) => [s.id, s]));
const periods = [...new Set(controversies.map((row) => row[4]))];

export default function ControversiesPage() {
  const url = `${SITE_URL}/controversies/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Historical Controversies",
        description,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          name: "Historical Theological Controversies",
          numberOfItems: controversies.length,
          itemListElement: controversies.map(
            ([name, date, context, , period], index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `${name} (${date} · ${period})`,
              description: context,
              url: `${url}#debate-${index}`,
            }),
          ),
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
            name: "Historical Controversies",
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
          <span>Historical Controversies</span>
        </nav>

        <div className="ref-header flow">
          <h1>Historical Controversies</h1>
          <p>
            {controversies.length} turning points in church history where
            debates over Scripture, Christology, grace, and worship forced
            Christians to articulate doctrine with precision.
          </p>
          <div className="ref-links">
            {periods.map((period) => (
              <a
                key={period}
                className="ref-link-pill"
                href={`#period-${period.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {period}
              </a>
            ))}
            <Link className="ref-link-pill" href="/learn/#debates">
              Interactive study view →
            </Link>
          </div>
        </div>

        <div className="prose-sections">
          {periods.map((period) => {
            const items = controversies
              .map((row, idx) => ({ row, idx }))
              .filter(({ row }) => row[4] === period);
            return (
              <section
                key={period}
                id={`period-${period.toLowerCase().replace(/\s+/g, "-")}`}
                aria-labelledby={`heading-${period.toLowerCase().replace(/\s+/g, "-")}`}
                className="flow"
              >
                <h2 id={`heading-${period.toLowerCase().replace(/\s+/g, "-")}`}>
                  {period}
                </h2>
                {items.map(({ row: [name, date, context, ids], idx }) => (
                  <article
                    key={name}
                    id={`debate-${idx}`}
                    className="prose-card flow"
                  >
                    <div className="ref-card-meta">
                      <span className="tag">{date}</span>
                      <span className="field-name">{period}</span>
                    </div>
                    <h3>{name}</h3>
                    <p>{context}</p>
                    <div className="ref-links">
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
              </section>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
