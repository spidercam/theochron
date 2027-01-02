"use client";

import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  ArrowUpRight,
  Bookmark,
  ChevronDown,
  Clock,
  Search,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { CardPattern } from "./CardPattern";
import { useNotebook } from "../lib/notebook";
import {
  parseSearchQuery,
  runIntelligentSearch,
  type SearchCategory,
  type SearchEra,
  type SearchIndexPayload,
} from "../lib/search";

const RECENT_KEY = "theochron.recentSearches";
const TRADITION_OPTIONS = [
  "Early Church",
  "Lutheran",
  "Reformed",
  "Anglican",
  "Anabaptist",
  "Baptist",
  "Wesleyan",
  "Pentecostal",
  "Roman Catholic",
  "Eastern Orthodox",
] as const;

const SUGGESTED_QUERIES = [
  "Lord's Supper",
  "Sola Fide",
  "Filioque",
  "Romans 3:28",
  "Karl Barth",
  '"real presence"',
];

const QUICK_JUMP_LABELS: Record<SearchCategory, string> = {
  all: "Quick jump · Studies & Primary Quotations",
  studies: "Quick jump · Doctrinal Studies",
  quotations: "Quick jump · Primary Quotations",
  theologians: "Quick jump · Theologians & Councils",
  controversies: "Quick jump · Historical Controversies",
  glossary: "Quick jump · Glossary Terms",
  scripture: "Quick jump · Most-Cited Scripture Passages",
};

let cachedIndex: SearchIndexPayload | null = null;
let inflightIndex: Promise<SearchIndexPayload> | null = null;

async function fetchSearchIndex(): Promise<SearchIndexPayload> {
  if (typeof DecompressionStream === "function") {
    try {
      const response = await fetch("/search-index.json.gz");
      if (response.ok && response.body) {
        const stream = response.body.pipeThrough(
          new DecompressionStream("gzip"),
        );
        return await new Response(stream).json();
      }
    } catch {
      // Older exports and hosts that transform gzip can still serve plain JSON.
    }
  }
  const response = await fetch("/search-index.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

function loadSearchIndex(): Promise<SearchIndexPayload> {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (!inflightIndex) {
    inflightIndex = fetchSearchIndex()
      .then((data) => {
        cachedIndex = data;
        return data;
      })
      .catch((err) => {
        inflightIndex = null;
        throw err;
      });
  }
  return inflightIndex;
}

function readRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string").slice(0, 6)
      : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string): string[] {
  const clean = query.trim();
  if (!clean || typeof window === "undefined") return readRecentSearches();
  const next = [
    clean,
    ...readRecentSearches().filter(
      (q) => q.toLowerCase() !== clean.toLowerCase(),
    ),
  ].slice(0, 6);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // ignore storage failures for recent searches
  }
  return next;
}

