"use client";

import { Fragment, useState, type MouseEvent } from "react";
import { readingStudies } from "../content/readingStudies";
import { DoctrineGuide } from "./DoctrineGuide";
import { auditLabel, editionCredit } from "../lib/audit";
import { doctrineOverviews } from "../content/doctrineOverviews";
import { CardPattern } from "./CardPattern";
import { focusDialogTitle } from "../lib/dialogFocus";
import { GuideLink, type Browse } from "./GuideLink";
import Link from "./Link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Columns2,
  GitFork,
  BookOpen,
  Plus,
  Minus,
  Layers,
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
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import {
  divisions,
  divisionForDoctrine,
  doctrines,
  entries,
  entriesById,
  traditionClass,
  traditions,
  type Division,
  type Entry,
  type Tradition,
  type Doctrine,
} from "../catalog";
import {
  fields,
  areas,
  hasDebate,
  studies,
  type Area,
  type Citation,
  type Study,
  witnesses,
  type Stance,
} from "../studies";
import { glossaryForStudy } from "../content/glossary";
import { studyScriptures } from "../scriptures";
import {
  witnessPosition,
  classifyWitnessAuthority,
  studyTaxonomies,
} from "../positions";
import { useNotebook } from "../lib/notebook";
import {
  getCitationId,
  resolveSourceById,
  type ResolvedSource,
} from "../lib/witnesses";
import { formatStudyCitation } from "../utils";
import { CiteMenu } from "./CiteMenu";
import { PrintButton } from "./ReaderPrefs";
import { WitnessDetailModal } from "./WitnessDetailModal";

function Evidence({
  studyId,
  tradition,
  source,
  saved,
  onToggleSave,
  onInspect,
  onInspectWitness,
}: {
  studyId: string;
  tradition: Tradition;
  source: Citation;
  saved: boolean;
  onToggleSave?: (id: string) => void;
  onInspect?: (entry: Entry) => void;
  onInspectWitness?: (resolved: ResolvedSource) => void;
}) {
  const citationId = getCitationId(studyId, tradition, source);
  const catalogEntry = source.entryId
    ? entriesById.get(source.entryId)
    : undefined;
  return (
    <div className="evidence flow">
      {source.quote ? (
        <blockquote>“{source.quote}”</blockquote>
      ) : (
        source.paraphrase && <p>{source.paraphrase}</p>
      )}
      <div className="evidence-source">
        <a href={source.url} target="_blank" rel="noreferrer">
          {auditLabel(source)} · {editionCredit(source)} · {source.date} ·{" "}
          {source.source} <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="evidence-actions">
        {onToggleSave && (
          <button
            type="button"
            className="mini-action"
            aria-pressed={saved}
            aria-label={saved ? "Remove bookmark" : "Save quotation"}
            onClick={() => onToggleSave(citationId)}
          >
            <Bookmark
              aria-hidden="true"
              fill={saved ? "currentColor" : "none"}
            />
            {saved ? "Saved" : "Save"}
          </button>
        )}
        {(catalogEntry || onInspectWitness) && (
          <button
            type="button"
            className="mini-action"
            onClick={() => {
              if (catalogEntry && onInspect) {
                onInspect(catalogEntry);
              } else if (onInspectWitness) {
                const resolved = resolveSourceById(citationId);
                if (resolved) onInspectWitness(resolved);
              }
            }}
          >
            Context
          </button>
        )}
        <CiteMenu
          compact
          getCitation={(fmt) => formatStudyCitation(source, fmt)}
        />
      </div>
    </div>
  );
}

const stances: Stance[] = ["For", "Against", "Neutral", "None"];

function TraditionName({ name, stance }: { name: Tradition; stance: string }) {
  return (
    <span className="tradition-line">
      <span className="tradition-dot" aria-hidden="true" />
      {name} <span className="stance">{stance}</span>
    </span>
  );
}

