import { divisions, divisionKeys, doctrines } from "../catalog";
import { doctrineOverviews } from "../content/doctrineOverviews";
import { readingStudies } from "../content/readingStudies";
import { areas, fields, studies, witnesses } from "../studies";

function searchable<T, U>(
  items: readonly T[],
  project: (item: T) => U,
  describe: (item: T) => string,
) {
  return items.map((item) => ({
    item: project(item),
    text: describe(item).toLowerCase(),
  }));
}

export function buildDoctrineIndex() {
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
    readings: searchable(
      readingStudies,
      ({ id, term, area }) => ({ id, term, area }),
      (r) => [r.term, r.definition, r.question, r.ref].join(" "),
    ),
    studies: searchable(
      studies,
      ({ id, title }) => ({ id, title }),
      (s) => [...fields[s.area], studyText.get(s)].join(" "),
    ),
    areas: searchable(
      areas,
      (area) => area,
      (area) =>
        [
          areaText(area),
          ...studies
            .filter((s) => s.area === area)
            .flatMap((s) => [s.title, s.group]),
        ].join(" "),
    ),
    divisions: searchable(
      divisionKeys,
      (key) => key,
      (key) => {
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
      },
    ),
  };
}
