import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  doctrines,
  doctrineKeys,
  entries,
  displayYear,
  type Doctrine,
  type Entry,
} from "../catalog";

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
  onSelect,
  onRead,
}: {
  onSelect: (key: Doctrine) => void;
  onRead: (entry: Entry) => void;
}) {
  return (
    <main className="index wrap">
      <div className="frontispiece">
        <h1>
          Systematic <em>Theology</em>
        </h1>
        <p>
          Trace Christian doctrine through two thousand years of writing by the
          Church Fathers, reformers, and theologians.
        </p>
      </div>
      <div className="volumes">
        {doctrineKeys.map((key, i) => {
          const count = entries.filter((e) => e.doctrine === key).length;
          return (
            <a
              key={key}
              href={`?doctrine=${key}`}
              className="volume"
              onClick={(e) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                )
                  return;
                e.preventDefault();
                onSelect(key);
              }}
            >
              <span className="volume-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <img
                alt=""
                width="220"
                height="176"
                src={`/emblems/${key}.svg`}
              />
              <h2>{doctrines[key].label}</h2>
              <p>{doctrines[key].summary}</p>
              <span className="volume-link">
                {count} {count === 1 ? "quotation" : "quotations"}
                <svg
                  viewBox="0 0 36 14"
                  width="36"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  aria-hidden="true"
                >
                  <path d="M0 7h34m-7-6 7 6-7 6" />
                </svg>
              </span>
            </a>
          );
        })}
      </div>
      <Reading onRead={onRead} />
    </main>
  );
}
