import { CANON_ORDER, type ScriptureRole } from "./lib/scriptureRef";
import { studyScriptures } from "./content/scriptures";
export { studyScriptures };
export {
  testamentFor,
  type ScriptureRole,
  type ScriptureRef,
} from "./lib/scriptureRef";

export type ScriptureIndexEntry = {
  ref: string;
  book: string;
  testament: "Old Testament" | "New Testament";
  studies: { studyId: string; role: ScriptureRole; note: string }[];
};

export function buildScriptureIndex(): ScriptureIndexEntry[] {
  const byRef = new Map<string, ScriptureIndexEntry>();
  for (const [studyId, refs] of Object.entries(studyScriptures)) {
    for (const item of refs) {
      const existing = byRef.get(item.ref);
      if (existing) {
        existing.studies.push({ studyId, role: item.role, note: item.note });
      } else {
        byRef.set(item.ref, {
          ref: item.ref,
          book: item.book,
          testament: item.testament,
          studies: [{ studyId, role: item.role, note: item.note }],
        });
      }
    }
  }
  return [...byRef.values()].sort((a, b) => {
    const ba = CANON_ORDER.indexOf(a.book);
    const bb = CANON_ORDER.indexOf(b.book);
    if (ba !== bb) return (ba === -1 ? 999 : ba) - (bb === -1 ? 999 : bb);
    return a.ref.localeCompare(b.ref, undefined, { numeric: true });
  });
}
