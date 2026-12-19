"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  canonicalWorkTitle,
  displayYear,
  traditionClass,
  works,
  type Entry,
} from "../catalog";
import { slugify } from "../utils";
import { Badge } from "./Badge";

type WorkKey = keyof typeof works;

type Props = {
  sources: readonly WorkKey[];
  entriesByWork: ReadonlyMap<WorkKey, Entry[]>;
};

export function SourcesView({ sources, entriesByWork }: Props) {
  return (
    <div className="sources-list">
      {sources.map((key) => {
        const w = works[key];
        const workEntries = entriesByWork.get(key) ?? [];
        const workTopics = [...new Set(workEntries.map((e) => e.topic))];
        const workSlug = slugify(
          `${canonicalWorkTitle(w.title)}-${w.tradition}`,
        );
        return (
          <Link
            key={key}
            className={"source " + traditionClass(w.tradition)}
            href={`/sources/${workSlug}/`}
          >
            <div className="source-top">
              <Badge name={w.tradition} />
              <span className="source-count">
                {workEntries.length}{" "}
                {workEntries.length === 1 ? "excerpt" : "excerpts"}
              </span>
            </div>
            <h3>
              {w.title} <ArrowUpRight aria-hidden="true" />
            </h3>
            <div className="source-byline">
              {w.author} · {displayYear(w)}
            </div>
            {"context" in w && w.context && (
              <p className="source-context">{w.context}</p>
            )}
            <div className="source-topics">
              {workTopics.map((wt) => (
                <span key={wt} className="tag">
                  {wt}
                </span>
              ))}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
