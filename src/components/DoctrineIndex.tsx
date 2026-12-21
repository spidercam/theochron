"use client";

import { useId, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Search, X } from "lucide-react";
import { entries, displayYear, type Entry } from "../catalog";
import { areas, fields, studies, witnesses } from "../studies";
import { traditionProfiles } from "../traditions";
import { readingPaths } from "../paths";
import { useNotebook } from "../lib/notebook";
import { matchesTokens, tokenizeQuery } from "../utils";
import { GuideLink, type Browse } from "./StudyGuide";

function VolumePattern() {
  const id = useId();
  return (
    <span className="volume-pattern" aria-hidden="true">
      <span className="volume-pattern-base">
        <svg className="volume-pattern-svg" aria-hidden="true">
          <defs>
            <pattern
              id={id}
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
              x="100%"
              y="-1"
            >
              <path d="M.5 36V.5H36" fill="none" />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            strokeWidth="0"
            fill={`url(#${id})`}
          />
          <svg
            x="100%"
            y="-1"
            overflow="visible"
            className="volume-pattern-squares"
          >
            <rect strokeWidth="0" width="37" height="37" x="-72" y="0" />
            <rect strokeWidth="0" width="37" height="37" x="-36" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-108" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-72" y="72" />
          </svg>
        </svg>
      </span>
      <span className="volume-pattern-glow" />
      <span className="volume-pattern-highlight">
        <svg className="volume-pattern-svg" aria-hidden="true">
          <rect
            width="100%"
            height="100%"
            strokeWidth="0"
            fill={`url(#${id})`}
          />
          <svg
            x="100%"
            y="-1"
            overflow="visible"
            className="volume-pattern-squares"
          >
            <rect strokeWidth="0" width="37" height="37" x="-72" y="0" />
            <rect strokeWidth="0" width="37" height="37" x="-36" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-108" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-72" y="72" />
          </svg>
        </svg>
      </span>
    </span>
  );
}

const readings = ["clement", "simplicity", "creating", "smalcald", "institutes"]
  .map((work) => entries.find((entry) => entry.work === work))
  .filter((e): e is Entry => Boolean(e));

function Reading({ onRead }: { onRead: (entry: Entry) => void }) {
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
              {entry.author}, <cite>{entry.title}</cite> · {displayYear(entry)}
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

export function DoctrineIndex({
  go,
  onRead,
}: {
  go: Browse;
  onRead: (entry: Entry) => void;
}) {
  const [query, setQuery] = useState("");
  const { data } = useNotebook();
  const completedSet = new Set(data.completedStudies);
  const tokens = tokenizeQuery(query);

  const matchingStudies = tokens.length
    ? studies.filter((s) =>
        matchesTokens(
          [
            ...fields[s.area],
            s.title,
            s.group,
            s.claim,
            s.history,
            ...witnesses(s)
              .filter((e) => e.source.standard)
              .map((e) => e.source.source),
          ].join(" "),
          tokens,
        ),
      )
    : [];

  const matches = areas.filter((area) =>
    matchesTokens(
      [
        ...fields[area],
        ...studies
          .filter((s) => s.area === area)
          .flatMap((s) => [
            s.title,
            s.group,
            s.claim,
            s.history,
            ...witnesses(s)
              .filter((e) => e.source.standard)
              .map((e) => e.source.source),
          ]),
      ].join(" "),
      tokens,
    ),
  );

  return (
    <main className="index wrap" id="main-content">
      <div className="frontispiece">
        <h1>
          Systematic <em>Theology</em>
        </h1>
        <p>
          Explore the questions that unite and divide Christian traditions
          through two thousand years of writing.
        </p>
      </div>
      <div className="index-tools">
        <h2>
          Doctrines <span aria-live="polite">{matches.length}</span>
        </h2>
        <label>
          <Search aria-hidden="true" />
          <input
            type="search"
            aria-label="Find a doctrine"
            placeholder="Find a doctrine or topic…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      {tokens.length > 0 && matchingStudies.length > 0 && (
        <div
          className="glossary-strip"
          role="region"
          aria-label="Matching doctrinal studies"
          style={{ maxWidth: "none", marginBottom: 18 }}
        >
          <span className="glossary-strip-label">Matching studies</span>
          {matchingStudies.slice(0, 8).map((s) => (
            <GuideLink key={s.id} path={s.id} go={go} className="glossary-chip">
              {s.title}
            </GuideLink>
          ))}
        </div>
      )}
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
        {matches.map((area) => {
          const [label, discipline] = fields[area];
          return (
            <GuideLink key={area} go={go} path={area} className="volume">
              <VolumePattern />
              <span className="volume-number">
                {String(areas.indexOf(area) + 1).padStart(2, "0")}
              </span>
              <span className="field-name">{discipline}</span>
              <h2>{label}</h2>
              <span className="volume-link">
                {[
                  ...new Set(
                    studies.filter((s) => s.area === area).map((s) => s.group),
                  ),
                ].map((group) => (
                  <span key={group}>{group}</span>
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
          onClick={() => setQuery("")}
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
      <Reading onRead={onRead} />
      <footer className="site-directory">
        <nav aria-label="Doctrine and reference directory">
          <div className="site-directory-group">
            <h2>Doctrines</h2>
            <ul>
              {areas.map((area) => (
                <li key={area}>
                  <Link href={`/doctrines/${area}/`}>{fields[area][0]}</Link>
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
