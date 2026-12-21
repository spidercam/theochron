import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { entries, getCanonicalWorks, traditions } from "../../catalog";
import { areas, studies } from "../../studies";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_FULL_NAME,
  SITE_URL,
} from "../../lib/seo";

const title = "About & Methodology · Theochron Systematic Theology";
const description =
  "Learn how Theochron Systematic Theology compares Early Church, Lutheran, Reformed, Baptist, Roman Catholic, and Eastern Orthodox primary witnesses across 13 doctrinal areas and 57 studies.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/about/",
  keywords: [
    "Theochron Systematic Theology",
    "historical theology methodology",
    "Christian doctrine comparison",
    "systematic theology reference",
    "Cameron Morgan",
  ],
});

export default function AboutPage() {
  const url = `${SITE_URL}/about/`;
  const worksCount = getCanonicalWorks().length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "About & Methodology — Theochron Systematic Theology",
        description,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: {
          "@type": "WebSite",
          name: SITE_FULL_NAME,
          url: `${SITE_URL}/`,
        },
        author: AUTHOR_PERSON,
        creator: AUTHOR_PERSON,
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
            name: "About & Methodology",
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="about" />
      <main className="guide wrap ref-page" id="main-content">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Doctrines</Link>
          <ChevronRight aria-hidden="true" />
          <span>About &amp; Methodology</span>
        </nav>

        <div className="ref-header">
          <h1>About Theochron</h1>
          <p>
            <strong>Theochron Systematic Theology</strong> is an open historical
            and systematic theology reference that places two thousand years of
            Christian primary sources side by side.
          </p>
        </div>

        <div className="prose-sections">
          <section className="prose-card">
            <h2>Purpose &amp; Scope</h2>
            <p>
              Theological debates are easier to understand when you can read
              what each tradition actually wrote in its own words. Theochron
              organizes {studies.length}&nbsp;doctrinal studies across{" "}
              {areas.length}&nbsp;classical areas of systematic theology—from
              Scripture and the Doctrine of God to Salvation, the Church, and
              Last Things—and pairs them with {entries.length}&nbsp;curated
              excerpts drawn from {worksCount}&nbsp;historical&nbsp;works.
            </p>
            <p>
              Each study compares witnesses across{" "}
              <Link href="/traditions/">
                {traditions.length}&nbsp;Christian traditions
              </Link>
              , including Early Church, Lutheran, Reformed, Anglican,
              Anabaptist, Baptist, Wesleyan, Pentecostal, Roman Catholic, and
              Eastern Orthodox&nbsp;sources.
            </p>
          </section>

          <section className="prose-card">
            <h2>How Primary Sources Are Selected &amp; Cited</h2>
            <p>
              Source selection prioritizes foundational and widely recognized
              texts for each communion: ecumenical creeds, church councils,
              historic confessions and catechisms, and landmark
              theological&nbsp;treatises.
            </p>
            <p>
              Every quotation and doctrinal witness links directly to a publicly
              accessible edition of the primary text (such as CCEL, New Advent,
              the Book of Concord, Vatican archives, and Orthodox reference
              editions) so students, pastors, and researchers can verify every
              passage in its original&nbsp;context.
            </p>
          </section>

          <section className="prose-card">
            <h2>Editorial Neutrality</h2>
            <p>
              Theochron does not advocate for a single denomination. Every
              doctrinal study presents both the strongest case for and the
              strongest case against the question under discussion, maps the
              spectrum of theological positions, and lists contested Scripture
              passages alongside historical&nbsp;witnesses.
            </p>
            <p>
              Stance labels (<em>For</em>, <em>Against</em>, <em>Neutral</em>,{" "}
              <em>None</em>) describe the specific cited witnesses rather than
              claiming unanimity among all Christians in a given tradition.
              Where writers within the same tradition disagree, both voices are
              preserved on the chronological&nbsp;timeline.
            </p>
          </section>

          <section className="prose-card">
            <h2>Creator &amp; Attribution</h2>
            <p>
              Theochron Systematic Theology is designed, researched, and
              maintained by{" "}
              <a href="https://cammorgan.com/" rel="noopener">
                Cameron&nbsp;Morgan <ArrowUpRight aria-hidden="true" />
              </a>
              . The site is free to read with no ads, paywalls,
              or&nbsp;accounts.
            </p>
            <div className="ref-links">
              <Link href="/traditions/" className="ref-link-pill">
                Browse Traditions
              </Link>
              <Link href="/sources/" className="ref-link-pill">
                Primary Sources
              </Link>
              <Link href="/support/" className="ref-link-pill">
                Support Theochron
              </Link>
              <a
                href="https://cammorgan.com/"
                rel="noopener"
                className="ref-link-pill"
              >
                cammorgan.com
              </a>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
