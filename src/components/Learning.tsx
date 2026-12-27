"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  GraduationCap,
  History,
  Network,
  Search,
  Users,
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
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { auditLabel } from "../lib/audit";
import { focusDialogTitle } from "../lib/dialogFocus";
import { courses, controversies, story } from "../content/curriculum";
import { guides, connections } from "../content/guides";
import { readingStudies } from "../content/readingStudies";
import {
  areas,
  divisions,
  divisionKeys,
  divisionForDoctrine,
  fields,
  studies,
  witnesses,
  type Area,
} from "../studies";
import { doctrines } from "../catalog";
import { useNotebook } from "../lib/notebook";
import { studyScriptures } from "../scriptures";
import { CardPattern } from "./CardPattern";

type LearnTab = "courses" | "map" | "story" | "debates" | "readings";

const VALID_TABS: readonly LearnTab[] = [
  "courses",
  "map",
  "story",
  "debates",
  "readings",
];

const periods = [...new Set(controversies.map((row) => row[4]))];

const byId = new Map(studies.map((s) => [s.id, s]));

function previewText(text: string, max = 124): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > 60 ? cut.slice(0, space) : cut) + "…";
}

function StudyLinks({
  ids,
  onNavigate,
}: {
  ids: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="ref-links">
      {ids.split(" ").map((id) => (
        <Link
          className="ref-link-pill"
          key={id}
          href={`/studies/${id}/`}
          onClick={onNavigate}
        >
          {byId.get(id)?.title}
        </Link>
      ))}
    </div>
  );
}

