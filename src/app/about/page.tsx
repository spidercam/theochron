import { auditLabel } from "../../lib/audit";
import { readingStudies } from "../../content/readingStudies";
import Link from "../../components/Link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { entries, getCanonicalWorks, traditions } from "../../catalog";
import { areas, divisionKeys, studies } from "../../studies";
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
const description = `Learn how Theochron Systematic Theology compares Early Church, Lutheran, Reformed, Baptist, Roman Catholic, and Eastern Orthodox primary witnesses across ${divisionKeys.length} parts, ${areas.length} doctrinal disciplines, and ${studies.length} studies.`;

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
      <main className="guide wrap ref-page flow" id="main-content">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Doctrines</Link>
          <ChevronRight aria-hidden="true" />
          <span>About &amp; Methodology</span>
        </nav>

        <div className="ref-header flow">
          <h1>About Theochron</h1>
          <p>
            <strong>Theochron Systematic Theology</strong> is an open historical
            and systematic theology reference that places two thousand years of
            Christian primary sources side by side. We approach this study from
            a broadly Reformed theological perspective.
          </p>
        </div>

        <div className="prose-sections">
          <section className="prose-card">
            <h2>Purpose &amp; Scope</h2>
            <p>
              Theological debates are easier to understand when you can read
              what each tradition actually wrote in its own words. Theochron
              organizes {studies.length}&nbsp;doctrinal studies across{" "}
              {divisionKeys.length}&nbsp;major parts and {areas.length}
              &nbsp;disciplines of systematic theology—from Prolegomena and
              Revelation to the Doctrine of God, Salvation, the Church, and
              Eschatology—and pairs them with {entries.length}&nbsp;curated
              excerpts drawn from {worksCount}&nbsp;historical&nbsp;works.
            </p>
            <p>
              The collection also includes{" "}
              <Link href="/learn/#readings">
                {readingStudies.length} guided studies
              </Link>
              . The comparisons draw on{" "}
              <Link href="/traditions/">
                {traditions.length}&nbsp;Christian traditions
              </Link>
              , including Early Church, Lutheran, Reformed, Anglican,
              Anabaptist, Baptist, Wesleyan, Pentecostal, Roman Catholic, and
              Eastern Orthodox&nbsp;sources.
            </p>
          </section>

          <section className="prose-card">
            <h2>How to Read the Doctrine Summaries</h2>
            <p>
              The introductions follow a unified outline drawn from Wayne
              Grudem, Herman Bavinck, and John Frame. They bring together
              biblical teaching, the historical development of doctrine, and its
              application to everyday life. These editorial summaries include
              competing views. Their inclusion does not imply that all three
              theologians held them.
            </p>
            <p>
              For a historical companion, see{" "}
              <Link href="/theologians/gregg-allison/">
                Gregg Allison’s Historical Theology
              </Link>
              . For the development of revelation through the biblical story,
              see{" "}
              <Link href="/theologians/geerhardus-vos/">
                Geerhardus Vos’s Biblical Theology
              </Link>
              . Follow “Dig Deeper” to compare how different Christian
              traditions answer specific questions and read the sources behind
              each view.
            </p>
          </section>

          <section className="prose-card">
            <h2 id="sources">How Primary Sources Are Selected &amp; Cited</h2>
            <p>
              Catalog audit ·{" "}
              {entries.filter((e) => auditLabel(e) === "Text match").length} of{" "}
              {entries.length} excerpts matched automatically.{" "}
              {
                entries.filter((e) => auditLabel(e) === "Wording needs review")
                  .length
              }{" "}
              need wording review and{" "}
              {
                entries.filter((e) => auditLabel(e) === "Source unavailable")
                  .length
              }{" "}
              had inaccessible pages at the last check.{" "}
              <a href="/source-review.csv" download>
                Download the citation audit (CSV)
              </a>
            </p>
            <p>
              Source selection prioritizes foundational and widely recognized
              texts for each communion: ecumenical creeds, church councils,
              historic confessions and catechisms, and landmark
              theological&nbsp;treatises.
            </p>
            <p>
              “Text match” means an automated check found the excerpt on the
              linked page after normalizing case, punctuation, spacing and
              accents. This check cannot establish authorship, translation
              quality, section numbers or context. “Wording needs review” may
              reflect an abridgment, different edition or incorrect attribution.
              “Source unavailable” means the checker could not read the page.
              “Unchecked” means no result is on file. Paraphrases summarize a
              source in editorial language. Before citing an excerpt, confirm
              the wording and translator in the linked edition.
            </p>
          </section>

          <section className="prose-card">
            <h2>Our Reformed Perspective</h2>
            <p>
              Scripture is our final standard for doctrine. We read it in
              conversation with the historic creeds and Reformed confessions,
              tracing God’s covenant promises to Christ. We aim to explain other
              traditions in terms their adherents would recognize. A historical
              witness may challenge our own conclusions.
            </p>
            <p>
              Theochron does not advocate for a single denomination. Studies
              trace theological positions through Scripture and historical
              sources. Where a question invites debate, we also present the case
              for and against the stated claim.
            </p>
            <p>
              The comparison matrix distinguishes qualified agreement,
              alternative formulations and divided witnesses. A missing citation
              tells us only that this collection lacks evidence. Stance labels (
              <em>For</em>, <em>Against</em>, <em>Neutral</em>, <em>None</em>)
              describe the specific cited witnesses rather than claiming
              unanimity among all Christians in a given tradition. Where writers
              within the same tradition disagree, both voices are preserved on
              the chronological&nbsp;timeline.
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
