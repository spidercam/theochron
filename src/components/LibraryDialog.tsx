"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import {
  ArrowUpRight,
  Check,
  Search,
  X,
  BookOpen,
  Triangle,
  Globe,
  Users,
  Apple,
  Cross,
  Bird,
  Church,
  Sunrise,
  HandHeart,
  Sparkles,
  Scale,
  Compass,
  Library,
} from "lucide-react";
import {
  doctrines,
  doctrineKeys,
  displayYear,
  type Doctrine,
  type Entry,
} from "../catalog";
import { studies, fields, type Study } from "../studies";
import { matchesTokens, tokenizeQuery } from "../utils";

function LibraryDialog({
  label,
  onDismiss,
  initialFocus,
  children,
}: {
  label: string;
  onDismiss: () => void;
  initialFocus?: string;
  children: ReactNode;
}) {
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onDismiss();
      }}
    >
      <DialogBackdrop />
      <DialogContent
        className="library-dialog"
        aria-label={label}
        initialFocus={initialFocus}
      >
        <DialogTitle className="sr-only">{label}</DialogTitle>
        <div>{children}</div>
      </DialogContent>
    </Dialog>
  );
}

const doctrineIcons = {
  scripture: BookOpen,
  god: Triangle,
  creation: Globe,
  man: Users,
  sin: Apple,
  christ: Cross,
  "holy-spirit": Bird,
  church: Church,
  "last-things": Sunrise,
  salvation: HandHeart,
  angels: Sparkles,
  ethics: Scale,
  apologetics: Compass,
} satisfies Record<Doctrine, typeof Globe>;

export function DoctrinePicker({
  current,
  entries,
  onSelect,
  onSelectAll,
  onDismiss,
}: {
  current?: Doctrine;
  entries: readonly Entry[];
  onSelect: (key: Doctrine) => void;
  onSelectAll?: () => void;
  onDismiss: () => void;
}) {
  return (
    <LibraryDialog label="Browse doctrines" onDismiss={onDismiss}>
      <div className="library-heading">
        <h2>Browse doctrines</h2>
        <DialogClose aria-label="Close">
          <X aria-hidden="true" />
        </DialogClose>
      </div>
      <div className="library-list doctrines">
        {onSelectAll && (
          <button type="button" aria-pressed={!current} onClick={onSelectAll}>
            <Library aria-hidden="true" />
            <strong>All doctrines</strong>
            {!current && <Check aria-hidden="true" />}
            <small>{entries.length} quotes</small>
          </button>
        )}
        {doctrineKeys.map((key) => {
          const Icon = doctrineIcons[key];
          const count = entries.filter((e) => e.doctrine === key).length;
          return (
            <button
              type="button"
              key={key}
              aria-pressed={key === current}
              onClick={() => onSelect(key)}
            >
              <Icon aria-hidden="true" />
              <strong>{doctrines[key].label}</strong>
              {key === current && <Check aria-hidden="true" />}
              <small>
                {count} {count === 1 ? "quote" : "quotes"}
              </small>
            </button>
          );
        })}
      </div>
    </LibraryDialog>
  );
}

export function matchesQuery(e: Entry, normalized: string) {
  const tokens = tokenizeQuery(normalized);
  if (!tokens.length) return true;
  return matchesTokens(
    [
      doctrines[e.doctrine].title,
      doctrines[e.doctrine].label,
      e.author,
      e.quote,
      e.title,
      e.section,
      e.topic,
      e.tradition,
      e.year,
      e.context ?? "",
    ].join(" "),
    tokens,
  );
}

export function SearchDialog({
  query,
  entries,
  onApply,
  onSelectStudy,
  onDismiss,
}: {
  query: string;
  entries: readonly Entry[];
  onApply: (query: string, entry?: Entry) => void;
  onSelectStudy?: (study: Study) => void;
  onDismiss: () => void;
}) {
  const [draft, setDraft] = useState(query);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const normalized = draft.trim().toLowerCase();
  const tokens = useMemo(() => tokenizeQuery(normalized), [normalized]);

  const studyHits = useMemo(
    () =>
      tokens.length && onSelectStudy
        ? studies
            .filter((s) =>
              matchesTokens(
                `${fields[s.area][0]} ${fields[s.area][1]} ${s.group} ${s.title} ${s.claim} ${s.history}`,
                tokens,
              ),
            )
            .slice(0, 6)
        : [],
    [tokens, onSelectStudy],
  );

  const hits = useMemo(
    () => entries.filter((e) => matchesQuery(e, normalized)),
    [entries, normalized],
  );

  function move(index: number) {
    if (index < 0) input.current?.focus();
    else list.current?.querySelectorAll("button")[index]?.focus();
  }

  return (
    <LibraryDialog
      label="Search quotations"
      initialFocus="input"
      onDismiss={onDismiss}
    >
      <form
        className="library-heading"
        onSubmit={(e) => {
          e.preventDefault();
          onApply(draft.trim());
        }}
      >
        <Search aria-hidden="true" />
        <input
          ref={input}
          type="search"
          aria-label="Search quotations"
          placeholder="Search studies, quotes, authors, topics…"
          value={draft}
          onInput={(e) => {
            setDraft(e.currentTarget.value);
            list.current?.scrollTo(0, 0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              move(0);
            }
            if (e.key === "Escape") {
              e.preventDefault();
              onDismiss();
            }
          }}
        />
        <DialogClose aria-label="Close search">Esc</DialogClose>
      </form>
      <div className="search-summary" role="status">
        All doctrines · {hits.length}{" "}
        {hits.length === 1 ? "quotation" : "quotations"}
        {studyHits.length ? ` · ${studyHits.length} studies` : ""}
      </div>
      <div ref={list} className="library-list search-results">
        {studyHits.length > 0 && onSelectStudy && (
          <>
            <div className="search-group-label">Doctrinal Studies</div>
            {studyHits.map((s, i) => (
              <button
                type="button"
                key={`study-${s.id}`}
                onClick={() => onSelectStudy(s)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    move(i + (e.key === "ArrowDown" ? 1 : -1));
                  }
                }}
              >
                <span>
                  <strong>{s.title}</strong>{" "}
                  <small>
                    {fields[s.area][0]} · {s.group}
                  </small>
                  <span className="excerpt">{s.claim}</span>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </button>
            ))}
            <div className="search-group-label">Primary Quotations</div>
          </>
        )}
        {hits.map((entry, i) => {
          const btnIdx = studyHits.length + i;
          return (
            <button
              type="button"
              key={entry.id}
              onClick={() => onApply(draft.trim(), entry)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  move(btnIdx + (e.key === "ArrowDown" ? 1 : -1));
                }
              }}
            >
              <span>
                <strong>{entry.author}</strong>{" "}
                <small>
                  {doctrines[entry.doctrine].label} · {entry.topic} ·{" "}
                  {displayYear(entry)}
                </small>
                <span className="excerpt">{entry.quote}</span>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </button>
          );
        })}
        {!hits.length && !studyHits.length && (
          <p>No matches found. Try another search term.</p>
        )}
      </div>
      <div className="search-actions">
        <span>
          <kbd>↑</kbd> <kbd>↓</kbd> Navigate
        </span>
        <button type="button" onClick={() => onApply(draft.trim())}>
          {normalized ? "View results" : "View all doctrines"} <kbd>Enter</kbd>
        </button>
      </div>
    </LibraryDialog>
  );
}
