import { divisionKeys, doctrines } from "../content/outline";
import type { buildDoctrineIndex } from "./buildDoctrineIndex";
export type DoctrineIndexData = ReturnType<typeof buildDoctrineIndex>;

export function searchDoctrines(
  index: DoctrineIndexData,
  tokens: readonly string[],
) {
  function find<T>(rows: { item: T; text: string }[]) {
    return rows
      .filter(({ text }) => tokens.every((token) => text.includes(token)))
      .map(({ item }) => item);
  }
  // Keep catalog order within each tier, including matches in the body only.
  function ranked<T>(
    rows: { item: T; text: string }[],
    title: (item: T) => string,
  ) {
    function score(item: T) {
      const name = title(item).toLowerCase();
      if (name === tokens.join(" ")) return 2;
      return tokens.every((token) => name.includes(token)) ? 1 : 0;
    }
    return find(rows).sort((a, b) => score(b) - score(a));
  }
  if (!tokens.length)
    return {
      readingsFound: [],
      matchingStudies: [],
      matchingAreas: [],
      matches: divisionKeys,
    };

  const readingsFound = ranked(index.readings, (r) => r.term);
  const matched = new Set(find(index.divisions));
  for (const reading of readingsFound)
    matched.add(doctrines[reading.area].division);
  return {
    readingsFound,
    matchingStudies: ranked(index.studies, (s) => s.title),
    matchingAreas: ranked(index.areas, (area) => doctrines[area].label),
    matches: divisionKeys.filter((key) => matched.has(key)),
  };
}
