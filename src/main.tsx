import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen,
  Bookmark,
  Search,
  Columns2,
  LibraryBig,
  History,
  X,
  Check,
  ArrowDownWideNarrow,
  ChevronDown,
  ExternalLink,
  SlidersHorizontal,
  ListFilter,
  Landmark,
  ArrowUpRight,
  Copy,
  Layers,
  ScrollText,
  Feather,
  Sun,
  Scale,
  BookMarked,
  Glasses,
  Church,
} from "lucide-react";
import {
  entries,
  works,
  traditions,
  topics,
  type Entry,
  type Tradition,
  type Topic,
} from "./catalog";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "./style.css";

const tabs = {
  Timeline: History,
  Compare: Columns2,
  Sources: LibraryBig,
  Saved: Bookmark,
};
type Tab = keyof typeof tabs;
const topicIcons = [
  Scale,
  Feather,
  BookMarked,
  Sun,
  ScrollText,
  Glasses,
  Church,
];
const color = (name: Tradition) => "t" + traditions.indexOf(name);
function Badge({ name }: { name: Tradition }) {
  return (
    <span className={"badge " + color(name)}>
      <i />
      {name}
    </span>
  );
}
function App() {
  const [tab, setTab] = useState<Tab>("Timeline");
  const [active, setActive] = useState<readonly Tradition[]>(traditions);
  const [topic, setTopic] = useState<Topic>();
  const [query, setQuery] = useState("");
  const [reverse, setReverse] = useState(false);
  const [filters, setFilters] = useState(false);
  const [detail, setDetail] = useState<Entry>();
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("theochron.saved") || "[]");
    } catch {
      return [];
    }
  });
  const search = useRef<HTMLInputElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        !modal.current?.open
      ) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    if (detail) {
      setCopied(false);
      modal.current?.showModal();
    }
  }, [detail]);
  function save(id: string) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem("theochron.saved", JSON.stringify(next));
    } catch {
      alert("Bookmarks are available only until you reload this page.");
    }
  }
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
  const base = entries.filter(
    (e) =>
      (tab !== "Saved" || saved.includes(e.id)) &&
      [e.author, e.quote, e.title, e.topic, e.tradition, e.year]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const selected = base.filter((e) => active.includes(e.tradition));
  const results = selected
    .filter((e) => !topic || e.topic === topic)
    .sort((a, b) => (a.year - b.year) * (reverse ? -1 : 1));
  const sources = [...new Set(results.map((e) => e.work))];
  const count = tab === "Sources" ? sources.length : results.length;
  function bookmark(e: Entry) {
    const on = saved.includes(e.id);
    return (
      <button
        className="save"
        aria-label={on ? "Remove bookmark" : "Save quotation"}
        aria-pressed={on}
        onClick={() => save(e.id)}
      >
        <Bookmark fill={on ? "currentColor" : "none"} />
      </button>
    );
  }
  function card(e: Entry, compact = false) {
    return (
      <article
        key={e.id}
        className={color(e.tradition) + (compact ? " compact" : "")}
      >
        {!compact && (
          <div className="date">
            {e.year}
            <i />
          </div>
        )}
        <div className="paper">
          <div className="author">
            {e.portrait ? (
              <img alt="" src={"/" + e.portrait + ".jpg"} />
            ) : (
              <span className="seal">
                <Landmark />
              </span>
            )}
            <h3>
              <button className="open" onClick={() => setDetail(e)}>
                {e.author}
              </button>
            </h3>
            {compact ? <strong>{e.year}</strong> : <Badge name={e.tradition} />}
            {bookmark(e)}
          </div>
          <blockquote>“{e.quote}”</blockquote>
          <footer>
            <BookOpen />
            <span>
              <em>{e.title}</em>, {e.section}
            </span>
            <span className="tag">{e.topic}</span>
          </footer>
        </div>
      </article>
    );
  }
  return (
    <>
      <header>
        <div className="wrap top">
          <button className="brand" onClick={() => navigate("Timeline")}>
            Theochron
          </button>
          <nav>
            {(Object.keys(tabs) as Tab[]).slice(0, 3).map((t) => {
              const Icon = tabs[t];
              return (
                <button
                  key={t}
                  aria-current={tab === t}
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
              placeholder="Search quotes…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <kbd>⌘ K</kbd>
          </label>
          <button
            className="saved"
            aria-label="Saved quotations"
            aria-current={tab === "Saved"}
            onClick={() => navigate("Saved")}
          >
            <Bookmark fill={tab === "Saved" ? "currentColor" : "none"} />
            <span>Saved{saved.length ? " (" + saved.length + ")" : ""}</span>
          </button>
        </div>
      </header>
      <main className="wrap">
        <section className="hero">
          <div className="eyebrow">
            Systematic Theology <span /> Doctrine 01
          </div>
          <h1>Scripture</h1>
          <p>
            Explore the doctrine of Scripture across five Christian traditions
            through the words of theologians and historic confessions.
          </p>
        </section>
        <div className="layout">
          <button
            className="mobile"
            onClick={() => setFilters(!filters)}
            aria-expanded={filters}
          >
            <SlidersHorizontal />
            Filters {topic} · {active.length} traditions
            <ChevronDown />
          </button>
          <aside className={filters ? "show" : ""}>
            <div className="sidehead">
              Traditions
              <button
                onClick={() => setActive(active.length === 5 ? [] : traditions)}
              >
                {active.length === 5 ? "Clear all" : "Select all"}
              </button>
            </div>
            {traditions.map((t) => (
              <button
                className={"trad " + color(t)}
                aria-pressed={active.includes(t)}
                key={t}
                onClick={() =>
                  setActive(
                    active.includes(t)
                      ? active.filter((x) => x !== t)
                      : [...active, t],
                  )
                }
              >
                <span>{active.includes(t) && <Check strokeWidth={3} />}</span>
                {t}
              </button>
            ))}
            <hr />
            <div className="sidehead">Topics</div>
            {[undefined, ...topics].map((t, i) => {
              const Icon = i ? topicIcons[i - 1] : Layers;
              return (
                <button
                  className="topic"
                  key={i}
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
              <span aria-live="polite">
                {count} {tab === "Sources" ? "source" : "quote"}
                {count === 1 ? "" : "s"}
              </span>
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
            {!count ? (
              <div className="empty">
                <ListFilter />
                <h3>
                  {tab === "Saved" && !saved.length
                    ? "No saved quotations yet"
                    : "No matches"}
                </h3>
                {tab === "Saved" && !saved.length ? (
                  <button onClick={() => navigate("Timeline")}>
                    Browse the timeline
                  </button>
                ) : (
                  <button onClick={reset}>Reset filters and search</button>
                )}
              </div>
            ) : tab === "Compare" ? (
              <div className="compare">
                {traditions
                  .filter((t) => active.includes(t))
                  .map((t) => (
                    <section key={t}>
                      <Badge name={t} />
                      {results.some((e) => e.tradition === t) ? (
                        results
                          .filter((e) => e.tradition === t)
                          .map((e) => card(e, true))
                      ) : (
                        <p>No matching excerpts.</p>
                      )}
                    </section>
                  ))}
              </div>
            ) : tab === "Sources" ? (
              sources.map((key) => {
                const w = works[key];
                return (
                  <a
                    key={key}
                    className="source"
                    href={w.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Badge name={w.tradition} />
                    <h3>
                      {w.title} <ArrowUpRight />
                    </h3>
                    {w.author} · {w.year}
                  </a>
                );
              })
            ) : (
              <div className="timeline">{results.map((e) => card(e))}</div>
            )}
          </section>
        </div>
      </main>
      <dialog
        ref={modal}
        onClose={() => setDetail(undefined)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        {detail && (
          <div className="detail">
            <button
              className="close"
              aria-label="Close"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            <Badge name={detail.tradition} />
            <h2>
              {detail.author} · {detail.year}
            </h2>
            <blockquote>“{detail.quote}”</blockquote>
            <em>{detail.title}</em>, {detail.section}
            <div className="actions">
              <a href={detail.url} target="_blank" rel="noreferrer">
                Read source <ExternalLink />
              </a>
              <button
                onClick={async () => {
                  await navigator.clipboard.writeText(
                    "“" +
                      detail.quote +
                      "” — " +
                      detail.author +
                      ", " +
                      detail.title +
                      ", " +
                      detail.section +
                      " (" +
                      detail.year +
                      "). " +
                      detail.url,
                  );
                  setCopied(true);
                }}
              >
                <Copy />
                {copied ? "Copied" : "Copy quote"}
              </button>
              {bookmark(detail)}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
