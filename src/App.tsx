"use client";

import { PrimaryNav } from "./components/PrimaryNav";
import { Link } from "./components/Link";
import { lazyComponent } from "./lib/lazy";
import { GuideLink, getStudy, type StudySummary } from "./components/GuideLink";
import { DoctrineIndex } from "./components/DoctrineIndex";
import { CardPattern } from "./components/CardPattern";
import { ReaderPrefs } from "./components/ReaderPrefs";
import { useNotebook } from "./lib/notebook";
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import {
  Bookmark,
  Search,
  X,
  Check,
  ArrowDownWideNarrow,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  ListFilter,
  Layers,
  GitBranch,
  AlignLeft,
  Copy,
  Library,
  User,
  Users,
} from "lucide-react";
import {
  traditions,
  divisions,
  doctrines,
  doctrineKeys,
  type Doctrine,
  type Tradition,
  type Topic,
} from "./content/outline";
import type { Entry, works } from "./catalog";
import { domId, traditionClass } from "./lib/source";
import { copyText, formatCitation, matchesQuery } from "./utils";
import { ThemeToggle } from "./components/ThemeToggle";
import { topicIcons } from "./lib/topicIcons";
import {
  buildUrlSearch,
  isMacPlatform,
  isUrlStateHash,
  readUrlState,
  tabNames,
  type Tab,
  type TimelineMode,
} from "./lib/urlState";

function LoadingView() {
  return (
    <p className="wrap method" role="status">
      Loading…
    </p>
  );
}

const StudyGuide = lazyComponent(
  () => import("./components/StudyGuide").then((m) => m.StudyGuide),
  { loading: LoadingView },
);
const DivisionGuide = lazyComponent(
  () => import("./components/StudyGuide").then((m) => m.DivisionGuide),
  { loading: LoadingView },
);
const UnifiedSearch = lazyComponent(
  () => import("./components/UnifiedSearch").then((m) => m.UnifiedSearch),
  { ssr: false },
);
const DoctrinePicker = lazyComponent(
  () => import("./components/LibraryDialog").then((m) => m.DoctrinePicker),
  { loading: LoadingView },
);
const QuoteModal = lazyComponent(
  () => import("./components/QuoteModal").then((m) => m.QuoteModal),
  { loading: LoadingView },
);
const CompareView = lazyComponent(
  () => import("./components/CompareView").then((m) => m.CompareView),
  { loading: LoadingView },
);
const SourcesView = lazyComponent(
  () => import("./components/SourcesView").then((m) => m.SourcesView),
  { loading: LoadingView },
);
const TraditionTree = lazyComponent(
  () => import("./components/TraditionTree").then((m) => m.TraditionTree),
  { loading: LoadingView },
);
const BranchTimelineFeed = lazyComponent(
  () =>
    import("./components/BranchTimelineFeed").then((m) => m.BranchTimelineFeed),
  { loading: LoadingView },
);
const QuoteCard = lazyComponent(
  () => import("./components/QuoteCard").then((m) => m.QuoteCard),
  { loading: LoadingView },
);

const SIDEBAR_LIMIT = 6;

const emptyEntries: Entry[] = [];

