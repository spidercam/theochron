import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  GitFork,
  BookOpen,
  Plus,
  Minus,
  Layers,
} from "lucide-react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import {
  doctrines,
  entries,
  traditionClass,
  traditions,
  type Tradition,
  type Doctrine,
} from "../catalog";
import {
  fields,
  areas,
  studies,
  type Area,
  type Citation,
  type Study,
  type Stance,
} from "../studies";

export type Browse = (path: string) => void;
export function getStudy(path: string) {
  const [id, mode] = path.split("/");
  const study = studies.find((s) => s.id === id);
  const area = study?.area ?? areas.find((a) => a === id);
  return { area, study, timeline: mode === "history" };
}
export function GuideLink({
  path,
  go,
  className,
  children,
}: {
  path: string;
  go: Browse;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={path ? "?study=" + path : "./"}
      className={className}
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
          return;
        e.preventDefault();
        go(path);
      }}
    >
      {children}
    </a>
  );
}
export function Emblem({ area }: { area: Area }) {
  return (
    <img width="110" height="88" alt="" src={"/emblems/" + area + ".svg"} />
  );
}
function Evidence({ source }: { source: Citation }) {
  return (
    <div className="evidence">
      <blockquote>“{source.quote}”</blockquote>
      <a href={source.url} target="_blank" rel="noreferrer">
        {source.date} · {source.source} <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}

const stances: Stance[] = ["For", "Against", "Neutral", "None"];
function TraditionName({ name, stance }: { name: Tradition; stance: Stance }) {
  return (
    <span className="tradition-line">
      <span className="tradition-dot" />
      {name} <span className="stance">{stance}</span>
    </span>
  );
}
function Views({ study }: { study: Study }) {
  return (
    <Accordion multiple aria-label="Tradition summaries" className="positions">
      {traditions.map((name) => {
        const { stance, summary, sources } = study.views[name];
        return (
          <AccordionItem
            className={"position " + traditionClass(name)}
            value={name}
            key={name}
          >
            <AccordionHeader>
              <AccordionTrigger
                className="position-toggle"
                aria-label={name + " · " + stance + " · " + summary}
              >
                <TraditionName name={name} stance={stance} />
                <span className="position-text">{summary}</span>
                <span className="expand-label">
                  {sources.length} {stance === "None" ? "contextual " : ""}
                  {sources.length === 1 ? "quotation" : "quotations"}
                  <ChevronDown aria-hidden="true" />
                </span>
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel className="position-sources">
              {sources.map((source) => (
                <Evidence key={source.source} source={source} />
              ))}
            </AccordionPanel>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}

function History({ study }: { study: Study }) {
  const [filter, setFilter] = useState<Stance>();
  const events = traditions
    .flatMap((name) =>
      study.views[name].sources.map((source) => ({
        name,
        source,
        stance: source.stance ?? study.views[name].stance,
      })),
    )
    .sort((a, b) => a.source.year - b.source.year);
  const branches = stances.filter((stance) =>
    events.some((e) => e.stance === stance),
  );
  return (
    <section className="history">
      <h2>Doctrinal timeline</h2>
      <p>{study.history}</p>
      <div className="forks">
        {branches.map((stance) => {
          const names = traditions.filter((t) =>
            events.some((e) => e.name === t && e.stance === stance),
          );
          return (
            <button
              key={stance}
              aria-pressed={filter === stance}
              onClick={() => setFilter(filter === stance ? undefined : stance)}
            >
              <strong>
                {stance} · {names.length}
              </strong>
              {names.map((t) => (
                <span className={traditionClass(t)} key={t}>
                  <span className="tradition-dot" />
                  {t}
                </span>
              ))}
            </button>
          );
        })}
      </div>
      <div className="history-caption" aria-live="polite">
        {filter ? (
          <button onClick={() => setFilter(undefined)}>
            Showing {filter} · Show all branches
          </button>
        ) : branches.length === 1 ? (
          "These witnesses share one position."
        ) : (
          "Filter by position above, or choose a date to read its source. Different writers in one tradition may take opposite sides."
        )}
      </div>
      {!filter && (
        <div
          className="branch-chart"
          aria-label="Sources by position in chronological order"
          role="group"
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
                <span className="tradition-dot" />
                {source.date}
              </button>
            ))}
          </div>
        </div>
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
                <Evidence source={source} />
              </div>
            </li>
          ))}
      </ol>
    </section>
  );
}

export function StudyGuide({
  area,
  study,
  timeline,
  go,
  library,
}: {
  area: Area;
  study?: Study;
  timeline: boolean;
  go: Browse;
  library: (key: Doctrine) => void;
}) {
  const [label, discipline] = fields[area];
  const related = studies.filter((s) => s.area === area && s !== study);
  const collection =
    area === "ethics" || area === "apologetics" ? undefined : area;
  return (
    <main className="guide wrap">
      <div className="crumbs">
        <GuideLink path="" go={go}>
          Doctrines
        </GuideLink>
        <ChevronRight />
        {study ? (
          <>
            <GuideLink path={area} go={go}>
              {label}
            </GuideLink>
            <ChevronRight />
            <span>{study.group}</span>
          </>
        ) : (
          label
        )}
      </div>
      {study ? (
        <>
          <div className="study-title">
            <h1>{study.title}</h1>
            <p>{study.claim}</p>
          </div>
          <div className="arguments">
            <div>
              <strong>
                <Plus />
                Case for
              </strong>
              <p>{study.reason}</p>
            </div>
            <div>
              <strong>
                <Minus />
                Case against
              </strong>
              <p>{study.objection}</p>
            </div>
          </div>
          <div className="study-tools">
            <SegmentedControl
              className="mode-switch"
              aria-label="Study view"
              value={timeline ? "history" : "views"}
              onValueChange={(value) =>
                go(study.id + (value === "history" ? "/history" : ""))
              }
            >
              <SegmentedControlItem value="views">
                <Layers />
                Traditions
              </SegmentedControlItem>
              <SegmentedControlItem value="history">
                <GitFork />
                Timeline
              </SegmentedControlItem>
            </SegmentedControl>
          </div>
          <p className="method">
            For means the source supports the claim above. Against means it
            rejects the claim. Neutral means a mixed or qualified reading. None
            means the cited text leaves the question open. Labels describe the
            selected witnesses, not every member of a tradition.
          </p>
          {timeline ? (
            <History key={study.id} study={study} />
          ) : (
            <Views key={study.id} study={study} />
          )}
        </>
      ) : (
        <div className="area-title">
          <Emblem area={area} />
          <div>
            <span className="field-name">{discipline}</span>
            <h1>{label}</h1>
            <p>
              {collection
                ? doctrines[collection].summary
                : area === "ethics"
                  ? "How should Christians judge human actions in public and private life?"
                  : "What can reason and the natural world tell us about God?"}
            </p>
          </div>
        </div>
      )}
      <section className="study-list">
        <h2>{study ? "Continue exploring" : "Doctrinal questions"}</h2>
        {related.map((s) => (
          <GuideLink key={s.id} path={s.id} go={go}>
            <span>
              <small>{s.group}</small>
              <strong>{s.title}</strong>
              <span>{s.claim}</span>
            </span>
            <ArrowRight />
          </GuideLink>
        ))}
      </section>
      {collection && (
        <button className="open-library" onClick={() => library(collection)}>
          <BookOpen />
          Browse all {
            entries.filter((e) => e.doctrine === collection).length
          }{" "}
          quotations on {label}
          <ArrowRight />
        </button>
      )}
    </main>
  );
}
