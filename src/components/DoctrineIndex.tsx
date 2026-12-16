import { useState } from "react";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { entries, displayYear, type Entry } from "../catalog";
import { areas, fields, studies, witnesses } from "../studies";
import { Emblem, GuideLink, type Browse } from "./StudyGuide";

const readings = [
  "clement",
  "simplicity",
  "creating",
  "smalcald",
  "institutes",
].map((work) => entries.find((entry) => entry.work === work)!);

function Reading({ onRead }: { onRead: (entry: Entry) => void }) {
  const [index, setIndex] = useState(0);
  const entry = readings[index];
  return (
    <section className="reading" aria-label="From the collection">
      <div className="reading-heading">From the collection</div>
      <div className="reading-body">
        <button
          aria-label="Previous quotation"
          onClick={() =>
            setIndex((index + readings.length - 1) % readings.length)
          }
        >
          <ArrowLeft />
        </button>
        <figure aria-live="polite">
          <blockquote>“{entry.quote}”</blockquote>
          <figcaption>
            <button onClick={() => onRead(entry)}>
              {entry.author}, <cite>{entry.title}</cite> · {displayYear(entry)}
            </button>
          </figcaption>
        </figure>
        <button
          aria-label="Next quotation"
          onClick={() => setIndex((index + 1) % readings.length)}
        >
          <ArrowRight />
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
  const term = query.trim().toLowerCase();
  const matches = areas.filter((area) =>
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
    ].some((text) => text.toLowerCase().includes(term)),
  );
  return (
    <main className="index wrap">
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
          <Search />
          <input
            type="search"
            aria-label="Find a doctrine"
            placeholder="Find a doctrine…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="volumes">
        {matches.map((area) => {
          const [label, discipline] = fields[area];
          return (
            <GuideLink key={area} go={go} path={area} className="volume">
              <span className="volume-number">
                {String(areas.indexOf(area) + 1).padStart(2, "0")}
              </span>
              <Emblem area={area} />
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
                <ArrowRight />
              </span>
            </GuideLink>
          );
        })}
      </div>
      {!matches.length && (
        <button className="open-library" onClick={() => setQuery("")}>
          <X />
          No matches · Clear search
        </button>
      )}
      <Reading onRead={onRead} />
    </main>
  );
}
