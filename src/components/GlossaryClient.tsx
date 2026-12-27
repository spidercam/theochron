"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { focusDialogTitle } from "../lib/dialogFocus";
import { useProgressiveList } from "../lib/useProgressiveList";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Columns2,
  ScrollText,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import {
  canonicalWorkTitle,
  displayYear,
  entries,
  sourceLink,
  type Entry,
} from "../catalog";
import { glossaryTerms, type GlossaryTerm } from "../content/glossary";
import { auditLabel } from "../lib/audit";
import { readingStudies } from "../content/readingStudies";
import { studyScriptures } from "../scriptures";
import type { Area, Study } from "../studies";
import {
  formatCitation,
  matchesTokens,
  slugify,
  tokenizeQuery,
} from "../utils";
import { CardPattern } from "./CardPattern";
import { CiteMenu } from "./CiteMenu";

function findSources(term: GlossaryTerm): Entry[] {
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
  return direct.slice(0, 3);
}

const sourcesByTerm = new Map<string, Entry[]>();
const readingIds = new Set(readingStudies.map((r) => r.id));

function relatedSourcesForTerm(term: GlossaryTerm) {
  const cached = sourcesByTerm.get(term.id);
  if (cached) return cached;
  const sources = findSources(term);
  sourcesByTerm.set(term.id, sources);
  return sources;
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

export function GlossaryClient({
  studies,
  fields,
}: {
  studies: Pick<Study, "id" | "title">[];
  fields: typeof import("../studies").fields;
}) {
  const areas = Object.keys(fields) as Area[];
  const studyMap = useMemo(
    () => new Map(studies.map((s) => [s.id, s])),
    [studies],
  );
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<"all" | Area>("all");
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | undefined>();
  const tokens = useMemo(() => tokenizeQuery(query), [query]);

  const filtered = useMemo(() => {
    return glossaryTerms.filter((item) => {
      if (area !== "all" && item.area !== area) return false;
      return matchesTokens(
        `${item.term} ${item.original ?? ""} ${item.language ?? ""} ${item.definition} ${fields[item.area][0]}`,
        tokens,
      );
    });
  }, [area, tokens, fields]);

  const { visible, hasMore, sentinel, showAll, showMore, reveal } =
    useProgressiveList(filtered, 12);

  // A term linked from a study or search may be beyond the first batch.
  const [target, setTarget] = useState<string>();
  useEffect(() => {
    function followHash() {
      const id = window.location.hash.slice(1);
      if (!glossaryTerms.some((term) => term.id === id)) return;
      setArea("all");
      setQuery("");
      setTarget(id);
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);
  useEffect(() => {
    if (!target) return;
    const index = filtered.findIndex((term) => term.id === target);
    if (index >= visible.length) {
      reveal(index);
      return;
    }
    document.getElementById(target)?.scrollIntoView();
    setTarget(undefined);
  }, [target, filtered, visible.length, reveal]);

  const activeSources = useMemo(
    () => (activeTerm ? relatedSourcesForTerm(activeTerm) : []),
    [activeTerm],
  );
  const navigableTerms = useMemo(
    () =>
      activeTerm
        ? filtered.filter((item) => relatedSourcesForTerm(item).length > 0)
        : [],
    [filtered, activeTerm],
  );
  const activeIndex = activeTerm
    ? navigableTerms.findIndex((item) => item.id === activeTerm.id)
    : -1;
  const prevTerm =
    activeIndex > 0 ? navigableTerms[activeIndex - 1] : undefined;
  const nextTerm =
    activeIndex >= 0 && activeIndex < navigableTerms.length - 1
      ? navigableTerms[activeIndex + 1]
      : undefined;

  return (
    <main className="wrap ref-page flow" id="main-content">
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
            {filtered.length} of {glossaryTerms.length} terms.
          </>
        ) : (
          "No glossary terms match your filters."
        )}
        {hasMore && (
          <>
            {" "}
            <button className="mini-action" type="button" onClick={showAll}>
              Show all {filtered.length} terms
            </button>
          </>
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
        {visible.map((item) => (
          <GlossaryCard
            item={item}
            studyMap={studyMap}
            key={item.id}
            fields={fields}
            onOpen={setActiveTerm}
          />
        ))}
      </div>
      {hasMore && (
        <button
          ref={sentinel}
          type="button"
          className="pill-btn"
          onClick={showMore}
        >
          Show more terms ({visible.length} of {filtered.length})
        </button>
      )}
      <Dialog
        open={Boolean(activeTerm)}
        onOpenChange={(open) => {
          if (!open) setActiveTerm(undefined);
        }}
      >
        <DialogBackdrop className="brand-accent">
          {activeTerm && <CardPattern className="position-pattern" radiant />}
        </DialogBackdrop>
        <DialogContent
          className="position-dialog brand-accent"
          aria-label={
            activeTerm
              ? `Primary sources for ${activeTerm.term}`
              : "Primary sources"
          }
        >
          {activeTerm && (
            <>
              <div className="position-dialog-head flow">
                <div className="position-dialog-top">
                  <span className="tradition-line">
                    <span className="tradition-dot" aria-hidden="true" />
                    <DialogTitle
                      key={activeTerm.id}
                      ref={focusDialogTitle}
                      tabIndex={-1}
                    >
                      {activeTerm.term}
                    </DialogTitle>
                  </span>
                  {activeTerm.language && (
                    <span className="stance">{activeTerm.language}</span>
                  )}
                  <DialogClose className="close" aria-label="Close">
                    <X aria-hidden="true" />
                  </DialogClose>
                </div>
                <div className="position-tags">
                  <span className="diff-position-tag">
                    {fields[activeTerm.area][0]}
                  </span>
                  {activeTerm.original && (
                    <span className="authority-tag">{activeTerm.original}</span>
                  )}
                </div>
                <p className="position-dialog-summary">
                  {activeTerm.definition}
                </p>
              </div>
              <div className="position-dialog-body">
                {activeSources.map((src) => {
                  const workSlug = slugify(
                    `${canonicalWorkTitle(src.title)}-${src.tradition}`,
                  );
                  return (
                    <div className="evidence flow" key={src.id}>
                      <blockquote>“{src.quote}”</blockquote>
                      <small className="audit-note">{auditLabel(src)}</small>
                      <div className="evidence-source">
                        <a
                          href={sourceLink(src)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {displayYear(src)} · {src.author}, {src.title}
                          {src.section ? `, ${src.section}` : ""}{" "}
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </div>
                      <div className="evidence-actions">
                        <Link
                          href={`/sources/${workSlug}/`}
                          className="mini-action"
                          onClick={() => setActiveTerm(undefined)}
                        >
                          Work archive
                        </Link>
                        <CiteMenu
                          compact
                          getCitation={(fmt) => formatCitation(src, fmt)}
                        />
                      </div>
                    </div>
                  );
                })}
                {(prevTerm || nextTerm) && (
                  <div className="modal-nav">
                    {prevTerm ? (
                      <button
                        type="button"
                        onClick={() => setActiveTerm(prevTerm)}
                      >
                        <ArrowLeft aria-hidden="true" />
                        {prevTerm.term}
                      </button>
                    ) : (
                      <span />
                    )}
                    {nextTerm ? (
                      <button
                        type="button"
                        onClick={() => setActiveTerm(nextTerm)}
                      >
                        {nextTerm.term}
                        <ArrowRight aria-hidden="true" />
                      </button>
                    ) : (
                      <span />
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

const GlossaryCard = memo(function GlossaryCard({
  item,
  studyMap,
  fields,
  onOpen,
}: {
  item: GlossaryTerm;
  studyMap: ReadonlyMap<string, Pick<Study, "id" | "title">>;
  fields: typeof import("../studies").fields;
  onOpen: (term: GlossaryTerm) => void;
}) {
  const sources = relatedSourcesForTerm(item);
  const scRefs = relatedScripturesForTerm(item);
  return (
    <article className="ref-card glossary-card flow" id={item.id}>
      <div className="path-meta">
        <span>{fields[item.area][0]}</span>
        {item.language && <span>{item.language}</span>}
      </div>
      <h2>{item.term}</h2>
      {readingIds.has(item.id) && (
        <Link
          prefetch={false}
          className="ref-link-pill"
          href={`/readings/${item.id}/`}
        >
          Guided study →
        </Link>
      )}
      {item.original && <p className="glossary-origin">{item.original}</p>}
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
                  prefetch={false}
                  key={id}
                  className="ref-link-pill"
                  href={`/studies/${s.id}/`}
                >
                  {s.title}
                </Link>
              );
            })}
            <Link
              prefetch={false}
              className="ref-link-pill"
              href={`/compare/#area=${item.area}`}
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
                  prefetch={false}
                  key={ref}
                  className="ref-link-pill"
                  href={`/scripture/#q=${encodeURIComponent(ref)}`}
                >
                  {ref}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      {sources.length > 0 && (
        <button
          type="button"
          className="glossary-sources-trigger"
          aria-haspopup="dialog"
          onClick={() => onOpen(item)}
        >
          <span>
            {sources.length}{" "}
            {sources.length === 1 ? "primary source" : "primary sources"}
          </span>
          <ChevronRight aria-hidden="true" />
        </button>
      )}
    </article>
  );
});
