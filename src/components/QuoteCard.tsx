import { BookOpen, Bookmark, ExternalLink, Landmark, Info } from "lucide-react";
import {
  doctrines,
  displayYear,
  domId,
  sourceLink,
  traditionClass,
  type Entry,
  type Topic,
} from "../catalog";
import { portraits } from "../portraits";
import { Badge } from "./Badge";

type Props = {
  entry: Entry;
  showDoctrine?: boolean;
  compact?: boolean;
  saved: boolean;
  highlighted?: boolean;
  onToggleSave: (id: string) => void;
  onOpen: (entry: Entry) => void;
  onSelectTopic?: (topic: Topic) => void;
};

export function QuoteCard({
  entry,
  showDoctrine,
  compact = false,
  saved,
  highlighted = false,
  onToggleSave,
  onOpen,
  onSelectTopic,
}: Props) {
  return (
    <article
      id={domId(entry.id)}
      className={
        traditionClass(entry.tradition) +
        (compact ? " compact" : "") +
        (highlighted ? " highlighted" : "")
      }
    >
      {!compact && (
        <div className="date">
          {displayYear(entry)}
          <span className="date-dot" aria-hidden="true" />
        </div>
      )}
      <div className="paper">
        <div className="author">
          {entry.portrait ? (
            <img
              alt=""
              src={portraits[entry.portrait]}
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <span className="seal" aria-hidden="true">
              <Landmark />
            </span>
          )}
          <h3>
            <button
              type="button"
              className="open"
              onClick={() => onOpen(entry)}
            >
              {entry.author}
            </button>
          </h3>
          {compact ? (
            <strong>{displayYear(entry)}</strong>
          ) : (
            <Badge name={entry.tradition} />
          )}
          <button
            type="button"
            className="save"
            aria-label={saved ? "Remove bookmark" : "Save quotation"}
            aria-pressed={saved}
            onClick={() => onToggleSave(entry.id)}
          >
            <Bookmark fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
        {showDoctrine && (
          <div className="saved-doctrine">
            {doctrines[entry.doctrine].label}
          </div>
        )}
        <blockquote>“{entry.quote}”</blockquote>
        <footer>
          <BookOpen />
          <span className="source-ref">
            <a href={sourceLink(entry)} target="_blank" rel="noreferrer">
              <em>{entry.title}</em>, {entry.section} <ExternalLink />
            </a>
          </span>
          {entry.context && (
            <span
              className="context-hint"
              title="Includes historical context note"
            >
              <Info /> Note
            </span>
          )}
          {onSelectTopic ? (
            <button
              type="button"
              className="tag tag-btn"
              title={`Filter by ${entry.topic}`}
              onClick={() => onSelectTopic(entry.topic)}
            >
              {entry.topic}
            </button>
          ) : (
            <span className="tag">{entry.topic}</span>
          )}
        </footer>
      </div>
    </article>
  );
}
