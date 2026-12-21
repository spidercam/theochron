"use client";

import { useId } from "react";

export function CardPattern({
  className = "volume-pattern",
}: {
  className?: string;
}) {
  const id = useId();
  return (
    <span className={className} aria-hidden="true">
      <span className="volume-pattern-base">
        <svg className="volume-pattern-svg" aria-hidden="true">
          <defs>
            <pattern
              id={id}
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
              x="100%"
              y="-1"
            >
              <path d="M.5 36V.5H36" fill="none" />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            strokeWidth="0"
            fill={`url(#${id})`}
          />
          <svg
            x="100%"
            y="-1"
            overflow="visible"
            className="volume-pattern-squares"
          >
            <rect strokeWidth="0" width="37" height="37" x="-72" y="0" />
            <rect strokeWidth="0" width="37" height="37" x="-36" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-108" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-72" y="72" />
          </svg>
        </svg>
      </span>
      <span className="volume-pattern-glow" />
      <span className="volume-pattern-highlight">
        <svg className="volume-pattern-svg" aria-hidden="true">
          <rect
            width="100%"
            height="100%"
            strokeWidth="0"
            fill={`url(#${id})`}
          />
          <svg
            x="100%"
            y="-1"
            overflow="visible"
            className="volume-pattern-squares"
          >
            <rect strokeWidth="0" width="37" height="37" x="-72" y="0" />
            <rect strokeWidth="0" width="37" height="37" x="-36" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-108" y="36" />
            <rect strokeWidth="0" width="37" height="37" x="-72" y="72" />
          </svg>
        </svg>
      </span>
    </span>
  );
}
