"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { buildScriptureIndex, type ScriptureRole } from "../scriptures";
import { studies, fields } from "../studies";
import { matchesTokens, tokenizeQuery } from "../utils";

const index = buildScriptureIndex();
const studyMap = new Map(studies.map((s) => [s.id, s]));

export function ScriptureIndexClient() {
  const [query, setQuery] = useState("");
  const [testament, setTestament] = useState<
    "all" | "Old Testament" | "New Testament"
  >("all");
  const [role, setRole] = useState<"all" | ScriptureRole>("all");

  const tokens = useMemo(() => tokenizeQuery(query), [query]);

  const filtered = useMemo(() => {
    return index.filter((item) => {
      if (testament !== "all" && item.testament !== testament) return false;
      if (role !== "all" && !item.studies.some((s) => s.role === role))
        return false;
      return matchesTokens(
        `${item.ref} ${item.book} ${item.studies
          .map((s) => `${s.note} ${studyMap.get(s.studyId)?.title ?? ""}`)
          .join(" ")}`,
        tokens,
      );
    });
  }, [testament, role, tokens]);

  return (
    <main className="wrap ref-page" id="main-content">
      <div className="ref-header">
        <h1>Scripture Index</h1>
        <p>
          Trace {index.length} key biblical proof texts and exegetical tensions
          across all 64 systematic theology studies.
        </p>
      </div>
      <div className="ref-controls">
        <input
          type="search"
          aria-label="Filter Scripture passages"
          placeholder="Filter by book, reference, or topic (e.g. Romans, James 2:24, baptism)…"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
        <div className="study-actions-bar" style={{ marginTop: 0 }}>
          {(["all", "Old Testament", "New Testament"] as const).map((t) => (
            <button
              key={t}
              type="button"
              className="pill-btn"
              aria-pressed={testament === t}
              onClick={() => setTestament(t)}
            >
              {t === "all" ? "All Scripture" : t}
            </button>
          ))}
          {(["all", "primary", "tension"] as const).map((r) => (
            <button
              key={r}
              type="button"
              className="pill-btn"
              aria-pressed={role === r}
              onClick={() => setRole(r)}
            >
              {r === "all"
                ? "All roles"
                : r === "primary"
                  ? "Primary texts"
                  : "Contested tensions"}
            </button>
          ))}
        </div>
      </div>
      <p className="method" aria-live="polite">
        Showing {filtered.length} of {index.length} passages in canonical order.
      </p>
      <div className="ref-grid">
        {filtered.map((item) => (
          <article className="ref-card" key={item.ref}>
            <div className="path-meta">
              <span>{item.book}</span>
              <span>{item.testament}</span>
            </div>
            <h2>{item.ref}</h2>
            {item.studies.map((st) => {
              const study = studyMap.get(st.studyId);
              if (!study) return null;
              return (
                <div
                  key={st.studyId}
                  style={{ fontSize: 13.5, lineHeight: 1.5 }}
                >
                  <span className={`role-pill ${st.role}`}>{st.role}</span>
                  {st.note}
                  <div className="ref-links" style={{ paddingTop: 6 }}>
                    <Link
                      className="ref-link-pill"
                      href={`/studies/${study.id}/`}
                    >
                      {study.title} · {fields[study.area][0]}
                    </Link>
                  </div>
                </div>
              );
            })}
          </article>
        ))}
      </div>
    </main>
  );
}
