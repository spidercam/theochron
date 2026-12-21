export type NotebookData = {
  savedQuotes: string[];
  savedStudies: string[];
  completedStudies: string[];
  notes: Record<string, string>;
  folders: Record<string, string[]>;
  tags: Record<string, string[]>;
};

export type ImportStrategy = "merge-keep" | "merge-prefer-import" | "replace";

export type NoteConflict = {
  itemId: string;
  existing: string;
  incoming: string;
};

export type ImportPreview = {
  noteConflicts: NoteConflict[];
  newStudies: number;
  newQuotes: number;
  newCompleted: number;
  newNotes: number;
  newFolders: number;
};

export const EMPTY_NOTEBOOK: NotebookData = {
  savedQuotes: [],
  savedStudies: [],
  completedStudies: [],
  notes: {},
  folders: {},
  tags: {},
};

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return Array.from(
    new Set(
      val
        .filter((x): x is string => typeof x === "string")
        .map((x) => x.trim())
        .filter(Boolean),
    ),
  );
}

function sanitizeStringRecord(val: unknown): Record<string, string> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    if (typeof v === "string" && v.trim()) {
      out[k] = v;
    }
  }
  return out;
}

function sanitizeStringListRecord(val: unknown): Record<string, string[]> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, string[]> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    const cleanKey = k.trim();
    if (!cleanKey) continue;
    out[cleanKey] = sanitizeStringArray(v);
  }
  return out;
}

export function normalizeNotebookData(
  parsed: Partial<NotebookData> | null | undefined,
  legacyQuotes: readonly string[] = [],
): NotebookData {
  if (!parsed || typeof parsed !== "object") {
    return {
      ...EMPTY_NOTEBOOK,
      savedQuotes: sanitizeStringArray(legacyQuotes),
    };
  }
  const savedQuotes = Array.from(
    new Set([
      ...sanitizeStringArray(legacyQuotes),
      ...sanitizeStringArray(parsed.savedQuotes),
    ]),
  );
  return {
    savedQuotes,
    savedStudies: sanitizeStringArray(parsed.savedStudies),
    completedStudies: sanitizeStringArray(parsed.completedStudies),
    notes: sanitizeStringRecord(parsed.notes),
    folders: sanitizeStringListRecord(parsed.folders),
    tags: sanitizeStringListRecord(parsed.tags),
  };
}

export function detectImportConflicts(
  current: NotebookData,
  incomingRaw: Partial<NotebookData>,
): ImportPreview {
  const incoming = normalizeNotebookData(incomingRaw);
  const noteConflicts: NoteConflict[] = [];
  let newNotes = 0;

  for (const [id, text] of Object.entries(incoming.notes)) {
    const existing = current.notes[id];
    if (existing && existing.trim() !== text.trim()) {
      noteConflicts.push({ itemId: id, existing, incoming: text });
    } else if (!existing) {
      newNotes++;
    }
  }

  return {
    noteConflicts,
    newStudies: incoming.savedStudies.filter(
      (id) => !current.savedStudies.includes(id),
    ).length,
    newQuotes: incoming.savedQuotes.filter(
      (id) => !current.savedQuotes.includes(id),
    ).length,
    newCompleted: incoming.completedStudies.filter(
      (id) => !current.completedStudies.includes(id),
    ).length,
    newNotes,
    newFolders: Object.keys(incoming.folders).filter(
      (name) => !(name in current.folders),
    ).length,
  };
}

export function mergeNotebookData(
  current: NotebookData,
  incomingRaw: Partial<NotebookData>,
  strategy: ImportStrategy = "merge-prefer-import",
): NotebookData {
  const incoming = normalizeNotebookData(incomingRaw);
  if (strategy === "replace") return incoming;

  const notes: Record<string, string> = { ...current.notes };
  for (const [id, text] of Object.entries(incoming.notes)) {
    if (strategy === "merge-keep" && notes[id]) continue;
    notes[id] = text;
  }

  const folders: Record<string, string[]> = { ...current.folders };
  for (const [name, items] of Object.entries(incoming.folders)) {
    folders[name] = Array.from(new Set([...(folders[name] ?? []), ...items]));
  }

  const tags: Record<string, string[]> = { ...current.tags };
  for (const [itemId, list] of Object.entries(incoming.tags)) {
    tags[itemId] = Array.from(new Set([...(tags[itemId] ?? []), ...list]));
  }

  return {
    savedQuotes: Array.from(
      new Set([...current.savedQuotes, ...incoming.savedQuotes]),
    ),
    savedStudies: Array.from(
      new Set([...current.savedStudies, ...incoming.savedStudies]),
    ),
    completedStudies: Array.from(
      new Set([...current.completedStudies, ...incoming.completedStudies]),
    ),
    notes,
    folders,
    tags,
  };
}
