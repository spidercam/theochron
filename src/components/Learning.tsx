"use client";
import { auditLabel } from "../lib/audit";
import Link from "next/link";
import { useState, useEffect } from "react";
import { courses, controversies, story } from "../curriculum";
import { guides, connections } from "../guides";
import { readingStudies } from "../readingStudies";
import { areas, fields, studies, witnesses, type Area } from "../studies";
import { useNotebook } from "../lib/notebook";
import { studyScriptures } from "../scriptures";
const byId = new Map(studies.map((s) => [s.id, s]));
function StudyLinks({ ids }: { ids: string }) {
  return (
    <div className="ref-links">
      {ids.split(" ").map((id) => (
        <Link className="ref-link-pill" key={id} href={`/studies/${id}/`}>
          {byId.get(id)?.title}
        </Link>
      ))}
    </div>
  );
}
export function Learning() {
  const { data } = useNotebook();
  const [area, setArea] = useState<Area>("sin");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const value = new URLSearchParams(location.search).get("area") as Area;
    if (areas.includes(value)) setArea(value);
  }, []);

  const edges = connections.filter((e) => e.to === area || e.from === area);
  const focus = (value: Area) => {
    setArea(value);
    history.replaceState(history.state, "", "?area=" + value + "#map");
  };
  const filtered = readingStudies.filter((r) =>
    [r.term, r.question, r.ref, fields[r.area][0]]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <main id="main-content" className="wrap ref-page flow learn">
      <div className="ref-header">
        <h1>Study theology</h1>
        <p>
          Follow a weekly course, trace a biblical theme or start with one
          question. Progress stays in this browser.
        </p>
      </div>
      <nav className="ref-links" aria-label="Learning resources">
        {[
          ["courses", "Courses"],
          ["map", "Doctrine map"],
          ["story", "Biblical story"],
          ["debates", "Controversies"],
          ["readings", "Guided studies"],
        ].map(([key, title]) => (
          <a className="ref-link-pill" key={key} href={"#" + key}>
            {title}
          </a>
        ))}
        <Link className="ref-link-pill" href="/theologians/">
          Theologians
        </Link>
      </nav>
      <section id="courses" className="lesson-guide">
        <h2>Courses</h2>
        {courses.map((c) => (
          <details key={c.title}>
            <summary>
              {c.title}
              <small>
                {
                  c.ids.filter((id) => data.completedStudies.includes(id))
                    .length
                }{" "}
                / {c.ids.length} weeks
              </small>
            </summary>
            <p>{c.goal} Complete each linked study to record your progress.</p>
            {c.ids.map((id, i) => {
              const s = byId.get(id)!;
              const choices = witnesses(s);
              const w =
                choices.find((w) => auditLabel(w.source) === "Text match") ??
                choices[0];
              return (
                <details key={id}>
                  <summary>
                    Week {i + 1} · {s.title}
                    {data.completedStudies.includes(id) ? " ✓" : ""}
                  </summary>
                  <p>
                    <strong>Explain this claim</strong> · {s.claim}
                  </p>
                  <p>
                    Read {studyScriptures[id].map((p) => p.ref).join(", ")} and{" "}
                    <a href={w.source.url}>{w.source.source} ↗</a> (
                    {auditLabel(w.source)}).
                  </p>
                  <p>
                    <strong>Reflect</strong> · {guides[s.area].practice}
                  </p>
                  <p>
                    <strong>Review</strong> · How would you respond to this
                    challenge? {s.objection}
                  </p>
                  <div className="ref-links">
                    <Link href={`/studies/${id}/`}>Open study →</Link>
                    <Link href={`/doctrines/${s.area}/`}>Further reading</Link>
                  </div>
                </details>
              );
            })}
          </details>
        ))}
      </section>
      <section id="map" className="lesson-guide">
        <h2>Doctrine map</h2>
        <label>
          Explore connections from{" "}
          <select value={area} onChange={(e) => focus(e.target.value as Area)}>
            {areas.map((a) => (
              <option value={a} key={a}>
                {fields[a][0]}
              </option>
            ))}
          </select>
        </label>
        <p>Choose either doctrine to follow its other connections.</p>
        <div aria-live="polite">
          {edges.map((edge) => {
            const a = edge.from;
            return (
              <div className="map-edge" key={a + edge.to}>
                <button
                  type="button"
                  aria-pressed={area === a}
                  onClick={() => focus(a)}
                >
                  {fields[a][0]}
                </button>
                <span>{edge.relation} →</span>
                <button
                  type="button"
                  aria-pressed={area === edge.to}
                  onClick={() => focus(edge.to)}
                >
                  {fields[edge.to][0]}
                </button>
                <p>{edge.why}</p>
              </div>
            );
          })}
        </div>
        <div className="ref-links">
          <Link href={`/doctrines/${area}/`}>Study {fields[area][0]} →</Link>
        </div>
      </section>
      <section id="story" className="lesson-guide">
        <h2>The biblical story</h2>
        {story.map(([title, ref, note, id], i) => (
          <details key={title}>
            <summary>
              {i + 1}. {title}
              <small>{ref}</small>
            </summary>
            <p>{note}</p>
            <StudyLinks ids={id} />
          </details>
        ))}
      </section>
      <section id="debates" className="lesson-guide">
        <h2>Historical controversies</h2>
        <p>
          Start with the question at issue. Open a comparison to read witnesses
          in context and distinguish later interpretations from contemporary
          testimony.
        </p>
        {controversies.map(([title, date, context, ids]) => (
          <details key={title}>
            <summary>
              {title}
              <small>{date}</small>
            </summary>
            <p>{context}</p>
            <StudyLinks ids={ids} />
          </details>
        ))}
      </section>
      <section id="readings" className="lesson-guide">
        <h2>Guided studies</h2>
        <p>
          {
            readingStudies.filter((r) =>
              data.completedStudies.includes("reading-" + r.id),
            ).length
          }{" "}
          of {readingStudies.length} completed · Each reading pairs a passage
          with a historical comparison.
        </p>
        <input
          type="search"
          aria-label="Find a guided study"
          placeholder="Topic, question or passage…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {!filtered.length && <p>No readings match this search.</p>}
        {areas.map((a) => {
          const rows = filtered.filter((r) => r.area === a);
          return rows.length ? (
            <details open={!!query} key={a}>
              <summary>
                {fields[a][0]}
                <small>{rows.length}</small>
              </summary>
              {rows.map((r) => (
                <p key={r.id}>
                  <Link href={`/readings/${r.id}/`}>
                    {data.completedStudies.includes("reading-" + r.id)
                      ? "✓ "
                      : ""}
                    {r.term}
                  </Link>{" "}
                  · {r.ref}
                  <br />
                  {r.question}
                </p>
              ))}
            </details>
          ) : null;
        })}
      </section>
    </main>
  );
}
