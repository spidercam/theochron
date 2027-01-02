import { useProgressiveList } from "../lib/useProgressiveList";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import Link from "./Link";
import {
  ArrowUpRight,
  Bookmark,
  ChevronDown,
  Columns2,
  GitFork,
  Landmark,
  ScrollText,
} from "lucide-react";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { traditions, type Tradition } from "../content/outline";
import { traditionClass } from "../lib/source";
import { areas, fields, studies, type Area } from "../studies";
import {
  allTimelineEvents,
  getEraForYear,
  HISTORICAL_ERAS,
  type HistoricalEraId,
  type TimelineEvent,
} from "../lib/timelineData";
import { useNotebook } from "../lib/notebook";
import { resolveSourceById, type ResolvedSource } from "../lib/witnesses";
import { matchesTokens, tokenizeQuery } from "../utils";
import { WitnessDetailModal } from "./WitnessDetailModal";

const studyMap = new Map(studies.map((s) => [s.id, s]));

const TimelineCard = memo(function TimelineCard({
  ev,
  saved,
  toggleQuote,
  setInspected,
}: {
  ev: TimelineEvent;
  saved: boolean;
  toggleQuote: (id: string) => void;
  setInspected: (source: ResolvedSource) => void;
}) {
  return (
    <li
      className={`timeline-card ${traditionClass(ev.tradition)} ${ev.kind === "council" ? "timeline-card-council" : ""}`}
    >
      <div className="timeline-card-meta">
        <time>{ev.date}</time>
        <span className="tradition-line">
          <span className="tradition-dot" aria-hidden="true" />
          {ev.tradition}
        </span>
        <span className="timeline-kind-pill">
          {ev.kind === "council" ? (
            <>
              <Landmark aria-hidden="true" /> Council
            </>
          ) : ev.kind === "confession" ? (
            <>
              <ScrollText aria-hidden="true" /> Confession
            </>
          ) : (
            "Witness"
          )}
        </span>
      </div>
      <h3>{ev.title}</h3>
      {ev.excerpt && <p className="timeline-excerpt">“{ev.excerpt}”</p>}
      <div className="timeline-card-foot">
        <div className="ref-links">
          {ev.studyIds.slice(0, 3).map((sid) => {
            const st = studyMap.get(sid);
            if (!st) return null;
            return (
              <Link
                key={sid}
                href={`/studies/${sid}/`}
                className="ref-link-pill"
              >
                {st.title}
              </Link>
            );
          })}
        </div>
        <div className="evidence-actions">
          {ev.sourceId && (
            <>
              <button
                type="button"
                className="mini-action"
                aria-pressed={saved}
                onClick={() => toggleQuote(ev.sourceId!)}
              >
                <Bookmark
                  aria-hidden="true"
                  fill={saved ? "currentColor" : "none"}
                />
                {saved ? "Saved" : "Save"}
              </button>
              <button
                type="button"
                className="mini-action"
                onClick={() => {
                  const res = resolveSourceById(ev.sourceId!);
                  if (res) setInspected(res);
                }}
              >
                Context
              </button>
            </>
          )}
          <a
            href={ev.url}
            target="_blank"
            rel="noreferrer"
            className="mini-action"
          >
            Source <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </li>
  );
});

