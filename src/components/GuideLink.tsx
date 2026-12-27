import type { ReactNode } from "react";
import Link from "next/link";
import {
  doctrineKeys,
  divisionKeys,
  divisionForDoctrine,
  type Division,
} from "../content/outline";
import type { Study, Area } from "../studies";

export type StudySummary = Pick<Study, "id" | "title" | "area">;

export type Browse = (path: string) => void;
export function getStudy(path: string, studies: readonly StudySummary[]) {
  const [id, mode] = path.split("/");
  const study = studies.find((s) => s.id === id);
  const area = study?.area ?? doctrineKeys.find((a) => a === id);
  const division = area
    ? divisionForDoctrine(area)
    : divisionKeys.find((d) => d === id);
  return { division, area, study, timeline: mode === "history" };
}

export function GuideLink({
  path,
  go,
  className,
  children,
}: {
  path: string;
  go?: Browse;
  className?: string;
  children: ReactNode;
}) {
  const href = !path
    ? "/"
    : doctrineKeys.includes(path as Area) ||
        divisionKeys.includes(path as Division)
      ? `/doctrines/${path}/`
      : `/studies/${path.split("/")[0]}/${path.endsWith("/history") ? "#timeline" : ""}`;

  if (!go) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
          return;
        e.preventDefault();
        go(path);
      }}
    >
      {children}
    </a>
  );
}
