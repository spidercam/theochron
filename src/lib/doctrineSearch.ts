import { divisions, divisionKeys, doctrines } from "../catalog";
import { doctrineOverviews } from "../doctrineOverviews";
import { readingStudies } from "../readingStudies";
import { areas, fields, studies, witnesses } from "../studies";

function searchable<T>(items: readonly T[], describe: (item: T) => string) {
  const rows = items.map((item) => ({
    item,
    text: describe(item).toLowerCase(),
  }));
  return (tokens: readonly string[]) =>
    rows
      .filter(({ text }) => tokens.every((token) => text.includes(token)))
      .map(({ item }) => item);
}

function buildIndex() {
  const studyText = new Map(
    studies.map((s) => [
      s,
      [
        s.title,
        s.group,
        s.claim,
        s.history,
        ...witnesses(s)
          .filter((e) => e.source.standard)
          .map((e) => e.source.source),
      ].join(" "),
    ]),
  );
  const areaText = (area: (typeof areas)[number]) =>
    [
      ...fields[area],
      doctrines[area].title,
      doctrines[area].summary,
      doctrineOverviews[area],
    ].join(" ");

  return {
    readings: searchable(readingStudies, (r) =>
      [r.term, r.definition, r.question, r.ref].join(" "),
    ),
    studies: searchable(studies, (s) =>
      [...fields[s.area], studyText.get(s)].join(" "),
    ),
    areas: searchable(areas, (area) =>
      [
        areaText(area),
        ...studies
          .filter((s) => s.area === area)
          .flatMap((s) => [s.title, s.group]),
      ].join(" "),
    ),
    divisions: searchable(divisionKeys, (key) => {
      const div = divisions[key];
      return [
        div.roman,
        div.title,
        div.summary,
        ...div.doctrines.flatMap((area) => [
          areaText(area),
          ...studies
            .filter((s) => s.area === area)
            .map((s) => studyText.get(s)),
        ]),
      ].join(" ");
    }),
  };
}

// Keep the static homepage and unfiltered renders free of indexing work.
let index: ReturnType<typeof buildIndex> | undefined;

export function searchDoctrines(tokens: readonly string[]) {
  if (!tokens.length)
    return {
      readingsFound: [],
      matchingStudies: [],
      matchingAreas: [],
      matches: divisionKeys,
    };
  index ??= buildIndex();
  const readingsFound = index.readings(tokens);
  const matched = new Set(index.divisions(tokens));
  for (const reading of readingsFound)
    matched.add(doctrines[reading.area].division);
  return {
    readingsFound,
    matchingStudies: index.studies(tokens),
    matchingAreas: index.areas(tokens),
    matches: divisionKeys.filter((key) => matched.has(key)),
  };
}
