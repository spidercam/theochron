import { Tracery } from "./components/Tracery";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Bookmark,
  Search,
  Columns2,
  LibraryBig,
  History,
  X,
  Check,
  ArrowDownWideNarrow,
  ChevronDown,
  SlidersHorizontal,
  ListFilter,
  ArrowUpRight,
  Layers,
  ScrollText,
  Feather,
  Sun,
  Scale,
  BookMarked,
  Glasses,
  Church,
  GitBranch,
  AlignLeft,
  Copy,
} from "lucide-react";
import {
  entries,
  works,
  displayYear,
  sourceLink,
  traditions,
  traditionMeta,
  traditionClass,
  topics,
  type Entry,
  type Tradition,
  type Topic,
} from "./catalog";
import { Badge } from "./components/Badge";
import { TraditionTree } from "./components/TraditionTree";
import { QuoteCard } from "./components/QuoteCard";
import { QuoteModal } from "./components/QuoteModal";
import { BranchTimelineFeed } from "./components/BranchTimelineFeed";

const tabs = {
  Timeline: History,
  Compare: Columns2,
  Sources: LibraryBig,
  Saved: Bookmark,
};
type Tab = keyof typeof tabs;
type TimelineMode = "stream" | "branches";

const topicIcons = [
  Scale,
  Feather,
  BookMarked,
  Sun,
  ScrollText,
  Glasses,
  Church,
];

function isMacPlatform() {
  if (typeof navigator === "undefined") return true;
  return /mac|iphone|ipad|ipod/i.test(
    navigator.platform || navigator.userAgent,
  );
}

