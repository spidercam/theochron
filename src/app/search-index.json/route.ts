import {
  buildSearchVocabulary,
  type SearchIndexPayload,
} from "../../lib/search";
import {
  displayYear,
  doctrines,
  entries,
  getCanonicalWorks,
} from "../../catalog";
import { courses, controversies, story } from "../../content/curriculum";
import { glossaryTerms } from "../../content/glossary";
import { LANDMARK_COUNCILS } from "../../lib/timelineData";
import { profiles } from "../../profiles";
import { readingStudies } from "../../content/readingStudies";
import { buildScriptureIndex } from "../../scriptures";
import { fields, studies } from "../../studies";
import { traditionProfiles } from "../../content/traditions";

export const dynamic = "force-static";

export async function GET() {
  const index: SearchIndexPayload = {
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
      studies: [...g.studies],
      url: `/glossary/#${g.id}`,
    })),
    scriptures: buildScriptureIndex().map((sc) => ({
      ref: sc.ref,
      book: sc.book,
      testament: sc.testament,
      studyIds: sc.studies.map((s) => s.studyId),
      notes: sc.studies.map((s) => s.note).join(" "),
    })),
    theologians: profiles.map((p) => ({
      slug: p.slug,
      name: p.name,
      tradition: p.tradition,
      yearRange: p.yearRange,
      bio: p.bio ?? "",
      reading: p.reading,
      excerptCount: p.entries.length,
      url: `/theologians/${p.slug}/`,
    })),
    controversies: controversies.map(
      ([title, date, context, ids, period], idx) => ({
        id: `debate-${idx}`,
        title,
        date,
        period,
        context,
        studyIds: ids.split(" "),
        url: `/controversies/#debate-${idx}`,
      }),
    ),
    traditions: traditionProfiles.map((t) => ({
      slug: t.slug,
      name: t.name,
      era: t.era,
      summary: t.summary,
      url: `/traditions/${t.slug}/`,
    })),
    works: getCanonicalWorks().map((w) => ({
      slug: w.slug,
      title: w.title,
      author: w.author,
      tradition: w.tradition,
      year: displayYear(w),
      yearNum: w.year,
      excerptCount: w.entries.length,
      url: `/sources/${w.slug}/`,
    })),
    councils: LANDMARK_COUNCILS.map((c) => ({
      id: c.id,
      title: c.title,
      author: c.author,
      date: c.date,
      yearNum: c.year,
      tradition: c.tradition,
      excerpt: c.excerpt,
      url: `/timeline/#${c.id}`,
    })),
    curriculum: [
      ...courses.map((c, idx) => ({
        id: `course-${idx}`,
        kind: "course" as const,
        title: c.title,
        subtitle: `${c.ids.length}-week course`,
        description: c.goal,
        url: `/learn/#courses`,
      })),
      ...story.map(([title, ref, note], idx) => ({
        id: `story-${idx + 1}`,
        kind: "story" as const,
        title,
        subtitle: `Stage ${idx + 1} · ${ref}`,
        description: note,
        url: `/biblical-story/#stage-${idx + 1}`,
      })),
    ],
  };
  return Response.json({ ...index, vocabulary: buildSearchVocabulary(index) });
}
