"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { glossaryTerms } from "../glossary";
import { areas, fields, studies, type Area } from "../studies";
import { matchesTokens, tokenizeQuery } from "../utils";

const studyMap = new Map(studies.map((s) => [s.id, s]));

export function GlossaryClient() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<"all" | Area>("all");
  const tokens = useMemo(() => tokenizeQuery(query), [query]);

  const filtered = useMemo(() => {
    return glossaryTerms.filter((item) => {
      if (area !== "all" && item.area !== area) return false;
      return matchesTokens(
        `${item.term} ${item.original ?? ""} ${item.language ?? ""} ${item.definition} ${fields[item.area][0]}`,
        tokens,
      );
    });
  }, [area, tokens]);

  return (
    <main className="wrap ref-page" id="main-content">
      <div className="ref-header">
        <h1>Theological Glossary</h1>
        <p>
          Essential Greek, Latin, and systematic theology terms defined clearly
          and linked directly to comparative studies.
        </p>
      </div>
      <div className="ref-controls">
        <input
          type="search"
          aria-label="Filter glossary terms"
          placeholder="Search terms, Greek/Latin roots, or definitions…"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
        <select
          aria-label="Filter by doctrine"
          value={area}
          onChange={(e) => setArea(e.currentTarget.value as "all" | Area)}
          style={{
            padding: "10px 12px",
            border: "var(--edge)",
            borderRadius: 10,
            background: "var(--surface)",
            color: "var(--ink)",
            fontSize: 14,
          }}
        >
          <option value="all">All doctrines ({glossaryTerms.length})</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {fields[a][0]}
            </option>
          ))}
        </select>
      </div>
      <p className="method" aria-live="polite">
        Showing {filtered.length} of {glossaryTerms.length} terms.
      </p>
      <div className="ref-grid">
        {filtered.map((item) => (
          <article className="ref-card" id={item.id} key={item.id}>
            <div className="path-meta">
              <span>{fields[item.area][0]}</span>
              {item.language && <span>{item.language}</span>}
            </div>
            <h2>{item.term}</h2>
            {item.original && (
              <p className="glossary-origin">{item.original}</p>
            )}
            <p className="glossary-def">{item.definition}</p>
            <div className="ref-links">
              {item.studies.map((id) => {
                const s = studyMap.get(id);
                if (!s) return null;
                return (
                  <Link
                    key={id}
                    className="ref-link-pill"
                    href={`/studies/${s.id}/`}
                  >
                    {s.title}
                  </Link>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
