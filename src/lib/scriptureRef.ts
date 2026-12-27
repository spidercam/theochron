export type ScriptureRole = "primary" | "supporting" | "tension";

export type ScriptureRef = {
  ref: string;
  book: string;
  testament: "Old Testament" | "New Testament";
  role: ScriptureRole;
  note: string;
};

const OT_BOOKS = [
  "Genesis",
  "Exodus",
  "Leviticus",
  "Numbers",
  "Deuteronomy",
  "Judges",
  "1 Samuel",
  "2 Samuel",
  "1 Kings",
  "Job",
  "Psalm",
  "Psalms",
  "Proverbs",
  "Ecclesiastes",
  "Isaiah",
  "Jeremiah",
  "Ezekiel",
  "Daniel",
  "Nahum",
  "Habakkuk",
  "Zechariah",
  "Malachi",
] as const;

const NT_BOOKS = [
  "Matthew",
  "Mark",
  "Luke",
  "John",
  "Acts",
  "Romans",
  "1 Corinthians",
  "2 Corinthians",
  "Galatians",
  "Ephesians",
  "Philippians",
  "Colossians",
  "1 Thessalonians",
  "2 Thessalonians",
  "1 Timothy",
  "2 Timothy",
  "Titus",
  "Hebrews",
  "James",
  "1 Peter",
  "2 Peter",
  "1 John",
  "Jude",
  "Revelation",
] as const;

export const CANON_ORDER: readonly string[] = [...OT_BOOKS, ...NT_BOOKS];
const otSet = new Set<string>(OT_BOOKS);

export function s(
  ref: string,
  role: ScriptureRole,
  note: string,
): ScriptureRef {
  const book =
    CANON_ORDER.find((b) => ref.startsWith(b + " ")) ??
    ref.replace(/\s+\d.*$/, "");
  return {
    ref,
    book,
    testament: otSet.has(book) ? "Old Testament" : "New Testament",
    role,
    note,
  };
}

export function testamentFor(ref: string) {
  return s(ref, "primary", "").testament;
}
