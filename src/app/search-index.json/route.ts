import { displayYear, doctrines, entries } from "../../catalog";
import { glossaryTerms } from "../../glossary";
import { buildScriptureIndex } from "../../scriptures";
import { fields, studies } from "../../studies";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    studies: studies.map((s) => ({
      id: s.id,
      area: s.area,
      areaLabel: fields[s.area][0],
      group: s.group,
      title: s.title,
      claim: s.claim,
      url: `/studies/${s.id}/`,
    })),
    quotations: entries.map((e) => ({
      id: e.id,
      doctrine: e.doctrine,
      doctrineLabel: doctrines[e.doctrine].label,
      author: e.author,
      title: e.title,
      section: e.section,
      year: displayYear(e),
      tradition: e.tradition,
      topic: e.topic,
      quote: e.quote,
    })),
    glossary: glossaryTerms.map((g) => ({
      id: g.id,
      term: g.term,
      original: g.original,
      definition: g.definition,
      url: `/glossary/#${g.id}`,
    })),
    scriptures: buildScriptureIndex().map((sc) => ({
      ref: sc.ref,
      book: sc.book,
      testament: sc.testament,
      studyIds: sc.studies.map((s) => s.studyId),
    })),
  });
}