function Highlight({ text, tokens }: { text: string; tokens: string[] }) {
  if (!tokens.length || !text) return <>{text}</>;
  const escaped = tokens
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return (
    <>
      {parts.map((part, idx) =>
        tokens.some((t) => part.toLowerCase() === t) ? (
          <mark key={idx}>{part}</mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

function SearchResultsSkeleton({ category }: { category: SearchCategory }) {
  return (
    <div
      className="search-skeleton"
      data-category={category}
      aria-hidden="true"
    >
      <div className="search-group-label">
        <span />
      </div>
      {[1, 2, 3, 4, 5, 6, 7, 8].map((row) => (
        <div className="search-skeleton-row" key={row}>
          <div>
            <span className="search-skeleton-title" />
            <span className="search-skeleton-meta" />
            <div className="excerpt" />
          </div>
          <span className="search-skeleton-icon" />
        </div>
      ))}
    </div>
  );
}

export function UnifiedSearch({
  open,
  onOpenChange,
  initialQuery = "",
  onApplyQuery,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialQuery?: string;
  onApplyQuery?: (query: string) => void;
}) {
  const { data: notebook } = useNotebook();
  const [draft, setDraft] = useState(initialQuery);
  const [index, setIndex] = useState<SearchIndexPayload | null>(cachedIndex);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [category, setCategory] = useState<SearchCategory>("all");
  const [tradition, setTradition] = useState("all");
  const [era, setEra] = useState<SearchEra>("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const [activeState, setActiveState] = useState<{
    key: string;
    index: number;
  }>({ key: "", index: -1 });

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const deferredDraft = useDeferredValue(draft);
  const activeKey = `${open ? 1 : 0}|${deferredDraft}|${category}|${tradition}|${era}|${savedOnly ? 1 : 0}`;
  const activeIndex = activeState.key === activeKey ? activeState.index : -1;
  const setActiveIndex = (index: number) =>
    setActiveState({ key: activeKey, index });

  useEffect(() => {
    if (!open) return;
    setDraft(initialQuery);
    setRecent(readRecentSearches());
    if (cachedIndex) {
      setIndex(cachedIndex);
      return;
    }
    let active = true;
    setLoadError(null);
    loadSearchIndex()
      .then((payload) => {
        if (active) setIndex(payload);
      })
      .catch(() => {
        if (active) setLoadError("Could not load the search index.");
      });
    return () => {
      active = false;
    };
  }, [open, initialQuery]);

  const parsed = useMemo(
    () => parseSearchQuery(deferredDraft),
    [deferredDraft],
  );
  const highlightTokens = useMemo(() => {
    const raw = [...parsed.phrases, ...parsed.tokens];
    if (parsed.scriptureNormalized) {
      const norm = parsed.scriptureNormalized.toLowerCase();
      raw.push(norm);
      const bookOnly = norm.replace(/\s+\d+(?::\d+(?:[-–]\d+)?)?$/, "").trim();
      if (bookOnly) raw.push(bookOnly);
    }
    return [...new Set(raw.filter(Boolean))].sort(
      (a, b) => b.length - a.length,
    );
  }, [parsed]);

  const savedStudyIds = useMemo(
    () => new Set(notebook.savedStudies),
    [notebook.savedStudies],
  );
  const savedQuoteIds = useMemo(
    () => new Set(notebook.savedQuotes),
    [notebook.savedQuotes],
  );

  const results = useMemo(() => {
    if (!index) {
      return {
        studies: [],
        glossary: [],
        scriptures: [],
        quotations: [],
        theologians: [],
        controversies: [],
        traditions: [],
        works: [],
        councils: [],
        curriculum: [],
        usedSynonyms: [],
        normalizedScripture: parsed.scriptureNormalized,
      };
    }
    return runIntelligentSearch(index, deferredDraft, {
      category,
      tradition,
      era,
      savedOnly,
      savedStudyIds,
      savedQuoteIds,
    });
  }, [
    index,
    deferredDraft,
    category,
    tradition,
    era,
    savedOnly,
    savedStudyIds,
    savedQuoteIds,
    parsed.scriptureNormalized,
  ]);

  const flatItems = useMemo(() => {
    const items: { id: string; href: string }[] = [];
    for (const s of results.studies)
      items.push({ id: `search-opt-study-${s.id}`, href: s.url });
    for (const t of results.theologians)
      items.push({ id: `search-opt-theologian-${t.slug}`, href: t.url });
    for (const c of results.controversies)
      items.push({ id: `search-opt-controversy-${c.id}`, href: c.url });
    for (const co of results.councils)
      items.push({ id: `search-opt-council-${co.id}`, href: co.url });
    for (const tr of results.traditions)
      items.push({ id: `search-opt-tradition-${tr.slug}`, href: tr.url });
    for (const w of results.works)
      items.push({ id: `search-opt-work-${w.slug}`, href: w.url });
    for (const cu of results.curriculum)
      items.push({ id: `search-opt-curriculum-${cu.id}`, href: cu.url });
    for (const g of results.glossary)
      items.push({ id: `search-opt-term-${g.id}`, href: g.url });
    for (const sc of results.scriptures)
      items.push({
        id: `search-opt-sc-${encodeURIComponent(sc.ref)}`,
        href: `/scripture/#q=${encodeURIComponent(sc.ref)}`,
      });
    for (const entry of results.quotations)
      items.push({
        id: `search-opt-quote-${entry.id}`,
        href: `/#doctrine=${entry.doctrine}&quote=${encodeURIComponent(entry.id)}`,
      });
    return items;
  }, [results]);

  const totalHits = flatItems.length;
  const activeId =
    activeIndex >= 0 && activeIndex < flatItems.length
      ? flatItems[activeIndex].id
      : undefined;

  function scrollOptionIntoView(nextIndex: number) {
    const nextItem = flatItems[nextIndex];
    if (!nextItem) return;
    document.getElementById(nextItem.id)?.scrollIntoView({ block: "nearest" });
  }

  function handleInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!flatItems.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(activeIndex + 1, flatItems.length - 1);
      setActiveIndex(next);
      scrollOptionIntoView(next);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = activeIndex <= 0 ? -1 : activeIndex - 1;
      setActiveIndex(next);
      if (next >= 0) scrollOptionIntoView(next);
    } else if (e.key === "Home" && activeIndex >= 0) {
      e.preventDefault();
      setActiveIndex(0);
      scrollOptionIntoView(0);
    } else if (e.key === "End" && activeIndex >= 0) {
      e.preventDefault();
      const last = flatItems.length - 1;
      setActiveIndex(last);
      scrollOptionIntoView(last);
    } else if (
      e.key === "Enter" &&
      activeIndex >= 0 &&
      flatItems[activeIndex]
    ) {
      e.preventDefault();
      recordAndNavigate(flatItems[activeIndex].href);
    }
  }

  function recordAndNavigate(href: string) {
    if (draft.trim()) setRecent(saveRecentSearch(draft));
    onOpenChange(false);
    window.location.assign(href);
  }

  const loading = !index && !loadError;
  const hasQuery =
    parsed.tokens.length > 0 ||
    parsed.phrases.length > 0 ||
    Boolean(parsed.scriptureNormalized);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop className="brand-accent">
        {open && <CardPattern className="position-pattern" radiant />}
      </DialogBackdrop>
      <DialogContent
        className="search-modal"
        initialFocus={() => inputRef.current}
      >
        <DialogTitle className="sr-only">
          Search studies, quotations, theologians, controversies, scripture, and
          glossary
        </DialogTitle>
        <form
          className="library-heading"
          onSubmit={(e) => {
            e.preventDefault();
            const q = draft.trim();
            if (q) setRecent(saveRecentSearch(q));
            onOpenChange(false);
            if (onApplyQuery) {
              onApplyQuery(q);
            } else {
              window.location.assign(
                q
                  ? `/?scope=all&q=${encodeURIComponent(q)}`
                  : "/?scope=all&tab=Timeline",
              );
            }
          }}
        >
          <Search aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={open}
            aria-controls="search-results-listbox"
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-label="Search studies, quotes, theologians, controversies, scripture, and glossary"
            placeholder='Search studies, authors, controversies, Scripture (e.g. Romans 3:28), or "phrase"…'
            value={draft}
            onChange={(e) => {
              setDraft(e.currentTarget.value);
              listRef.current?.scrollTo(0, 0);
            }}
            onKeyDown={handleInputKeyDown}
          />
          <DialogClose aria-label="Close search">Esc</DialogClose>
        </form>

        <fieldset className="search-filters" aria-label="Search filters">
          <div className="search-cats">
            {(
              [
                ["all", "All"],
                ["studies", "Studies"],
                ["quotations", "Quotes"],
                ["theologians", "People"],
                ["controversies", "Controversies"],
                ["glossary", "Glossary"],
                ["scripture", "Scripture"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className="search-cat-btn"
                aria-pressed={category === key}
                onClick={() => setCategory(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="search-selects">
            <div className="select-wrap">
              <select
                aria-label="Filter by tradition"
                value={tradition}
                onChange={(e) => setTradition(e.currentTarget.value)}
              >
                <option value="all">All traditions</option>
                {TRADITION_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </div>
            <div className="select-wrap">
              <select
                aria-label="Filter by historical era"
                value={era}
                onChange={(e) => setEra(e.currentTarget.value as SearchEra)}
              >
                <option value="all">All eras</option>
                <option value="early">Early Church (≤ 500)</option>
                <option value="medieval">Medieval (501–1500)</option>
                <option value="reformation">Reformation (1501–1700)</option>
                <option value="modern">Modern (1701+)</option>
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </div>
            <button
              type="button"
              className="search-saved-btn"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((v) => !v)}
            >
              <Bookmark
                aria-hidden="true"
                fill={savedOnly ? "currentColor" : "none"}
              />
              Saved
            </button>
          </div>
        </fieldset>

        <div className="search-summary" role="status">
          {loadError ? (
            loadError
          ) : !index ? (
            "Loading theological index…"
          ) : hasQuery ? (
            <>
              {totalHits} matches
              {results.normalizedScripture && (
                <span> · Scripture: {results.normalizedScripture}</span>
              )}
              {results.usedSynonyms.length > 0 && (
                <span>
                  {" "}
                  · Also matching: {results.usedSynonyms.slice(0, 3).join(", ")}
                </span>
              )}
            </>
          ) : savedOnly ? (
            `Showing ${totalHits} saved items from your notebook`
          ) : (
            QUICK_JUMP_LABELS[category]
          )}
        </div>

        {!hasQuery && (
          <div className="search-suggestions">
            {recent.length > 0 && (
              <div className="search-chip-row">
                <span className="search-chip-label">
                  <Clock aria-hidden="true" /> Recent
                </span>
                {recent.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="search-chip"
                    onClick={() => setDraft(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
            <div className="search-chip-row">
              <span className="search-chip-label">
                <Sparkles aria-hidden="true" /> Try
              </span>
              {SUGGESTED_QUERIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="search-chip"
                  onClick={() => setDraft(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          id="search-results-listbox"
          ref={listRef}
          role="listbox"
          aria-label="Search results"
          className="library-list search-results"
          aria-busy={loading}
        >
          {loading && <SearchResultsSkeleton category={category} />}
          {results.studies.length > 0 && (
            <>
              <div className="search-group-label">Doctrinal Studies</div>
              {results.studies.map((s) => {
                const optId = `search-opt-study-${s.id}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`study-${s.id}`}
                    onClick={() => recordAndNavigate(s.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={s.title} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>
                        {s.areaLabel} · {s.group}
                      </small>
                      <span className="excerpt">
                        <Highlight text={s.claim} tokens={highlightTokens} />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.theologians.length > 0 && (
            <>
              <div className="search-group-label">
                Theologians &amp; Councils
              </div>
              {results.theologians.map((t) => {
                const optId = `search-opt-theologian-${t.slug}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`theologian-${t.slug}`}
                    onClick={() => recordAndNavigate(t.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={t.name} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>
                        {t.tradition}
                        {t.yearRange
                          ? ` · ${t.yearRange} · ${t.excerptCount} excerpts`
                          : t.reading
                            ? ` · ${t.reading}`
                            : ""}
                      </small>
                      {t.bio && (
                        <span className="excerpt">
                          <Highlight text={t.bio} tokens={highlightTokens} />
                        </span>
                      )}
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.controversies.length > 0 && (
            <>
              <div className="search-group-label">Historical Controversies</div>
              {results.controversies.map((c) => {
                const optId = `search-opt-controversy-${c.id}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`controversy-${c.id}`}
                    onClick={() => recordAndNavigate(c.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={c.title} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>
                        {c.date} · {c.period}
                      </small>
                      <span className="excerpt">
                        <Highlight text={c.context} tokens={highlightTokens} />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.councils.length > 0 && (
            <>
              <div className="search-group-label">
                Landmark Councils &amp; Confessions
              </div>
              {results.councils.map((co) => {
                const optId = `search-opt-council-${co.id}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`council-${co.id}`}
                    onClick={() => recordAndNavigate(co.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={co.title} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>
                        {co.tradition} · {co.date}
                      </small>
                      <span className="excerpt">
                        <Highlight text={co.excerpt} tokens={highlightTokens} />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.traditions.length > 0 && (
            <>
              <div className="search-group-label">Christian Traditions</div>
              {results.traditions.map((tr) => {
                const optId = `search-opt-tradition-${tr.slug}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`tradition-${tr.slug}`}
                    onClick={() => recordAndNavigate(tr.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={tr.name} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>{tr.era}</small>
                      <span className="excerpt">
                        <Highlight text={tr.summary} tokens={highlightTokens} />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.works.length > 0 && (
            <>
              <div className="search-group-label">Primary Works</div>
              {results.works.map((w) => {
                const optId = `search-opt-work-${w.slug}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`work-${w.slug}`}
                    onClick={() => recordAndNavigate(w.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={w.title} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>
                        {w.author} · {w.tradition} · {w.year}
                      </small>
                      <span className="excerpt">
                        {w.excerptCount}{" "}
                        {w.excerptCount === 1 ? "excerpt" : "excerpts"} in
                        collection
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.curriculum.length > 0 && (
            <>
              <div className="search-group-label">
                Courses &amp; Biblical Story
              </div>
              {results.curriculum.map((cu) => {
                const optId = `search-opt-curriculum-${cu.id}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`curriculum-${cu.id}`}
                    onClick={() => recordAndNavigate(cu.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={cu.title} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>{cu.subtitle}</small>
                      <span className="excerpt">
                        <Highlight
                          text={cu.description}
                          tokens={highlightTokens}
                        />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.glossary.length > 0 && (
            <>
              <div className="search-group-label">Glossary Terms</div>
              {results.glossary.map((g) => {
                const optId = `search-opt-term-${g.id}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`term-${g.id}`}
                    onClick={() => recordAndNavigate(g.url)}
                  >
                    <span>
                      <strong>
                        <Highlight text={g.term} tokens={highlightTokens} />
                      </strong>{" "}
                      {g.original && <small>{g.original}</small>}
                      <span className="excerpt">
                        <Highlight
                          text={g.definition}
                          tokens={highlightTokens}
                        />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.scriptures.length > 0 && (
            <>
              <div className="search-group-label">Scripture Index</div>
              {results.scriptures.map((sc) => {
                const optId = `search-opt-sc-${encodeURIComponent(sc.ref)}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`sc-${sc.ref}`}
                    onClick={() =>
                      recordAndNavigate(
                        `/scripture/#q=${encodeURIComponent(sc.ref)}`,
                      )
                    }
                  >
                    <span>
                      <strong>
                        <Highlight text={sc.ref} tokens={highlightTokens} />
                      </strong>{" "}
                      <small>
                        {sc.studyIds.length}{" "}
                        {sc.studyIds.length === 1 ? "study" : "studies"}
                      </small>
                      <span className="excerpt">
                        <Highlight text={sc.notes} tokens={highlightTokens} />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {results.quotations.length > 0 && (
            <>
              <div className="search-group-label">Primary Quotations</div>
              {results.quotations.map((entry) => {
                const optId = `search-opt-quote-${entry.id}`;
                return (
                  <button
                    type="button"
                    id={optId}
                    role="option"
                    aria-selected={activeId === optId}
                    tabIndex={-1}
                    key={`quote-${entry.id}`}
                    onClick={() =>
                      recordAndNavigate(
                        `/#doctrine=${entry.doctrine}&quote=${encodeURIComponent(entry.id)}`,
                      )
                    }
                  >
                    <span>
                      <strong>
                        <Highlight
                          text={entry.author}
                          tokens={highlightTokens}
                        />
                      </strong>{" "}
                      <small>
                        {entry.doctrineLabel} · {entry.tradition} · {entry.year}
                      </small>
                      <span className="excerpt">
                        <Highlight
                          text={entry.quote}
                          tokens={highlightTokens}
                        />
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
          {index && totalHits === 0 && (
            <p>
              No matches found. Try broader terms, theological synonyms, or
              clear active filters.
            </p>
          )}
        </div>
        <div className="search-actions">
          <span>
            Supports synonyms, typo tolerance, Scripture refs, and &quot;exact
            phrases&quot;
          </span>
          <button
            type="button"
            onClick={() => {
              const q = draft.trim();
              if (q) setRecent(saveRecentSearch(q));
              onOpenChange(false);
              if (onApplyQuery) onApplyQuery(q);
              else
                window.location.assign(
                  q
                    ? `/?scope=all&q=${encodeURIComponent(q)}`
                    : "/?scope=all&tab=Timeline",
                );
            }}
          >
            {hasQuery ? "Filter library by results" : "Browse full library"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
