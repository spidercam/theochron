"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link from "./Link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  MessagesSquare,
  Network,
  Search,
  Users,
  X,
} from "lucide-react";
import { divisions, divisionKeys, doctrines } from "../content/outline";
import { displayYear } from "../lib/source";
import type { Entry } from "../catalog";
import { auditLabel } from "../lib/audit";
import { searchDoctrines, type DoctrineIndexData } from "../lib/doctrineSearch";
import { traditionProfiles } from "../content/traditions";
import { readingPaths } from "../content/paths";
import { useNotebook } from "../lib/notebook";
import { tokenizeQuery } from "../utils";
import { CardPattern } from "./CardPattern";
import { GuideLink, type Browse, type StudySummary } from "./GuideLink";

function Reading({
  readings,
  onRead,
}: {
  readings: readonly Entry[];
  onRead: (entry: Entry) => void;
}) {
  const [index, setIndex] = useState(0);
  const entry = readings[index];
  if (!entry) return null;
  return (
    <section className="reading" aria-label="From the collection">
      <div className="reading-heading">From the collection</div>
      <div className="reading-body">
        <button
          type="button"
          aria-label="Previous quotation"
          onClick={() =>
            setIndex((index + readings.length - 1) % readings.length)
          }
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <figure aria-live="polite">
          <blockquote>“{entry.quote}”</blockquote>
          <figcaption>
            <button type="button" onClick={() => onRead(entry)}>
              {entry.author}, <cite>{entry.title}</cite> · {displayYear(entry)}{" "}
              · {auditLabel(entry)}
            </button>
          </figcaption>
        </figure>
        <button
          type="button"
          aria-label="Next quotation"
          onClick={() => setIndex((index + 1) % readings.length)}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

function SearchGroup<T>({
  title,
  label,
  items,
  children,
}: {
  title: string;
  label: string;
  items: readonly T[];
  children: (item: T) => ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const limit = 8;
  if (!items.length) return null;
  return (
    <section className="glossary-strip doctrine-results" aria-label={label}>
      <div className="result-heading">
        <h3>
          {title} ({items.length})
        </h3>
        {items.length > limit && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show fewer" : "Show all"}
            <span className="sr-only"> {title.toLowerCase()}</span>
          </button>
        )}
      </div>
      {(expanded ? items : items.slice(0, limit)).map(children)}
    </section>
  );
}

export function DoctrineIndex({
  go,
  readings,
  studies,
  fields,
  onRead,
}: {
  go: Browse;
  readings: readonly Entry[];
  studies: readonly StudySummary[];
  fields: typeof import("../studies").fields;
  onRead: (entry: Entry) => void;
}) {
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const { data } = useNotebook();
  const completedSet = new Set(data.completedStudies);
  const tokens = tokenizeQuery(query);

  const [search, setSearch] = useState<DoctrineIndexData>();
  const [status, setStatus] = useState<"idle" | "loading" | "failed">("idle");
  function loadSearch() {
    if (search || status === "loading") return;
    setStatus("loading");
    fetch("/doctrine-index.json")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json();
      })
      .then(
        (index) => {
          setSearch(index);
          setStatus("idle");
        },
        () => setStatus("failed"),
      );
  }
  const { readingsFound, matchingStudies, matchingAreas, matches } = search
    ? searchDoctrines(search, tokens)
    : {
        readingsFound: [],
        matchingStudies: [],
        matchingAreas: [],
        matches: divisionKeys,
      };

  return (
    <main className="index wrap" id="main-content">
      <div className="frontispiece">
        <h1>
          Systematic <em>Theology</em>
        </h1>
        <p>
          Explore Scripture and two thousand years of Christian thought from a
          broadly Reformed theological perspective.
        </p>
      </div>
      <nav className="learn-links" aria-label="Study tools">
        <Link href="/learn/">
          <BookOpen aria-hidden="true" />
          Courses &amp; study guides
        </Link>
        <Link href="/learn/#map">
          <Network aria-hidden="true" />
          Doctrine map
        </Link>
        <Link href="/learn/#debates">
          <MessagesSquare aria-hidden="true" />
          Controversies
        </Link>
        <Link href="/theologians/">
          <Users aria-hidden="true" />
          Theologians
        </Link>
      </nav>
      <div className="index-tools">
        <h2>
          Doctrines <span aria-live="polite">{matches.length}</span>
        </h2>
        <label>
          <Search aria-hidden="true" />
          <input
            ref={searchInput}
            type="search"
            aria-label="Find a doctrine"
            placeholder="Find a doctrine or topic…"
            value={query}
            onFocus={loadSearch}
            onChange={(e) => {
              setQuery(e.target.value);
              loadSearch();
            }}
          />
        </label>
      </div>
      {tokens.length > 0 &&
        !search &&
        (status === "failed" ? (
          <button className="pill-btn" type="button" onClick={loadSearch}>
            Search unavailable · Retry
          </button>
        ) : (
          <p role="status">Loading search…</p>
        ))}
      <div key={query}>
        <SearchGroup
          title="Guided studies"
          label="Guided studies"
          items={readingsFound}
        >
          {(r) => (
            <Link
              className="glossary-chip"
              key={r.id}
              href={`/readings/${r.id}/`}
            >
              {r.term}
            </Link>
          )}
        </SearchGroup>
        <SearchGroup
          title="Matching disciplines"
          label="Matching subcategories"
          items={matchingAreas}
        >
          {(area) => (
            <GuideLink key={area} path={area} go={go} className="glossary-chip">
              {doctrines[area].number}. {fields[area][0]}
            </GuideLink>
          )}
        </SearchGroup>
        <SearchGroup
          title="Matching studies"
          label="Matching doctrinal studies"
          items={matchingStudies}
        >
          {(s) => (
            <GuideLink key={s.id} path={s.id} go={go} className="glossary-chip">
              {s.title}
            </GuideLink>
          )}
        </SearchGroup>
      </div>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: decorative hover spotlight tracking */}
      <div
        className="volumes"
        onMouseMove={(e: MouseEvent<HTMLDivElement>) => {
          const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(
            ".volume",
          );
          if (!card) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        }}
      >
        {matches.map((divKey) => {
          const div = divisions[divKey];
          const group = studies.filter(
            (s) => doctrines[s.area].division === divKey,
          );
          const completed = group.filter((s) => completedSet.has(s.id)).length;
          return (
            <GuideLink key={divKey} go={go} path={divKey} className="volume">
              <CardPattern />
              <span className="volume-heading">
                <span className="volume-roman">
                  <span className="sr-only">Part </span>
                  {div.roman}
                </span>
                <span className="field-name">
                  {completed
                    ? `${completed} of ${group.length} studied`
                    : `${group.length} ${group.length === 1 ? "study" : "studies"}`}
                </span>
              </span>
              <h2>{div.title}</h2>
              <span className="volume-link">
                {div.doctrines.map((area) => (
                  <span key={area}>{doctrines[area].label}</span>
                ))}
                <ArrowRight aria-hidden="true" />
              </span>
            </GuideLink>
          );
        })}
      </div>
      {!matches.length && (
        <button
          type="button"
          className="open-library"
          onClick={() => {
            setQuery("");
            searchInput.current?.focus();
          }}
        >
          <X aria-hidden="true" />
          No matches · Clear search
        </button>
      )}
      {!tokens.length && (
        <section className="paths-section" aria-label="Guided reading paths">
          <div className="paths-head">
            <div>
              <h2>Guided reading paths</h2>
              <p>Choose a theme and follow the studies in order.</p>
            </div>
            <nav aria-label="Study resources" className="path-resources">
              <Link href="/traditions/">Traditions</Link>
              <Link href="/sources/">Primary Sources</Link>
              <Link href="/scripture/">Scripture Index</Link>
              <Link href="/glossary/">Glossary</Link>
            </nav>
          </div>
          <div className="paths-grid">
            {readingPaths.map((p) => {
              const done = p.studies.filter((id) =>
                completedSet.has(id),
              ).length;
              return (
                <article className="path-card" key={p.id}>
                  <div className="path-meta">
                    <span>{p.subtitle}</span>
                    <span>
                      {done > 0
                        ? `${done}/${p.studies.length} studied`
                        : p.duration}
                    </span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="path-steps">
                    {p.studies.map((id) => {
                      const s = studies.find((item) => item.id === id);
                      if (!s) return null;
                      const isDone = completedSet.has(id);
                      return (
                        <GuideLink
                          key={id}
                          path={id}
                          go={go}
                          className={"path-step-link" + (isDone ? " done" : "")}
                        >
                          {isDone && <Check aria-hidden="true" />}
                          {s.title}
                        </GuideLink>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
      <Reading readings={readings} onRead={onRead} />
      <footer className="site-directory">
        <nav aria-label="Doctrine and reference directory">
          <div className="site-directory-group">
            <h2>Doctrines</h2>
            <ul>
              {divisionKeys.map((divKey) => (
                <li key={divKey}>
                  <Link href={`/doctrines/${divKey}/`}>
                    {divisions[divKey].roman}. {divisions[divKey].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-directory-group">
            <h2>Traditions</h2>
            <ul>
              <li>
                <Link href="/traditions/">All Traditions</Link>
              </li>
              {traditionProfiles.map((t) => (
                <li key={t.slug}>
                  <Link href={`/traditions/${t.slug}/`}>{t.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-directory-group">
            <h2>Reference</h2>
            <ul>
              <li>
                <Link href="/sources/">Primary Sources</Link>
              </li>
              <li>
                <Link href="/scripture/">Scripture Index</Link>
              </li>
              <li>
                <Link href="/glossary/">Theological Glossary</Link>
              </li>
              <li>
                <Link href="/about/">About &amp; Methodology</Link>
              </li>
              <li>
                <Link href="/support/">Support Theochron</Link>
              </li>
            </ul>
          </div>
        </nav>
        <p className="site-directory-colophon">
          Theochron Systematic Theology · Built by{" "}
          <a href="https://cammorgan.com/" rel="noopener">
            Cam&nbsp;Morgan
          </a>
        </p>
      </footer>
    </main>
  );
}
