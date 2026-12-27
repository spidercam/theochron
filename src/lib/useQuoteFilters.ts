import { useMemo } from "react";
import type { Entry, works } from "../catalog";
import {
  doctrines,
  doctrineKeys,
  type Doctrine,
  type Tradition,
  type Topic,
} from "../content/outline";
import { matchesQuery } from "../utils";
import type { Tab } from "./urlState";

export const SIDEBAR_LIMIT = 6;

// Keep the selected option reachable even when the sidebar is collapsed.
function sidebarItems<T>(items: readonly T[], selected: T, expanded: boolean) {
  if (expanded || items.length <= SIDEBAR_LIMIT) return items;
  const visible = items.slice(0, SIDEBAR_LIMIT);
  if (selected && !visible.includes(selected)) visible.push(selected);
  return visible;
}

type Filters = {
  entries: Entry[];
  doctrine: Doctrine;
  allDoctrines: boolean;
  tab: Tab;
  savedSet: ReadonlySet<string>;
  activeSet: ReadonlySet<Tradition>;
  topic?: Topic;
  author?: string;
  query: string;
  reverse: boolean;
  fields: typeof import("../studies").fields;
  showAllTopics: boolean;
  showAllAuthors: boolean;
};

export function useQuoteFilters({
  entries,
  doctrine,
  allDoctrines,
  tab,
  savedSet,
  activeSet,
  topic,
  author,
  query,
  reverse,
  fields,
  showAllTopics,
  showAllAuthors,
}: Filters) {
  const normalizedQuery = query.trim().toLowerCase();

  const collection = useMemo(
    () => entries.filter((e) => e.doctrine === doctrine),
    [entries, doctrine],
  );
  const topics: readonly Topic[] = allDoctrines
    ? [...new Set(entries.map((e) => e.topic))]
    : tab === "Saved"
      ? [
          ...new Set(
            entries
              .filter((e) => savedSet.has(e.id) || e.topic === topic)
              .map((e) => e.topic),
          ),
        ]
      : doctrines[doctrine].topics;
  const authors: readonly string[] = useMemo(() => {
    const pool = allDoctrines
      ? entries
      : tab === "Saved"
        ? entries.filter((e) => savedSet.has(e.id) || e.author === author)
        : collection;
    return [...new Set(pool.map((e) => e.author))].sort((a, b) =>
      a.localeCompare(b),
    );
  }, [entries, allDoctrines, tab, savedSet, author, collection]);

  const matches = useMemo(
    () => entries.filter((e) => matchesQuery(e, normalizedQuery)),
    [entries, normalizedQuery],
  );

  const base = useMemo(
    () =>
      matches.filter((e) =>
        tab === "Saved"
          ? savedSet.has(e.id)
          : allDoctrines || e.doctrine === doctrine,
      ),
    [matches, tab, savedSet, doctrine, allDoctrines],
  );
  const selected = useMemo(
    () => base.filter((e) => activeSet.has(e.tradition)),
    [base, activeSet],
  );

  const results = useMemo(
    () =>
      selected
        .filter(
          (e) =>
            (!topic || e.topic === topic) && (!author || e.author === author),
        )
        .sort((a, b) => (a.year - b.year) * (reverse ? -1 : 1)),
    [selected, topic, author, reverse],
  );

  const traditionCounts = useMemo(() => {
    const counts = new Map<Tradition, number>();
    for (const e of base) {
      if ((!topic || e.topic === topic) && (!author || e.author === author)) {
        counts.set(e.tradition, (counts.get(e.tradition) ?? 0) + 1);
      }
    }
    return counts;
  }, [base, topic, author]);

  const topicCounts = useMemo(() => {
    const counts = new Map<Topic, number>();
    for (const e of selected) {
      if (!author || e.author === author) {
        counts.set(e.topic, (counts.get(e.topic) ?? 0) + 1);
      }
    }
    return counts;
  }, [selected, author]);

  const authorCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of selected) {
      if (!topic || e.topic === topic) {
        counts.set(e.author, (counts.get(e.author) ?? 0) + 1);
      }
    }
    return counts;
  }, [selected, topic]);

  const allTopicsCount = useMemo(
    () =>
      author
        ? selected.filter((e) => e.author === author).length
        : selected.length,
    [selected, author],
  );
  const allAuthorsCount = useMemo(
    () =>
      topic
        ? selected.filter((e) => e.topic === topic).length
        : selected.length,
    [selected, topic],
  );

  const topicItems: readonly (Topic | undefined)[] = [undefined, ...topics];
  const topicGroups = useMemo(() => {
    if (topics.length <= 8) return [];
    const available = new Set(topics);
    return doctrineKeys
      .map((key) => ({
        key,
        label: fields[key][0],
        items: doctrines[key].topics.filter((t) => available.has(t)),
      }))
      .filter((g) => g.items.length > 0);
  }, [topics, fields]);
  const visibleTopics = sidebarItems(topicItems, topic, showAllTopics);
  const authorItems: readonly (string | undefined)[] = [undefined, ...authors];
  const visibleAuthors = sidebarItems(authorItems, author, showAllAuthors);

  const matchingIds = useMemo(
    () => new Set(results.map((e) => e.id)),
    [results],
  );

  const entriesByWork = useMemo(() => {
    const map = new Map<keyof typeof works, Entry[]>();
    for (const e of results) {
      const list = map.get(e.work) ?? [];
      list.push(e);
      map.set(e.work, list);
    }
    return map;
  }, [results]);

  const sources = useMemo(() => [...entriesByWork.keys()], [entriesByWork]);

  return {
    normalizedQuery,
    collection,
    topics,
    matches,
    results,
    traditionCounts,
    topicCounts,
    authorCounts,
    allTopicsCount,
    allAuthorsCount,
    topicItems,
    topicGroups,
    visibleTopics,
    authorItems,
    visibleAuthors,
    matchingIds,
    entriesByWork,
    sources,
  };
}
