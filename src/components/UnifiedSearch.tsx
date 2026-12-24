"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
  "Rom 3:28",
  "Homoousios",
  '"real presence"',
];

let cachedIndex: SearchIndexPayload | null = null;
let inflightIndex: Promise<SearchIndexPayload> | null = null;

function loadSearchIndex(): Promise<SearchIndexPayload> {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (!inflightIndex) {
    inflightIndex = fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SearchIndexPayload>;
      })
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
  if (!tokens.length) return <>{text}</>;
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
  const router = useRouter();
  const { data: notebook } = useNotebook();
  const [draft, setDraft] = useState(initialQuery);
  const [index, setIndex] = useState<SearchIndexPayload | null>(cachedIndex);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [category, setCategory] = useState<SearchCategory>("all");
  const [tradition, setTradition] = useState("all");
  const [era, setEra] = useState<SearchEra>("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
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
  }, [open]);

  const parsed = useMemo(() => parseSearchQuery(draft), [draft]);
  const highlightTokens = useMemo(
    () => [...parsed.phrases, ...parsed.tokens],
    [parsed],
  );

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
        usedSynonyms: [],
        normalizedScripture: parsed.scriptureNormalized,
      };
    }
    return runIntelligentSearch(index, draft, {
      category,
      tradition,
      era,
      savedOnly,
      savedStudyIds,
      savedQuoteIds,
    });
  }, [
    index,
    draft,
    category,
    tradition,
    era,
    savedOnly,
    savedStudyIds,
    savedQuoteIds,
    parsed.scriptureNormalized,
  ]);

  const totalHits =
    results.studies.length +
    results.glossary.length +
    results.scriptures.length +
    results.quotations.length;

  function move(idx: number) {
    if (idx < 0) inputRef.current?.focus();
    else listRef.current?.querySelectorAll("button")[idx]?.focus();
  }

  function recordAndNavigate(href: string) {
    if (draft.trim()) setRecent(saveRecentSearch(draft));
    onOpenChange(false);
    router.push(href);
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
          Search studies, quotations, scripture, and glossary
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
              router.push(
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
            aria-label="Search studies, quotes, scripture, and glossary"
            placeholder='Search studies, quotes, authors, Scripture (e.g. Rom 3:28), or "exact phrase"…'
            value={draft}
            onChange={(e) => {
              setDraft(e.currentTarget.value);
              listRef.current?.scrollTo(0, 0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                move(0);
              }
            }}
          />
          <DialogClose aria-label="Close search">Esc</DialogClose>
        </form>

        <div
          className="search-filters"
          role="group"
          aria-label="Search filters"
        >
          <div className="search-cats">
            {(
              [
                ["all", "All"],
                ["studies", "Studies"],
                ["quotations", "Quotes"],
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
        </div>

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
            "Quick jump · Studies & Primary Quotations"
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
          ref={listRef}
          className="library-list search-results"
          aria-busy={loading}
        >
          {loading && <SearchResultsSkeleton category={category} />}
          {results.studies.length > 0 && (
            <>
              <div className="search-group-label">Doctrinal Studies</div>
              {results.studies.map((s) => (
                <button
                  type="button"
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
              ))}
            </>
          )}
          {results.glossary.length > 0 && (
            <>
              <div className="search-group-label">Glossary Terms</div>
              {results.glossary.map((g) => (
                <button
                  type="button"
                  key={`term-${g.id}`}
                  onClick={() => recordAndNavigate(g.url)}
                >
                  <span>
                    <strong>
                      <Highlight text={g.term} tokens={highlightTokens} />
                    </strong>{" "}
                    {g.original && <small>{g.original}</small>}
                    <span className="excerpt">
                      <Highlight text={g.definition} tokens={highlightTokens} />
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </>
          )}
          {results.scriptures.length > 0 && (
            <>
              <div className="search-group-label">Scripture Index</div>
              {results.scriptures.map((sc) => (
                <button
                  type="button"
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
              ))}
            </>
          )}
          {results.quotations.length > 0 && (
            <>
              <div className="search-group-label">Primary Quotations</div>
              {results.quotations.map((entry) => (
                <button
                  type="button"
                  key={`quote-${entry.id}`}
                  onClick={() =>
                    recordAndNavigate(
                      `/#doctrine=${entry.doctrine}&quote=${encodeURIComponent(entry.id)}`,
                    )
                  }
                >
                  <span>
                    <strong>
                      <Highlight text={entry.author} tokens={highlightTokens} />
                    </strong>{" "}
                    <small>
                      {entry.doctrineLabel} · {entry.tradition} · {entry.year}
                    </small>
                    <span className="excerpt">
                      <Highlight text={entry.quote} tokens={highlightTokens} />
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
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
                router.push(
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
