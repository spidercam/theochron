import { useEffect, useState } from "react";
import { auditLabel, editionCredit } from "../lib/audit";
import Link from "./Link";
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Landmark,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { canonicalWorkTitle, displayYear, sourceLink } from "../lib/source";
import { traditionMeta } from "../content/outline";
import type { Entry } from "../content/excerpts";
import { SITE_URL } from "../lib/seo";
import { portraits } from "../portraits";
import { copyText, formatCitation, slugify } from "../utils";
import { useNotebook } from "../lib/notebook";
import { Badge } from "./Badge";
import { CardPattern } from "./CardPattern";
import { CiteMenu } from "./CiteMenu";

type Props = {
  entry: Entry | undefined;
  list: readonly Entry[];
  saved: boolean;
  onClose: () => void;
  onSelect: (entry: Entry) => void;
  onToggleSave: (id: string) => void;
};

export function QuoteModal({
  entry,
  list,
  saved,
  onClose,
  onSelect,
  onToggleSave,
}: Props) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { data, setNote } = useNotebook();
  const copied = Boolean(entry && copiedId === entry.id);

  const index = entry ? list.findIndex((item) => item.id === entry.id) : -1;
  const prev = index > 0 ? list[index - 1] : undefined;
  const next =
    index >= 0 && index < list.length - 1 ? list[index + 1] : undefined;

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  useEffect(() => {
    if (!entry) return;
    function onKey(e: KeyboardEvent) {
      const target = e.target;
      if (
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLInputElement
      ) {
        return;
      }
      if (e.key === "ArrowLeft" && prev) {
        e.preventDefault();
        onSelect(prev);
      } else if (e.key === "ArrowRight" && next) {
        e.preventDefault();
        onSelect(next);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entry, prev, next, onSelect]);

  async function copyCitation(target: Entry) {
    const ok = await copyText(formatCitation(target));
    if (ok) setCopiedId(target.id);
  }

  const workSlug = entry
    ? slugify(`${canonicalWorkTitle(entry.title)}-${entry.tradition}`)
    : "";

  return (
    <Dialog
      open={Boolean(entry)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogBackdrop className="brand-accent">
        {entry && <CardPattern className="position-pattern" radiant />}
      </DialogBackdrop>
      <DialogContent
        className="quote-dialog"
        aria-label={
          entry ? `${entry.author} quotation details` : "Quotation details"
        }
      >
        {entry && (
          <div className="detail">
            <div className="detail-top">
              <div className="detail-badges">
                <Badge name={entry.tradition} />
                <span className="tag">{entry.topic}</span>
              </div>
              <DialogClose className="close" aria-label="Close">
                <X aria-hidden="true" />
              </DialogClose>
            </div>
            <div className="detail-author">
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
              <div>
                <DialogTitle>
                  {entry.author} · {displayYear(entry)}
                </DialogTitle>
                <span className="detail-lineage">
                  {traditionMeta[entry.tradition].origin}
                </span>
              </div>
            </div>
            <blockquote>“{entry.quote}”</blockquote>
            <div className="detail-source">
              <em>{entry.title}</em>, {entry.section}
            </div>
            <p className="audit-note">
              {auditLabel(entry)} · {editionCredit(entry)} ·{" "}
              <Link href="/about/#sources">Source checks</Link>
            </p>
            {entry.context && <p className="context">{entry.context}</p>}
            <div className="note-box">
              <label htmlFor={`note-${entry.id}`}>Personal study note</label>
              <textarea
                id={`note-${entry.id}`}
                placeholder="Write a margin note (saved in this browser)…"
                value={data.notes[entry.id] ?? ""}
                onChange={(e) => setNote(entry.id, e.currentTarget.value)}
              />
            </div>
            <div className="actions">
              <a href={sourceLink(entry)} target="_blank" rel="noreferrer">
                Read source <ExternalLink aria-hidden="true" />
              </a>
              <Link
                href={`/sources/${workSlug}/`}
                onClick={onClose}
                className="mini-action"
              >
                All excerpts
              </Link>
              <button type="button" onClick={() => copyCitation(entry)}>
                {copied ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy quote"}
              </button>
              <CiteMenu
                getCitation={(fmt) => formatCitation(entry, fmt)}
                permalink={`${SITE_URL}/#doctrine=${entry.doctrine}&quote=${encodeURIComponent(entry.id)}`}
              />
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
            {list.length > 1 && index >= 0 && (
              <div className="modal-nav">
                <button
                  type="button"
                  disabled={!prev}
                  onClick={() => prev && onSelect(prev)}
                >
                  <ChevronLeft aria-hidden="true" />
                  {prev ? prev.author : "Start"}
                </button>
                <span className="modal-pos">
                  {index + 1} / {list.length}
                </span>
                <button
                  type="button"
                  disabled={!next}
                  onClick={() => next && onSelect(next)}
                >
                  {next ? next.author : "End"}
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
