import { displayYear, doctrines, entries } from "../../catalog";
import { readingStudies } from "../../readingStudies";
import { glossaryTerms } from "../../glossary";
import { buildScriptureIndex } from "../../scriptures";
import { fields, studies } from "../../studies";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    studies: [
      ...studies.map((s) => ({
        id: s.id,
        area: s.area,
        areaLabel: fields[s.area][0],
        group: s.group,
        title: s.title,
        claim: s.claim,
        history: s.history,
        traditions: Object.keys(s.views),
        url: `/studies/${s.id}/`,
      })),
      ...readingStudies.map((r) => ({
        id: "reading-" + r.id,
        area: r.area,
        areaLabel: fields[r.area][0],
        group: "Guided study · " + r.ref,
        title: r.term,
        claim: r.question,
        history: r.definition,
        traditions: Object.keys(
          studies.find((s) => s.id === r.study)?.views ?? {},
        ),
        url: `/readings/${r.id}/`,
      })),
    ],
    quotations: entries.map((e) => ({
      id: e.id,
      doctrine: e.doctrine,
      doctrineLabel: doctrines[e.doctrine].label,
      author: e.author,
      title: e.title,
      section: e.section,
      year: displayYear(e),
      yearNum: e.year,
      tradition: e.tradition,
      topic: e.topic,
      quote: e.quote,
      context: e.context,
    })),
    glossary: glossaryTerms.map((g) => ({
      id: g.id,
      term: g.term,
      original: g.original,
      area: g.area,
      definition: g.definition,
      studies: g.studies,
      url: `/glossary/#${g.id}`,
    })),
    scriptures: buildScriptureIndex().map((sc) => ({
      ref: sc.ref,
      book: sc.book,
      testament: sc.testament,
      studyIds: sc.studies.map((s) => s.studyId),
      notes: sc.studies.map((s) => s.note).join(" "),
    })),
  });
}
