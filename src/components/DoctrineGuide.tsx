"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  HeartHandshake,
  History,
  Network,
  Scale,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { entries, sourceLink, displayYear } from "../catalog";
import { auditLabel } from "../lib/audit";
import { focusDialogTitle } from "../lib/dialogFocus";
import { guides, connections } from "../content/guides";
import { readingStudies } from "../content/readingStudies";
import { fields, studies, type Area } from "../studies";
import { studyScriptures } from "../scriptures";
import { CardPattern } from "./CardPattern";

type LensId =
  | "biblical"
  | "history"
  | "positions"
  | "connections"
  | "practice"
  | "readings";

const LENS_ORDER: readonly LensId[] = [
  "biblical",
  "history",
  "positions",
  "connections",
  "practice",
  "readings",
];

function previewText(text: string, max = 118): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > 60 ? cut.slice(0, space) : cut) + "…";
}

export function DoctrineGuide({ area }: { area: Area }) {
  const [activeLens, setActiveLens] = useState<LensId | undefined>();

  const g = guides[area];
  const [areaLabel] = fields[area];
  const group = studies.filter((s) => s.area === area);
  const readings = readingStudies.filter((r) => r.area === area);
  const historical = entries
    .filter((e) => e.doctrine === area && auditLabel(e) === "Text match")
    .sort((a, b) => a.year - b.year);
  const excerpts = historical.filter(
    (_, i) => i === 0 || i === historical.length - 1,
  );
  const passages = group
    .flatMap((s) =>
      studyScriptures[s.id]
        .filter((r) => r.role === "primary")
        .map((r) => ({ ...r, id: s.id })),
    )
    .slice(0, 3);
  const relatedEdges = connections.filter((e) => e.from === area);

  const cards = [
    {
      id: "biblical" as const,
      title: "Biblical foundations",
      icon: BookOpen,
      meta: `${passages.length} key ${passages.length === 1 ? "passage" : "passages"}`,
      preview: passages[0]
        ? `${passages[0].ref} — ${previewText(passages[0].note, 90)}`
        : "Key Scripture texts shaping this doctrine.",
      cta: "Explore passages",
    },
    {
      id: "history" as const,
      title: "Historical development",
      icon: History,
      meta:
        excerpts.length > 0
          ? `${excerpts.length} primary ${excerpts.length === 1 ? "excerpt" : "excerpts"}`
          : "Church history",
      preview: previewText(g.history),
      cta: "Read history",
    },
    {
      id: "positions" as const,
      title: "Common ground & positions",
      icon: Scale,
      meta: "Ecumenical overview",
      preview: previewText(g.positions),
      cta: "View positions",
    },
    {
      id: "connections" as const,
      title: "Related doctrines",
      icon: Network,
      meta: `${relatedEdges.length} ${relatedEdges.length === 1 ? "connection" : "connections"}`,
      preview:
        relatedEdges.length > 0
          ? relatedEdges
              .map((e) => `${e.relation} ${fields[e.to][0]}`)
              .join(" · ")
          : "See how this doctrine fits into the wider system.",
      cta: "View connections",
    },
    {
      id: "practice" as const,
      title: "Christian life",
      icon: HeartHandshake,
      meta: "Doctrine & practice",
      preview: previewText(g.practice),
      cta: "Read application",
    },
    {
      id: "readings" as const,
      title: "Guided studies",
      icon: Compass,
      meta: `${readings.length} ${readings.length === 1 ? "reading" : "readings"}`,
      preview:
        readings.length > 0
          ? readings
              .slice(0, 3)
              .map((r) => r.term)
              .join(" · ")
          : "Focused Scripture and historical readings.",
      cta: "Browse readings",
    },
  ];

  const activeCard = cards.find((c) => c.id === activeLens);
  const activeIdx = activeLens ? LENS_ORDER.indexOf(activeLens) : -1;
  const prevCard = activeIdx > 0 ? cards[activeIdx - 1] : undefined;
  const nextCard =
    activeIdx >= 0 && activeIdx < cards.length - 1
      ? cards[activeIdx + 1]
      : undefined;

  return (
    <section className="guide-deck-section" aria-label="Study guide">
      <div className="guide-deck-head">
        <h2>Study guide</h2>
        <p>Open any lens to explore Scripture, history, positions, and life.</p>
      </div>
      <div className="guide-deck">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              type="button"
              key={card.id}
              className="guide-card"
              aria-haspopup="dialog"
              onClick={() => setActiveLens(card.id)}
            >
              <span className="guide-card-top">
                <span className="guide-card-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="guide-card-meta">{card.meta}</span>
              </span>
              <strong>{card.title}</strong>
              <span className="guide-card-preview">{card.preview}</span>
              <span className="guide-card-cta">
                {card.cta}
                <ArrowRight aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      <Dialog
        open={Boolean(activeCard)}
        onOpenChange={(open) => {
          if (!open) setActiveLens(undefined);
        }}
      >
        <DialogBackdrop className="brand-accent">
          {activeCard && <CardPattern className="position-pattern" radiant />}
        </DialogBackdrop>
        <DialogContent
          className="position-dialog brand-accent"
          aria-label={
            activeCard
              ? `${activeCard.title} for ${areaLabel}`
              : "Doctrine study lens"
          }
        >
          {activeCard && (
            <>
              <div className="position-dialog-head flow">
                <div className="position-dialog-top">
                  <span className="tradition-line">
                    <span className="tradition-dot" aria-hidden="true" />
                    <DialogTitle
                      key={activeCard.id}
                      ref={focusDialogTitle}
                      tabIndex={-1}
                    >
                      {activeCard.title}
                    </DialogTitle>
                  </span>
                  <span className="stance">{areaLabel}</span>
                  <DialogClose className="close" aria-label="Close">
                    <X aria-hidden="true" />
                  </DialogClose>
                </div>
                <div className="position-tags">
                  <span className="diff-position-tag">{activeCard.meta}</span>
                </div>
              </div>

              <div className="position-dialog-body">
                {activeCard.id === "biblical" && (
                  <div className="guide-modal-stack">
                    {passages.map((p) => (
                      <div className="evidence flow" key={p.id + p.ref}>
                        <div className="guide-modal-item-head">
                          <strong>{p.ref}</strong>
                          <Link
                            href={`/studies/${p.id}/`}
                            className="mini-action"
                            onClick={() => setActiveLens(undefined)}
                          >
                            Open study <ArrowRight aria-hidden="true" />
                          </Link>
                        </div>
                        <p>{p.note}</p>
                      </div>
                    ))}
                    <div className="ref-links">
                      <Link
                        className="ref-link-pill"
                        href="/learn/#story"
                        onClick={() => setActiveLens(undefined)}
                      >
                        Trace the biblical story →
                      </Link>
                      <Link
                        className="ref-link-pill"
                        href="/scripture/"
                        onClick={() => setActiveLens(undefined)}
                      >
                        Full Scripture index →
                      </Link>
                    </div>
                  </div>
                )}

                {activeCard.id === "history" && (
                  <div className="guide-modal-stack">
                    <p className="guide-modal-prose">{g.history}</p>
                    {excerpts.map((e) => (
                      <div className="evidence flow" key={e.id}>
                        <blockquote>“{e.quote}”</blockquote>
                        <small className="audit-note">{auditLabel(e)}</small>
                        <div className="evidence-source">
                          <a
                            href={sourceLink(e)}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {displayYear(e)} · {e.author} · {e.title},{" "}
                            {e.section} <ArrowUpRight aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    ))}
                    <div className="ref-links">
                      <Link
                        className="ref-link-pill"
                        href={`/timeline/#area=${area}`}
                        onClick={() => setActiveLens(undefined)}
                      >
                        Historical timeline →
                      </Link>
                      <Link
                        className="ref-link-pill"
                        href="/learn/#debates"
                        onClick={() => setActiveLens(undefined)}
                      >
                        Historical controversies →
                      </Link>
                    </div>
                  </div>
                )}

                {activeCard.id === "positions" && (
                  <div className="guide-modal-stack">
                    <p className="guide-modal-prose">{g.positions}</p>
                    <div className="ref-links">
                      <Link
                        className="ref-link-pill"
                        href={`/compare/#area=${area}`}
                        onClick={() => setActiveLens(undefined)}
                      >
                        Compare the witnesses →
                      </Link>
                    </div>
                  </div>
                )}

                {activeCard.id === "connections" && (
                  <div className="guide-modal-stack">
                    {relatedEdges.map((e) => (
                      <div className="evidence flow" key={e.to}>
                        <div className="guide-modal-item-head">
                          <span className="diff-position-tag">
                            {e.relation}
                          </span>
                          <Link
                            href={`/doctrines/${e.to}/`}
                            className="mini-action"
                            onClick={() => setActiveLens(undefined)}
                          >
                            {fields[e.to][0]} <ArrowRight aria-hidden="true" />
                          </Link>
                        </div>
                        <p>{e.why}</p>
                      </div>
                    ))}
                    <div className="ref-links">
                      <Link
                        className="ref-link-pill"
                        href={`/learn/#map&area=${area}`}
                        onClick={() => setActiveLens(undefined)}
                      >
                        Explore the doctrine map →
                      </Link>
                    </div>
                  </div>
                )}

                {activeCard.id === "practice" && (
                  <div className="guide-modal-stack">
                    <p className="guide-modal-prose">{g.practice}</p>
                  </div>
                )}

                {activeCard.id === "readings" && (
                  <div className="guide-modal-stack">
                    {readings.map((r) => (
                      <Link
                        key={r.id}
                        href={`/readings/${r.id}/`}
                        className="guide-reading-row"
                        onClick={() => setActiveLens(undefined)}
                      >
                        <span>
                          <strong>{r.term}</strong>
                          <small>{r.ref}</small>
                          <span className="guide-reading-q">{r.question}</span>
                        </span>
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}

                {(prevCard || nextCard) && (
                  <div className="modal-nav">
                    {prevCard ? (
                      <button
                        type="button"
                        onClick={() => setActiveLens(prevCard.id)}
                      >
                        <ArrowLeft aria-hidden="true" />
                        <span className="modal-nav-label">
                          {prevCard.title}
                        </span>
                      </button>
                    ) : (
                      <span />
                    )}
                    {nextCard ? (
                      <button
                        type="button"
                        onClick={() => setActiveLens(nextCard.id)}
                      >
                        <span className="modal-nav-label">
                          {nextCard.title}
                        </span>
                        <ArrowRight aria-hidden="true" />
                      </button>
                    ) : (
                      <span />
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
