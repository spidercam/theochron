import { auditLabel } from "../lib/audit";
import { BookOpen, Bookmark, ExternalLink, Landmark, Info } from "lucide-react";
import { doctrines, type Topic } from "../content/outline";
import type { Entry } from "../content/excerpts";
import { displayYear, domId, sourceLink, traditionClass } from "../lib/source";
import { SITE_URL } from "../lib/seo";
import { portraits } from "../portraits";
import { formatCitation } from "../utils";
import { Badge } from "./Badge";
import { CiteMenu } from "./CiteMenu";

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
            <Bookmark
              aria-hidden="true"
              fill={saved ? "currentColor" : "none"}
            />
          </button>
        </div>
        {showDoctrine && (
          <div className="saved-doctrine">
            {doctrines[entry.doctrine].label}
          </div>
        )}
        <blockquote>“{entry.quote}”</blockquote>
        <small className="audit-note">{auditLabel(entry)}</small>
        <footer>
          <BookOpen aria-hidden="true" />
          <span className="source-ref">
            <a href={sourceLink(entry)} target="_blank" rel="noreferrer">
              <em>{entry.title}</em>, {entry.section}{" "}
              <ExternalLink aria-hidden="true" />
            </a>
          </span>
          {entry.context && (
            <button
              type="button"
              className="context-hint"
              title="Read historical context note"
              onClick={() => onOpen(entry)}
            >
              <Info aria-hidden="true" /> Note
            </button>
          )}
          <CiteMenu
            compact
            getCitation={(fmt) => formatCitation(entry, fmt)}
            permalink={`${SITE_URL}/#doctrine=${entry.doctrine}&quote=${encodeURIComponent(entry.id)}`}
          />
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
