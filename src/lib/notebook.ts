"use client";

import { useCallback, useEffect, useState } from "react";
import {
  EMPTY_NOTEBOOK,
  mergeNotebookData,
  normalizeNotebookData,
  type ImportStrategy,
  type NotebookData,
} from "./notebookCore";

export type {
  ImportPreview,
  ImportStrategy,
  NoteConflict,
  NotebookData,
} from "./notebookCore";
export {
  detectImportConflicts,
  mergeNotebookData,
  normalizeNotebookData,
} from "./notebookCore";

const SAVED_KEY = "theochron.saved";
const NOTEBOOK_KEY = "theochron.notebook";
const CHANGE_EVENT = "theochron:notebook-change";
const ERROR_EVENT = "theochron:notebook-error";

// Keep unchanged collections referentially stable across same-tab saves.
// Check both storage keys on every read so external writes still win.
let snapshot:
  | {
      raw: string | null;
      legacyRaw: string | null;
      data: NotebookData;
    }
  | undefined;

function readNotebook(): NotebookData {
  if (typeof window === "undefined") return EMPTY_NOTEBOOK;
  try {
    const legacyRaw = localStorage.getItem(SAVED_KEY);
    const raw = localStorage.getItem(NOTEBOOK_KEY);
    if (snapshot && snapshot.raw === raw && snapshot.legacyRaw === legacyRaw) {
      return snapshot.data;
    }
    const legacy = legacyRaw ? JSON.parse(legacyRaw) : [];
    const data = normalizeNotebookData(
      raw ? JSON.parse(raw) : null,
      Array.isArray(legacy) ? legacy : [],
    );
    snapshot = { raw, legacyRaw, data };
    return data;
  } catch {
    return EMPTY_NOTEBOOK;
  }
}

function writeNotebook(next: NotebookData): {
  ok: boolean;
  error?: string;
} {
  if (typeof window === "undefined") {
    return { ok: false, error: "Browser storage is unavailable." };
  }
  try {
    const legacyRaw = JSON.stringify(next.savedQuotes);
    const raw = JSON.stringify(next);
    localStorage.setItem(SAVED_KEY, legacyRaw);
    localStorage.setItem(NOTEBOOK_KEY, raw);
    snapshot = { raw, legacyRaw, data: next };
    window.dispatchEvent(new Event(CHANGE_EVENT));
    window.dispatchEvent(new CustomEvent(ERROR_EVENT, { detail: null }));
    return { ok: true };
  } catch (err) {
    const msg =
      err instanceof Error && err.name === "QuotaExceededError"
        ? "Browser storage is full. Export a JSON backup and remove unused items so your notes are not lost."
        : "Could not save changes to browser storage (private browsing or restricted storage). Export a JSON backup to keep your notes.";
    window.dispatchEvent(new CustomEvent(ERROR_EVENT, { detail: msg }));
    return { ok: false, error: msg };
  }
}

export function useNotebook() {
  const [data, setData] = useState<NotebookData>(EMPTY_NOTEBOOK);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setData(readNotebook());
    const onError = (e: Event) => {
      const detail = (e as CustomEvent<string | null>).detail;
      setStorageError(detail ?? null);
    };
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    window.addEventListener(ERROR_EVENT, onError);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener(ERROR_EVENT, onError);
    };
  }, []);

  const update = useCallback(
    (mutator: (prev: NotebookData) => NotebookData) => {
      const current = readNotebook();
      const next = mutator(current);
      setData(next);
      const res = writeNotebook(next);
      if (!res.ok && res.error) {
        setStorageError(res.error);
      } else {
        setStorageError(null);
      }
    },
    [],
  );

  const toggleQuote = useCallback(
    (id: string) => {
      update((prev) => ({
        ...prev,
        savedQuotes: prev.savedQuotes.includes(id)
          ? prev.savedQuotes.filter((x) => x !== id)
          : [...prev.savedQuotes, id],
      }));
    },
    [update],
  );

  const toggleStudy = useCallback(
    (id: string) => {
      update((prev) => ({
        ...prev,
        savedStudies: prev.savedStudies.includes(id)
          ? prev.savedStudies.filter((x) => x !== id)
          : [...prev.savedStudies, id],
      }));
    },
    [update],
  );

  const toggleCompleted = useCallback(
    (id: string) => {
      update((prev) => ({
        ...prev,
        completedStudies: prev.completedStudies.includes(id)
          ? prev.completedStudies.filter((x) => x !== id)
          : [...prev.completedStudies, id],
      }));
    },
    [update],
  );

  const setNote = useCallback(
    (itemId: string, text: string) => {
      update((prev) => {
        const notes = { ...prev.notes };
        if (text.trim()) notes[itemId] = text;
        else delete notes[itemId];
        return { ...prev, notes };
      });
    },
    [update],
  );

  const createFolder = useCallback(
    (name: string) => {
      const clean = name.trim();
      if (!clean) return;
      update((prev) => {
        if (clean in prev.folders) return prev;
        return { ...prev, folders: { ...prev.folders, [clean]: [] } };
      });
    },
    [update],
  );

  const renameFolder = useCallback(
    (oldName: string, newName: string) => {
      const clean = newName.trim();
      if (!clean || clean === oldName) return;
      update((prev) => {
        if (!(oldName in prev.folders)) return prev;
        const folders = { ...prev.folders };
        const items = folders[oldName] ?? [];
        delete folders[oldName];
        folders[clean] = Array.from(
          new Set([...(folders[clean] ?? []), ...items]),
        );
        return { ...prev, folders };
      });
    },
    [update],
  );

  const toggleFolderItem = useCallback(
    (folder: string, itemId: string) => {
      const clean = folder.trim();
      if (!clean) return;
      update((prev) => {
        const current = prev.folders[clean] ?? [];
        const nextList = current.includes(itemId)
          ? current.filter((x) => x !== itemId)
          : [...current, itemId];
        const folders = { ...prev.folders, [clean]: nextList };
        return { ...prev, folders };
      });
    },
    [update],
  );

  const deleteFolder = useCallback(
    (folder: string) => {
      update((prev) => {
        const folders = { ...prev.folders };
        delete folders[folder];
        return { ...prev, folders };
      });
    },
    [update],
  );

  const addTag = useCallback(
    (itemId: string, rawTag: string) => {
      const tag = rawTag.trim().toLowerCase().replace(/^#/, "");
      if (!tag) return;
      update((prev) => {
        const list = prev.tags[itemId] ?? [];
        if (list.includes(tag)) return prev;
        return { ...prev, tags: { ...prev.tags, [itemId]: [...list, tag] } };
      });
    },
    [update],
  );

  const removeTag = useCallback(
    (itemId: string, tag: string) => {
      update((prev) => {
        const list = (prev.tags[itemId] ?? []).filter((t) => t !== tag);
        const tags = { ...prev.tags };
        if (list.length) tags[itemId] = list;
        else delete tags[itemId];
        return { ...prev, tags };
      });
    },
    [update],
  );

  const importData = useCallback(
    (
      incoming: Partial<NotebookData>,
      strategy: ImportStrategy = "merge-prefer-import",
    ) => {
      update((prev) => mergeNotebookData(prev, incoming, strategy));
    },
    [update],
  );

  return {
    data,
    storageError,
    clearStorageError: () => setStorageError(null),
    toggleQuote,
    toggleStudy,
    toggleCompleted,
    setNote,
    createFolder,
    renameFolder,
    toggleFolderItem,
    deleteFolder,
    addTag,
    removeTag,
    importData,
  };
}