export function App({
  readings,
  studies,
  fields,
}: {
  readings: readonly Entry[];
  studies: readonly StudySummary[];
  fields: typeof import("./studies").fields;
}) {
  const [path, setPath] = useState("");
  const { division, area, study, timeline } = getStudy(path, studies);
  const [home, setHome] = useState(true);
  const [entries, setEntries] = useState<Entry[]>(emptyEntries);
  const [loadFailed, setLoadFailed] = useState(false);
  useEffect(() => {
    if (home || entries.length || loadFailed) return;
    import("./content/excerpts").then(
      (module) => setEntries(module.entries),
      () => setLoadFailed(true),
    );
  }, [home, entries, loadFailed]);
  const [doctrine, setDoctrine] = useState<Doctrine>("scripture");
  const current = doctrines[doctrine];
  const [allDoctrines, setAllDoctrines] = useState(false);
  const [tab, setTab] = useState<Tab>("Timeline");
  const [timelineMode, setTimelineMode] = useState<TimelineMode>("stream");
  const [active, setActive] = useState<readonly Tradition[]>(traditions);
  const [topic, setTopic] = useState<Topic>();
  const [author, setAuthor] = useState<string>();
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [showAllAuthors, setShowAllAuthors] = useState(false);
  const [topicPanelOpen, setTopicPanelOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [reverse, setReverse] = useState(false);
  const [filters, setFilters] = useState(false);
  const [detail, setDetail] = useState<Entry>();
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [mac, setMac] = useState(true);
  const { data: notebook, toggleQuote } = useNotebook();
  const saved = notebook.savedQuotes;

  const [overlay, setOverlay] = useState<"search" | "doctrines">();
  const [searchMounted, setSearchMounted] = useState(false);
  const openSearch = useCallback(() => {
    setSearchMounted(true);
    setOverlay("search");
  }, []);
  const highlightTimer = useRef<number | undefined>(undefined);
  const [hydrated, setHydrated] = useState(false);
  const lastHistoryKey = useRef("");
  const lastNavSignature = useRef("home");

  // Resolve library links against the catalog before writing history. A later
  // back/forward navigation must win if the import is still in flight.
  useLayoutEffect(() => {
    setMac(isMacPlatform());

    let revision = 0;
    const applyUrl = async () => {
      const currentRevision = ++revision;
      setLoadFailed(false);
      let next = readUrlState(undefined, emptyEntries);
      if (!next.home) {
        setHydrated(false);
        try {
          const module = await import("./content/excerpts");
          if (revision !== currentRevision) return;
          setEntries(module.entries);
          next = readUrlState(undefined, module.entries);
        } catch {
          if (revision === currentRevision) setLoadFailed(true);
          return;
        }
      }
      setHydrated(true);
      setOverlay(undefined);

      setHome(next.home);
      setPath(next.path);
      setFilters(false);
      setAllDoctrines(next.allDoctrines);
      setDoctrine(next.doctrine);
      setTab(next.tab);
      setTimelineMode(next.timelineMode);
      setActive(next.active);
      setTopic(next.topic);
      setAuthor(next.author);
      setShowAllTopics(false);
      setShowAllAuthors(false);
      setQuery(next.query);
      setReverse(next.reverse);
      setDetail(next.detail);
      lastHistoryKey.current = buildUrlSearch(next);
      lastNavSignature.current = next.home
        ? "home" + next.path
        : `${next.allDoctrines ? "all" : next.doctrine}|${next.tab}`;
    };

    applyUrl();

    window.addEventListener("popstate", applyUrl);
    window.addEventListener("hashchange", applyUrl);
    return () => {
      revision++;
      window.removeEventListener("popstate", applyUrl);
      window.removeEventListener("hashchange", applyUrl);
    };
  }, []);

  // Sync view & filter state to URL synchronously on commit without breaking hydration
  useLayoutEffect(() => {
    // The initial render is the static index. Wait for applyUrl before writing history.
    if (!hydrated) return;
    const nextSearch = buildUrlSearch({
      home,
      path,
      allDoctrines,
      doctrine,
      tab,
      timelineMode,
      active,
      topic,
      author,
      query,
      reverse,
      detail,
    });
    if (nextSearch === lastHistoryKey.current) return;

    const navSignature = home
      ? "home" + path
      : `${allDoctrines ? "all" : doctrine}|${tab}`;
    const shouldPush = navSignature !== lastNavSignature.current;
    lastHistoryKey.current = nextSearch;
    lastNavSignature.current = navSignature;

    const preservedHash = isUrlStateHash(window.location.hash)
      ? ""
      : window.location.hash;
    const nextUrl = window.location.pathname + nextSearch + preservedHash;
    try {
      if (shouldPush) {
        window.history.pushState(null, "", nextUrl);
      } else {
        window.history.replaceState(null, "", nextUrl);
      }
    } catch {
      // Ignore restricted history environments
    }
  }, [
    hydrated,
    home,
    path,
    allDoctrines,
    doctrine,
    tab,
    timelineMode,
    active,
    topic,
    author,
    query,
    reverse,
    detail,
  ]);

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      const dialogOpen = Boolean(
        document.querySelector('[role="dialog"], dialog[open]'),
      );
      if (dialogOpen) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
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
        openSearch();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [openSearch]);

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

  const save = useCallback(
    (id: string) => {
      toggleQuote(id);
    },
    [toggleQuote],
  );

  const savedSet = useMemo(() => new Set(saved), [saved]);
  const activeSet = useMemo(() => new Set(active), [active]);

  function reset() {
    setActive(traditions);
    setTopic(undefined);
    setAuthor(undefined);
    setQuery("");
  }

  function browse(next: string) {
    setPath(next);
    setHome(true);
    setTab("Timeline");
    setAllDoctrines(false);
    reset();
    setReverse(false);
    setTimelineMode("stream");
    if (next.split("/")[0] !== path.split("/")[0] || !home)
      window.scrollTo(0, 0);
  }
  function goHome() {
    setLoadFailed(false);
    setHydrated(true);
    browse("");
    setDoctrine("scripture");
    setFilters(false);
    setShowAllTopics(false);
    setShowAllAuthors(false);
    window.scrollTo(0, 0);
  }

  function navigate(t: Tab) {
    if (home && study && (t === "Timeline" || t === "Compare")) {
      browse(study.id + (t === "Timeline" ? "/history" : ""));
      window.scrollTo(0, 0);
      return;
    }
    if (home) {
      setHome(false);
      const scope = area;
      setAllDoctrines(t !== "Saved" && !scope);
      if (scope) setDoctrine(scope);
    }
    if (t === "Saved") {
      reset();
      setAllDoctrines(false);
      setShowAllTopics(false);
      setShowAllAuthors(false);
    } else if (tab === "Saved") {
      reset();
      setShowAllTopics(false);
      setShowAllAuthors(false);
    }
    setTab(t);
    setFilters(false);
    window.scrollTo(0, 0);
  }

  function selectDoctrine(key: Doctrine) {
    setHome(false);
    window.scrollTo(0, 0);
    setAllDoctrines(false);
    setDoctrine(key);
    setTopic(undefined);
    setAuthor(undefined);
    setFilters(false);
    setShowAllTopics(false);
    setShowAllAuthors(false);
    if (tab === "Saved") setTab("Timeline");
  }
  const heading = home
    ? (study?.title ??
      (area
        ? fields[area][0]
        : division
          ? divisions[division].title
          : "Systematic Theology"))
    : tab === "Saved"
      ? "Saved quotations"
      : allDoctrines
        ? "All doctrines"
        : current.title;
  useEffect(() => {
    document.title = "Theochron · " + heading;
  }, [heading]);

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
    const el = document.getElementById(domId(id));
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

  const collection = useMemo(
    () => entries.filter((e) => e.doctrine === doctrine),
    [entries, doctrine],
  );
  const topics: readonly Topic[] = allDoctrines
    ? [...new Set(entries.map((e) => e.topic))]
    : tab === "Saved"
      ? [
          ...new Set(
            entries
              .filter((e) => savedSet.has(e.id) || e.topic === topic)
              .map((e) => e.topic),
          ),
        ]
      : current.topics;
  const authors: readonly string[] = useMemo(() => {
    const pool = allDoctrines
      ? entries
      : tab === "Saved"
        ? entries.filter((e) => savedSet.has(e.id) || e.author === author)
        : collection;
    return [...new Set(pool.map((e) => e.author))].sort((a, b) =>
      a.localeCompare(b),
    );
  }, [entries, allDoctrines, tab, savedSet, author, collection]);

  const matches = useMemo(
    () => entries.filter((e) => matchesQuery(e, normalizedQuery)),
    [entries, normalizedQuery],
  );

  const base = useMemo(
    () =>
      matches.filter((e) =>
        tab === "Saved"
          ? savedSet.has(e.id)
          : allDoctrines || e.doctrine === doctrine,
      ),
    [matches, tab, savedSet, doctrine, allDoctrines],
  );
  const selected = useMemo(
    () => base.filter((e) => activeSet.has(e.tradition)),
    [base, activeSet],
  );

  const results = useMemo(
    () =>
      selected
        .filter(
          (e) =>
            (!topic || e.topic === topic) && (!author || e.author === author),
        )
        .sort((a, b) => (a.year - b.year) * (reverse ? -1 : 1)),
    [selected, topic, author, reverse],
  );

  const traditionCounts = useMemo(() => {
    const counts = new Map<Tradition, number>();
    for (const e of base) {
      if ((!topic || e.topic === topic) && (!author || e.author === author)) {
        counts.set(e.tradition, (counts.get(e.tradition) ?? 0) + 1);
      }
    }
    return counts;
  }, [base, topic, author]);

  const topicCounts = useMemo(() => {
    const counts = new Map<Topic, number>();
    for (const e of selected) {
      if (!author || e.author === author) {
        counts.set(e.topic, (counts.get(e.topic) ?? 0) + 1);
      }
    }
    return counts;
  }, [selected, author]);

  const authorCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of selected) {
      if (!topic || e.topic === topic) {
        counts.set(e.author, (counts.get(e.author) ?? 0) + 1);
      }
    }
    return counts;
  }, [selected, topic]);

  const allTopicsCount = useMemo(
    () =>
      author
        ? selected.filter((e) => e.author === author).length
        : selected.length,
    [selected, author],
  );
  const allAuthorsCount = useMemo(
    () =>
      topic
        ? selected.filter((e) => e.topic === topic).length
        : selected.length,
    [selected, topic],
  );

  const topicItems: readonly (Topic | undefined)[] = [undefined, ...topics];
  const topicGroups = useMemo(() => {
    if (topics.length <= 8) return [];
    const available = new Set(topics);
    return doctrineKeys
      .map((key) => ({
        key,
        label: fields[key][0],
        items: doctrines[key].topics.filter((t) => available.has(t)),
      }))
      .filter((g) => g.items.length > 0);
  }, [topics, fields]);
  const visibleTopics =
    showAllTopics || topicItems.length <= SIDEBAR_LIMIT
      ? topicItems
      : topic && !topicItems.slice(0, SIDEBAR_LIMIT).includes(topic)
        ? [...topicItems.slice(0, SIDEBAR_LIMIT), topic]
        : topicItems.slice(0, SIDEBAR_LIMIT);

  const authorItems: readonly (string | undefined)[] = [undefined, ...authors];
  const visibleAuthors =
    showAllAuthors || authorItems.length <= SIDEBAR_LIMIT
      ? authorItems
      : author && !authorItems.slice(0, SIDEBAR_LIMIT).includes(author)
        ? [...authorItems.slice(0, SIDEBAR_LIMIT), author]
        : authorItems.slice(0, SIDEBAR_LIMIT);

  const matchingIds = useMemo(
    () => new Set(results.map((e) => e.id)),
    [results],
  );

  const entriesByWork = useMemo(() => {
    const map = new Map<keyof typeof works, Entry[]>();
    for (const e of results) {
      const list = map.get(e.work) ?? [];
      list.push(e);
      map.set(e.work, list);
    }
    return map;
  }, [results]);

  const sources = useMemo(() => [...entriesByWork.keys()], [entriesByWork]);

  const count = tab === "Sources" ? sources.length : results.length;
  const hasFilters =
    Boolean(normalizedQuery) ||
    Boolean(topic) ||
    Boolean(author) ||
    active.length !== traditions.length;

  async function copyAllSaved() {
    const text = results.map((e) => formatCitation(e)).join("\n\n");
    const ok = await copyText(text);
    if (ok) setCopiedAll(true);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header>
        <div className="wrap top">
          <button type="button" className="brand" onClick={goHome}>
            <img src="/mark.svg" alt="" width="39" height="39" />
            Theochron
          </button>
          <PrimaryNav label="Primary views">
            <a
              href="./"
              aria-current={home && !study ? "page" : undefined}
              onClick={(e) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                )
                  return;
                e.preventDefault();
                goHome();
              }}
            >
              Doctrines
            </a>
            {tabNames.slice(0, 3).map((t) => {
              return (
                <button
                  type="button"
                  key={t}
                  aria-current={
                    (
                      home
                        ? study && (timeline ? "Timeline" : "Compare") === t
                        : tab === t
                    )
                      ? "page"
                      : undefined
                  }
                  onClick={() => navigate(t)}
                >
                  {t}
                </button>
              );
            })}
            <Link prefetch={false} href="/scripture/">
              Scripture
            </Link>
            <Link prefetch={false} href="/glossary/">
              Glossary
            </Link>
            <Link prefetch={false} href="/support/">
              Support
            </Link>
          </PrimaryNav>
          <div className="header-utils">
            <div className="search">
              <button
                type="button"
                className="search-trigger"
                aria-label={
                  query
                    ? `${query} — Search quotations`
                    : `Search ${mac ? "⌘ K" : "Ctrl K"} — quotations`
                }
                title={
                  mac ? "Search quotations (⌘K)" : "Search quotations (Ctrl+K)"
                }
                aria-haspopup="dialog"
                onClick={openSearch}
              >
                <Search aria-hidden="true" />
                <span>{query || "Search"}</span>
                {!query && <kbd>{mac ? " ⌘ K" : " Ctrl K"}</kbd>}
              </button>
              {query && (
                <button
                  type="button"
                  className="clear-search"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X aria-hidden="true" />
                </button>
              )}
            </div>
            <button
              type="button"
              className="saved"
              aria-label="Saved quotations"
              title="Saved quotations"
              aria-current={tab === "Saved" ? "page" : undefined}
              onClick={() => navigate("Saved")}
            >
              <Bookmark
                aria-hidden="true"
                fill={tab === "Saved" ? "currentColor" : "none"}
              />
              <span>Saved{saved.length ? " (" + saved.length + ")" : ""}</span>
              {saved.length > 0 && (
                <b className="saved-badge" aria-hidden="true">
                  {saved.length}
                </b>
              )}
            </button>
            <span className="header-divider" aria-hidden="true" />
            <ReaderPrefs />
            <ThemeToggle />
          </div>
        </div>
      </header>
      {home && (
        <div className="page-pattern-band" aria-hidden="true">
          <CardPattern className="volume-pattern page-pattern" tileSize={48} />
        </div>
      )}
      {loadFailed ? (
        <main id="main-content" className="wrap">
          <p role="alert">The collection could not be loaded.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Retry
          </button>
        </main>
      ) : !home && !entries.length ? (
        <LoadingView />
      ) : home && area ? (
        <StudyGuide
          area={area}
          studyId={study?.id}
          timeline={timeline}
          go={browse}
          library={selectDoctrine}
          onInspectEntry={setDetail}
        />
      ) : home && division ? (
        <DivisionGuide division={division} go={browse} />
      ) : home ? (
        <DoctrineIndex
          readings={readings}
          studies={studies}
          fields={fields}
          go={browse}
          onRead={(entry) => {
            reset();
            selectDoctrine(entry.doctrine);
            setDetail(entry);
          }}
        />
      ) : (
        <main id="main-content">
          <section
            className="hero"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--mouse-x",
                `${e.clientX - rect.left}px`,
              );
              e.currentTarget.style.setProperty(
                "--mouse-y",
                `${e.clientY - rect.top}px`,
              );
            }}
          >
            <CardPattern className="volume-pattern hero-pattern" />
            <div className="wrap">
              <div className="eyebrow">
                Systematic Theology <span />{" "}
                <strong className="hero-badge">
                  {allDoctrines
                    ? "Library"
                    : tab === "Saved"
                      ? "All doctrines"
                      : "Doctrine " +
                        String(doctrineKeys.indexOf(doctrine) + 1).padStart(
                          2,
                          "0",
                        )}
                </strong>
              </div>
              <h1>{heading}</h1>
              <p>
                {tab === "Saved"
                  ? "Your bookmarks from all doctrines, saved in this browser."
                  : allDoctrines
                    ? "Explore quotations from every doctrine across the Christian traditions."
                    : current.description}
              </p>
              <button
                type="button"
                className="browse-doctrines"
                aria-haspopup="dialog"
                onClick={() => setOverlay("doctrines")}
              >
                <Library aria-hidden="true" /> Browse doctrines{" "}
                <ChevronDown aria-hidden="true" />
              </button>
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
              Filters {topic ? `· ${topic}` : ""}
              {author ? ` · ${author}` : ""} · {active.length}{" "}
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
                const traditionCount = traditionCounts.get(t) ?? 0;
                const isSolo = active.length === 1 && active[0] === t;
                const isOn = activeSet.has(t);
                return (
                  <div className="trad-row" key={t}>
                    <button
                      type="button"
                      className={"trad " + traditionClass(t)}
                      aria-pressed={isOn}
                      onClick={() => toggleTradition(t)}
                    >
                      <span className="trad-check">
                        {isOn && <Check strokeWidth={3} />}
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
              {visibleTopics.map((t) => {
                const Icon = t ? topicIcons[t] : Layers;
                const topicCount = t
                  ? (topicCounts.get(t) ?? 0)
                  : allTopicsCount;
                return (
                  <button
                    type="button"
                    className="topic"
                    key={t ?? "all"}
                    aria-pressed={topic === t}
                    onClick={() => setTopic(t)}
                  >
                    <Icon />
                    <span className="filter-label">{t || "All Topics"}</span>
                    <small>{topicCount}</small>
                  </button>
                );
              })}
              {topicItems.length > SIDEBAR_LIMIT && (
                <button
                  type="button"
                  className="see-more"
                  aria-expanded={showAllTopics}
                  aria-label={
                    showAllTopics ? "See less topics" : "See more topics"
                  }
                  onClick={() => setShowAllTopics((prev) => !prev)}
                >
                  {showAllTopics ? "See Less" : "See More"}
                  {showAllTopics ? <ChevronUp /> : <ChevronDown />}
                </button>
              )}
              <hr />
              <div className="sidehead">Authors</div>
              {visibleAuthors.map((a) => {
                const Icon = a ? User : Users;
                const authorCount = a
                  ? (authorCounts.get(a) ?? 0)
                  : allAuthorsCount;
                return (
                  <button
                    type="button"
                    className="author-filter"
                    key={a ?? "all"}
                    title={a || "All Authors"}
                    aria-pressed={author === a}
                    onClick={() => setAuthor(author === a ? undefined : a)}
                  >
                    <Icon />
                    <span className="filter-label">{a || "All Authors"}</span>
                    <small>{authorCount}</small>
                  </button>
                );
              })}
              {authorItems.length > SIDEBAR_LIMIT && (
                <button
                  type="button"
                  className="see-more"
                  aria-expanded={showAllAuthors}
                  aria-label={
                    showAllAuthors ? "See less authors" : "See more authors"
                  }
                  onClick={() => setShowAllAuthors((prev) => !prev)}
                >
                  {showAllAuthors ? "See Less" : "See More"}
                  {showAllAuthors ? <ChevronUp /> : <ChevronDown />}
                </button>
              )}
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
                    onChange={(e) => setReverse(e.currentTarget.value === "1")}
                  >
                    <option value="0">Oldest first</option>
                    <option value="1">Newest first</option>
                  </select>
                </label>
              </div>

              {hasFilters && (
                <div
                  className="active-filters"
                  role="region"
                  aria-label="Active filters"
                >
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
                  {author && (
                    <button
                      type="button"
                      className="filter-chip"
                      onClick={() => setAuthor(undefined)}
                    >
                      Author: {author}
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

              {tab === "Timeline" && (!allDoctrines || matches.length > 0) && (
                <>
                  <div className="study-shortcuts">
                    <span className="study-shortcuts-label">
                      <GitBranch aria-hidden="true" />
                      Doctrinal timelines
                    </span>
                    {allDoctrines ? (
                      <div className="select-wrap">
                        <select
                          aria-label="Choose a doctrinal timeline"
                          value=""
                          onChange={(e) => browse(e.target.value + "/history")}
                        >
                          <option value="" disabled>
                            Choose a question…
                          </option>
                          {Object.entries(fields).map(([key, [name]]) => (
                            <optgroup key={key} label={name}>
                              {studies
                                .filter((s) => s.area === key)
                                .map((s) => (
                                  <option key={s.id} value={s.id}>
                                    {s.title}
                                  </option>
                                ))}
                            </optgroup>
                          ))}
                        </select>
                        <ChevronDown
                          className="select-chevron"
                          aria-hidden="true"
                        />
                      </div>
                    ) : (
                      studies
                        .filter((s) => s.area === doctrine)
                        .map((s) => (
                          <GuideLink
                            key={s.id}
                            go={browse}
                            path={s.id + "/history"}
                          >
                            {s.title}
                          </GuideLink>
                        ))
                    )}
                  </div>
                  <TraditionTree
                    key={allDoctrines ? "all" : doctrine}
                    entries={allDoctrines ? matches : collection}
                    matchingIds={matchingIds}
                    activeTraditions={active}
                    savedSet={savedSet}
                    onToggleTradition={toggleTradition}
                    onSelectEntry={setDetail}
                    onJumpToEntry={jumpToEntry}
                  />
                </>
              )}

              {tab === "Compare" &&
                (topics.length <= 8 ? (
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
                      All Topics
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
                ) : (
                  <div
                    className="topic-filter-bar"
                    role="region"
                    aria-label="Filter by topic"
                  >
                    <div className="topic-filter-row">
                      <span className="topic-filter-label">
                        <ListFilter aria-hidden="true" />
                        Topic
                      </span>
                      <div className="select-wrap topic-select-wrap">
                        <select
                          aria-label="Filter by topic"
                          value={topic ?? ""}
                          onChange={(e) =>
                            setTopic(
                              (e.currentTarget.value || undefined) as
                                Topic | undefined,
                            )
                          }
                        >
                          <option value="">
                            All topics ({allTopicsCount})
                          </option>
                          {topicGroups.map((group) => (
                            <optgroup key={group.key} label={group.label}>
                              {group.items.map((t) => (
                                <option key={t} value={t}>
                                  {t} ({topicCounts.get(t) ?? 0})
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        <ChevronDown
                          className="select-chevron"
                          aria-hidden="true"
                        />
                      </div>
                      {topic && (
                        <button
                          type="button"
                          className="topic-clear-btn"
                          onClick={() => setTopic(undefined)}
                        >
                          <X aria-hidden="true" />
                          Clear
                        </button>
                      )}
                      <button
                        type="button"
                        className="topic-browse-btn"
                        aria-expanded={topicPanelOpen}
                        onClick={() => setTopicPanelOpen((v) => !v)}
                      >
                        Browse by doctrine
                        {topicPanelOpen ? (
                          <ChevronUp aria-hidden="true" />
                        ) : (
                          <ChevronDown aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {topicPanelOpen && (
                      <div className="topic-groups-panel">
                        {topicGroups.map((group) => (
                          <div className="topic-group" key={group.key}>
                            <span className="topic-group-label">
                              {group.label}
                            </span>
                            <div className="topic-group-pills">
                              {group.items.map((t) => (
                                <button
                                  type="button"
                                  key={t}
                                  aria-pressed={topic === t}
                                  onClick={() => {
                                    setTopic(topic === t ? undefined : t);
                                    setTopicPanelOpen(false);
                                  }}
                                >
                                  {t}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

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
                      : "Try broadening your selected categories, topic, author, or search term."}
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
                <CompareView
                  activeSet={activeSet}
                  results={results}
                  allDoctrines={allDoctrines}
                  savedSet={savedSet}
                  highlightedId={highlightedId}
                  onToggleSave={save}
                  onOpen={setDetail}
                  onSelectTopic={toggleTopicFromCard}
                />
              ) : tab === "Sources" ? (
                <SourcesView sources={sources} entriesByWork={entriesByWork} />
              ) : tab === "Timeline" ? (
                <BranchTimelineFeed
                  showDoctrine={allDoctrines}
                  mode={timelineMode}
                  entries={results}
                  reverse={reverse}
                  savedSet={savedSet}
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
                      showDoctrine
                      saved={savedSet.has(e.id)}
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
      )}
      {overlay === "doctrines" && (
        <DoctrinePicker
          current={allDoctrines || tab === "Saved" ? undefined : doctrine}
          entries={matches.filter((e) => activeSet.has(e.tradition))}
          onSelect={(key) => {
            setOverlay(undefined);
            selectDoctrine(key);
          }}
          onSelectAll={() => {
            setOverlay(undefined);
            setHome(false);
            setAllDoctrines(true);
            setTopic(undefined);
            setAuthor(undefined);
            if (tab === "Saved") setTab("Timeline");
            window.scrollTo(0, 0);
          }}
          onDismiss={() => setOverlay(undefined)}
        />
      )}
      {searchMounted && (
        <UnifiedSearch
          open={overlay === "search"}
          onOpenChange={(open) => {
            if (!open) setOverlay(undefined);
          }}
          initialQuery={query}
          onApplyQuery={(value) => {
            setHome(false);
            setOverlay(undefined);
            setTopic(undefined);
            setAuthor(undefined);
            setActive(traditions);
            setFilters(false);
            setShowAllTopics(false);
            setShowAllAuthors(false);
            setAllDoctrines(true);
            if (tab === "Saved") setTab("Timeline");
            window.scrollTo(0, 0);
            setQuery(value);
            setDetail(undefined);
          }}
        />
      )}
      {detail && (
        <QuoteModal
          entry={detail}
          list={results}
          saved={savedSet.has(detail.id)}
          onClose={() => setDetail(undefined)}
          onSelect={setDetail}
          onToggleSave={save}
        />
      )}
    </>
  );
}
