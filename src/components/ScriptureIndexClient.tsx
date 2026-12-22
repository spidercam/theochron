"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { buildScriptureIndex, type ScriptureRole } from "../scriptures";
import { studies, fields } from "../studies";
import { matchesTokens, tokenizeQuery } from "../utils";

const index = buildScriptureIndex();
const studyMap = new Map(studies.map((s) => [s.id, s]));

export function ScriptureIndexClient() {
  const search = useRef<HTMLInputElement>(null);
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
          across all {studies.length} systematic theology studies.
        </p>
      </div>
      <div className="ref-controls">
        <input
          ref={search}
          type="search"
          aria-label="Filter Scripture passages"
          placeholder="Book, verse, or topic…"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
        <div className="scripture-filters">
          <div role="group" aria-label="Testament">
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
          </div>
          <div role="group" aria-label="Passage role">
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
      </div>
      <p className="method" aria-live="polite">
        {filtered.length ? (
          <>
            Showing {filtered.length} of {index.length} passages in canonical
            order.
          </>
        ) : (
          "No passages match your filters."
        )}
      </p>
      {filtered.length === 0 && (
        <button
          className="pill-btn"
          type="button"
          onClick={() => {
            setQuery("");
            setTestament("all");
            setRole("all");
            search.current?.focus();
          }}
        >
          Clear filters
        </button>
      )}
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