function Views({
  study,
  savedSet,
  onToggleSave,
  onInspect,
  onInspectWitness,
}: {
  study: Study;
  savedSet: ReadonlySet<string>;
  onToggleSave: (id: string) => void;
  onInspect?: (entry: Entry) => void;
  onInspectWitness?: (resolved: ResolvedSource) => void;
}) {
  const taxonomy = studyTaxonomies[study.id];
  const available = traditions.filter((t) => Boolean(study.views[t]));
  const [activeTradition, setActiveTradition] = useState<
    Tradition | undefined
  >();

  const activeView = activeTradition ? study.views[activeTradition] : undefined;
  const activePosId = activeTradition
    ? taxonomy?.mapping[activeTradition]
    : undefined;
  const activePosLabel = taxonomy?.positions.find(
    (p) => p.id === activePosId,
  )?.label;
  const activeAuthority = activeTradition
    ? classifyWitnessAuthority(study, activeTradition)
    : undefined;
  const activeIndex = activeTradition ? available.indexOf(activeTradition) : -1;
  const prevTradition =
    activeIndex > 0 ? available[activeIndex - 1] : undefined;
  const nextTradition =
    activeIndex >= 0 && activeIndex < available.length - 1
      ? available[activeIndex + 1]
      : undefined;

  return (
    <>
      <fieldset className="positions" aria-label="Tradition summaries">
        {available.map((name) => {
          const view = study.views[name];
          if (!view) return null;
          const { stance, summary, sources } = view;
          const posId = taxonomy?.mapping[name];
          const posLabel = taxonomy?.positions.find(
            (p) => p.id === posId,
          )?.label;
          const authority = classifyWitnessAuthority(study, name);
          return (
            <div className={"position " + traditionClass(name)} key={name}>
              <button
                type="button"
                className="position-toggle"
                aria-haspopup="dialog"
                onClick={() => setActiveTradition(name)}
              >
                <TraditionName
                  name={name}
                  stance={witnessPosition(study, name)}
                />
                <span className="position-tags">
                  {posLabel && (
                    <span className="diff-position-tag">{posLabel}</span>
                  )}
                  <span
                    className={`authority-tag authority-${authority.authority}`}
                    title={authority.note ?? authority.label}
                  >
                    {authority.label}
                  </span>
                </span>
                <span className="position-text">{summary}</span>
                <span className="expand-label">
                  {sources.length} {stance === "None" ? "contextual " : ""}
                  {sources.some((s) => s.paraphrase)
                    ? sources.length === 1
                      ? "source"
                      : "sources"
                    : sources.length === 1
                      ? "quotation"
                      : "quotations"}
                  <ChevronRight aria-hidden="true" />
                </span>
              </button>
            </div>
          );
        })}
      </fieldset>
      <Dialog
        open={Boolean(activeTradition && activeView)}
        onOpenChange={(open) => {
          if (!open) setActiveTradition(undefined);
        }}
      >
        <DialogBackdrop
          className={
            activeTradition ? traditionClass(activeTradition) : undefined
          }
        >
          {activeTradition && (
            <CardPattern className="position-pattern" radiant />
          )}
        </DialogBackdrop>
        <DialogContent
          className={
            "position-dialog " +
            (activeTradition ? traditionClass(activeTradition) : "")
          }
          aria-label={
            activeTradition
              ? `${activeTradition} quotations for ${study.title}`
              : "Tradition quotations"
          }
        >
          {activeTradition && activeView && activeAuthority && (
            <>
              <div className="position-dialog-head flow">
                <div className="position-dialog-top">
                  <span className="tradition-line">
                    <span className="tradition-dot" aria-hidden="true" />
                    <DialogTitle
                      key={activeTradition}
                      ref={focusDialogTitle}
                      tabIndex={-1}
                    >
                      {activeTradition}
                    </DialogTitle>
                  </span>
                  <span className="stance">
                    {witnessPosition(study, activeTradition)}
                  </span>
                  <DialogClose className="close" aria-label="Close">
                    <X aria-hidden="true" />
                  </DialogClose>
                </div>
                <div className="position-tags">
                  {activePosLabel && (
                    <span className="diff-position-tag">{activePosLabel}</span>
                  )}
                  <span
                    className={`authority-tag authority-${activeAuthority.authority}`}
                    title={activeAuthority.note ?? activeAuthority.label}
                  >
                    {activeAuthority.label}
                  </span>
                </div>
                <p className="position-dialog-summary">{activeView.summary}</p>
              </div>
              <div className="position-dialog-body">
                {activeView.sources.map((source) => {
                  const cid = getCitationId(study.id, activeTradition, source);
                  return (
                    <Evidence
                      key={cid}
                      studyId={study.id}
                      tradition={activeTradition}
                      source={source}
                      saved={savedSet.has(cid)}
                      onToggleSave={onToggleSave}
                      onInspect={
                        onInspect
                          ? (entry) => {
                              setActiveTradition(undefined);
                              onInspect(entry);
                            }
                          : undefined
                      }
                      onInspectWitness={
                        onInspectWitness
                          ? (resolved) => {
                              setActiveTradition(undefined);
                              onInspectWitness(resolved);
                            }
                          : undefined
                      }
                    />
                  );
                })}
                {(prevTradition || nextTradition) && (
                  <div className="modal-nav">
                    {prevTradition ? (
                      <button
                        type="button"
                        onClick={() => setActiveTradition(prevTradition)}
                      >
                        <ArrowLeft aria-hidden="true" />
                        {prevTradition}
                      </button>
                    ) : (
                      <span />
                    )}
                    {nextTradition ? (
                      <button
                        type="button"
                        onClick={() => setActiveTradition(nextTradition)}
                      >
                        {nextTradition}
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
    </>
  );
}

function SideBySideCompare({
  study,
  savedSet,
  onToggleSave,
  onInspect,
  onInspectWitness,
}: {
  study: Study;
  savedSet: ReadonlySet<string>;
  onToggleSave: (id: string) => void;
  onInspect?: (entry: Entry) => void;
  onInspectWitness?: (resolved: ResolvedSource) => void;
}) {
  const available = traditions.filter((t) => Boolean(study.views[t]));
  const [left, setLeft] = useState<Tradition>(
    available.includes("Reformed") ? "Reformed" : (available[0] ?? "Reformed"),
  );
  const [right, setRight] = useState<Tradition>(
    available.includes("Roman Catholic") && left !== "Roman Catholic"
      ? "Roman Catholic"
      : (available.find((name) => name !== left) ?? left),
  );
  const taxonomy = studyTaxonomies[study.id];
  const pair: [Tradition, Tradition] = [left, right];

  return (
    <section
      className="diff-shell"
      aria-label="Side-by-side tradition comparison"
    >
      <div className="diff-controls">
        <label>
          First tradition
          <span className="select-wrap">
            <select
              aria-label="First tradition"
              value={left}
              onChange={(e) => {
                const chosen = e.currentTarget.value as Tradition;
                if (chosen === right) setRight(left);
                setLeft(chosen);
              }}
            >
              {available.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" />
          </span>
        </label>
        <span className="diff-vs">vs.</span>
        <label>
          Second tradition
          <span className="select-wrap">
            <select
              aria-label="Second tradition"
              value={right}
              onChange={(e) => {
                const chosen = e.currentTarget.value as Tradition;
                if (chosen === left) setLeft(right);
                setRight(chosen);
              }}
            >
              {available.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" />
          </span>
        </label>
      </div>
      <div className="diff-grid">
        {pair.map((name, idx) => {
          const view = study.views[name];
          if (!view) return null;
          const posId = taxonomy?.mapping[name];
          const posLabel = taxonomy?.positions.find(
            (p) => p.id === posId,
          )?.label;
          return (
            <div
              key={`${name}-${idx}`}
              className={"diff-col " + traditionClass(name)}
            >
              <div className="diff-col-head">
                <TraditionName
                  name={name}
                  stance={witnessPosition(study, name)}
                />
              </div>
              {posLabel && (
                <span className="diff-position-tag">{posLabel}</span>
              )}
              <p className="diff-summary">{view.summary}</p>
              {view.sources.map((source) => {
                const cid = getCitationId(study.id, name, source);
                return (
                  <Evidence
                    key={cid}
                    studyId={study.id}
                    tradition={name}
                    source={source}
                    saved={savedSet.has(cid)}
                    onToggleSave={onToggleSave}
                    onInspect={onInspect}
                    onInspectWitness={onInspectWitness}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function History({
  study,
  savedSet,
  onToggleSave,
  onInspect,
  onInspectWitness,
}: {
  study: Study;
  savedSet: ReadonlySet<string>;
  onToggleSave: (id: string) => void;
  onInspect?: (entry: Entry) => void;
  onInspectWitness?: (resolved: ResolvedSource) => void;
}) {
  const [filter, setFilter] = useState<Stance>();
  const events = witnesses(study);
  const branches = stances.filter((stance) =>
    events.some((e) => e.stance === stance),
  );
  return (
    <section className="history" id="timeline">
      <h2>Doctrinal timeline</h2>
      <div className="forks">
        {branches.map((stance) => {
          const names = traditions.filter((t) =>
            events.some((e) => e.name === t && e.stance === stance),
          );
          return (
            <button
              type="button"
              key={stance}
              aria-pressed={filter === stance}
              onClick={() => setFilter(filter === stance ? undefined : stance)}
            >
              <strong>
                {stance} · {names.length}
              </strong>
              {names.map((t) => (
                <span className={traditionClass(t)} key={t}>
                  <span className="tradition-dot" aria-hidden="true" />
                  {t}
                </span>
              ))}
            </button>
          );
        })}
      </div>
      <div className="history-caption" aria-live="polite">
        {filter ? (
          <button type="button" onClick={() => setFilter(undefined)}>
            Showing {filter} · Show all branches
          </button>
        ) : branches.length === 1 ? (
          "These witnesses share one position."
        ) : (
          "Filter by position above, or choose a date to read its source. Different writers in one tradition may take opposite sides."
        )}
      </div>
      {!filter && (
        <fieldset
          className="branch-chart"
          aria-label="Sources by position in chronological order"
        >
          <div
            style={{
              gridTemplateColumns:
                "76px repeat(" + events.length + ",minmax(65px,1fr))",
            }}
          >
            {branches.map((stance, i) => (
              <span
                key={stance}
                className="rail"
                style={{ gridRow: i + 1, gridColumn: "1/-1" }}
              >
                {stance}
              </span>
            ))}
            {events.map(({ source, name, stance }, i) => (
              <button
                type="button"
                key={name + source.source}
                className={traditionClass(name)}
                style={{
                  gridColumn: i + 2,
                  gridRow: branches.indexOf(stance) + 1,
                }}
                aria-label={
                  source.date +
                  " · " +
                  name +
                  " · " +
                  source.source +
                  " · " +
                  stance
                }
                onClick={() => document.getElementById("witness-" + i)?.focus()}
              >
                <span className="tradition-dot" aria-hidden="true" />
                {source.date}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <ol className="events">
        {events
          .filter((e) => !filter || e.stance === filter)
          .map(({ source, name, stance }, i) => (
            <li
              id={"witness-" + i}
              tabIndex={-1}
              key={name + source.source}
              className={traditionClass(name)}
            >
              <time>{source.date}</time>
              <div>
                <TraditionName name={name} stance={stance} />
                <Evidence
                  studyId={study.id}
                  tradition={name}
                  source={source}
                  saved={savedSet.has(getCitationId(study.id, name, source))}
                  onToggleSave={onToggleSave}
                  onInspect={onInspect}
                  onInspectWitness={onInspectWitness}
                />
              </div>
            </li>
          ))}
      </ol>
    </section>
  );
}

// Follow the same order as the discipline pages, even when the catalog is interleaved.
const readingOrder = areas.flatMap((area) =>
  studies.filter((s) => s.area === area),
);

function jumpToSection(id: string) {
  const section = document.getElementById(id);
  section?.focus({ preventScroll: true });
  section?.scrollIntoView({ block: "start" });
}

export function DivisionGuide({
  division,
  go,
}: {
  division: Division;
  go?: Browse;
}) {
  const div = divisions[division];
  const subAreas = div.doctrines;

  return (
    <main className="guide wrap flow" id="main-content">
      <nav className="crumbs" aria-label="Breadcrumb">
        <GuideLink path="" go={go}>
          Doctrines
        </GuideLink>
        <ChevronRight aria-hidden="true" />
        <span>
          {div.roman}. {div.title}
        </span>
      </nav>
      <div className="area-title">
        <div>
          <span className="field-name">
            Part {div.roman} · {subAreas.length}{" "}
            {subAreas.length === 1 ? "discipline" : "disciplines"}
          </span>
          <h1>{div.title}</h1>
          <p>{div.description}</p>
        </div>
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
        {subAreas.map((area) => {
          const [label, discipline] = fields[area];
          const areaStudies = studies.filter((s) => s.area === area);
          const quoteCount = entries.filter((e) => e.doctrine === area).length;
          return (
            <GuideLink key={area} go={go} path={area} className="volume">
              <CardPattern />
              <span className="volume-number">
                {String(doctrines[area].number).padStart(2, "0")}
              </span>
              <span className="field-name">
                {discipline} · {areaStudies.length}{" "}
                {areaStudies.length === 1 ? "study" : "studies"} · {quoteCount}{" "}
                quotes
              </span>
              <h2>{label}</h2>
              <span className="volume-link">
                {[...new Set(areaStudies.map((s) => s.group))].map((group) => (
                  <span key={group}>{group}</span>
                ))}
                <ArrowRight aria-hidden="true" />
              </span>
            </GuideLink>
          );
        })}
      </div>
    </main>
  );
}

export function StudyGuide({
  area,
  studyId,
  timeline,
  go,
  library,
  onInspectEntry,
}: {
  area: Area;
  studyId?: string;
  timeline: boolean;
  go?: Browse;
  library?: (key: Doctrine) => void;
  onInspectEntry?: (entry: Entry) => void;
}) {
  const study = studies.find((s) => s.id === studyId);
  const [label, discipline] = fields[area];
  const areaIndex = areas.indexOf(area);
  const previous = areas[areaIndex - 1];
  const next = areas[areaIndex + 1];
  const parentDivision = divisionForDoctrine(area);
  const parentDiv = divisions[parentDivision];
  const [mode, setMode] = useState<"views" | "diff" | "history">(
    timeline ? "history" : "views",
  );
  const [inspectedWitness, setInspectedWitness] = useState<
    ResolvedSource | undefined
  >();
  const effectiveMode =
    go && timeline
      ? "history"
      : mode === "history" && go && !timeline
        ? "views"
        : mode;
  const { data, toggleQuote, toggleStudy, toggleCompleted } = useNotebook();
  const savedSet = new Set(data.savedQuotes);
  const studySaved = Boolean(study && data.savedStudies.includes(study.id));
  const studyDone = Boolean(study && data.completedStudies.includes(study.id));

  const standards = study
    ? witnesses(study).filter((e) => e.source.standard)
    : [];
  const readings = study
    ? readingStudies.filter((r) => r.study === study.id)
    : [];
  function openStudy(id: string) {
    go?.(id);
    requestAnimationFrame(() =>
      document.getElementById("study-heading")?.focus({ preventScroll: true }),
    );
  }
  const studyIndex = study ? readingOrder.indexOf(study) : -1;
  const previousStudy = study ? readingOrder[studyIndex - 1] : undefined;
  const nextStudy = study ? readingOrder[studyIndex + 1] : undefined;
  const related = studies.filter(
    (s) =>
      s.area === area && s !== study && s !== previousStudy && s !== nextStudy,
  );
  const scriptures = study ? (studyScriptures[study.id] ?? []) : [];
  const terms = study ? glossaryForStudy(study.id) : [];
  const taxonomy = study ? studyTaxonomies[study.id] : undefined;
  const collectionCount = entries.filter((e) => e.doctrine === area).length;

  return (
    <main className="guide wrap flow" id="main-content">
      <nav className="crumbs" aria-label="Breadcrumb">
        <GuideLink path="" go={go}>
          Doctrines
        </GuideLink>
        <ChevronRight aria-hidden="true" />
        <GuideLink path={parentDivision} go={go}>
          {parentDiv.roman}. {parentDiv.title}
        </GuideLink>
        <ChevronRight aria-hidden="true" />
        {study ? (
          <>
            <GuideLink path={area} go={go}>
              {label}
            </GuideLink>
            <ChevronRight aria-hidden="true" />
            <span>{study.group}</span>
          </>
        ) : (
          <span>{label}</span>
        )}
      </nav>
      {study ? (
        <>
          <div className="study-title flow">
            <h1 id="study-heading" tabIndex={-1}>
              {study.title}
            </h1>
            <p>{study.claim}</p>
            <div className="study-actions-bar">
              <button
                type="button"
                className="pill-btn"
                aria-pressed={studySaved}
                onClick={() => toggleStudy(study.id)}
              >
                <Bookmark
                  aria-hidden="true"
                  fill={studySaved ? "currentColor" : "none"}
                />
                {studySaved ? "Saved to notebook" : "Save study"}
              </button>
              <button
                type="button"
                className="pill-btn"
                aria-pressed={studyDone}
                onClick={() => toggleCompleted(study.id)}
              >
                <CheckCircle2 aria-hidden="true" />
                {studyDone ? "Studied" : "Mark studied"}
              </button>
              <CiteMenu
                permalink={`https://www.theochron.com/studies/${study.id}/`}
                getCitation={(fmt) =>
                  formatStudyCitation(
                    {
                      source: `Theochron · ${study.title}`,
                      date: "2026",
                      url: `https://www.theochron.com/studies/${study.id}/`,
                      paraphrase: study.claim,
                    },
                    fmt,
                  )
                }
              />
              <PrintButton />
            </div>
          </div>
          <nav className="study-jumps" aria-label="Study sections">
            <button type="button" onClick={() => jumpToSection("comparison")}>
              Compare traditions
            </button>
            {standards.length > 0 && (
              <button
                type="button"
                onClick={() => jumpToSection("confessions")}
              >
                Creeds
              </button>
            )}
            {scriptures.length > 0 && (
              <button type="button" onClick={() => jumpToSection("passages")}>
                Scripture
              </button>
            )}
          </nav>
          {hasDebate(study) && (
            <div className="arguments">
              <div>
                <strong>
                  <Plus aria-hidden="true" />
                  Case for
                </strong>
                <p>{study.reason}</p>
              </div>
              <div>
                <strong>
                  <Minus aria-hidden="true" />
                  Case against
                </strong>
                <p>{study.objection}</p>
              </div>
            </div>
          )}
          <p className="study-context">{study.history}</p>
          {terms.length > 0 && (
            <section
              className="glossary-strip"
              aria-label="Key theological terms"
            >
              <span className="glossary-strip-label">Key terms</span>
              {terms.map((t) => (
                <Popover key={t.id}>
                  <PopoverTrigger className="glossary-chip">
                    {t.term}
                  </PopoverTrigger>
                  <PopoverContent className="flow" sideOffset={6}>
                    <PopoverTitle>{t.term}</PopoverTitle>
                    {t.original && (
                      <p className="glossary-origin">
                        {t.language ? `${t.language}: ` : ""}
                        {t.original}
                      </p>
                    )}
                    <p className="glossary-def">{t.definition}</p>
                    {t.studies.filter((sid) => sid !== study.id).length > 0 && (
                      <div className="glossary-popover-related">
                        <span>Also appears in:</span>{" "}
                        {t.studies
                          .filter((sid) => sid !== study.id)
                          .slice(0, 3)
                          .map((sid) => {
                            const rel = studies.find((s) => s.id === sid);
                            return rel ? (
                              <Link key={sid} href={`/studies/${sid}/`}>
                                {rel.title}
                              </Link>
                            ) : null;
                          })}
                      </div>
                    )}
                    <Link className="glossary-more" href={`/glossary/#${t.id}`}>
                      Open in Glossary →
                    </Link>
                  </PopoverContent>
                </Popover>
              ))}
            </section>
          )}
          <h2 id="comparison" tabIndex={-1} className="comparison-heading">
            Compare traditions
          </h2>
          <div className="study-tools">
            <SegmentedControl
              className="mode-switch"
              aria-label="Study view"
              value={effectiveMode}
              onValueChange={(value) => {
                if (!value) return;
                const next = value as "views" | "diff" | "history";
                setMode(next);
                if (go && (next === "history") !== timeline) {
                  go(study.id + (next === "history" ? "/history" : ""));
                }
              }}
            >
              <SegmentedControlItem value="views">
                <Layers aria-hidden="true" />
                Traditions
              </SegmentedControlItem>
              <SegmentedControlItem value="diff">
                <Columns2 aria-hidden="true" />
                Side-by-Side
              </SegmentedControlItem>
              <SegmentedControlItem value="history">
                <GitFork aria-hidden="true" />
                Timeline
              </SegmentedControlItem>
            </SegmentedControl>
          </div>
          <p className="method">
            {effectiveMode === "history"
              ? "For and Against refer to the claim above. Neutral marks a mixed or qualified reading. None means the text leaves the question open."
              : effectiveMode === "diff"
                ? "Choose two traditions to compare their summaries and sources."
                : "Select a tradition to read its sources. Position labels describe the cited witnesses."}
          </p>
          {taxonomy && effectiveMode === "views" && (
            <section
              className="taxonomy-panel"
              aria-label="Theological positions map"
            >
              <h2>Spectrum of positions</h2>
              <div className="taxonomy-grid">
                {taxonomy.positions.map((pos) => {
                  const mapped = traditions.filter(
                    (t) => taxonomy.mapping[t] === pos.id,
                  );
                  return (
                    <div className="taxonomy-card" key={pos.id}>
                      <strong>{pos.label}</strong>
                      <p>{pos.summary}</p>
                      {mapped.length > 0 && (
                        <div className="taxonomy-trads">
                          {mapped.map((t) => (
                            <span
                              key={t}
                              className={"trad-mini " + traditionClass(t)}
                            >
                              <span
                                className="tradition-dot"
                                aria-hidden="true"
                              />
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
          {effectiveMode === "history" ? (
            <History
              key={study.id}
              study={study}
              savedSet={savedSet}
              onToggleSave={toggleQuote}
              onInspect={onInspectEntry}
              onInspectWitness={setInspectedWitness}
            />
          ) : effectiveMode === "diff" ? (
            <SideBySideCompare
              key={study.id}
              study={study}
              savedSet={savedSet}
              onToggleSave={toggleQuote}
              onInspect={onInspectEntry}
              onInspectWitness={setInspectedWitness}
            />
          ) : (
            <Views
              key={study.id}
              study={study}
              savedSet={savedSet}
              onToggleSave={toggleQuote}
              onInspect={onInspectEntry}
              onInspectWitness={setInspectedWitness}
            />
          )}
          <div className="study-actions-bar">
            <Link className="pill-btn" href={`/compare/#area=${study.area}`}>
              <Columns2 aria-hidden="true" />
              Compare matrix
            </Link>
            <Link className="pill-btn" href={`/timeline/#study=${study.id}`}>
              <GitFork aria-hidden="true" />
              Historical timeline
            </Link>
          </div>
          {standards.length > 0 && (
            <section className="standards" aria-label="Creeds and confessions">
              <h2 id="confessions" tabIndex={-1}>
                Creeds &amp; confessions
              </h2>
              {standards.map(({ source, stance, name }) => (
                <a
                  key={name + source.source}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="stance">{stance}</span>
                  <span>
                    {source.date} · {source.source}
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </section>
          )}
          <WitnessDetailModal
            source={inspectedWitness}
            saved={Boolean(
              inspectedWitness && savedSet.has(inspectedWitness.id),
            )}
            onClose={() => setInspectedWitness(undefined)}
            onToggleSave={toggleQuote}
          />
          {scriptures.length > 0 && (
            <section
              className="scriptures-panel"
              aria-label="Key Scripture passages"
            >
              <div className="scriptures-head">
                <h2 id="passages" tabIndex={-1}>
                  Key Scripture passages
                </h2>
                <Link href="/scripture/">Full Scripture Index →</Link>
              </div>
              <ul className="scripture-list">
                {scriptures.map((sc) => (
                  <li key={sc.ref}>
                    <span className="scripture-ref">{sc.ref}</span>
                    <span>
                      <span className={`role-pill ${sc.role}`}>{sc.role}</span>
                      {sc.note}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <div className="area-title">
          <div>
            <span className="field-name">
              {doctrines[area].number}. {discipline}
            </span>
            <h1>{label}</h1>
            <div className="doctrine-overview">
              <p>{doctrineOverviews[area]}</p>
            </div>
          </div>
        </div>
      )}
      {!!readings.length && (
        <section
          className="scriptures-panel guided-practice-panel"
          aria-label="Guided practice"
        >
          <div className="scriptures-head">
            <h2>Guided practice · {readings.length}</h2>
            <Link href="/learn/#readings">All guided studies →</Link>
          </div>
          <div className="guided-practice-grid">
            {readings.map((r) => (
              <Link
                key={r.id}
                href={`/readings/${r.id}/`}
                className="guide-reading-row"
              >
                <span>
                  <strong>{r.term}</strong>
                  <small>{r.ref}</small>
                  <span className="guide-reading-q">{r.question}</span>
                </span>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
      {!study && <DoctrineGuide area={area} />}
      {study && (
        <div className="study-finish">
          <div className="study-progress">
            <span>
              Study {studyIndex + 1} of {readingOrder.length}
            </span>
            <button
              type="button"
              className="pill-btn"
              aria-pressed={studyDone}
              onClick={() => toggleCompleted(study.id)}
            >
              <CheckCircle2 aria-hidden="true" />
              {studyDone ? "Studied" : "Mark studied"}
            </button>
          </div>
          <nav className="doctrine-sequence" aria-label="Study sequence">
            {previousStudy && (
              <GuideLink
                path={previousStudy.id}
                go={go && study ? openStudy : go}
              >
                <small>
                  <ArrowLeft aria-hidden="true" /> Previous study
                </small>
                {previousStudy.title}
              </GuideLink>
            )}
            {nextStudy && (
              <GuideLink
                path={nextStudy.id}
                go={go && study ? openStudy : go}
                className="next-doctrine"
              >
                <small>
                  Next study <ArrowRight aria-hidden="true" />
                </small>
                {nextStudy.title}
              </GuideLink>
            )}
          </nav>
        </div>
      )}
      {related.length > 0 && (
        <section className="study-list">
          <h2>{study ? "Continue exploring" : "Dig Deeper"}</h2>
          {related.map((s, index) => (
            <Fragment key={s.id}>
              {!study &&
                area === "god" &&
                related[index - 1]?.group !== s.group && (
                  <div className="study-list-head">
                    <h3>{s.group}</h3>
                    <p>
                      {s.group === "Incommunicable Attributes"
                        ? "Perfections unique to God that distinguish him from creation."
                        : "Perfections that creatures reflect in a limited way, such as wisdom and love."}
                    </p>
                  </div>
                )}
              <GuideLink path={s.id} go={go && study ? openStudy : go}>
                <span>
                  <small>{s.group}</small>
                  <strong>{s.title}</strong>
                  <span>{s.claim}</span>
                </span>
                <ArrowRight aria-hidden="true" />
              </GuideLink>
            </Fragment>
          ))}
        </section>
      )}
      {library ? (
        <button
          type="button"
          className="open-library"
          onClick={() => library(area)}
        >
          <BookOpen aria-hidden="true" />
          Browse all {collectionCount} quotations on {label}
          <ArrowRight aria-hidden="true" />
        </button>
      ) : (
        <Link className="open-library" href={`/#doctrine=${area}&tab=Timeline`}>
          <BookOpen aria-hidden="true" />
          Browse all {collectionCount} quotations on {label}
          <ArrowRight aria-hidden="true" />
        </Link>
      )}
      {!study && (
        <nav className="doctrine-sequence" aria-label="Doctrine sequence">
          {previous && (
            <GuideLink path={previous} go={go}>
              <small>
                <ArrowLeft aria-hidden="true" /> Previous
              </small>
              {doctrines[previous].number}. {fields[previous][0]}
            </GuideLink>
          )}
          {next && (
            <GuideLink path={next} go={go} className="next-doctrine">
              <small>
                Next <ArrowRight aria-hidden="true" />
              </small>
              {doctrines[next].number}. {fields[next][0]}
            </GuideLink>
          )}
        </nav>
      )}
    </main>
  );
}
