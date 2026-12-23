import { entries, displayYear, getAuthorityTier } from "../../catalog";
import { studies, witnesses } from "../../studies";
import { auditLabel, editionCredit } from "../../lib/audit";

export const dynamic = "force-static";
export function GET() {
  const rows = [
    [
      "Record",
      "Doctrine",
      "Tradition",
      "Author or witness",
      "Work",
      "Date",
      "Section",
      "Type",
      "Text",
      "Audit",
      "Linked edition",
      "Source",
    ],
    ...entries.map((e) => [
      e.id,
      e.doctrine,
      e.tradition,
      e.author,
      e.title,
      displayYear(e),
      e.section,
      getAuthorityTier(e.work, e.title),
      e.quote,
      auditLabel(e),
      editionCredit(e),
      e.url,
    ]),
    ...studies.flatMap((s) =>
      witnesses(s).map(({ name, source: w }) => [
        s.id,
        s.area,
        name,
        w.source,
        "",
        w.date,
        "",
        w.quote ? "Quoted witness" : "Paraphrase",
        w.quote ?? w.paraphrase ?? "",
        auditLabel(w),
        editionCredit(w),
        w.url,
      ]),
    ),
  ];
  const csv = rows
    .map((row) =>
      row.map((value) => '"' + value.replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8" },
  });
}
