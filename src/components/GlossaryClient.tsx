"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Columns2, ScrollText } from "lucide-react";
import {
  canonicalWorkTitle,
  displayYear,
  entries,
  type Entry,
} from "../catalog";
import { glossaryTerms, type GlossaryTerm } from "../glossary";
import { studyScriptures } from "../scriptures";
import { areas, fields, studies, type Area } from "../studies";
import { matchesTokens, slugify, tokenizeQuery } from "../utils";

const studyMap = new Map(studies.map((s) => [s.id, s]));

function relatedSourcesForTerm(term: GlossaryTerm): Entry[] {
  const needles = [
    term.term.toLowerCase().split("(")[0].trim(),
    ...(term.original
      ? [
          term.original
            .toLowerCase()
            .replace(/[^a-z\s]/g, "")
            .trim(),
        ]
      : []),
  ].filter((n) => n.length >= 4);

  const direct = entries.filter((e) => {
    if (e.doctrine !== term.area) return false;
    const hay =
      `${e.quote} ${e.topic} ${e.title} ${e.context ?? ""}`.toLowerCase();
    return needles.some((n) => hay.includes(n));
  });
  if (direct.length >= 2) return direct.slice(0, 3);

  const byArea = entries.filter((e) => e.doctrine === term.area);
  return [...direct, ...byArea.filter((e) => !direct.includes(e))].slice(0, 2);
}

function relatedScripturesForTerm(term: GlossaryTerm): string[] {
  const refs = new Set<string>();
  for (const sid of term.studies) {
    for (const sc of studyScriptures[sid] ?? []) {
      refs.add(sc.ref);
      if (refs.size >= 4) return Array.from(refs);
    }
  }
  return Array.from(refs);
}

export function GlossaryClient() {
  const search = useRef<HTMLInputElement>(null);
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
        <h1>Theological Glossary &amp; Encyclopedia</h1>
        <p>
          Essential Greek, Latin, Hebrew, and systematic theology concepts
          connected directly to comparative studies, primary historical sources,
          and Scripture passages.
        </p>
      </div>
      <div className="ref-controls">
        <input
          ref={search}
          type="search"
          aria-label="Filter glossary terms"
          placeholder="Term, root, or definition…"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
        <div className="select-wrap">
          <select
            aria-label="Filter by doctrine"
            value={area}
            onChange={(e) => setArea(e.currentTarget.value as "all" | Area)}
          >
            <option value="all">All doctrines ({glossaryTerms.length})</option>
            {areas.map((a) => (
              <option key={a} value={a}>
                {fields[a][0]}
              </option>
            ))}
          </select>
          <ChevronDown className="select-chevron" aria-hidden="true" />
        </div>
      </div>
      <p className="method" aria-live="polite">
        {filtered.length ? (
          <>
            Showing {filtered.length} of {glossaryTerms.length} terms.
          </>
        ) : (
          "No glossary terms match your filters."
        )}
      </p>
      {filtered.length === 0 && (
        <button
          className="pill-btn"
          type="button"
          onClick={() => {
            setQuery("");
            setArea("all");
            search.current?.focus();
          }}
        >
          Clear filters
        </button>
      )}
      <div className="ref-grid">
        {filtered.map((item) => {
          const sources = relatedSourcesForTerm(item);
          const scRefs = relatedScripturesForTerm(item);
          return (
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

              <div className="glossary-connections">
                <div className="glossary-conn-group">
                  <span className="glossary-conn-label">
                    <BookOpen aria-hidden="true" /> Related studies
                  </span>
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
                    <Link
                      className="ref-link-pill"
                      href={`/compare/?area=${item.area}`}
                    >
                      <Columns2 aria-hidden="true" /> Compare
                    </Link>
                  </div>
                </div>

                {scRefs.length > 0 && (
                  <div className="glossary-conn-group">
                    <span className="glossary-conn-label">
                      <ScrollText aria-hidden="true" /> Scripture
                    </span>
                    <div className="ref-links">
                      {scRefs.map((ref) => (
                        <Link
                          key={ref}
                          className="ref-link-pill"
                          href={`/scripture/?q=${encodeURIComponent(ref)}`}
                        >
                          {ref}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {sources.length > 0 && (
                  <details className="glossary-sources-details">
                    <summary>Primary sources ({sources.length})</summary>
                    <ul className="glossary-sources-list">
                      {sources.map((src) => {
                        const workSlug = slugify(
                          `${canonicalWorkTitle(src.title)}-${src.tradition}`,
                        );
                        return (
                          <li key={src.id}>
                            <strong>
                              {src.author} ({displayYear(src)})
                            </strong>{" "}
                            ·{" "}
                            <Link href={`/sources/${workSlug}/`}>
                              {src.title}
                            </Link>
                            <p>“{src.quote.slice(0, 150)}…”</p>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
