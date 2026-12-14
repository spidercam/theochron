import { useEffect, useRef, useState } from "react";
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
import { displayYear, sourceLink, traditionMeta, type Entry } from "../catalog";
import { Badge } from "./Badge";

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
  const modal = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  const index = entry ? list.findIndex((item) => item.id === entry.id) : -1;
  const prev = index > 0 ? list[index - 1] : undefined;
  const next =
    index >= 0 && index < list.length - 1 ? list[index + 1] : undefined;

  useEffect(() => {
    const dialog = modal.current;
    if (!dialog) return;
    if (entry) {
      setCopied(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [entry]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!entry) return;
    function onKey(e: KeyboardEvent) {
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
    const text =
      "“" +
      target.quote +
      "” — " +
      target.author +
      ", " +
      target.title +
      ", " +
      target.section +
      " (" +
      displayYear(target) +
      "). " +
      sourceLink(target);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      setCopied(true);
    }
  }

  return (
    <dialog
      ref={modal}
      aria-label={
        entry ? `${entry.author} quotation details` : "Quotation details"
      }
      onClose={onClose}
      onClick={(e) => {
        if (e.target === modal.current) modal.current.close();
      }}
    >
      {entry && (
        <div className="detail">
          <div className="detail-top">
            <div className="detail-badges">
              <Badge name={entry.tradition} />
              <span className="tag">{entry.topic}</span>
            </div>
            <button
              type="button"
              className="close"
              aria-label="Close"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="detail-author">
            {entry.portrait ? (
              <img alt="" src={"/" + entry.portrait + ".jpg"} />
            ) : (
              <span className="seal" aria-hidden="true">
                <Landmark />
              </span>
            )}
            <div>
              <h2>
                {entry.author} · {displayYear(entry)}
              </h2>
              <span className="detail-lineage">
                {traditionMeta[entry.tradition].origin}
              </span>
            </div>
          </div>
          <blockquote>“{entry.quote}”</blockquote>
          <div className="detail-source">
            <em>{entry.title}</em>, {entry.section}
          </div>
          {entry.context && <p className="context">{entry.context}</p>}
          <div className="actions">
            <a href={sourceLink(entry)} target="_blank" rel="noreferrer">
              Read source <ExternalLink />
            </a>
            <button type="button" onClick={() => copyCitation(entry)}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Copy quote"}
            </button>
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
          {list.length > 1 && index >= 0 && (
            <div className="modal-nav">
              <button
                type="button"
                disabled={!prev}
                onClick={() => prev && onSelect(prev)}
              >
                <ChevronLeft />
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
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
