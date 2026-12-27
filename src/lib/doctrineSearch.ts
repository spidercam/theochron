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
  if (!tokens.length)
    return {
      readingsFound: [],
      matchingStudies: [],
      matchingAreas: [],
      matches: divisionKeys,
    };

  const readingsFound = find(index.readings);
  const matched = new Set(find(index.divisions));
  for (const reading of readingsFound)
    matched.add(doctrines[reading.area].division);
  return {
    readingsFound,
    matchingStudies: find(index.studies),
    matchingAreas: find(index.areas),
    matches: divisionKeys.filter((key) => matched.has(key)),
  };
}
