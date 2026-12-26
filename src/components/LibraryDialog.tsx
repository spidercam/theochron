"use client";

import type { ReactNode } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { CardPattern } from "./CardPattern";
import {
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
  divisions,
  divisionKeys,
  doctrines,
  type Doctrine,
  type Entry,
} from "../catalog";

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
      <DialogBackdrop className="brand-accent">
        <CardPattern className="position-pattern" radiant />
      </DialogBackdrop>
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
  prolegomena: BookOpen,
  "historical-theology": Library,
  epistemology: Compass,
  apologetics: Compass,
  "divine-revelation": Sunrise,
  scripture: BookOpen,
  hermeneutics: Search,
  god: Triangle,
  "trinitarian-theology": Triangle,
  "decrees-providence": Globe,
  creation: Globe,
  angels: Sparkles,
  man: Users,
  sin: Apple,
  "covenant-theology": HandHeart,
  christ: Cross,
  "redemption-accomplished": Cross,
  "holy-spirit": Bird,
  salvation: HandHeart,
  church: Church,
  "means-of-grace": Church,
  ethics: Scale,
  "spirituality-vocation": HandHeart,
  "last-things": Sunrise,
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
        {divisionKeys.map((divKey) => {
          const div = divisions[divKey];
          return (
            <div key={divKey} className="doctrine-picker-group">
              <div className="search-group-label">
                {div.roman}. {div.title}
              </div>
              {div.doctrines.map((key) => {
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
                    <strong>
                      {doctrines[key].number}. {doctrines[key].label}
                    </strong>
                    {key === current && <Check aria-hidden="true" />}
                    <small>
                      {count} {count === 1 ? "quote" : "quotes"}
                    </small>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </LibraryDialog>
  );
}
