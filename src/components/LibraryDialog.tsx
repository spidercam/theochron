import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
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
} from "lucide-react";
import {
  doctrines,
  doctrineKeys,
  displayYear,
  type Doctrine,
  type Entry,
} from "../catalog";

function LibraryDialog({
  label,
  onDismiss,
  children,
}: {
  label: string;
  onDismiss: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("input")?.select();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="library-dialog"
      aria-label={label}
      onCancel={onDismiss}
      onClick={(e) => {
        if (e.target === ref.current) onDismiss();
      }}
    >
      <div>{children}</div>
    </dialog>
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
} satisfies Record<Doctrine, typeof Globe>;

export function DoctrinePicker({
  current,
  entries,
  onSelect,
  onDismiss,
}: {
  current?: Doctrine;
  entries: readonly Entry[];
  onSelect: (key: Doctrine) => void;
  onDismiss: () => void;
}) {
  return (
    <LibraryDialog label="Browse doctrines" onDismiss={onDismiss}>
      <div className="library-heading">
        <h2>Browse doctrines</h2>
        <button aria-label="Close" onClick={onDismiss}>
          <X />
        </button>
      </div>
      <div className="library-list doctrines">
        {doctrineKeys.map((key) => {
          const Icon = doctrineIcons[key];
          const count = entries.filter((e) => e.doctrine === key).length;
          return (
            <button
              key={key}
              aria-pressed={key === current}
              onClick={() => onSelect(key)}
            >
              <Icon />
              <strong>{doctrines[key].label}</strong>
              {key === current && <Check />}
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
  return (
    !normalized ||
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
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalized)
  );
}

export function SearchDialog({
  query,
  entries,
  onApply,
  onDismiss,
}: {
  query: string;
  entries: readonly Entry[];
  onApply: (query: string, entry?: Entry) => void;
  onDismiss: () => void;
}) {
  const [draft, setDraft] = useState(query);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const normalized = draft.trim().toLowerCase();
  const hits = entries.filter((e) => matchesQuery(e, normalized));
  function move(index: number) {
    if (index < 0) input.current?.focus();
    else list.current?.querySelectorAll("button")[index]?.focus();
  }
  return (
    <LibraryDialog label="Search quotations" onDismiss={onDismiss}>
      <form
        className="library-heading"
        onSubmit={(e) => {
          e.preventDefault();
          onApply(draft.trim());
        }}
      >
        <Search />
        <input
          ref={input}
          type="search"
          aria-label="Search quotations"
          placeholder="Search quotes, authors, topics…"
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
        <button type="button" aria-label="Close search" onClick={onDismiss}>
          Esc
        </button>
      </form>
      <div className="search-summary" role="status">
        All doctrines · {hits.length}{" "}
        {hits.length === 1 ? "quotation" : "quotations"}
      </div>
      <div ref={list} className="library-list search-results">
        {hits.map((entry, i) => (
          <button
            key={entry.id}
            onClick={() => onApply(draft.trim(), entry)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                move(i + (e.key === "ArrowDown" ? 1 : -1));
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
            <ArrowUpRight />
          </button>
        ))}
        {!hits.length && <p>No quotations found. Try another search term.</p>}
      </div>
      <div className="search-actions">
        <span>
          <kbd>↑</kbd> <kbd>↓</kbd> Navigate
        </span>
        <button onClick={() => onApply(draft.trim())}>
          {normalized ? "View results" : "View all doctrines"} <kbd>Enter</kbd>
        </button>
      </div>
    </LibraryDialog>
  );
}
