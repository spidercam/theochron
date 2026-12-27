import { works, sectionUrls, type Work } from "../content/works";
import type { Doctrine, doctrines } from "../content/outline";
export function collection<D extends Doctrine>(doctrine: D, idPrefix?: string) {
  const prefix =
    idPrefix !== undefined
      ? idPrefix
      : doctrine === "scripture"
        ? ""
        : doctrine + "-";
  return (
    work: keyof typeof works,
    section: string,
    topic: (typeof doctrines)[D]["topics"][number],
    quote: string,
    context?: string,
  ) => {
    return {
      ...(works[work] as Work),
      url: sectionUrls[work]?.[section] ?? works[work].url,
      doctrine,
      ...(context ? { context } : {}),
      work,
      id: prefix + work + "-" + section,
      section,
      topic,
      quote,
    };
  };
}