export function Learning() {
  const { data } = useNotebook();
  const completedSet = useMemo(
    () => new Set(data.completedStudies),
    [data.completedStudies],
  );

  const [tab, setTab] = useState<LearnTab>("courses");
  const [area, setArea] = useState<Area>("sin");
  const [query, setQuery] = useState("");
  const [readingArea, setReadingArea] = useState<"all" | Area>("all");

  // Modal states
  const [activeCourseIndex, setActiveCourseIndex] = useState<number | null>(
    null,
  );
  const [activeWeekIndex, setActiveWeekIndex] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState<number | null>(null);
  const [activeControversyIndex, setActiveControversyIndex] = useState<
    number | null
  >(null);

  useEffect(() => {
    const syncFromUrl = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      const hashParts = rawHash.split("&");
      const hashTab = hashParts[0] as LearnTab;
      const hashParams = new URLSearchParams(
        rawHash.includes("=") ? rawHash : "",
      );
      const searchParams = new URLSearchParams(window.location.search);
      const areaParam = (hashParams.get("area") ??
        searchParams.get("area")) as Area | null;
      if (areaParam && areas.includes(areaParam)) {
        setArea(areaParam);
      }
      if (VALID_TABS.includes(hashTab)) {
        setTab(hashTab);
      } else if (areaParam && areas.includes(areaParam)) {
        setTab("map");
      }
    };
    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, []);

  const selectTab = (next: LearnTab) => {
    setTab(next);
    const hash = next === "map" ? `#map&area=${area}` : `#${next}`;
    try {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${hash}`,
      );
    } catch {
      // Ignore restricted history environments
    }
  };

  const focusArea = (value: Area) => {
    setArea(value);
    try {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}#map&area=${value}`,
      );
    } catch {
      // Ignore restricted history environments
    }
  };

  const openCourse = (idx: number) => {
    const course = courses[idx];
    const firstIncomplete = course.ids.findIndex((id) => !completedSet.has(id));
    setActiveCourseIndex(idx);
    setActiveWeekIndex(Math.max(firstIncomplete, 0));
  };

  const edges = useMemo(
    () => connections.filter((e) => e.to === area || e.from === area),
    [area],
  );

  const filteredReadings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return readingStudies.filter((r) => {
      if (readingArea !== "all" && r.area !== readingArea) return false;
      if (!q) return true;
      return [r.term, r.question, r.ref, fields[r.area][0]]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, readingArea]);

  const completedReadingsCount = useMemo(
    () =>
      readingStudies.filter((r) => completedSet.has("reading-" + r.id)).length,
    [completedSet],
  );

  const activeCourse =
    activeCourseIndex !== null ? courses[activeCourseIndex] : undefined;
  const activeWeekStudyId = activeCourse?.ids[activeWeekIndex];
  const activeWeekStudy = activeWeekStudyId
    ? byId.get(activeWeekStudyId)
    : undefined;
  const activeWeekWitness = activeWeekStudy
    ? (() => {
        const choices = witnesses(activeWeekStudy);
        return (
          choices.find((w) => auditLabel(w.source) === "Text match") ??
          choices[0]
        );
      })()
    : undefined;

  const activeStage =
    activeStageIndex !== null ? story[activeStageIndex] : undefined;
  const activeControversy =
    activeControversyIndex !== null
      ? controversies[activeControversyIndex]
      : undefined;

  return (
    <main id="main-content" className="wrap ref-page flow learn">
      <div className="ref-header">
        <h1>Study theology</h1>
        <p>
          Follow a weekly course, map how doctrines connect, trace the biblical
          story, or explore historical controversies. Progress stays in this
          browser.
        </p>
      </div>

      <div className="learn-toolbar">
        <SegmentedControl
          className="segmented-tabs learn-tabs"
          aria-label="Learning views"
          value={tab}
          onValueChange={(value) => {
            if (value && VALID_TABS.includes(value as LearnTab)) {
              selectTab(value as LearnTab);
            }
          }}
        >
          <SegmentedControlItem value="courses">
            <GraduationCap aria-hidden="true" /> Courses
          </SegmentedControlItem>
          <SegmentedControlItem value="map" aria-label="Doctrine map">
            <Network aria-hidden="true" />{" "}
            <span className="learn-long-label">Doctrine map</span>
            <span className="learn-short-label">Map</span>
          </SegmentedControlItem>
          <SegmentedControlItem value="story" aria-label="Biblical story">
            <BookOpen aria-hidden="true" />{" "}
            <span className="learn-long-label">Biblical story</span>
            <span className="learn-short-label">Story</span>
          </SegmentedControlItem>
          <SegmentedControlItem
            value="debates"
            aria-label="Controversies and debates"
          >
            <History aria-hidden="true" />{" "}
            <span className="learn-long-label">Controversies</span>
            <span className="learn-short-label">Debates</span>
          </SegmentedControlItem>
          <SegmentedControlItem value="readings" aria-label="Guided studies">
            <Compass aria-hidden="true" />{" "}
            <span className="learn-long-label">Guided studies</span>
            <span className="learn-short-label">Studies</span>
          </SegmentedControlItem>
        </SegmentedControl>
        <Link
          className="ref-link-pill learn-theologians-link"
          href="/theologians/"
        >
          <Users aria-hidden="true" /> Theologians
        </Link>
      </div>

      {tab === "courses" && (
        <section id="courses" className="learn-section" aria-label="Courses">
          <div className="learn-section-head">
            <div>
              <h2>Structured courses</h2>
              <p>
                Choose a syllabus to inspect weekly readings, Scripture
                passages, primary witnesses, and reflection prompts.
              </p>
            </div>
          </div>
          <div className="learn-card-grid">
            {courses.map((c, idx) => {
              const doneCount = c.ids.filter((id) =>
                completedSet.has(id),
              ).length;
              const pct = Math.round((doneCount / c.ids.length) * 100);
              return (
                <button
                  type="button"
                  key={c.title}
                  className="learn-card"
                  aria-haspopup="dialog"
                  onClick={() => openCourse(idx)}
                >
                  <span className="learn-card-meta">
                    <span>{c.ids.length} weeks</span>
                    <span>
                      {doneCount > 0
                        ? `${doneCount}/${c.ids.length} studied`
                        : "Start course"}
                    </span>
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.goal}</p>
                  <span className="course-progress-track" aria-hidden="true">
                    <span
                      className="course-progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                  <span className="learn-card-chips">
                    {c.ids.slice(0, 3).map((id) => (
                      <span key={id}>{byId.get(id)?.title}</span>
                    ))}
                    {c.ids.length > 3 && <span>+{c.ids.length - 3} more</span>}
                  </span>
                  <span className="guide-card-cta">
                    Open syllabus <ArrowRight aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {tab === "map" && (
        <section id="map" className="learn-section" aria-label="Doctrine map">
          <div className="learn-section-head">
            <div>
              <h2>Doctrine map</h2>
              <p>
                Select any discipline to trace how doctrines depend on, shape,
                and illuminate one another.
              </p>
            </div>
          </div>

          <div className="map-focal-bar">
            <div className="map-focal-info">
              <span className="map-focal-eyebrow">
                Part {divisions[divisionForDoctrine(area)].roman} · Discipline{" "}
                {doctrines[area].number} · {edges.length}{" "}
                {edges.length === 1 ? "connection" : "connections"}
              </span>
              <h3>{fields[area][0]}</h3>
              <p>{doctrines[area].summary}</p>
            </div>
            <div className="map-focal-actions">
              <label className="map-select-label">
                <span>Switch doctrine</span>
                <span className="select-wrap">
                  <select
                    aria-label="Explore connections from"
                    value={area}
                    onChange={(e) => focusArea(e.target.value as Area)}
                  >
                    {divisionKeys.map((dk) => (
                      <optgroup
                        key={dk}
                        label={`${divisions[dk].roman}. ${divisions[dk].title}`}
                      >
                        {divisions[dk].doctrines.map((a) => (
                          <option value={a} key={a}>
                            {fields[a][0]}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <ChevronDown className="select-chevron" aria-hidden="true" />
                </span>
              </label>
              <Link
                className="ref-link-pill map-study-cta"
                href={`/doctrines/${area}/`}
              >
                Study {fields[area][0]} <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="map-grid" aria-live="polite">
            {edges.map((edge) => {
              const isOutgoing = edge.from === area;
              const other = isOutgoing ? edge.to : edge.from;
              return (
                <article className="map-card" key={edge.from + edge.to}>
                  <div className="map-card-flow">
                    <button
                      type="button"
                      className="map-node"
                      aria-pressed={area === edge.from}
                      onClick={() => focusArea(edge.from)}
                    >
                      {fields[edge.from][0]}
                    </button>
                    <span className="map-relation">{edge.relation} →</span>
                    <button
                      type="button"
                      className="map-node"
                      aria-pressed={area === edge.to}
                      onClick={() => focusArea(edge.to)}
                    >
                      {fields[edge.to][0]}
                    </button>
                  </div>
                  <p>{edge.why}</p>
                  <button
                    type="button"
                    className="mini-action"
                    onClick={() => focusArea(other)}
                  >
                    Focus on {fields[other][0]}{" "}
                    <ArrowRight aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {tab === "story" && (
        <section
          id="story"
          className="learn-section"
          aria-label="The biblical story"
        >
          <div className="learn-section-head">
            <div>
              <h2>The biblical story</h2>
              <p>
                Trace ten stages of redemptive history from creation to new
                creation. Open any stage to read its synthesis and linked
                studies, or view the{" "}
                <Link href="/biblical-story/">full reference page</Link>.
              </p>
            </div>
          </div>
          <ol className="events story-timeline brand-accent">
            {story.map(([title, ref, note, ids], idx) => {
              const count = ids.split(" ").length;
              return (
                <li key={title}>
                  <time>Stage {String(idx + 1).padStart(2, "0")}</time>
                  <button
                    type="button"
                    className="story-timeline-card"
                    aria-haspopup="dialog"
                    onClick={() => setActiveStageIndex(idx)}
                  >
                    <span className="story-timeline-top">
                      <strong>{title}</strong>
                      <span className="stance">{ref}</span>
                    </span>
                    <span className="story-timeline-note">
                      {previewText(note, 170)}
                    </span>
                    <span className="guide-card-cta">
                      Read stage · {count} {count === 1 ? "study" : "studies"}{" "}
                      <ArrowRight aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {tab === "debates" && (
        <section
          id="debates"
          className="learn-section"
          aria-label="Historical controversies"
        >
          <div className="learn-section-head">
            <div>
              <h2>Historical controversies</h2>
              <p>
                Jump to a period or open a controversy to explore the question
                and compare primary sources, or view the{" "}
                <Link href="/controversies/">full reference page</Link>.
              </p>
            </div>
          </div>
          <div
            className="branch-chart debate-periods brand-accent"
            role="group"
            aria-label="Jump to a historical period"
          >
            <div>
              {periods.map((period) => {
                const index = controversies.findIndex(
                  (row) => row[4] === period,
                );
                return (
                  <button
                    key={period}
                    type="button"
                    onClick={() => {
                      const card = document.getElementById(`debate-${index}`);
                      card?.focus({ preventScroll: true });
                      card?.closest("li")?.scrollIntoView({ block: "start" });
                    }}
                  >
                    <span aria-hidden="true" className="tradition-dot" />
                    {period}
                  </button>
                );
              })}
            </div>
          </div>
          <ol className="events story-timeline debate-timeline brand-accent">
            {controversies.map(([title, date, context, ids, period], idx) => {
              const count = ids.split(" ").length;
              return (
                <li key={title}>
                  <span className="debate-date">{date}</span>
                  <button
                    type="button"
                    id={`debate-${idx}`}
                    className="story-timeline-card"
                    aria-haspopup="dialog"
                    onClick={() => setActiveControversyIndex(idx)}
                  >
                    <span className="story-timeline-top">
                      <strong>{title}</strong>
                      <span className="stance">{period}</span>
                    </span>
                    <span className="story-timeline-note">{context}</span>
                    <span className="guide-card-cta">
                      Explore controversy · {count}{" "}
                      {count === 1 ? "study" : "studies"}{" "}
                      <ArrowRight aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {tab === "readings" && (
        <section
          id="readings"
          className="learn-section"
          aria-label="Guided studies"
        >
          <div className="learn-section-head">
            <div>
              <h2>Guided studies</h2>
              <p>
                {completedReadingsCount} of {readingStudies.length} completed ·
                Each reading pairs a Scripture passage with a historical
                comparison.
              </p>
            </div>
          </div>
          <div className="readings-controls">
            <label className="readings-search">
              <Search aria-hidden="true" />
              <input
                type="search"
                aria-label="Find a guided study"
                placeholder="Topic, question or passage…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <span className="select-wrap readings-select-wrap">
              <select
                aria-label="Filter by discipline"
                value={readingArea}
                onChange={(e) => setReadingArea(e.target.value as "all" | Area)}
              >
                <option value="all">
                  All disciplines ({readingStudies.length})
                </option>
                {divisionKeys.map((dk) => (
                  <optgroup
                    key={dk}
                    label={`${divisions[dk].roman}. ${divisions[dk].title}`}
                  >
                    {divisions[dk].doctrines.map((a) => (
                      <option value={a} key={a}>
                        {fields[a][0]}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </span>
          </div>
          {!filteredReadings.length ? (
            <p className="readings-empty">No readings match this search.</p>
          ) : (
            <div className="readings-groups">
              {areas.map((a) => {
                const rows = filteredReadings.filter((r) => r.area === a);
                if (!rows.length) return null;
                return (
                  <div className="readings-group" key={a}>
                    <div className="readings-group-head">
                      <h3>{fields[a][0]}</h3>
                      <span>{rows.length}</span>
                    </div>
                    <div className="readings-card-grid">
                      {rows.map((r) => {
                        const isDone = completedSet.has("reading-" + r.id);
                        return (
                          <Link
                            key={r.id}
                            href={`/readings/${r.id}/`}
                            className={
                              "guide-reading-row" + (isDone ? " done" : "")
                            }
                          >
                            <span>
                              <strong>
                                {isDone && (
                                  <Check
                                    className="reading-check"
                                    aria-hidden="true"
                                  />
                                )}
                                {r.term}
                              </strong>
                              <small>{r.ref}</small>
                              <span className="guide-reading-q">
                                {r.question}
                              </span>
                            </span>
                            <ArrowRight aria-hidden="true" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Course Syllabus Modal */}
      <Dialog
        open={Boolean(activeCourse)}
        onOpenChange={(open) => {
          if (!open) setActiveCourseIndex(null);
        }}
      >
        <DialogBackdrop className="brand-accent">
          {activeCourse && <CardPattern className="position-pattern" radiant />}
        </DialogBackdrop>
        <DialogContent
          className="position-dialog brand-accent course-dialog"
          aria-label={
            activeCourse ? `${activeCourse.title} syllabus` : "Course syllabus"
          }
        >
          {activeCourse && activeWeekStudy && activeWeekWitness && (
            <>
              <div className="position-dialog-head flow">
                <div className="position-dialog-top">
                  <span className="tradition-line">
                    <span className="tradition-dot" aria-hidden="true" />
                    <DialogTitle
                      key={activeCourse.title}
                      ref={focusDialogTitle}
                      tabIndex={-1}
                    >
                      {activeCourse.title}
                    </DialogTitle>
                  </span>
                  <span className="stance">
                    {
                      activeCourse.ids.filter((id) => completedSet.has(id))
                        .length
                    }{" "}
                    / {activeCourse.ids.length} weeks
                  </span>
                  <DialogClose className="close" aria-label="Close">
                    <X aria-hidden="true" />
                  </DialogClose>
                </div>
                <p className="position-dialog-summary">
                  {activeCourse.goal} Complete each linked study to record your
                  progress.
                </p>
              </div>

              <div className="position-dialog-body">
                <div
                  className="week-strip"
                  role="tablist"
                  aria-label="Course weeks"
                >
                  {activeCourse.ids.map((id, i) => {
                    const s = byId.get(id);
                    const done = completedSet.has(id);
                    const isCurrent = i === activeWeekIndex;
                    return (
                      <button
                        type="button"
                        key={id}
                        role="tab"
                        aria-selected={isCurrent}
                        className={
                          "week-pill" +
                          (isCurrent ? " active" : "") +
                          (done ? " done" : "")
                        }
                        onClick={() => setActiveWeekIndex(i)}
                      >
                        <span>W{i + 1}</span>
                        {done && <Check aria-hidden="true" />}
                        <span className="sr-only">
                          {s?.title ?? `Week ${i + 1}`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="evidence flow week-lesson-card">
                  <div className="guide-modal-item-head">
                    <span className="diff-position-tag">
                      Week {activeWeekIndex + 1} of {activeCourse.ids.length}
                    </span>
                    <span className="authority-tag">
                      {fields[activeWeekStudy.area][0]}
                    </span>
                  </div>
                  <h3 className="week-lesson-title">
                    {activeWeekStudy.title}
                    {completedSet.has(activeWeekStudy.id) ? " ✓" : ""}
                  </h3>
                  <p>
                    <strong>Explain this claim</strong> ·{" "}
                    {activeWeekStudy.claim}
                  </p>
                  <p>
                    <strong>Read</strong> ·{" "}
                    {studyScriptures[activeWeekStudy.id]
                      .map((p) => p.ref)
                      .join(", ")}{" "}
                    and{" "}
                    <a
                      href={activeWeekWitness.source.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {activeWeekWitness.source.source}{" "}
                      <ArrowUpRight aria-hidden="true" />
                    </a>{" "}
                    ({auditLabel(activeWeekWitness.source)}).
                  </p>
                  <p>
                    <strong>Reflect</strong> ·{" "}
                    {guides[activeWeekStudy.area].practice}
                  </p>
                  <p>
                    <strong>Review</strong> · How would you respond to this
                    challenge? {activeWeekStudy.objection}
                  </p>
                  <div className="ref-links">
                    <Link
                      className="ref-link-pill"
                      href={`/studies/${activeWeekStudy.id}/`}
                      onClick={() => setActiveCourseIndex(null)}
                    >
                      Open study →
                    </Link>
                    <Link
                      className="ref-link-pill"
                      href={`/doctrines/${activeWeekStudy.area}/`}
                      onClick={() => setActiveCourseIndex(null)}
                    >
                      Further reading
                    </Link>
                  </div>
                </div>

                <div className="modal-nav">
                  {activeWeekIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => setActiveWeekIndex(activeWeekIndex - 1)}
                    >
                      <ArrowLeft aria-hidden="true" />
                      <span className="modal-nav-label">
                        Week {activeWeekIndex} ·{" "}
                        {byId.get(activeCourse.ids[activeWeekIndex - 1])?.title}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {activeWeekIndex < activeCourse.ids.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveWeekIndex(activeWeekIndex + 1)}
                    >
                      <span className="modal-nav-label">
                        Week {activeWeekIndex + 2} ·{" "}
                        {byId.get(activeCourse.ids[activeWeekIndex + 1])?.title}
                      </span>
                      <ArrowRight aria-hidden="true" />
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Biblical Story Stage Modal */}
      <Dialog
        open={Boolean(activeStage)}
        onOpenChange={(open) => {
          if (!open) setActiveStageIndex(null);
        }}
      >
        <DialogBackdrop className="brand-accent">
          {activeStage && <CardPattern className="position-pattern" radiant />}
        </DialogBackdrop>
        <DialogContent
          className="position-dialog brand-accent"
          aria-label={
            activeStage ? `Biblical story: ${activeStage[0]}` : "Biblical story"
          }
        >
          {activeStage && activeStageIndex !== null && (
            <>
              <div className="position-dialog-head flow">
                <div className="position-dialog-top">
                  <span className="tradition-line">
                    <span className="tradition-dot" aria-hidden="true" />
                    <DialogTitle
                      key={activeStage[0]}
                      ref={focusDialogTitle}
                      tabIndex={-1}
                    >
                      {activeStageIndex + 1}. {activeStage[0]}
                    </DialogTitle>
                  </span>
                  <span className="stance">{activeStage[1]}</span>
                  <DialogClose className="close" aria-label="Close">
                    <X aria-hidden="true" />
                  </DialogClose>
                </div>
              </div>
              <div className="position-dialog-body">
                <div className="guide-modal-stack">
                  <p className="guide-modal-prose">{activeStage[2]}</p>
                  <StudyLinks
                    ids={activeStage[3]}
                    onNavigate={() => setActiveStageIndex(null)}
                  />
                </div>
                <div className="modal-nav">
                  {activeStageIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => setActiveStageIndex(activeStageIndex - 1)}
                    >
                      <ArrowLeft aria-hidden="true" />
                      <span className="modal-nav-label">
                        {activeStageIndex}. {story[activeStageIndex - 1][0]}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {activeStageIndex < story.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveStageIndex(activeStageIndex + 1)}
                    >
                      <span className="modal-nav-label">
                        {activeStageIndex + 2}. {story[activeStageIndex + 1][0]}
                      </span>
                      <ArrowRight aria-hidden="true" />
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Historical Controversy Modal */}
      <Dialog
        open={Boolean(activeControversy)}
        onOpenChange={(open) => {
          if (!open) setActiveControversyIndex(null);
        }}
      >
        <DialogBackdrop className="brand-accent">
          {activeControversy && (
            <CardPattern className="position-pattern" radiant />
          )}
        </DialogBackdrop>
        <DialogContent
          className="position-dialog brand-accent"
          aria-label={
            activeControversy
              ? `Historical controversy: ${activeControversy[0]}`
              : "Historical controversy"
          }
        >
          {activeControversy && activeControversyIndex !== null && (
            <>
              <div className="position-dialog-head flow">
                <div className="position-dialog-top">
                  <span className="tradition-line">
                    <span className="tradition-dot" aria-hidden="true" />
                    <DialogTitle
                      key={activeControversy[0]}
                      ref={focusDialogTitle}
                      tabIndex={-1}
                    >
                      {activeControversy[0]}
                    </DialogTitle>
                  </span>
                  <span className="stance">{activeControversy[1]}</span>
                  <DialogClose className="close" aria-label="Close">
                    <X aria-hidden="true" />
                  </DialogClose>
                </div>
              </div>
              <div className="position-dialog-body">
                <div className="guide-modal-stack">
                  <p className="guide-modal-prose">{activeControversy[2]}</p>
                  <StudyLinks
                    ids={activeControversy[3]}
                    onNavigate={() => setActiveControversyIndex(null)}
                  />
                </div>
                <div className="modal-nav">
                  {activeControversyIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveControversyIndex(activeControversyIndex - 1)
                      }
                    >
                      <ArrowLeft aria-hidden="true" />
                      <span className="modal-nav-label">
                        {controversies[activeControversyIndex - 1][0]}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {activeControversyIndex < controversies.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveControversyIndex(activeControversyIndex + 1)
                      }
                    >
                      <span className="modal-nav-label">
                        {controversies[activeControversyIndex + 1][0]}
                      </span>
                      <ArrowRight aria-hidden="true" />
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
