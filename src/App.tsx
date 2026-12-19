"use client";

import { PrimaryNav } from "./components/PrimaryNav";
import Link from "next/link";
import { getStudy, StudyGuide, GuideLink } from "./components/StudyGuide";
import { studies, fields } from "./studies";
import { DoctrineIndex } from "./components/DoctrineIndex";
import {
  DoctrinePicker,
  SearchDialog,
  matchesQuery,
} from "./components/LibraryDialog";
import { Tracery } from "./components/Tracery";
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
  Library,
  Triangle,
  Globe,
  Eye,
  Circle,
  Infinity as InfinityIcon,
  Sparkles,
  User,
  Users,
  Orbit,
  HandHeart,
} from "lucide-react";
import {
  entries,
  entriesById,
  works,
  canonicalWorkTitle,
  displayYear,
  domId,
  traditions,
  traditionMeta,
  traditionClass,
  doctrines,
  doctrineKeys,
  type Doctrine,
  type Entry,
  type Tradition,
  type Topic,
} from "./catalog";
import { copyText, formatCitation, slugify } from "./utils";
import { Badge } from "./components/Badge";
import { TraditionTree } from "./components/TraditionTree";
import { QuoteCard } from "./components/QuoteCard";
import { QuoteModal } from "./components/QuoteModal";
import { BranchTimelineFeed } from "./components/BranchTimelineFeed";
import { ThemeToggle } from "./components/ThemeToggle";

const tabNames = ["Timeline", "Compare", "Sources", "Saved"] as const;
type Tab = (typeof tabNames)[number];
type TimelineMode = "stream" | "branches";
const SIDEBAR_LIMIT = 6;

const traditionSet = new Set<string>(traditions);
const topicIcons = {
  Authority: Scale,
  Inspiration: Feather,
  Canon: BookMarked,
  Clarity: Sun,
  Sufficiency: ScrollText,
  Interpretation: Glasses,
  Tradition: Church,
  "Knowing God": Eye,
  Unity: Circle,
  Attributes: Sparkles,
  Simplicity: InfinityIcon,
  Trinity: Triangle,
  Creator: Globe,
  "Out of nothing": Sparkles,
  "Created order": Orbit,
  "Image of God": Users,
  Providence: HandHeart,
  "Body and soul": Users,
  Vocation: HandHeart,
  "The fall": GitBranch,
  Transgression: Scale,
  Incarnation: Users,
  Redemption: HandHeart,
  "Person of the Spirit": Triangle,
  "Work of the Spirit": Feather,
  Communion: Church,
  Headship: Users,
  Resurrection: Sun,
  Judgment: Scale,
  "Eternal life": InfinityIcon,
  Grace: HandHeart,
  Repentance: Eye,
  "Saving faith": BookMarked,
  "Holy angels": Sparkles,
  "Fallen angels": GitBranch,
  Conscience: Scale,
  "Just war": Scale,
  "Natural knowledge": Globe,
  "Theistic arguments": Eye,
} satisfies Record<Topic, typeof Layers>;

function isMacPlatform() {
  if (typeof navigator === "undefined") return true;
  return /mac|iphone|ipad|ipod/i.test(
    navigator.platform || navigator.userAgent,
  );
}

type UrlState = {
  home: boolean;
  path: string;
  allDoctrines: boolean;
  doctrine: Doctrine;
  tab: Tab;
  timelineMode: TimelineMode;
  active: readonly Tradition[];
  topic: Topic | undefined;
  author: string | undefined;
  query: string;
  reverse: boolean;
  detail: Entry | undefined;
};

