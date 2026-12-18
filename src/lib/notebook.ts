"use client";

import { useCallback, useEffect, useState } from "react";

export type ReaderTheme = "light" | "sepia" | "dark";
export type ReaderScale = "sm" | "md" | "lg";

export type NotebookData = {
  savedQuotes: string[];
  savedStudies: string[];
  completedStudies: string[];
  notes: Record<string, string>;
  folders: Record<string, string[]>;
};

const SAVED_KEY = "theochron.saved";
const NOTEBOOK_KEY = "theochron.notebook";
const PREFS_KEY = "theochron.prefs";
const CHANGE_EVENT = "theochron:notebook-change";

const EMPTY_NOTEBOOK: NotebookData = {
  savedQuotes: [],
  savedStudies: [],
  completedStudies: [],
  notes: {},
  folders: {},
};

export function readNotebook(): NotebookData {
  if (typeof window === "undefined") return EMPTY_NOTEBOOK;
  try {
    const legacyRaw = localStorage.getItem(SAVED_KEY);
    const legacy = legacyRaw ? JSON.parse(legacyRaw) : [];
    const legacyQuotes = Array.isArray(legacy)
      ? legacy.filter((x): x is string => typeof x === "string")
      : [];

    const raw = localStorage.getItem(NOTEBOOK_KEY);
    if (!raw) {
      return { ...EMPTY_NOTEBOOK, savedQuotes: legacyQuotes };
    }
    const parsed = JSON.parse(raw) as Partial<NotebookData>;
    const savedQuotes = Array.from(
      new Set([
        ...legacyQuotes,
        ...(Array.isArray(parsed.savedQuotes)
          ? parsed.savedQuotes.filter((x): x is string => typeof x === "string")
          : []),
      ]),
    );
    return {
      savedQuotes,
      savedStudies: Array.isArray(parsed.savedStudies)
        ? parsed.savedStudies.filter((x): x is string => typeof x === "string")
        : [],
      completedStudies: Array.isArray(parsed.completedStudies)
        ? parsed.completedStudies.filter(
            (x): x is string => typeof x === "string",
          )
        : [],
      notes:
        parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {},
      folders:
        parsed.folders && typeof parsed.folders === "object"
          ? parsed.folders
          : {},
    };
  } catch {
    return EMPTY_NOTEBOOK;
  }
}

export function writeNotebook(next: NotebookData): boolean {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(next.savedQuotes));
    localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function readReaderPrefs(): { theme: ReaderTheme; scale: ReaderScale } {
  if (typeof window === "undefined") return { theme: "light", scale: "md" };
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        theme?: ReaderTheme;
        scale?: ReaderScale;
      };
      const theme: ReaderTheme =
        parsed.theme === "dark" ||
        parsed.theme === "sepia" ||
        parsed.theme === "light"
          ? parsed.theme
          : "light";
      const scale: ReaderScale =
        parsed.scale === "sm" || parsed.scale === "md" || parsed.scale === "lg"
          ? parsed.scale
          : "md";
      return { theme, scale };
    }
  } catch {
    // Ignore storage errors
  }
  return { theme: "light", scale: "md" };
}

export function applyReaderPrefs(theme: ReaderTheme, scale: ReaderScale) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.scale = scale;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ theme, scale }));
  } catch {
    // Ignore storage errors
  }
}

export function useNotebook() {
  const [data, setData] = useState<NotebookData>(EMPTY_NOTEBOOK);

  useEffect(() => {
    const sync = () => setData(readNotebook());
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const update = useCallback(
    (mutator: (prev: NotebookData) => NotebookData) => {
      const current = readNotebook();
      const next = mutator(current);
      setData(next);
      writeNotebook(next);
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

  const importData = useCallback(
    (incoming: Partial<NotebookData>) => {
      update((prev) => ({
        savedQuotes: Array.from(
          new Set([
            ...prev.savedQuotes,
            ...(Array.isArray(incoming.savedQuotes)
              ? incoming.savedQuotes.filter(
                  (x): x is string => typeof x === "string",
                )
              : []),
          ]),
        ),
        savedStudies: Array.from(
          new Set([
            ...prev.savedStudies,
            ...(Array.isArray(incoming.savedStudies)
              ? incoming.savedStudies.filter(
                  (x): x is string => typeof x === "string",
                )
              : []),
          ]),
        ),
        completedStudies: Array.from(
          new Set([
            ...prev.completedStudies,
            ...(Array.isArray(incoming.completedStudies)
              ? incoming.completedStudies.filter(
                  (x): x is string => typeof x === "string",
                )
              : []),
          ]),
        ),
        notes: {
          ...prev.notes,
          ...(incoming.notes && typeof incoming.notes === "object"
            ? incoming.notes
            : {}),
        },
        folders: {
          ...prev.folders,
          ...(incoming.folders && typeof incoming.folders === "object"
            ? incoming.folders
            : {}),
        },
      }));
    },
    [update],
  );

  return {
    data,
    toggleQuote,
    toggleStudy,
    toggleCompleted,
    setNote,
    toggleFolderItem,
    deleteFolder,
    importData,
  };
}
