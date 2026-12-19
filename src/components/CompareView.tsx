"use client";

import {
  traditions,
  traditionMeta,
  type Entry,
  type Topic,
  type Tradition,
} from "../catalog";
import { Badge } from "./Badge";
import { QuoteCard } from "./QuoteCard";

type Props = {
  activeSet: ReadonlySet<Tradition>;
  results: readonly Entry[];
  allDoctrines: boolean;
  savedSet: ReadonlySet<string>;
  highlightedId: string | null;
  onToggleSave: (id: string) => void;
  onOpen: (entry: Entry) => void;
  onSelectTopic: (topic: Topic) => void;
};

export function CompareView({
  activeSet,
  results,
  allDoctrines,
  savedSet,
  highlightedId,
  onToggleSave,
  onOpen,
  onSelectTopic,
}: Props) {
  return (
    <div className="compare">
      {traditions
        .filter((t) => activeSet.has(t))
        .map((t) => {
          const list = results.filter((e) => e.tradition === t);
          return (
            <section key={t}>
              <div className="compare-head">
                <Badge name={t} />
                <span className="compare-meta">{traditionMeta[t].span}</span>
              </div>
              {list.length ? (
                list.map((e) => (
                  <QuoteCard
                    key={e.id}
                    entry={e}
                    showDoctrine={allDoctrines}
                    compact
                    saved={savedSet.has(e.id)}
                    highlighted={highlightedId === e.id}
                    onToggleSave={onToggleSave}
                    onOpen={onOpen}
                    onSelectTopic={onSelectTopic}
                  />
                ))
              ) : (
                <p className="compare-empty">No matching excerpts.</p>
              )}
            </section>
          );
        })}
    </div>
  );
}
