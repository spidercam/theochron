import { entries, sourceLink, displayYear } from "../catalog";
import { auditLabel } from "../lib/audit";
import Link from "next/link";
import { guides, connections } from "../guides";
import { readingStudies } from "../readingStudies";
import { fields, studies, type Area } from "../studies";
import { studyScriptures } from "../scriptures";

export function DoctrineGuide({ area }: { area: Area }) {
  const g = guides[area];
  const group = studies.filter((s) => s.area === area);
  const readings = readingStudies.filter((r) => r.area === area);
  const historical = entries
    .filter((e) => e.doctrine === area && auditLabel(e) === "Text match")
    .sort((a, b) => a.year - b.year);
  const excerpts = historical.filter(
    (_, i) => i === 0 || i === historical.length - 1,
  );
  const passages = group
    .flatMap((s) =>
      studyScriptures[s.id]
        .filter((r) => r.role === "primary")
        .map((r) => ({ ...r, id: s.id })),
    )
    .slice(0, 3);
  return (
    <section className="lesson-guide" aria-label="Study guide">
      <details>
        <summary>Biblical foundations</summary>
        {passages.map((p) => (
          <p key={p.id + p.ref}>
            <Link href={`/studies/${p.id}/`}>{p.ref}</Link> · {p.note}
          </p>
        ))}
        <Link href="/learn/#story">Trace the biblical story →</Link>
      </details>
      <details>
        <summary>Historical development</summary>
        <p>{g.history}</p>
        {excerpts.map((e) => (
          <blockquote key={e.id}>
            <p>“{e.quote}”</p>
            <a href={sourceLink(e)}>
              {displayYear(e)} · {e.author} · {e.title}, {e.section} ↗
            </a>
          </blockquote>
        ))}
        <div className="ref-links">
          <Link className="ref-link-pill" href={`/timeline/?area=${area}`}>
            Timeline
          </Link>
          <Link className="ref-link-pill" href="/learn/#debates">
            Controversies
          </Link>
        </div>
      </details>
      <details>
        <summary>Common ground &amp; major positions</summary>
        <p>{g.positions}</p>
        <Link href={`/compare/?area=${area}`}>Compare the witnesses →</Link>
      </details>
      <details>
        <summary>Related doctrines</summary>
        {connections
          .filter((e) => e.from === area)
          .map((e) => (
            <p key={e.to}>
              {e.relation}{" "}
              <Link href={`/doctrines/${e.to}/`}>{fields[e.to][0]}</Link>.{" "}
              {e.why}
            </p>
          ))}
        <Link href={`/learn/?area=${area}#map`}>
          Explore the doctrine map →
        </Link>
      </details>
      <details>
        <summary>Christian life</summary>
        <p>{g.practice}</p>
      </details>
      <details>
        <summary>Guided studies · {readings.length}</summary>
        {readings.map((r) => (
          <p key={r.id}>
            <Link href={`/readings/${r.id}/`}>{r.term}</Link> · {r.question}
          </p>
        ))}
      </details>
    </section>
  );
}
