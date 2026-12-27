import {
  doctrines,
  doctrineKeys,
  traditions,
  type Doctrine,
  type Topic,
  type Tradition,
} from "../content/outline";
import type { Entry } from "../catalog";

export const tabNames = ["Timeline", "Compare", "Sources", "Saved"] as const;
export type Tab = (typeof tabNames)[number];
export type TimelineMode = "stream" | "branches";

const traditionSet = new Set<string>(traditions);

export function isMacPlatform() {
  if (typeof navigator === "undefined") return true;
  return /mac|iphone|ipad|ipod/i.test(
    navigator.platform || navigator.userAgent,
  );
}

export type UrlState = {
  home: boolean;
  path: string;
  allDoctrines: boolean;
  doctrine: Doctrine;
  tab: Tab;
  timelineMode: TimelineMode;
  active: readonly Tradition[];
  topic: Topic | undefined;
  author: string | undefined;
  query: string;
  reverse: boolean;
  detail: Entry | undefined;
};

export function isUrlStateHash(hash: string): boolean {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!raw?.includes("=")) return false;
  const params = new URLSearchParams(raw);
  return [
    "study",
    "doctrine",
    "tab",
    "quote",
    "view",
    "traditions",
    "scope",
    "topic",
    "author",
    "q",
    "sort",
  ].some((key) => params.has(key));
}

export function readUrlState(
  search: string | undefined,
  entries: readonly Entry[],
): UrlState {
  if (search === undefined && typeof window === "undefined") {
    return {
      home: true,
      path: "",
      allDoctrines: false,
      doctrine: "scripture",
      tab: "Timeline",
      timelineMode: "stream",
      active: traditions,
      topic: undefined,
      author: undefined,
      query: "",
      reverse: false,
      detail: undefined,
    };
  }
  const rawInput =
    search !== undefined
      ? search
      : typeof window !== "undefined"
        ? window.location.search ||
          (isUrlStateHash(window.location.hash)
            ? window.location.hash.slice(1)
            : "")
        : "";
  const normalizedInput = rawInput.startsWith("#")
    ? rawInput.slice(1)
    : rawInput;
  const params = new URLSearchParams(normalizedInput);

  const rawTab = params.get("tab");
  const tab: Tab =
    rawTab && tabNames.includes(rawTab as Tab) ? (rawTab as Tab) : "Timeline";

  const rawView = params.get("view");
  const timelineMode: TimelineMode =
    rawView === "branches" ? "branches" : "stream";

  let active: readonly Tradition[] = traditions;
  if (params.has("traditions")) {
    const raw = params.get("traditions") ?? "";
    if (raw === "none") {
      active = [];
    } else if (raw) {
      const parsed = Array.from(
        new Set(
          raw.split(",").filter((t): t is Tradition => traditionSet.has(t)),
        ),
      );
      if (parsed.length) active = parsed;
    }
  }

  const allDoctrines = tab !== "Saved" && params.get("scope") === "all";
  const quote = params.get("quote");
  const detail = quote
    ? entries.find((entry) => entry.id === quote)
    : undefined;
  const rawTopic = params.get("topic");
  const topicDoctrine = doctrineKeys.find((key) =>
    doctrines[key].topics.some((t) => t === rawTopic),
  );
  const requested = doctrineKeys.find((key) => key === params.get("doctrine"));
  const doctrine =
    tab === "Saved" || allDoctrines
      ? (requested ?? "scripture")
      : (detail?.doctrine ?? requested ?? topicDoctrine ?? "scripture");
  const topic =
    topicDoctrine &&
    (allDoctrines || tab === "Saved" || topicDoctrine === doctrine)
      ? (rawTopic as Topic)
      : undefined;
  const rawAuthor = params.get("author");
  const author =
    rawAuthor &&
    entries.some(
      (e) =>
        e.author === rawAuthor &&
        (allDoctrines || tab === "Saved" || e.doctrine === doctrine),
    )
      ? rawAuthor
      : undefined;
  const query = params.get("q") ?? "";
  const reverse = params.get("sort") === "newest";

  const home = ![
    "doctrine",
    "tab",
    "quote",
    "view",
    "traditions",
    "scope",
    "topic",
    "author",
    "q",
    "sort",
  ].some((key) => params.has(key));
  return {
    home,
    path: home ? (params.get("study") ?? "") : "",
    allDoctrines,
    doctrine,
    tab,
    timelineMode,
    active,
    topic,
    author,
    query,
    reverse,
    detail,
  };
}

export function buildUrlSearch(state: UrlState): string {
  const params = new URLSearchParams();
  if (state.home) return state.path ? "?study=" + state.path : "";
  if (state.allDoctrines) params.set("scope", "all");
  if (!state.allDoctrines && state.tab !== "Saved")
    params.set("doctrine", state.doctrine);
  if (state.tab !== "Timeline") params.set("tab", state.tab);
  if (state.tab === "Timeline" && state.timelineMode === "branches") {
    params.set("view", "branches");
  }
  if (state.active.length !== traditions.length) {
    params.set(
      "traditions",
      state.active.length ? state.active.join(",") : "none",
    );
  }
  if (state.topic) params.set("topic", state.topic);
  if (state.author) params.set("author", state.author);
  const trimmed = state.query.trim();
  if (trimmed) params.set("q", trimmed);
  if (state.reverse) params.set("sort", "newest");
  if (state.detail) params.set("quote", state.detail.id);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}