export function App() {
  const [tab, setTab] = useState<Tab>("Timeline");
  const [timelineMode, setTimelineMode] = useState<TimelineMode>("stream");
  const [active, setActive] = useState<readonly Tradition[]>(traditions);
  const [topic, setTopic] = useState<Topic>();
  const [query, setQuery] = useState("");
  const [reverse, setReverse] = useState(false);
  const [filters, setFilters] = useState(false);
  const [detail, setDetail] = useState<Entry>();
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const parsed = JSON.parse(
        localStorage.getItem("theochron.saved") || "[]",
      );
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const search = useRef<HTMLInputElement>(null);
  const highlightTimer = useRef<number | undefined>(undefined);
  const mac = useMemo(() => isMacPlatform(), []);

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      const dialogOpen = Boolean(document.querySelector("dialog[open]"));
      if (dialogOpen) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search.current?.focus();
        search.current?.select();
        return;
      }
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLSelectElement)
      ) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    if (!copiedAll) return;
    const t = window.setTimeout(() => setCopiedAll(false), 2200);
    return () => window.clearTimeout(t);
  }, [copiedAll]);

  useEffect(() => {
    return () => {
      if (highlightTimer.current) window.clearTimeout(highlightTimer.current);
    };
  }, []);

  const save = useCallback((id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        localStorage.setItem("theochron.saved", JSON.stringify(next));
      } catch {
        alert("Bookmarks are available only until you reload this page.");
      }
      return next;
    });
  }, []);

  function reset() {
    setActive(traditions);
    setTopic(undefined);
    setQuery("");
  }

  function navigate(t: Tab) {
    if (tab === "Saved" || t === "Saved") reset();
    setTab(t);
    setFilters(false);
    window.scrollTo(0, 0);
  }

  function toggleTradition(t: Tradition) {
    setActive((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  }

  function soloTradition(t: Tradition) {
    setActive((prev) =>
      prev.length === 1 && prev[0] === t ? traditions : [t],
    );
  }

  function toggleTopicFromCard(t: Topic) {
    setTopic((prev) => (prev === t ? undefined : t));
  }

  function jumpToEntry(id: string) {
    const el = document.getElementById("quote-" + id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlightedId(id);
    if (highlightTimer.current) window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(
      () => setHighlightedId(null),
      2000,
    );
  }

  const normalizedQuery = query.trim().toLowerCase();

  const base = useMemo(
    () =>
      entries.filter(
        (e) =>
          (tab !== "Saved" || saved.includes(e.id)) &&
          (!normalizedQuery ||
            [
              e.author,
              e.quote,
              e.title,
              e.section,
              e.topic,
              e.tradition,
              e.year,
              e.context ?? "",
            ]
              .join(" ")
              .toLowerCase()
              .includes(normalizedQuery)),
      ),
    [tab, saved, normalizedQuery],
  );

  const selected = useMemo(
    () => base.filter((e) => active.includes(e.tradition)),
    [base, active],
  );

  const results = useMemo(
    () =>
      selected
        .filter((e) => !topic || e.topic === topic)
        .sort((a, b) => (a.year - b.year) * (reverse ? -1 : 1)),
    [selected, topic, reverse],
  );

  const matchingIds = useMemo(
    () => new Set(results.map((e) => e.id)),
    [results],
  );

  const sources = useMemo(
    () => [...new Set(results.map((e) => e.work))],
    [results],
  );

  const count = tab === "Sources" ? sources.length : results.length;
  const hasFilters =
    Boolean(normalizedQuery) ||
    Boolean(topic) ||
    active.length !== traditions.length;

  async function copyAllSaved() {
    const text = results
      .map(
        (e) =>
          `“${e.quote}” — ${e.author}, ${e.title}, ${e.section} (${displayYear(e)}). ${sourceLink(e)}`,
      )
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      setCopiedAll(true);
    }
  }

  return (
    <>
      <header>
        <div className="wrap top">
          <button
            type="button"
            className="brand"
            onClick={() => navigate("Timeline")}
          >
            Theochron
          </button>
          <nav aria-label="Primary views">
            {(Object.keys(tabs) as Tab[]).slice(0, 3).map((t) => {
              const Icon = tabs[t];
              return (
                <button
                  type="button"
                  key={t}
                  aria-current={tab === t ? "true" : undefined}
                  onClick={() => navigate(t)}
                >
                  <Icon />
                  {t}
                </button>
              );
            })}
          </nav>
          <label className="search">
            <Search />
            <input
              ref={search}
              type="search"
              aria-label="Search quotations"
              placeholder="Search quotes, authors…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  if (query) {
                    setQuery("");
                  } else {
                    search.current?.blur();
                  }
                }
              }}
            />
            {query ? (
              <button
                type="button"
                className="clear-search"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  search.current?.focus();
                }}
              >
                <X />
              </button>
            ) : (
              <kbd>{mac ? "⌘ K" : "Ctrl K"}</kbd>
            )}
          </label>
          <button
            type="button"
            className="saved"
            aria-label="Saved quotations"
            aria-current={tab === "Saved" ? "true" : undefined}
            onClick={() => navigate("Saved")}
          >
            <Bookmark fill={tab === "Saved" ? "currentColor" : "none"} />
            <span>Saved{saved.length ? " (" + saved.length + ")" : ""}</span>
          </button>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="wrap">
            <Tracery />
            <div className="eyebrow">
              Systematic Theology <span /> Doctrine 01
            </div>
            <h1>Scripture</h1>
            <p>
              Explore how five Christian traditions understand Scripture through
              the words of the Church Fathers, reformers, and confessions.
            </p>
          </div>
        </section>
        <div className="wrap layout">
          <button
            type="button"
            className="mobile"
            onClick={() => setFilters(!filters)}
            aria-expanded={filters}
          >
            <SlidersHorizontal />
            Filters {topic ? `· ${topic}` : ""} · {active.length}{" "}
            {active.length === 1 ? "category" : "categories"}
            <ChevronDown />
          </button>
          <aside className={filters ? "show" : ""}>
            <div className="sidehead">
              Categories
              <button
                type="button"
                onClick={() =>
                  setActive(
                    active.length === traditions.length ? [] : traditions,
                  )
                }
              >
                {active.length === traditions.length
                  ? "Clear all"
                  : "Select all"}
              </button>
            </div>
            {traditions.map((t) => {
              const traditionCount = base.filter(
                (e) => e.tradition === t && (!topic || e.topic === topic),
              ).length;
              const isSolo = active.length === 1 && active[0] === t;
              return (
                <div className="trad-row" key={t}>
                  <button
                    type="button"
                    className={"trad " + traditionClass(t)}
                    aria-pressed={active.includes(t)}
                    onClick={() => toggleTradition(t)}
                  >
                    <span className="trad-check">
                      {active.includes(t) && <Check strokeWidth={3} />}
                    </span>
                    <span className="trad-name">{t}</span>
                    <small>{traditionCount}</small>
                  </button>
                  <button
                    type="button"
                    className="only-btn"
                    aria-label={
                      isSolo ? `Show all categories` : `Show only ${t}`
                    }
                    onClick={() => soloTradition(t)}
                  >
                    {isSolo ? "All" : "Only"}
                  </button>
                </div>
              );
            })}
            <hr />
            <div className="sidehead">Topics</div>
            {[undefined, ...topics].map((t, i) => {
              const Icon = i ? topicIcons[i - 1] : Layers;
              return (
                <button
                  type="button"
                  className="topic"
                  key={t ?? "all"}
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                >
                  <Icon />
                  {t || "All topics"}
                  <small>
                    {selected.filter((e) => !t || e.topic === t).length}
                  </small>
                </button>
              );
            })}
          </aside>
          <section className="feed">
            <div className="toolbar">
              <h2>{tab}</h2>
              <span className="count-pill" aria-live="polite">
                {count} {tab === "Sources" ? "source" : "quote"}
                {count === 1 ? "" : "s"}
              </span>
              {tab === "Timeline" && (
                <div
                  className="view-switch"
                  role="group"
                  aria-label="Timeline layout"
                >
                  <button
                    type="button"
                    aria-pressed={timelineMode === "stream"}
                    onClick={() => setTimelineMode("stream")}
                  >
                    <AlignLeft />
                    <span>Stream</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={timelineMode === "branches"}
                    onClick={() => setTimelineMode("branches")}
                  >
                    <GitBranch />
                    <span>Branches</span>
                  </button>
                </div>
              )}
              {tab === "Saved" && results.length > 0 && (
                <button
                  type="button"
                  className="copy-all"
                  onClick={copyAllSaved}
                >
                  {copiedAll ? <Check /> : <Copy />}
                  {copiedAll ? "Copied all" : "Copy all"}
                </button>
              )}
              <label className="sort">
                <ArrowDownWideNarrow />
                {reverse ? "Newest first" : "Oldest first"}
                <ChevronDown />
                <select
                  aria-label="Sort by date"
                  value={Number(reverse)}
                  onChange={(e) => setReverse(e.target.value === "1")}
                >
                  <option value="0">Oldest first</option>
                  <option value="1">Newest first</option>
                </select>
              </label>
            </div>

            {hasFilters && (
              <div className="active-filters" aria-label="Active filters">
                {active.length !== traditions.length && (
                  <button
                    type="button"
                    className="filter-chip"
                    onClick={() => setActive(traditions)}
                  >
                    Categories: {active.length}/{traditions.length}
                    <X />
                  </button>
                )}
                {topic && (
                  <button
                    type="button"
                    className="filter-chip"
                    onClick={() => setTopic(undefined)}
                  >
                    Topic: {topic}
                    <X />
                  </button>
                )}
                {normalizedQuery && (
                  <button
                    type="button"
                    className="filter-chip"
                    onClick={() => setQuery("")}
                  >
                    “{query.trim()}”
                    <X />
                  </button>
                )}
                <button type="button" className="reset-link" onClick={reset}>
                  Reset all
                </button>
              </div>
            )}

            {tab === "Timeline" && (
              <TraditionTree
                matchingIds={matchingIds}
                activeTraditions={active}
                savedIds={saved}
                onToggleTradition={toggleTradition}
                onSelectEntry={setDetail}
                onJumpToEntry={jumpToEntry}
              />
            )}

            {tab === "Compare" && (
              <div
                className="topic-strip"
                role="group"
                aria-label="Filter by topic"
              >
                <button
                  type="button"
                  aria-pressed={!topic}
                  onClick={() => setTopic(undefined)}
                >
                  All topics
                </button>
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t}
                    aria-pressed={topic === t}
                    onClick={() => setTopic(topic === t ? undefined : t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            {!count ? (
              <div className="empty">
                <ListFilter />
                <h3>
                  {tab === "Saved" && !saved.length
                    ? "No saved quotations yet"
                    : "No matching quotations"}
                </h3>
                <p>
                  {tab === "Saved" && !saved.length
                    ? "Bookmark excerpts from the timeline to build a reading list."
                    : "Try broadening your selected categories, topic, or search term."}
                </p>
                {tab === "Saved" && !saved.length ? (
                  <button type="button" onClick={() => navigate("Timeline")}>
                    Browse the timeline
                  </button>
                ) : (
                  <button type="button" onClick={reset}>
                    Reset filters and search
                  </button>
                )}
              </div>
            ) : tab === "Compare" ? (
              <div className="compare">
                {traditions
                  .filter((t) => active.includes(t))
                  .map((t) => {
                    const list = results.filter((e) => e.tradition === t);
                    return (
                      <section key={t}>
                        <div className="compare-head">
                          <Badge name={t} />
                          <span className="compare-meta">
                            {traditionMeta[t].span}
                          </span>
                        </div>
                        {list.length ? (
                          list.map((e) => (
                            <QuoteCard
                              key={e.id}
                              entry={e}
                              compact
                              saved={saved.includes(e.id)}
                              highlighted={highlightedId === e.id}
                              onToggleSave={save}
                              onOpen={setDetail}
                              onSelectTopic={toggleTopicFromCard}
                            />
                          ))
                        ) : (
                          <p className="compare-empty">No matching excerpts.</p>
                        )}
                      </section>
                    );
                  })}
              </div>
            ) : tab === "Sources" ? (
              <div className="sources-list">
                {sources.map((key) => {
                  const w = works[key];
                  const workEntries = results.filter((e) => e.work === key);
                  const workTopics = [
                    ...new Set(workEntries.map((e) => e.topic)),
                  ];
                  return (
                    <a
                      key={key}
                      className={"source " + traditionClass(w.tradition)}
                      href={w.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <div className="source-top">
                        <Badge name={w.tradition} />
                        <span className="source-count">
                          {workEntries.length}{" "}
                          {workEntries.length === 1 ? "excerpt" : "excerpts"}
                        </span>
                      </div>
                      <h3>
                        {w.title} <ArrowUpRight />
                      </h3>
                      <div className="source-byline">
                        {w.author} · {displayYear(w)}
                      </div>
                      {"context" in w && w.context && (
                        <p className="source-context">{w.context}</p>
                      )}
                      <div className="source-topics">
                        {workTopics.map((wt) => (
                          <span key={wt} className="tag">
                            {wt}
                          </span>
                        ))}
                      </div>
                    </a>
                  );
                })}
              </div>
            ) : tab === "Timeline" ? (
              <BranchTimelineFeed
                mode={timelineMode}
                entries={results}
                reverse={reverse}
                savedIds={saved}
                highlightedId={highlightedId}
                onToggleSave={save}
                onOpen={setDetail}
                onSelectTopic={toggleTopicFromCard}
              />
            ) : (
              <div className="timeline">
                {results.map((e) => (
                  <QuoteCard
                    key={e.id}
                    entry={e}
                    saved={saved.includes(e.id)}
                    highlighted={highlightedId === e.id}
                    onToggleSave={save}
                    onOpen={setDetail}
                    onSelectTopic={toggleTopicFromCard}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <QuoteModal
        entry={detail}
        list={results}
        saved={detail ? saved.includes(detail.id) : false}
        onClose={() => setDetail(undefined)}
        onSelect={setDetail}
        onToggleSave={save}
      />
    </>
  );
}