export function HistoricalTimelineClient() {
  const { data, toggleQuote } = useNotebook();
  const savedSet = useMemo(() => new Set(data.savedQuotes), [data.savedQuotes]);

  const [view, setView] = useState<"stream" | "tracks">("stream");
  const [selectedStudy, setSelectedStudy] = useState<string>("all");
  const [selectedArea, setSelectedArea] = useState<"all" | Area>("all");
  const [selectedEra, setSelectedEra] = useState<"all" | HistoricalEraId>(
    "all",
  );
  const [kindFilter, setKindFilter] = useState<
    "all" | "standards" | "witnesses"
  >("all");
  const [activeTraditions, setActiveTraditions] = useState<Set<Tradition>>(
    () => new Set(traditions),
  );
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [inspected, setInspected] = useState<ResolvedSource | undefined>();
  const [hydrated, setHydrated] = useState(false);
  const [expandedState, setExpandedState] = useState<{
    key: TimelineEvent[] | null;
    set: Set<Tradition>;
  }>({ key: null, set: new Set() });
  const trackRefs = useRef<Map<Tradition, HTMLElement>>(new Map());

  useEffect(() => {
    const syncFromUrl = () => {
      const hashRaw = window.location.hash.replace(/^#/, "");
      if (hashRaw && !hashRaw.includes("=")) return;
      const params = new URLSearchParams(
        hashRaw || window.location.search.replace(/^\?/, ""),
      );
      const s = params.get("study");
      setSelectedStudy(s && studyMap.has(s) ? s : "all");
      const area = areas.find((a) => a === params.get("area"));
      setSelectedArea(area ?? "all");
      setView(params.get("view") === "tracks" ? "tracks" : "stream");
      const era = HISTORICAL_ERAS.find((e) => e.id === params.get("era"));
      setSelectedEra(era?.id ?? "all");
    };
    syncFromUrl();
    setHydrated(true);
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (selectedStudy !== "all") params.set("study", selectedStudy);
    if (selectedArea !== "all") params.set("area", selectedArea);
    if (view !== "stream") params.set("view", view);
    if (selectedEra !== "all") params.set("era", selectedEra);
    const qs = params.toString();
    const nextUrl = qs
      ? `${window.location.pathname}#${qs}`
      : window.location.pathname;
    if (
      `${window.location.pathname}${window.location.search}${window.location.hash}` !==
      nextUrl
    ) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [hydrated, selectedStudy, selectedArea, view, selectedEra]);

  const tokens = useMemo(() => tokenizeQuery(query), [query]);

  const filtered = useMemo(() => {
    return allTimelineEvents.filter((ev) => {
      if (!activeTraditions.has(ev.tradition)) return false;
      if (selectedStudy !== "all" && !ev.studyIds.includes(selectedStudy)) {
        return false;
      }
      if (selectedArea !== "all" && !ev.areas.includes(selectedArea)) {
        return false;
      }
      if (selectedEra !== "all" && getEraForYear(ev.year) !== selectedEra) {
        return false;
      }
      if (kindFilter === "standards" && ev.kind === "witness") return false;
      if (kindFilter === "witnesses" && ev.kind !== "witness") return false;
      if (!tokens.length) return true;
      return matchesTokens(
        `${ev.title} ${ev.author} ${ev.tradition} ${ev.date} ${ev.excerpt}`,
        tokens,
      );
    });
  }, [
    activeTraditions,
    selectedStudy,
    selectedArea,
    selectedEra,
    kindFilter,
    tokens,
  ]);

  const { visible, sentinel, hasMore, showAll, showMore } = useProgressiveList(
    filtered,
    20,
    view === "stream",
  );

  const eraGroups = useMemo(() => {
    const visibleByEra = new Map<HistoricalEraId, TimelineEvent[]>();
    const totalByEra = new Map<HistoricalEraId, number>();
    for (const ev of visible) {
      const id = getEraForYear(ev.year);
      const list = visibleByEra.get(id);
      if (list) list.push(ev);
      else visibleByEra.set(id, [ev]);
    }
    for (const ev of filtered) {
      const id = getEraForYear(ev.year);
      totalByEra.set(id, (totalByEra.get(id) ?? 0) + 1);
    }
    return HISTORICAL_ERAS.map((era) => ({
      era,
      events: visibleByEra.get(era.id) ?? [],
      totalCount: totalByEra.get(era.id) ?? 0,
    })).filter((group) => group.events.length > 0);
  }, [visible, filtered]);

  const tradEventsMap = useMemo(() => {
    const map = new Map<Tradition, TimelineEvent[]>();
    for (const ev of filtered) {
      const list = map.get(ev.tradition);
      if (list) list.push(ev);
      else map.set(ev.tradition, [ev]);
    }
    return map;
  }, [filtered]);

  const activeTradList = useMemo(
    () =>
      traditions.filter(
        (t) =>
          activeTraditions.has(t) && (tradEventsMap.get(t)?.length ?? 0) > 0,
      ),
    [activeTraditions, tradEventsMap],
  );

  const expandedTracks =
    expandedState.key === filtered ? expandedState.set : undefined;

  function toggleTradition(t: Tradition) {
    setActiveTraditions((prev) => {
      const next = new Set(prev);
      if (next.has(t) && next.size > 1) next.delete(t);
      else next.add(t);
      return next;
    });
  }

  const activeStudyObj =
    selectedStudy !== "all" ? studyMap.get(selectedStudy) : undefined;

  return (
    <main className="wrap ref-page timeline-page flow" id="main-content">
      <div className="ref-header flow">
        <h1>Historical Theology Timeline</h1>
        <p>
          Explore two millennia of Christian councils, confessions, and primary
          witnesses across parallel tradition tracks. Select any doctrine to
          trace its historical development.
        </p>
        {activeStudyObj && (
          <div className="timeline-study-banner">
            <div>
              <strong>Tracing doctrine: {activeStudyObj.title}</strong>
              <p>{activeStudyObj.claim}</p>
            </div>
            <div className="study-actions-bar">
              <Link
                href={`/studies/${activeStudyObj.id}/`}
                className="pill-btn"
              >
                Open study <ArrowUpRight aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="mini-action"
                onClick={() => setSelectedStudy("all")}
              >
                Show all doctrines
              </button>
            </div>
          </div>
        )}
      </div>

      <section className="timeline-controls" aria-label="Timeline filters">
        <div className="timeline-top-row">
          <SegmentedControl
            className="mode-switch"
            aria-label="Timeline layout"
            value={view}
            onValueChange={(v) => setView(v as "stream" | "tracks")}
          >
            <SegmentedControlItem value="stream">
              <GitFork aria-hidden="true" />
              Chronological Eras
            </SegmentedControlItem>
            <SegmentedControlItem value="tracks">
              <Columns2 aria-hidden="true" />
              Tradition Tracks
            </SegmentedControlItem>
          </SegmentedControl>

          <div className="select-wrap">
            <select
              aria-label="Trace a specific doctrine"
              value={selectedStudy}
              onChange={(e) => setSelectedStudy(e.currentTarget.value)}
            >
              <option value="all">
                All {studies.length} doctrinal studies
              </option>
              {areas.map((a) => (
                <optgroup key={a} label={fields[a][0]}>
                  {studies
                    .filter((s) => s.area === a)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" />
          </div>

          <div className="select-wrap">
            <select
              aria-label="Filter by doctrinal area"
              value={selectedArea}
              onChange={(e) =>
                setSelectedArea(e.currentTarget.value as "all" | Area)
              }
            >
              <option value="all">All doctrinal areas</option>
              {areas.map((a) => (
                <option key={a} value={a}>
                  {fields[a][0]}
                </option>
              ))}
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" />
          </div>

          <div className="select-wrap">
            <select
              aria-label="Filter by event type"
              value={kindFilter}
              onChange={(e) =>
                setKindFilter(
                  e.currentTarget.value as "all" | "standards" | "witnesses",
                )
              }
            >
              <option value="all">Councils, confessions &amp; witnesses</option>
              <option value="standards">Councils &amp; confessions only</option>
              <option value="witnesses">Individual theologians only</option>
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" />
          </div>

          <input
            ref={search}
            type="search"
            aria-label="Search historical timeline"
            placeholder="Search councils, authors, texts…"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
          />
        </div>

        <fieldset className="timeline-era-pills" aria-label="Filter by era">
          <button
            type="button"
            className="search-chip"
            aria-pressed={selectedEra === "all"}
            onClick={() => setSelectedEra("all")}
          >
            All eras
          </button>
          {HISTORICAL_ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              className="search-chip"
              aria-pressed={selectedEra === era.id}
              onClick={() => setSelectedEra(era.id)}
            >
              {era.label} ({era.span})
            </button>
          ))}
        </fieldset>

        <fieldset className="matrix-trad-pills" aria-label="Filter traditions">
          {traditions.map((t) => (
            <button
              key={t}
              type="button"
              className={`trad-toggle ${traditionClass(t)}`}
              aria-pressed={activeTraditions.has(t)}
              onClick={() => toggleTradition(t)}
            >
              <span className="tradition-dot" aria-hidden="true" />
              {t}
            </button>
          ))}
        </fieldset>

        <div className="timeline-summary">
          <p className="method" aria-live="polite">
            <strong>{filtered.length}</strong> historical{" "}
            {filtered.length === 1 ? "event" : "events"} across{" "}
            <strong>{activeTradList.length}</strong>{" "}
            {activeTradList.length === 1 ? "tradition" : "traditions"}.
          </p>
          {hasMore && (
            <button className="pill-btn" type="button" onClick={showAll}>
              Show all {filtered.length} events
            </button>
          )}
          {(selectedStudy !== "all" ||
            selectedArea !== "all" ||
            selectedEra !== "all" ||
            kindFilter !== "all" ||
            query ||
            activeTraditions.size !== traditions.length) && (
            <button
              type="button"
              className="pill-btn"
              onClick={() => {
                setSelectedStudy("all");
                setSelectedArea("all");
                setSelectedEra("all");
                setKindFilter("all");
                setQuery("");
                setActiveTraditions(new Set(traditions));
                search.current?.focus();
              }}
            >
              Reset timeline filters
            </button>
          )}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="empty">
          <h2>No timeline events match those filters</h2>
          <p>
            Broaden the era, tradition, or doctrine filter to see more history.
          </p>
        </div>
      ) : view === "stream" ? (
        <div className="timeline-eras">
          {eraGroups.map(({ era, events, totalCount }) => (
            <section key={era.id} className="timeline-era-section">
              <div className="timeline-era-head">
                <h2>{era.label}</h2>
                <span>
                  {era.span} · {totalCount} events
                </span>
              </div>
              <ol className="timeline-stream-list">
                {events.map((ev) => {
                  const saved = Boolean(
                    ev.sourceId && savedSet.has(ev.sourceId),
                  );
                  return (
                    <TimelineCard
                      key={ev.id}
                      ev={ev}
                      saved={saved}
                      toggleQuote={toggleQuote}
                      setInspected={setInspected}
                    />
                  );
                })}
              </ol>
            </section>
          ))}
          {hasMore && (
            <button
              ref={sentinel}
              type="button"
              className="pill-btn"
              onClick={showMore}
            >
              Show more events ({visible.length} of {filtered.length})
            </button>
          )}
        </div>
      ) : (
        <div className="timeline-tracks-wrap">
          {activeTradList.length > 1 && (
            <nav
              className="timeline-track-jumps"
              aria-label="Jump to tradition track"
            >
              {activeTradList.map((trad) => (
                <button
                  key={trad}
                  type="button"
                  className={`search-chip ${traditionClass(trad)}`}
                  onClick={() =>
                    trackRefs.current.get(trad)?.scrollIntoView({
                      behavior: "smooth",
                      inline: "start",
                      block: "nearest",
                    })
                  }
                >
                  <span className="tradition-dot" aria-hidden="true" />
                  {trad} ({tradEventsMap.get(trad)?.length ?? 0})
                </button>
              ))}
            </nav>
          )}
          <div className="timeline-tracks-scroll">
            <div
              className="timeline-tracks-grid"
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, activeTradList.length)}, minmax(260px, 1fr))`,
              }}
            >
              {activeTradList.map((trad) => {
                const tradEvents = tradEventsMap.get(trad) ?? [];
                const isExpanded = expandedTracks?.has(trad) ?? false;
                const shownEvents = isExpanded
                  ? tradEvents
                  : tradEvents.slice(0, 12);
                return (
                  <section
                    key={trad}
                    ref={(el) => {
                      if (el) trackRefs.current.set(trad, el);
                      else trackRefs.current.delete(trad);
                    }}
                    className={`timeline-track ${traditionClass(trad)}`}
                  >
                    <div className="timeline-track-head">
                      <span className="tradition-line">
                        <span className="tradition-dot" aria-hidden="true" />
                        <strong>{trad}</strong>
                      </span>
                      <small>{tradEvents.length} events</small>
                    </div>
                    <ol className="timeline-track-list">
                      {shownEvents.map((ev) => (
                        <li key={ev.id} className="timeline-track-item">
                          <div className="timeline-card-meta">
                            <time>{ev.date}</time>
                            {ev.kind !== "witness" && (
                              <span className="timeline-kind-pill">
                                {ev.kind === "council"
                                  ? "Council"
                                  : "Confession"}
                              </span>
                            )}
                          </div>
                          <h4>{ev.title}</h4>
                          {ev.excerpt && (
                            <p className="timeline-excerpt">
                              “{ev.excerpt.slice(0, 140)}
                              {ev.excerpt.length > 140 ? "…" : ""}”
                            </p>
                          )}
                          <div className="evidence-actions">
                            {ev.sourceId && (
                              <button
                                type="button"
                                className="mini-action"
                                onClick={() => {
                                  const res = resolveSourceById(ev.sourceId!);
                                  if (res) setInspected(res);
                                }}
                              >
                                Inspect
                              </button>
                            )}
                            {ev.studyIds[0] && (
                              <Link
                                href={`/studies/${ev.studyIds[0]}/`}
                                className="mini-action"
                              >
                                Study
                              </Link>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                    {!isExpanded && tradEvents.length > 12 && (
                      <button
                        type="button"
                        className="pill-btn timeline-track-more"
                        onClick={() =>
                          setExpandedState((prev) => {
                            const next = new Set(
                              prev.key === filtered ? prev.set : undefined,
                            );
                            next.add(trad);
                            return { key: filtered, set: next };
                          })
                        }
                      >
                        Show all {tradEvents.length} {trad} events
                      </button>
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <WitnessDetailModal
        source={inspected}
        saved={Boolean(inspected && savedSet.has(inspected.id))}
        onClose={() => setInspected(undefined)}
        onToggleSave={toggleQuote}
      />
    </main>
  );
}
