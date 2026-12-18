import { Fragment } from "react";
import { GitFork } from "lucide-react";
import {
  splitMilestones,
  traditionClass,
  traditionMeta,
  type Entry,
  type SplitMilestone,
  type Topic,
  type Tradition,
} from "../catalog";
import { Badge } from "./Badge";
import { QuoteCard } from "./QuoteCard";

type Props = {
  showDoctrine: boolean;
  mode: "stream" | "branches";
  entries: readonly Entry[];
  reverse: boolean;
  savedSet: ReadonlySet<string>;
  highlightedId: string | null;
  onToggleSave: (id: string) => void;
  onOpen: (entry: Entry) => void;
  onSelectTopic: (topic: Topic) => void;
};

function isMilestoneRelevant(
  m: SplitMilestone,
  presentTraditions: ReadonlySet<Tradition>,
): boolean {
  if (m.id === "schism-1054") {
    return (
      presentTraditions.has("Early Church") &&
      [...presentTraditions].some((t) => t !== "Early Church")
    );
  }
  if (m.id === "reformation-1517") {
    return (
      presentTraditions.has("Lutheran") ||
      presentTraditions.has("Reformed") ||
      presentTraditions.has("Anglican") ||
      presentTraditions.has("Anabaptist") ||
      presentTraditions.has("Baptist") ||
      presentTraditions.has("Wesleyan") ||
      presentTraditions.has("Pentecostal")
    );
  }
  if (m.id === "baptist-17c") {
    return presentTraditions.has("Baptist");
  }
  if (m.id === "wesleyan-18c") {
    return (
      presentTraditions.has("Wesleyan") || presentTraditions.has("Pentecostal")
    );
  }
  if (m.id === "pentecostal-20c") {
    return presentTraditions.has("Pentecostal");
  }
  return true;
}

function milestonesBetween(
  prevYear: number,
  currYear: number,
  reverse: boolean,
  presentTraditions: ReadonlySet<Tradition>,
): SplitMilestone[] {
  const low = Math.min(prevYear, currYear);
  const high = Math.max(prevYear, currYear);
  const crossed = splitMilestones.filter(
    (m) =>
      m.year > low &&
      m.year < high &&
      isMilestoneRelevant(m, presentTraditions),
  );
  return reverse ? [...crossed].reverse() : crossed;
}

const POST_SPLIT_GROUPS: readonly {
  title: string;
  subtitle: string;
  traditions: readonly Tradition[];
}[] = [
  {
    title: "East & West Streams",
    subtitle: "Diverged at the 1054 Great Schism",
    traditions: ["Eastern Orthodox", "Roman Catholic"],
  },
  {
    title: "Reformation Streams",
    subtitle: "Branched from the Western Church in the 16th century",
    traditions: ["Lutheran", "Reformed", "Anglican", "Anabaptist"],
  },
  {
    title: "Dissenting & Revival Streams",
    subtitle:
      "Emerged from 17th-century Dissent, 18th-century Methodism, and 20th-century Pentecostalism",
    traditions: ["Baptist", "Wesleyan", "Pentecostal"],
  },
];

