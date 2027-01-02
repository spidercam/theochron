import type { ReadingStudy } from "../content/readingStudies";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useProgressiveList } from "../lib/useProgressiveList";
import Link from "./Link";
import {
  studyScriptures,
  testamentFor,
  buildScriptureIndex,
  type ScriptureRole,
  type ScriptureIndexEntry,
} from "../scriptures";
import type { Study } from "../studies";
import { matchesTokens, tokenizeQuery } from "../lib/textFilter";

type PassageStudy = Pick<Study, "id" | "title" | "history" | "objection"> & {
  discipline: string;
};
const index = buildScriptureIndex();

export function ScriptureIndexClient({ studies }: { studies: PassageStudy[] }) {
  const [readingsOpen, setReadingsOpen] = useState(false);
  const [readingStudies, setReadingStudies] =
    useState<readonly ReadingStudy[]>();
  const studyMap = useMemo(
    () => new Map(studies.map((s) => [s.id, s])),
    [studies],
  );
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [testament, setTestament] = useState<
    "all" | "Old Testament" | "New Testament"
  >("all");
  const [role, setRole] = useState<"all" | ScriptureRole>("all");

  useEffect(() => {
    const syncFromUrl = () => {
      const hashRaw = window.location.hash.replace(/^#/, "");
      const hashQ = hashRaw.includes("=")
        ? new URLSearchParams(hashRaw).get("q")
        : null;
      const searchQ = new URLSearchParams(window.location.search).get("q");
      setQuery(hashQ ?? searchQ ?? "");
    };
    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, []);
  const tokens = useMemo(() => tokenizeQuery(query), [query]);

  const needsReadings = readingsOpen || tokens.length > 0;
  useEffect(() => {
    if (!needsReadings || readingStudies) return;
    void import("../content/readingStudies").then((module) =>
      setReadingStudies(module.readingStudies),
    );
  }, [needsReadings, readingStudies]);

  const selectPassage = useCallback((ref: string) => {
    setRole("all");
    setTestament("all");
    setQuery(ref);
    search.current?.focus();
  }, []);
  const guided = (readingStudies ?? []).filter(
    (r) =>
      matchesTokens([r.ref, r.term, r.question].join(" "), tokens) &&
      (testament === "all" || testament === testamentFor(r.ref)) &&
      (role === "all" || role === "primary"),
  );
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
  }, [testament, role, tokens, studyMap]);

  const { visible, hasMore, sentinel, showAll, showMore } = useProgressiveList(
    filtered,
    18,
  );

  return (
    <main className="wrap ref-page flow" id="main-content">
      <div className="ref-header flow">
        <h1>Scripture Index</h1>
        <p>
          Trace {index.length} key biblical proof texts and exegetical tensions
          across all {studies.length} systematic theology studies.
        </p>
      </div>
      <nav className="ref-links">
        <Link className="ref-link-pill" href="/learn/#story">
          Trace the biblical story →
        </Link>
        <button
          className="pill-btn"
          type="button"
          onClick={() => {
            setQuery("Romans 5");
            setRole("all");
            setTestament("all");
          }}
        >
          Explore Romans 5
        </button>
      </nav>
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
          <fieldset aria-label="Testament">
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
          </fieldset>
          <fieldset aria-label="Passage role">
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
          </fieldset>
        </div>
      </div>
      <p className="method" aria-live="polite">
        {filtered.length ? (
          <>
            {filtered.length} of {index.length} passages in canonical order.
          </>
        ) : guided.length ? (
          "See matching guided readings below."
        ) : (
          "No passages match your filters."
        )}
        {hasMore && (
          <>
            {" "}
            <button className="mini-action" type="button" onClick={showAll}>
              Show all {filtered.length} passages
            </button>
          </>
        )}
      </p>
      {query.toLowerCase().startsWith("romans 5") &&
        testament !== "Old Testament" && (
          <section className="prose-card">
            <h2>Romans 5:12–21 · Two representative lives</h2>
            <p>
              Paul moves from reconciliation with God to the reach of death.
              Read Genesis 3 first, then compare the repeated contrasts between
              one and many in Romans 5 with 1 Corinthians 15:20–23. Does Paul
              give the same scope to condemnation and to the gift of life?
            </p>
            <p>
              Augustine appealed to Adam’s sin in arguing for the necessity of
              grace. Later federal theology distinguished inherited corruption
              from the reckoning of Adam’s guilt. Compare the accounts of
              solidarity with Adam before drawing conclusions about baptism.
            </p>
            <div className="ref-links">
              {[
                "imputation",
                "depravity",
                "covenant-works",
                "justification",
                "baptism",
                "extent",
              ].map((id) => (
                <Link
                  key={id}
                  className="ref-link-pill"
                  href={`/studies/${id}/`}
                >
                  {studyMap.get(id)?.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      {(!readingStudies || guided.length > 0) && (
        <details
          className="lesson-guide"
          onToggle={(e) => setReadingsOpen(e.currentTarget.open)}
        >
          <summary>
            Guided readings{readingStudies && ` · ${guided.length}`}
          </summary>
          {readingsOpen &&
            guided.map((r) => (
              <p key={r.id}>
                <Link href={`/readings/${r.id}/`}>
                  {r.ref} · {r.term}
                </Link>{" "}
                · {r.question}
              </p>
            ))}
        </details>
      )}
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
        {visible.map((item) => (
          <ScriptureCard
            item={item}
            studyMap={studyMap}
            key={item.ref}
            role={role}
            onSelect={selectPassage}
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
          Show more passages ({visible.length} of {filtered.length})
        </button>
      )}
    </main>
  );
}

const ScriptureCard = memo(function ScriptureCard({
  item,
  studyMap,
  role,
  onSelect,
}: {
  item: ScriptureIndexEntry;
  studyMap: ReadonlyMap<string, PassageStudy>;
  role: "all" | ScriptureRole;
  onSelect: (ref: string) => void;
}) {
  const uniqueRoles = [...new Set(item.studies.map((st) => st.role))];
  const cardRole: ScriptureRole =
    role !== "all" ? role : (uniqueRoles[0] ?? "supporting");
  const roleLabel = role !== "all" ? role : uniqueRoles.join(" · ");
  return (
    <article className="ref-card scripture-card">
      <div className={`scripture-role-bar ${cardRole}`}>{roleLabel}</div>
      <div className="scripture-card-body">
        <div className="scripture-card-head">
          <h2>{item.ref}</h2>
          <span className="scripture-testament">{item.testament}</span>
        </div>
        {item.studies.map((st) => {
          const study = studyMap.get(st.studyId);
          if (!study) return null;
          return (
            <div className="scripture-study-entry" key={st.studyId}>
              <p className="scripture-note">{st.note}</p>
              <details className="passage-context">
                <summary>Interpretation &amp; related passages</summary>
                <p>
                  <strong>Historical question</strong> · {study.history}
                </p>
                <p>
                  <strong>Consider</strong> · {study.objection}
                </p>
                <div className="ref-links">
                  {studyScriptures[study.id]
                    .filter((p) => p.ref !== item.ref)
                    .map((p) => (
                      <button
                        type="button"
                        className="pill-btn"
                        key={p.ref}
                        onClick={() => onSelect(p.ref)}
                      >
                        {p.ref}
                      </button>
                    ))}
                </div>
              </details>
              <div className="ref-links">
                <Link className="ref-link-pill" href={`/studies/${study.id}/`}>
                  {study.title} · {study.discipline}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
});