function readUrlState(): UrlState {
  if (typeof window === "undefined") {
    return {
      home: true,
      path: "",
      allDoctrines: false,
      doctrine: "scripture",
      tab: "Timeline",
      timelineMode: "stream",
      active: traditions,
      topic: undefined,
      author: undefined,
      query: "",
      reverse: false,
      detail: undefined,
    };
  }
  const params = new URLSearchParams(window.location.search);

  const rawTab = params.get("tab");
  const tab: Tab =
    rawTab && tabNames.includes(rawTab as Tab) ? (rawTab as Tab) : "Timeline";

  const rawView = params.get("view");
  const timelineMode: TimelineMode =
    rawView === "branches" ? "branches" : "stream";

  let active: readonly Tradition[] = traditions;
  if (params.has("traditions")) {
    const raw = params.get("traditions") ?? "";
    if (raw === "none") {
      active = [];
    } else if (raw) {
      const parsed = Array.from(
        new Set(
          raw.split(",").filter((t): t is Tradition => traditionSet.has(t)),
        ),
      );
      if (parsed.length) active = parsed;
    }
  }

  const allDoctrines = tab !== "Saved" && params.get("scope") === "all";
  const detail = entriesById.get(params.get("quote") ?? "");
  const rawTopic = params.get("topic");
  const topicDoctrine = doctrineKeys.find((key) =>
    doctrines[key].topics.some((t) => t === rawTopic),
  );
  const requested = doctrineKeys.find((key) => key === params.get("doctrine"));
  const doctrine =
    tab === "Saved" || allDoctrines
      ? (requested ?? "scripture")
      : (detail?.doctrine ?? requested ?? topicDoctrine ?? "scripture");
  const topic =
    topicDoctrine &&
    (allDoctrines || tab === "Saved" || topicDoctrine === doctrine)
      ? (rawTopic as Topic)
      : undefined;
  const rawAuthor = params.get("author");
  const author =
    rawAuthor &&
    entries.some(
      (e) =>
        e.author === rawAuthor &&
        (allDoctrines || tab === "Saved" || e.doctrine === doctrine),
    )
      ? rawAuthor
      : undefined;
  const query = params.get("q") ?? "";
  const reverse = params.get("sort") === "newest";

  const home = ![
    "doctrine",
    "tab",
    "quote",
    "view",
    "traditions",
    "scope",
    "topic",
    "author",
    "q",
    "sort",
  ].some((key) => params.has(key));
  return {
    home,
    path: home ? (params.get("study") ?? "") : "",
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
  };
}