export function BranchTimelineFeed({
  showDoctrine,
  mode,
  entries,
  reverse,
  savedSet,
  highlightedId,
  onToggleSave,
  onOpen,
  onSelectTopic,
}: Props) {
  if (mode === "branches") {
    const earlyEntries = entries.filter((e) => e.tradition === "Early Church");
    const hasPostSplit = entries.some((e) => e.tradition !== "Early Church");

    return (
      <div className="split-lanes">
        {earlyEntries.length > 0 && (
          <section className="root-lane early-church">
            <div className="lane-header">
              <Badge name="Early Church" />
              <span className="lane-origin">
                {traditionMeta["Early Church"].origin} ·{" "}
                {traditionMeta["Early Church"].span}
              </span>
              <span className="lane-count">
                {earlyEntries.length}{" "}
                {earlyEntries.length === 1 ? "quote" : "quotes"}
              </span>
            </div>
            <div className="root-grid">
              {earlyEntries.map((entry) => (
                <QuoteCard
                  showDoctrine={showDoctrine}
                  key={entry.id}
                  entry={entry}
                  compact
                  saved={savedSet.has(entry.id)}
                  highlighted={highlightedId === entry.id}
                  onToggleSave={onToggleSave}
                  onOpen={onOpen}
                  onSelectTopic={onSelectTopic}
                />
              ))}
            </div>
          </section>
        )}

        {earlyEntries.length > 0 && hasPostSplit && (
          <div className="lanes-fork" aria-hidden="true">
            <span className="fork-stem" />
            <div className="fork-badge">
              <GitFork />
              <span>
                1054 Great Schism · 1517 Reformation · 17th c. Dissent · 18th c.
                Revival · 1906 Pentecostalism
              </span>
            </div>
            <span className="fork-arms" />
          </div>
        )}

        {hasPostSplit &&
          POST_SPLIT_GROUPS.map((group) => {
            const visibleTraditions = group.traditions.filter((t) =>
              entries.some((e) => e.tradition === t),
            );
            if (!visibleTraditions.length) return null;
            return (
              <div key={group.title} className="branch-group">
                <div className="branch-group-head">
                  <h3>{group.title}</h3>
                  <span>{group.subtitle}</span>
                </div>
                <div
                  className={
                    "branch-columns cols-" +
                    Math.min(visibleTraditions.length, 3)
                  }
                >
                  {visibleTraditions.map((t) => {
                    const list = entries.filter((e) => e.tradition === t);
                    const meta = traditionMeta[t];
                    return (
                      <section
                        key={t}
                        className={"branch-col " + traditionClass(t)}
                      >
                        <div className="lane-header">
                          <Badge name={t} />
                          <span className="lane-count">{list.length}</span>
                        </div>
                        <p className="lane-lineage">
                          {meta.parent
                            ? `From ${meta.parent} · ${meta.span}`
                            : meta.span}
                        </p>
                        {list.map((entry) => (
                          <QuoteCard
                            showDoctrine={showDoctrine}
                            key={entry.id}
                            entry={entry}
                            compact
                            saved={savedSet.has(entry.id)}
                            highlighted={highlightedId === entry.id}
                            onToggleSave={onToggleSave}
                            onOpen={onOpen}
                            onSelectTopic={onSelectTopic}
                          />
                        ))}
                      </section>
                    );
                  })}
                </div>
              </div>
            );
          })}
      </div>
    );
  }

  // Chronological Stream mode with automatic historical split dividers
  const presentTraditions = new Set<Tradition>(entries.map((e) => e.tradition));
  return (
    <div className="timeline">
      {entries.map((entry, idx) => {
        const prev = idx > 0 ? entries[idx - 1] : undefined;
        const splits = prev
          ? milestonesBetween(prev.year, entry.year, reverse, presentTraditions)
          : [];
        return (
          <Fragment key={entry.id}>
            {splits.map((m) => (
              <div
                key={m.id}
                className="split-divider"
                role="note"
                aria-label={`${m.label} ${m.title}`}
              >
                <div className="split-divider-year">
                  <span>{m.label}</span>
                  <span className="split-diamond" aria-hidden="true" />
                </div>
                <div className="split-divider-body">
                  <div className="split-divider-head">
                    <GitFork />
                    <strong>{m.title}</strong>
                    <div className="split-divider-pills">
                      {m.branches.map((b) => (
                        <Badge key={b} name={b} />
                      ))}
                    </div>
                  </div>
                  <p>{m.summary}</p>
                </div>
              </div>
            ))}
            <QuoteCard
              showDoctrine={showDoctrine}
              entry={entry}
              saved={savedSet.has(entry.id)}
              highlighted={highlightedId === entry.id}
              onToggleSave={onToggleSave}
              onOpen={onOpen}
              onSelectTopic={onSelectTopic}
            />
          </Fragment>
        );
      })}
    </div>
  );
}
