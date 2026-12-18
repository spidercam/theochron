"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { doctrines, displayYear, entries, type Entry } from "../catalog";
import { studies, fields, type Study } from "../studies";
import { glossaryTerms, type GlossaryTerm } from "../glossary";
import { buildScriptureIndex, type ScriptureIndexEntry } from "../scriptures";
import { matchesTokens, tokenizeQuery } from "../utils";

const allScriptures = buildScriptureIndex();

function Highlight({ text, tokens }: { text: string; tokens: string[] }) {
  if (!tokens.length) return <>{text}</>;
  const escaped = tokens
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return (
    <>
      {parts.map((part, idx) =>
        tokens.some((t) => part.toLowerCase() === t) ? (
          <mark key={idx}>{part}</mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function UnifiedSearch({
  open,
  onOpenChange,
  initialQuery = "",
  onSelectEntry,
  onApplyQuery,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialQuery?: string;
  onSelectEntry?: (entry: Entry) => void;
  onApplyQuery?: (query: string) => void;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tokens = useMemo(() => tokenizeQuery(draft), [draft]);

  const studyHits: Study[] = useMemo(() => {
    if (!tokens.length) return studies.slice(0, 5);
    return studies
      .filter((s) =>
        matchesTokens(
          `${fields[s.area][0]} ${fields[s.area][1]} ${s.group} ${s.title} ${s.claim} ${s.history}`,
          tokens,
        ),
      )
      .slice(0, 8);
  }, [tokens]);

  const glossaryHits: GlossaryTerm[] = useMemo(() => {
    if (!tokens.length) return [];
    return glossaryTerms
      .filter((g) =>
        matchesTokens(`${g.term} ${g.original ?? ""} ${g.definition}`, tokens),
      )
      .slice(0, 5);
  }, [tokens]);

  const scriptureHits: ScriptureIndexEntry[] = useMemo(() => {
    if (!tokens.length) return [];
    return allScriptures
      .filter((sc) =>
        matchesTokens(
          `${sc.ref} ${sc.book} ${sc.studies.map((x) => x.note).join(" ")}`,
          tokens,
        ),
      )
      .slice(0, 5);
  }, [tokens]);

  const quoteHits: Entry[] = useMemo(() => {
    if (!tokens.length) return entries.slice(0, 8);
    return entries
      .filter((e) =>
        matchesTokens(
          `${doctrines[e.doctrine].title} ${doctrines[e.doctrine].label} ${e.author} ${e.quote} ${e.title} ${e.section} ${e.topic} ${e.tradition} ${e.year} ${e.context ?? ""}`,
          tokens,
        ),
      )
      .slice(0, 20);
  }, [tokens]);

  const totalHits =
    studyHits.length +
    glossaryHits.length +
    scriptureHits.length +
    quoteHits.length;

  function move(index: number) {
    if (index < 0) inputRef.current?.focus();
    else listRef.current?.querySelectorAll("button")[index]?.focus();
  }

  function goTo(href: string) {
    onOpenChange(false);
    router.push(href);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      <DialogContent
        className="search-modal"
        initialFocus={() => inputRef.current}
      >
        <DialogTitle className="sr-only">
          Search studies, quotations, scripture, and glossary
        </DialogTitle>
        <form
          className="library-heading"
          onSubmit={(e) => {
            e.preventDefault();
            const q = draft.trim();
            onOpenChange(false);
            if (onApplyQuery) {
              onApplyQuery(q);
            } else {
              router.push(
                q
                  ? `/?scope=all&q=${encodeURIComponent(q)}`
                  : "/?scope=all&tab=Timeline",
              );
            }
          }}
        >
          <Search aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            aria-label="Search studies, quotes, scripture, and glossary"
            placeholder="Search studies, quotes, authors, Scripture, terms…"
            value={draft}
            onChange={(e) => {
              setDraft(e.currentTarget.value);
              listRef.current?.scrollTo(0, 0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                move(0);
              }
            }}
          />
          <DialogClose aria-label="Close search">Esc</DialogClose>
        </form>
        <div className="search-summary" role="status">
          {tokens.length
            ? `${totalHits} matches across studies, quotes, Scripture, and glossary`
            : "Quick jump · Studies & Primary Quotations"}
        </div>
        <div ref={listRef} className="library-list search-results">
          {studyHits.length > 0 && (
            <>
              <div className="search-group-label">Doctrinal Studies</div>
              {studyHits.map((s) => (
                <button
                  type="button"
                  key={`study-${s.id}`}
                  onClick={() => goTo(`/studies/${s.id}/`)}
                >
                  <span>
                    <strong>
                      <Highlight text={s.title} tokens={tokens} />
                    </strong>{" "}
                    <small>
                      {fields[s.area][0]} · {s.group}
                    </small>
                    <span className="excerpt">
                      <Highlight text={s.claim} tokens={tokens} />
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </>
          )}
          {glossaryHits.length > 0 && (
            <>
              <div className="search-group-label">Glossary Terms</div>
              {glossaryHits.map((g) => (
                <button
                  type="button"
                  key={`term-${g.id}`}
                  onClick={() => goTo(`/glossary/#${g.id}`)}
                >
                  <span>
                    <strong>
                      <Highlight text={g.term} tokens={tokens} />
                    </strong>{" "}
                    {g.original && <small>{g.original}</small>}
                    <span className="excerpt">
                      <Highlight text={g.definition} tokens={tokens} />
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </>
          )}
          {scriptureHits.length > 0 && (
            <>
              <div className="search-group-label">Scripture Index</div>
              {scriptureHits.map((sc) => (
                <button
                  type="button"
                  key={`sc-${sc.ref}`}
                  onClick={() =>
                    goTo(`/scripture/?q=${encodeURIComponent(sc.ref)}`)
                  }
                >
                  <span>
                    <strong>
                      <Highlight text={sc.ref} tokens={tokens} />
                    </strong>{" "}
                    <small>
                      {sc.studies.length}{" "}
                      {sc.studies.length === 1 ? "study" : "studies"}
                    </small>
                    <span className="excerpt">
                      <Highlight
                        text={sc.studies[0]?.note ?? ""}
                        tokens={tokens}
                      />
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </>
          )}
          {quoteHits.length > 0 && (
            <>
              <div className="search-group-label">Primary Quotations</div>
              {quoteHits.map((entry) => (
                <button
                  type="button"
                  key={`quote-${entry.id}`}
                  onClick={() => {
                    onOpenChange(false);
                    if (onSelectEntry) {
                      onSelectEntry(entry);
                    } else {
                      router.push(
                        `/?doctrine=${entry.doctrine}&quote=${encodeURIComponent(entry.id)}`,
                      );
                    }
                  }}
                >
                  <span>
                    <strong>
                      <Highlight text={entry.author} tokens={tokens} />
                    </strong>{" "}
                    <small>
                      {doctrines[entry.doctrine].label} · {entry.topic} ·{" "}
                      {displayYear(entry)}
                    </small>
                    <span className="excerpt">
                      <Highlight text={entry.quote} tokens={tokens} />
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </>
          )}
          {totalHits === 0 && (
            <p>No matches found. Try broader or fewer terms.</p>
          )}
        </div>
        <div className="search-actions">
          <span>Multi-term search across all doctrines</span>
          <button
            type="button"
            onClick={() => {
              const q = draft.trim();
              onOpenChange(false);
              if (onApplyQuery) onApplyQuery(q);
              else
                router.push(
                  q
                    ? `/?scope=all&q=${encodeURIComponent(q)}`
                    : "/?scope=all&tab=Timeline",
                );
            }}
          >
            {tokens.length
              ? "Filter library by results"
              : "Browse full library"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