function buildUrlSearch(state: UrlState): string {
  const params = new URLSearchParams();
  if (state.home) return state.path ? "?study=" + state.path : "";
  if (state.allDoctrines) params.set("scope", "all");
  if (!state.allDoctrines && state.tab !== "Saved")
    params.set("doctrine", state.doctrine);
  if (state.tab !== "Timeline") params.set("tab", state.tab);
  if (state.tab === "Timeline" && state.timelineMode === "branches") {
    params.set("view", "branches");
  }
  if (state.active.length !== traditions.length) {
    params.set(
      "traditions",
      state.active.length ? state.active.join(",") : "none",
    );
  }
  if (state.topic) params.set("topic", state.topic);
  if (state.author) params.set("author", state.author);
  const trimmed = state.query.trim();
  if (trimmed) params.set("q", trimmed);
  if (state.reverse) params.set("sort", "newest");
  if (state.detail) params.set("quote", state.detail.id);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function App() {
  const [path, setPath] = useState("");
  const { area, study, timeline } = getStudy(path);
  const [home, setHome] = useState(true);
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
  const highlightTimer = useRef<number | undefined>(undefined);
  const [hydrated, setHydrated] = useState(false);
  const lastHistoryKey = useRef("");
  const lastNavSignature = useRef("home");

  // Hydrate client-only state (platform, URL params) synchronously on mount
  useLayoutEffect(() => {
    setMac(isMacPlatform());

    const applyUrl = () => {
      setOverlay(undefined);
      const next = readUrlState();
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
    setHydrated(true);

    window.addEventListener("popstate", applyUrl);
    return () => window.removeEventListener("popstate", applyUrl);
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

    const nextUrl =
      window.location.pathname + nextSearch + window.location.hash;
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
      const dialogOpen = Boolean(document.querySelector("dialog[open]"));
      if (dialogOpen) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlay("search");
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
        setOverlay("search");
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
    ? (study?.title ?? (area ? fields[area][0] : "Systematic Theology"))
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
    [doctrine],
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
  }, [allDoctrines, tab, savedSet, author, collection]);

  const matches = useMemo(
    () => entries.filter((e) => matchesQuery(e, normalizedQuery)),
    [normalizedQuery],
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
            <Link href="/scripture/">Scripture</Link>
            <Link href="/glossary/">Glossary</Link>
            <Link href="/support/">Support</Link>
          </PrimaryNav>
          <div className="header-utils">
            <div className="search">
              <button
                type="button"
                className="search-trigger"
                aria-label="Search quotations"
                aria-haspopup="dialog"
                onClick={() => setOverlay("search")}
              >
                <Search aria-hidden="true" />
                <span>{query || "Search"}</span>
                {!query && <kbd>{mac ? "⌘ K" : "Ctrl K"}</kbd>}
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
            <ReaderPrefs />
            <button
              type="button"
              className="saved"
              aria-label="Saved quotations"
              aria-current={tab === "Saved" ? "page" : undefined}
              onClick={() => navigate("Saved")}
            >
              <Bookmark
                aria-hidden="true"
                fill={tab === "Saved" ? "currentColor" : "none"}
              />
              <span>Saved{saved.length ? " (" + saved.length + ")" : ""}</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      {home && area ? (
        <StudyGuide
          area={area}
          study={study}
          timeline={timeline}
          go={browse}
          library={selectDoctrine}
          onInspectEntry={setDetail}
        />
      ) : home ? (
        <DoctrineIndex
          go={browse}
          onRead={(entry) => {
            reset();
            selectDoctrine(entry.doctrine);
            setDetail(entry);
          }}
        />
      ) : (
        <main id="main-content">
          <section className="hero">
            <div className="wrap">
              <Tracery />
              <div className="eyebrow">
                Systematic Theology <span />{" "}
                {allDoctrines
                  ? "Library"
                  : tab === "Saved"
                    ? "All doctrines"
                    : "Doctrine " +
                      String(doctrineKeys.indexOf(doctrine) + 1).padStart(
                        2,
                        "0",
                      )}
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
                    <GitBranch />
                    Doctrinal timelines
                    {allDoctrines ? (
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
                <div className="compare">
                  {traditions
                    .filter((t) => activeSet.has(t))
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
                                showDoctrine={allDoctrines}
                                compact
                                saved={savedSet.has(e.id)}
                                highlighted={highlightedId === e.id}
                                onToggleSave={save}
                                onOpen={setDetail}
                                onSelectTopic={toggleTopicFromCard}
                              />
                            ))
                          ) : (
                            <p className="compare-empty">
                              No matching excerpts.
                            </p>
                          )}
                        </section>
                      );
                    })}
                </div>
              ) : tab === "Sources" ? (
                <div className="sources-list">
                  {sources.map((key) => {
                    const w = works[key];
                    const workEntries = entriesByWork.get(key) ?? [];
                    const workTopics = [
                      ...new Set(workEntries.map((e) => e.topic)),
                    ];
                    const workSlug = slugify(
                      `${canonicalWorkTitle(w.title)}-${w.tradition}`,
                    );
                    return (
                      <Link
                        key={key}
                        className={"source " + traditionClass(w.tradition)}
                        href={`/sources/${workSlug}/`}
                      >
                        <div className="source-top">
                          <Badge name={w.tradition} />
                          <span className="source-count">
                            {workEntries.length}{" "}
                            {workEntries.length === 1 ? "excerpt" : "excerpts"}
                          </span>
                        </div>
                        <h3>
                          {w.title} <ArrowUpRight aria-hidden="true" />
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
                      </Link>
                    );
                  })}
                </div>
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
      {overlay === "search" && (
        <SearchDialog
          query={query}
          entries={[...entries].sort(
            (a, b) => (a.year - b.year) * (reverse ? -1 : 1),
          )}
          onSelectStudy={(s) => {
            setOverlay(undefined);
            browse(s.id);
          }}
          onApply={(value, entry) => {
            setHome(false);
            setOverlay(undefined);
            setTopic(undefined);
            setAuthor(undefined);
            setActive(traditions);
            setFilters(false);
            setShowAllTopics(false);
            setShowAllAuthors(false);
            setAllDoctrines(!entry);
            if (entry) setDoctrine(entry.doctrine);
            if (tab === "Saved" || entry) setTab("Timeline");
            window.scrollTo(0, 0);
            setQuery(entry ? "" : value);
            setDetail(entry);
          }}
          onDismiss={() => setOverlay(undefined)}
        />
      )}
      <QuoteModal
        entry={detail}
        list={results}
        saved={detail ? savedSet.has(detail.id) : false}
        onClose={() => setDetail(undefined)}
        onSelect={setDetail}
        onToggleSave={save}
      />
    </>
  );
}
