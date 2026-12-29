import { useMemo, useRef, useState } from "react";
import {
  GitBranch,
  ChevronUp,
  ChevronDown,
  ArrowDownRight,
  BookOpen,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import {
  displayYear,
  splitMilestones,
  type Entry,
  type SplitMilestone,
  type Tradition,
} from "../catalog";
import { Badge } from "./Badge";

const LANE_Y: Record<Tradition, number> = {
  "Eastern Orthodox": 52,
  "Roman Catholic": 104,
  Lutheran: 156,
  "Early Church": 208,
  Anglican: 208,
  Wesleyan: 260,
  Pentecostal: 312,
  Reformed: 364,
  Anabaptist: 416,
  Baptist: 468,
};

const COLORS: Record<Tradition, string> = {
  "Early Church": "#a24a59",
  "Eastern Orthodox": "#d3a023",
  "Roman Catholic": "#9065bd",
  Lutheran: "#df7528",
  Anglican: "#2b8a9c",
  Wesleyan: "#c44d34",
  Pentecostal: "#b8528e",
  Reformed: "#379068",
  Anabaptist: "#6c8733",
  Baptist: "#467dc6",
};

const RIGHT_LANES: readonly Tradition[] = [
  "Eastern Orthodox",
  "Roman Catholic",
  "Lutheran",
  "Anglican",
  "Wesleyan",
  "Pentecostal",
  "Reformed",
  "Anabaptist",
  "Baptist",
];

// Piecewise-linear monotonic year -> X mapping across patristic & modern eras
const BREAKPOINTS: readonly [number, number][] = [
  [90, 44],
  [200, 96],
  [300, 146],
  [450, 274],
  [530, 304],
  [1054, 330],
  [1517, 412],
  [1550, 476],
  [1644, 536],
  [1700, 578],
  [1784, 622],
  [1860, 668],
  [1906, 696],
  [2000, 778],
];

function yearToX(year: number): number {
  if (year <= BREAKPOINTS[0][0]) return BREAKPOINTS[0][1];
  for (let i = 1; i < BREAKPOINTS.length; i++) {
    const [y0, x0] = BREAKPOINTS[i - 1];
    const [y1, x1] = BREAKPOINTS[i];
    if (year <= y1) {
      const t = (year - y0) / (y1 - y0);
      return x0 + t * (x1 - x0);
    }
  }
  return BREAKPOINTS[BREAKPOINTS.length - 1][1];
}

type PlottedNode = {
  entry: Entry;
  x: number;
  y: number;
};

const MILESTONE_POS: Record<string, { x: number; y: number }> = {
  "schism-1054": { x: 330, y: 208 },
  "reformation-1517": { x: 412, y: 208 },
  "baptist-17c": { x: 536, y: 364 },
  "wesleyan-18c": { x: 622, y: 208 },
  "pentecostal-20c": { x: 696, y: 260 },
};

const AXIS_TICKS: readonly { label: string; x: number }[] = [
  { label: "c. 96", x: 48 },
  { label: "451", x: 274 },
  { label: "1054", x: 330 },
  { label: "1517", x: 412 },
  { label: "1644", x: 536 },
  { label: "1784", x: 622 },
  { label: "1906", x: 696 },
  { label: "1992", x: 774 },
];

type Props = {
  entries: readonly Entry[];
  matchingIds: ReadonlySet<string>;
  activeTraditions: readonly Tradition[];
  savedSet: ReadonlySet<string>;
  onToggleTradition: (t: Tradition) => void;
  onSelectEntry: (e: Entry) => void;
  onJumpToEntry: (id: string) => void;
};

// Frame the first fork on narrow screens, leaving room to swipe in both directions.
function frameFirstSplit(map: HTMLDivElement | null) {
  if (map && map.scrollWidth > map.clientWidth) {
    map.scrollLeft = map.scrollWidth * 0.46 - map.clientWidth / 2;
  }
}

export function TraditionTree({
  entries,
  matchingIds,
  activeTraditions,
  savedSet,
  onToggleTradition,
  onSelectEntry,
  onJumpToEntry,
}: Props) {
  const [open, setOpen] = useState(true);
  const [hoveredEntry, setHoveredEntry] = useState<Entry | null>(null);
  const [pinnedEntry, setPinnedEntry] = useState<Entry | null>(null);
  const [focusedNodeIdx, setFocusedNodeIdx] = useState(0);
  const [selectedMilestone, setSelectedMilestone] =
    useState<SplitMilestone | null>(splitMilestones[0]);
  const lastPointerType = useRef<string>("mouse");
  const nodeRefs = useRef<Array<SVGGElement | null>>([]);
  const activeEntry = pinnedEntry ?? hoveredEntry;

  const dense = entries.length > 60;
  const nodes = useMemo<PlottedNode[]>(() => {
    const MIN_GAP = dense ? 12 : 17;
    const MAX_X = 782;
    const byTradition = new Map<Tradition, Entry[]>();
    for (const entry of entries) {
      const list = byTradition.get(entry.tradition) ?? [];
      list.push(entry);
      byTradition.set(entry.tradition, list);
    }
    const LANE_START: Partial<Record<Tradition, number>> = {
      "Eastern Orthodox": 410,
      Lutheran: 454,
      Anglican: 454,
      Reformed: 454,
      Anabaptist: 468,
      Baptist: dense ? 554 : 562,
      Wesleyan: dense ? 640 : 648,
      Pentecostal: dense ? 712 : 718,
    };
    const LANE_FORK: Partial<Record<Tradition, number>> = {
      Reformed: MILESTONE_POS["baptist-17c"].x,
      Anglican: MILESTONE_POS["wesleyan-18c"].x,
      Wesleyan: MILESTONE_POS["pentecostal-20c"].x,
    };
    const result: PlottedNode[] = [];
    for (const [tradition, list] of byTradition) {
      const sorted = [...list].sort((a, b) => a.year - b.year);
      const y = LANE_Y[tradition];
      // Stack nearby dates in busy lanes so quotations stay on their branch.
      const columns: { x: number; items: Entry[] }[] = [];
      const capacity = dense ? 3 : sorted.length > 6 ? 3 : 1;
      const fork = LANE_FORK[tradition];
      const nearFork = (x: number) =>
        fork !== undefined && Math.abs(x - fork) < MIN_GAP;
      for (const entry of sorted) {
        const previous = columns.at(-1);
        const date = yearToX(entry.year);
        const western = tradition === "Roman Catholic" && entry.year < 1517;
        const prevWestern = previous
          ? tradition === "Roman Catholic" && previous.items[0].year < 1517
          : false;
        if (
          previous &&
          (dense ? western === prevWestern : !western) &&
          previous.items.length < capacity &&
          date < previous.x + MIN_GAP
        ) {
          previous.items.push(entry);
          continue;
        }
        const start =
          tradition === "Roman Catholic"
            ? western
              ? 350
              : 454
            : (LANE_START[tradition] ?? 0);
        const x = Math.max(date, start, previous ? previous.x + MIN_GAP : 0);
        columns.push({
          x: nearFork(x) && fork !== undefined ? fork + MIN_GAP : x,
          items: [entry],
        });
      }
      let limit = tradition === "Early Church" ? 310 : MAX_X;
      for (let i = columns.length - 1; i >= 0; i--) {
        const western =
          tradition === "Roman Catholic" && columns[i].items[0].year < 1517;
        const colLimit = western ? Math.min(limit, 394) : limit;
        const x = Math.min(columns[i].x, colLimit);
        columns[i].x = nearFork(x) && fork !== undefined ? fork - MIN_GAP : x;
        limit = columns[i].x - MIN_GAP;
      }
      for (const { x, items } of columns) {
        items.forEach((entry, i) => {
          const western = tradition === "Roman Catholic" && entry.year < 1517;
          const center = western ? 208 : y;
          result.push({
            entry,
            x,
            y: center + (i - (items.length - 1) / 2) * MIN_GAP,
          });
        });
      }
    }
    return result;
  }, [entries, dense]);

  const countsByTradition = useMemo(() => {
    const map = new Map<Tradition, number>();
    for (const entry of entries) {
      if (matchingIds.has(entry.id)) {
        map.set(entry.tradition, (map.get(entry.tradition) ?? 0) + 1);
      }
    }
    return map;
  }, [entries, matchingIds]);

  const isActive = (t: Tradition) => activeTraditions.includes(t);
  const westActive =
    isActive("Roman Catholic") ||
    isActive("Lutheran") ||
    isActive("Anglican") ||
    isActive("Wesleyan") ||
    isActive("Pentecostal") ||
    isActive("Reformed") ||
    isActive("Anabaptist") ||
    isActive("Baptist");
  const earlyActive = isActive("Early Church");

  const activeBranches = selectedMilestone?.branches ?? [];

  return (
    <section
      className="branch-card"
      aria-label="Historical split of Christian traditions"
    >
      <div className="branch-head">
        <div className="branch-title">
          <GitBranch />
          <div>
            <strong>How Traditions Split</strong>
            <span className="branch-sub-desktop">
              {entries.length} quotations · Select a split or node to inspect
            </span>
            <span className="branch-sub-mobile">Swipe to explore splits</span>
          </div>
        </div>
        <button
          type="button"
          className="branch-toggle"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Hide map" : "Show map"}
          {open ? <ChevronUp /> : <ChevronDown />}
        </button>
      </div>

      {open && (
        <>
          <div className="branch-scroll" ref={frameFirstSplit}>
            {/* biome-ignore lint/a11y/useSemanticElements: interactive SVG diagram uses role="group" for SVG children */}
            <svg
              className="branch-svg"
              viewBox="0 0 920 512"
              role="group"
              aria-label="Branching timeline showing the Early Church splitting at the 1054 Great Schism into Eastern Orthodox and Western Christianity, the 1517 Protestant Reformation branching Lutheran, Anglican, Reformed, and Anabaptist streams, 17th-century Baptist dissent, 18th-century Wesleyan Methodism, and 20th-century Pentecostalism."
            >
              {/* Subtle vertical era guide lines */}
              <g className="branch-guides">
                <line
                  x1="330"
                  y1="26"
                  x2="330"
                  y2="486"
                  stroke="var(--rule)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1="412"
                  y1="26"
                  x2="412"
                  y2="486"
                  stroke="var(--rule)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1="536"
                  y1="364"
                  x2="536"
                  y2="486"
                  stroke="var(--rule)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1="622"
                  y1="208"
                  x2="622"
                  y2="280"
                  stroke="var(--rule)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1="696"
                  y1="260"
                  x2="696"
                  y2="332"
                  stroke="var(--rule)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                {/* Era band caption */}
                <text x="168" y="18" textAnchor="middle" className="svg-era">
                  SHARED PATRISTIC ERA
                </text>
                <text x="612" y="18" textAnchor="middle" className="svg-era">
                  POST-REFORMATION &amp; MODERN STREAMS
                </text>
              </g>

              {/* Early Church shared trunk */}
              <path
                d="M 24 208 L 330 208"
                fill="none"
                stroke={COLORS["Early Church"]}
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity={earlyActive ? 0.92 : 0.25}
              />

              {/* 1054 -> Eastern Orthodox (curves up) */}
              <path
                d="M 330 208 C 370 208, 370 52, 412 52 L 786 52"
                fill="none"
                stroke={COLORS["Eastern Orthodox"]}
                strokeWidth={
                  activeBranches.includes("Eastern Orthodox") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Eastern Orthodox") ? 0.92 : 0.2}
              />

              {/* 1054 -> Western Church trunk to 1517 */}
              <path
                d="M 330 208 L 412 208"
                fill="none"
                stroke="#7d6e8f"
                strokeWidth="3"
                strokeLinecap="round"
                opacity={westActive ? 0.85 : 0.22}
              />
              <text
                x="371"
                y="226"
                textAnchor="middle"
                className="svg-sublabel"
                opacity={westActive ? 0.85 : 0.35}
              >
                Western
              </text>

              {/* 1517 -> Roman Catholic */}
              <path
                d="M 412 208 C 434 208, 434 104, 456 104 L 786 104"
                fill="none"
                stroke={COLORS["Roman Catholic"]}
                strokeWidth={
                  activeBranches.includes("Roman Catholic") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Roman Catholic") ? 0.92 : 0.2}
              />

              {/* 1517 -> Lutheran */}
              <path
                d="M 412 208 C 434 208, 434 156, 456 156 L 786 156"
                fill="none"
                stroke={COLORS["Lutheran"]}
                strokeWidth={
                  activeBranches.includes("Lutheran") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Lutheran") ? 0.92 : 0.2}
              />

              {/* 1517/1534 -> Anglican */}
              <path
                d="M 412 208 L 786 208"
                fill="none"
                stroke={COLORS["Anglican"]}
                strokeWidth={
                  activeBranches.includes("Anglican") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Anglican") ? 0.92 : 0.2}
              />

              {/* 18th c. Anglican -> Wesleyan */}
              <path
                d="M 622 208 C 636 208, 634 260, 650 260 L 786 260"
                fill="none"
                stroke={COLORS["Wesleyan"]}
                strokeWidth={
                  activeBranches.includes("Wesleyan") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Wesleyan") ? 0.92 : 0.2}
              />

              {/* 20th c. Wesleyan -> Pentecostal */}
              <path
                d="M 696 260 C 708 260, 706 312, 720 312 L 786 312"
                fill="none"
                stroke={COLORS["Pentecostal"]}
                strokeWidth={
                  activeBranches.includes("Pentecostal") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Pentecostal") ? 0.92 : 0.2}
              />

              {/* 1517 -> Reformed */}
              <path
                d="M 412 208 C 434 208, 434 364, 456 364 L 786 364"
                fill="none"
                stroke={COLORS["Reformed"]}
                strokeWidth={
                  activeBranches.includes("Reformed") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Reformed") ? 0.92 : 0.2}
              />

              {/* 1525/1527 Reformed -> Anabaptist */}
              <path
                d="M 444 364 C 458 364, 456 416, 472 416 L 786 416"
                fill="none"
                stroke={COLORS["Anabaptist"]}
                strokeWidth={
                  activeBranches.includes("Anabaptist") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Anabaptist") ? 0.92 : 0.2}
              />

              {/* 17th c. Reformed -> Baptist */}
              <path
                d="M 536 364 C 550 364, 548 468, 564 468 L 786 468"
                fill="none"
                stroke={COLORS["Baptist"]}
                strokeWidth={
                  activeBranches.includes("Baptist") && !hoveredEntry
                    ? 3.4
                    : 2.6
                }
                strokeLinecap="round"
                opacity={isActive("Baptist") ? 0.92 : 0.2}
              />

              {/* Clickable Early Church label above trunk */}
              {/* biome-ignore lint/a11y/useSemanticElements: SVG <g> element cannot be a native HTML <button> */}
              <g
                className="svg-lane-btn"
                role="button"
                tabIndex={0}
                aria-pressed={earlyActive}
                aria-label={`Toggle Early Church (${countsByTradition.get("Early Church") ?? 0} matching quotes)`}
                onClick={() => onToggleTradition("Early Church")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onToggleTradition("Early Church");
                  }
                }}
              >
                <rect
                  x="24"
                  y="162"
                  width="126"
                  height="24"
                  rx="12"
                  fill={earlyActive ? "var(--red-soft)" : "var(--subtle)"}
                  stroke={earlyActive ? COLORS["Early Church"] : "var(--line)"}
                  strokeWidth="1"
                />
                <circle
                  cx="37"
                  cy="174"
                  r="4"
                  fill={COLORS["Early Church"]}
                  opacity={earlyActive ? 1 : 0.4}
                />
                <text
                  x="47"
                  y="178"
                  className="svg-lane-text"
                  fill={earlyActive ? "var(--red)" : "var(--muted)"}
                >
                  Early Church ({countsByTradition.get("Early Church") ?? 0})
                </text>
              </g>

              {/* Right-side clickable Tradition lane labels */}
              {RIGHT_LANES.map((t) => {
                const y = LANE_Y[t];
                const on = isActive(t);
                const count = countsByTradition.get(t) ?? 0;
                return (
                  /* biome-ignore lint/a11y/useSemanticElements: SVG <g> element cannot be a native HTML <button> */
                  <g
                    key={t}
                    className="svg-lane-btn"
                    role="button"
                    tabIndex={0}
                    aria-pressed={on}
                    aria-label={`Toggle ${t} (${count} matching quotes)`}
                    onClick={() => onToggleTradition(t)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onToggleTradition(t);
                      }
                    }}
                  >
                    <rect
                      x="794"
                      y={y - 12}
                      width="120"
                      height="24"
                      rx="6"
                      fill={on ? "var(--surface)" : "var(--subtle)"}
                      stroke={on ? COLORS[t] : "var(--line)"}
                      strokeWidth={on ? 1.15 : 1}
                    />
                    <circle
                      cx="805"
                      cy={y}
                      r="3.8"
                      fill={COLORS[t]}
                      opacity={on ? 1 : 0.35}
                    />
                    <text
                      x="814"
                      y={y + 4}
                      className="svg-lane-text"
                      fill={on ? "var(--ink)" : "var(--muted)"}
                    >
                      {t === "Eastern Orthodox"
                        ? "E. Orthodox"
                        : t === "Roman Catholic"
                          ? "R. Catholic"
                          : t}
                    </text>
                    <text
                      x="906"
                      y={y + 4}
                      textAnchor="end"
                      className="svg-lane-count"
                      fill={on ? "var(--ink-2)" : "var(--muted)"}
                    >
                      {count}
                    </text>
                  </g>
                );
              })}

              {/* Historical split milestone diamonds & callout tags */}
              {splitMilestones.map((m) => {
                const pos = MILESTONE_POS[m.id];
                const isSelected =
                  selectedMilestone?.id === m.id && !activeEntry;
                const topTag =
                  m.id === "schism-1054" || m.id === "reformation-1517";
                return (
                  /* biome-ignore lint/a11y/useSemanticElements: SVG <g> element cannot be a native HTML <button> */
                  <g
                    key={m.id}
                    className="svg-milestone"
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    aria-label={`${m.label} ${m.title}`}
                    onClick={() => {
                      setPinnedEntry(null);
                      setHoveredEntry(null);
                      setSelectedMilestone(m);
                    }}
                    onMouseEnter={() => {
                      if (!pinnedEntry) {
                        setHoveredEntry(null);
                        setSelectedMilestone(m);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setPinnedEntry(null);
                        setHoveredEntry(null);
                        setSelectedMilestone(m);
                      }
                    }}
                  >
                    {/* Top callout badge for major splits */}
                    {topTag && (
                      <g>
                        <rect
                          x={m.id === "schism-1054" ? pos.x - 45 : pos.x - 42}
                          y="26"
                          width={m.id === "schism-1054" ? 90 : 108}
                          height="20"
                          rx="10"
                          fill={isSelected ? "var(--red)" : "var(--fork-bg)"}
                          stroke={
                            isSelected ? "var(--red)" : "var(--fork-border)"
                          }
                          strokeWidth="1"
                        />
                        <text
                          x={m.id === "schism-1054" ? pos.x : pos.x + 12}
                          y="39.5"
                          textAnchor="middle"
                          className="svg-milestone-tag"
                          fill={isSelected ? "var(--on-red)" : "var(--ink-2)"}
                        >
                          {m.label} ·{" "}
                          {m.id === "schism-1054" ? "Schism" : "Reformation"}
                        </text>
                      </g>
                    )}
                    {/* Diamond split junction marker */}
                    <polygon
                      points={`${pos.x},${pos.y - 7.5} ${pos.x + 7.5},${pos.y} ${pos.x},${pos.y + 7.5} ${pos.x - 7.5},${pos.y}`}
                      fill={isSelected ? "var(--red)" : "var(--surface)"}
                      stroke={isSelected ? "var(--red)" : "var(--rule)"}
                      strokeWidth="2"
                    />
                    {!topTag && (
                      <text
                        x={pos.x - 4}
                        y={pos.y + 22}
                        textAnchor="end"
                        className="svg-sublabel"
                        fill={isSelected ? "var(--red)" : "var(--muted)"}
                        fontWeight={isSelected ? 650 : 500}
                      >
                        {m.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Quotation Nodes */}
              {nodes.map(({ entry, x, y }, nodeIdx) => {
                const matched = matchingIds.has(entry.id);
                const isSaved = savedSet.has(entry.id);
                const isHovered = activeEntry?.id === entry.id;
                const fill = COLORS[entry.tradition];
                const clampedFocusIdx = Math.min(
                  focusedNodeIdx,
                  Math.max(0, nodes.length - 1),
                );
                return (
                  /* biome-ignore lint/a11y/useSemanticElements: SVG <g> element cannot be a native HTML <button> */
                  <g
                    key={entry.id}
                    ref={(el) => {
                      nodeRefs.current[nodeIdx] = el;
                    }}
                    className={
                      "svg-node" +
                      (matched ? " matched" : " dimmed") +
                      (isHovered ? " hovered" : "")
                    }
                    role="button"
                    tabIndex={nodeIdx === clampedFocusIdx ? 0 : -1}
                    aria-pressed={pinnedEntry?.id === entry.id}
                    aria-label={`${entry.author}, ${displayYear(entry)} — ${entry.title}, ${entry.section} (${entry.topic})`}
                    onPointerDown={(e) => {
                      lastPointerType.current = e.pointerType;
                    }}
                    onMouseEnter={() => {
                      if (lastPointerType.current !== "touch" && !pinnedEntry) {
                        setHoveredEntry(entry);
                      }
                    }}
                    onFocus={() => {
                      setFocusedNodeIdx(nodeIdx);
                      if (!pinnedEntry) setHoveredEntry(entry);
                    }}
                    onClick={() => {
                      if (pinnedEntry?.id === entry.id) {
                        onSelectEntry(entry);
                        return;
                      }
                      setPinnedEntry(entry);
                      setHoveredEntry(entry);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                        e.preventDefault();
                        const next = (nodeIdx + 1) % nodes.length;
                        setFocusedNodeIdx(next);
                        nodeRefs.current[next]?.focus();
                      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                        e.preventDefault();
                        const prev =
                          (nodeIdx - 1 + nodes.length) % nodes.length;
                        setFocusedNodeIdx(prev);
                        nodeRefs.current[prev]?.focus();
                      } else if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectEntry(entry);
                      }
                    }}
                  >
                    {/* Invisible generous hit target */}
                    <circle
                      cx={x}
                      cy={y}
                      r={dense ? 6 : 11}
                      fill="transparent"
                    />
                    {/* Hover or saved outer halo */}
                    {(isHovered || (isSaved && matched)) && (
                      <circle
                        cx={x}
                        cy={y}
                        r={
                          dense
                            ? isHovered
                              ? 7.5
                              : 6.2
                            : isHovered
                              ? 10.5
                              : 8.5
                        }
                        fill="none"
                        stroke={isHovered ? fill : "var(--red)"}
                        strokeWidth={isHovered ? 1.8 : 1.3}
                        opacity={isHovered ? 0.55 : 0.75}
                      />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={
                        dense
                          ? isHovered
                            ? 5.6
                            : matched
                              ? 4.2
                              : 3
                          : isHovered
                            ? 7.2
                            : matched
                              ? 5.6
                              : 4
                      }
                      fill={matched ? fill : "var(--paper)"}
                      stroke={matched ? "var(--surface)" : fill}
                      strokeWidth={
                        dense ? (matched ? 1.5 : 1.1) : matched ? 2 : 1.4
                      }
                      opacity={matched ? 1 : 0.45}
                    />
                  </g>
                );
              })}

              {/* Bottom chronological tick labels */}
              <g className="branch-axis">
                <line
                  x1="24"
                  y1="490"
                  x2="786"
                  y2="490"
                  stroke="var(--line)"
                  strokeWidth="1"
                />
                {AXIS_TICKS.map((tick) => (
                  <text
                    key={tick.label}
                    x={tick.x}
                    y="505"
                    textAnchor="middle"
                    className="svg-tick"
                  >
                    {tick.label}
                  </text>
                ))}
              </g>
            </svg>
          </div>

          <div className="branch-inspector">
            {activeEntry ? (
              <div className="inspector-quote">
                <div className="inspector-meta">
                  <Badge name={activeEntry.tradition} />
                  <strong>
                    {activeEntry.author} · {displayYear(activeEntry)}
                  </strong>
                  <span className="tag">{activeEntry.topic}</span>
                </div>
                <p className="inspector-excerpt">“{activeEntry.quote}”</p>
                <div className="inspector-actions">
                  <button
                    type="button"
                    onClick={() => onSelectEntry(activeEntry)}
                  >
                    <BookOpen aria-hidden="true" /> Read full note
                  </button>
                  {matchingIds.has(activeEntry.id) && (
                    <button
                      type="button"
                      onClick={() => onJumpToEntry(activeEntry.id)}
                    >
                      <ArrowDownRight aria-hidden="true" /> Scroll to timeline
                    </button>
                  )}
                  <button
                    type="button"
                    className="inspector-dismiss"
                    onClick={() => {
                      setPinnedEntry(null);
                      setHoveredEntry(null);
                    }}
                  >
                    View splits
                  </button>
                </div>
              </div>
            ) : (
              <Tabs
                className="inspector-milestone"
                value={selectedMilestone?.id ?? splitMilestones[0].id}
                onValueChange={(nextId) => {
                  const found = splitMilestones.find((m) => m.id === nextId);
                  if (found) setSelectedMilestone(found);
                }}
              >
                <TabsList
                  className="milestone-pills"
                  aria-label="Historical splits"
                >
                  {splitMilestones.map((m) => {
                    const isSelected = selectedMilestone?.id === m.id;
                    return (
                      <TabsTab
                        key={m.id}
                        value={m.id}
                        className={
                          "milestone-pill" + (isSelected ? " active" : "")
                        }
                      >
                        {m.label} · {m.title}
                      </TabsTab>
                    );
                  })}
                </TabsList>
                {splitMilestones.map((m) => (
                  <TabsPanel key={m.id} value={m.id} className="milestone-body">
                    <div className="milestone-branches">
                      <Badge name={m.from} subtle />
                      <span className="split-arrow" aria-hidden="true">
                        →
                      </span>
                      {m.branches.map((b) => (
                        <Badge key={b} name={b} />
                      ))}
                    </div>
                    <p>{m.summary}</p>
                  </TabsPanel>
                ))}
              </Tabs>
            )}
          </div>
        </>
      )}
    </section>
  );
}
