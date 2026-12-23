"use client";

import { auditLabel, editionCredit } from "../lib/audit";
import Link from "next/link";
import { Bookmark, ExternalLink, Landmark, X } from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { traditionMeta } from "../catalog";
import { studiesForSource, type ResolvedSource } from "../lib/witnesses";
import { useNotebook } from "../lib/notebook";
import { formatStudyCitation } from "../utils";
import { Badge } from "./Badge";
import { CardPattern } from "./CardPattern";
import { CiteMenu } from "./CiteMenu";

type Props = {
  source: ResolvedSource | undefined;
  saved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
};

export function WitnessDetailModal({
  source,
  saved,
  onClose,
  onToggleSave,
}: Props) {
  const { data, setNote } = useNotebook();
  const relatedStudies = source ? studiesForSource(source.id) : [];

  return (
    <Dialog
      open={Boolean(source)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogBackdrop className="brand-accent">
        {source && <CardPattern className="position-pattern" radiant />}
      </DialogBackdrop>
      <DialogContent
        className="quote-dialog"
        aria-label={
          source ? `${source.author} witness details` : "Witness details"
        }
      >
        {source && (
          <div className="detail">
            <div className="detail-top">
              <div className="detail-badges">
                <Badge name={source.tradition} />
                {source.standard && (
                  <span className="tag">Confessional Standard</span>
                )}
              </div>
              <DialogClose className="close" aria-label="Close">
                <X aria-hidden="true" />
              </DialogClose>
            </div>
            <div className="detail-author">
              <span className="seal" aria-hidden="true">
                <Landmark />
              </span>
              <div>
                <DialogTitle>
                  {source.author} · {source.date}
                </DialogTitle>
                <span className="detail-lineage">
                  {traditionMeta[source.tradition].origin}
                </span>
              </div>
            </div>
            <small className="audit-note">
              {auditLabel(source)} · {editionCredit(source)}
            </small>
            {source.quote ? (
              <blockquote>“{source.quote}”</blockquote>
            ) : (
              source.paraphrase && (
                <p className="context">{source.paraphrase}</p>
              )
            )}
            <div className="detail-source">
              <em>{source.title}</em>
              {source.section ? `, ${source.section}` : ""}
            </div>
            {source.catalogEntry?.context && (
              <p className="context">{source.catalogEntry.context}</p>
            )}
            {relatedStudies.length > 0 && (
              <div className="detail-related">
                <span className="detail-related-label">Cited in studies</span>
                <div className="ref-links">
                  {relatedStudies.map((s) => (
                    <Link
                      key={s.id}
                      href={`/studies/${s.id}/`}
                      className="ref-link-pill"
                      onClick={onClose}
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className="note-box">
              <label htmlFor={`witness-note-${source.id}`}>
                Personal study note
              </label>
              <textarea
                id={`witness-note-${source.id}`}
                placeholder="Write a margin note (saved in this browser)…"
                value={data.notes[source.id] ?? ""}
                onChange={(e) => setNote(source.id, e.currentTarget.value)}
              />
            </div>
            <div className="actions">
              <a href={source.url} target="_blank" rel="noreferrer">
                Read source <ExternalLink aria-hidden="true" />
              </a>
              {source.workSlug && (
                <Link
                  href={`/sources/${source.workSlug}/`}
                  onClick={onClose}
                  className="mini-action"
                >
                  Work archive
                </Link>
              )}
              <CiteMenu
                getCitation={(fmt) =>
                  formatStudyCitation(
                    {
                      source: source.section
                        ? `${source.author} · ${source.title}, ${source.section}`
                        : `${source.author} · ${source.title}`,
                      date: source.date,
                      url: source.url,
                      quote: source.quote,
                      paraphrase: source.paraphrase,
                    },
                    fmt,
                  )
                }
              />
              <button
                type="button"
                className="save"
                aria-label={saved ? "Remove bookmark" : "Save witness"}
                aria-pressed={saved}
                onClick={() => onToggleSave(source.id)}
              >
                <Bookmark
                  aria-hidden="true"
                  fill={saved ? "currentColor" : "none"}
                />
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
