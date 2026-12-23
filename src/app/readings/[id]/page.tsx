import Link from "next/link";
import { notFound } from "next/navigation";
import { readingStudies } from "../../../readingStudies";
import { fields, studies, witnesses } from "../../../studies";
import { guides } from "../../../guides";
import { studyScriptures } from "../../../scriptures";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { CompleteReading } from "../../../components/CompleteReading";
import { auditLabel } from "../../../lib/audit";
import { pageMetadata } from "../../../lib/seo";
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return readingStudies.map(({ id }) => ({ id }));
}
async function lookup({ params }: Props) {
  const { id } = await params;
  return readingStudies.find((r) => r.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const r = await lookup(props);
  return pageMetadata({
    title: r.term + " · Guided study",
    description: r.question,
    path: `/readings/${r.id}/`,
  });
}
export default async function Page(props: Props) {
  const r = await lookup(props),
    s = studies.find((s) => s.id === r.study)!;
  const group = readingStudies.filter((t) => t.area === r.area),
    i = group.indexOf(r);
  const ws = witnesses(s);
  const matched = ws.filter((w) => auditLabel(w.source) === "Text match");
  const first = matched[0] ?? ws[0];
  const last =
    matched.findLast((w) => w.name !== first.name) ??
    ws.findLast((w) => w.name !== first.name) ??
    ws[ws.length - 1];
  const passage = studyScriptures[s.id].find((p) => p.ref !== r.ref);
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="wrap ref-page guide flow">
        <nav className="crumbs">
          <Link href="/learn/">Learn</Link> /{" "}
          <Link href={`/doctrines/${r.area}/`}>{fields[r.area][0]}</Link>
        </nav>
        <div className="ref-header">
          <span className="field-name">
            Guided study {i + 1} of {group.length}
          </span>
          <h1>{r.term}</h1>
          <p>{r.definition}</p>
        </div>
        <div className="prose-sections">
          <section className="prose-card">
            <h2>Read {r.ref}</h2>
            <p>{r.question}</p>
            <Link
              className="ref-link-pill"
              href={`/scripture/?q=${encodeURIComponent(r.ref.split(":")[0])}`}
            >
              Explore the chapter →
            </Link>
            {passage && (
              <p>
                Compare {passage.ref}. {passage.note}
              </p>
            )}
          </section>
          <section className="prose-card">
            <h2>Historical reading · {s.title}</h2>
            <p>{s.history}</p>
            {[first, last].map(({ source, name }) => (
              <p key={name}>
                <strong>
                  {name} · {source.date}
                </strong>
                <br />
                {source.quote ? `“${source.quote}”` : source.paraphrase}
                <br />
                <a href={source.url}>{source.source} ↗</a> ·{" "}
                {auditLabel(source)}
              </p>
            ))}
            <p>
              Which part of the opening question can each witness answer?
              Identify one assumption the two readings share or dispute.
            </p>
            <Link className="ref-link-pill" href={`/studies/${s.id}/`}>
              Full comparison · {s.title}
            </Link>
          </section>
          <section className="prose-card">
            <h2>Reflect &amp; review</h2>
            <p>{guides[r.area].practice}</p>
            <p>
              Explain {r.term} in your own words. Support your answer with a
              detail from {r.ref} and identify one question the passage leaves
              open.
            </p>
            <CompleteReading id={"reading-" + r.id} />
          </section>
        </div>
        <nav className="ref-links">
          {[group[i - 1], group[i + 1]].map(
            (t, n) =>
              t && (
                <Link
                  key={t.id}
                  className="ref-link-pill"
                  href={`/readings/${t.id}/`}
                >
                  {n ? "Next" : "Previous"} · {t.term}
                </Link>
              ),
          )}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
