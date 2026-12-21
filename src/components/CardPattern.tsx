"use client";

import { useId } from "react";

export function CardPattern({
  className = "volume-pattern",
  tileSize = 36,
}: {
  className?: string;
  tileSize?: number;
}) {
  const id = useId();
  const s = tileSize;
  const sq = s + 1;
  return (
    <span className={className} aria-hidden="true">
      <span className="volume-pattern-base">
        <svg className="volume-pattern-svg" aria-hidden="true">
          <defs>
            <pattern
              id={id}
              width={s}
              height={s}
              patternUnits="userSpaceOnUse"
              x="100%"
              y="-1"
            >
              <path d={`M.5 ${s}V.5H${s}`} fill="none" />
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
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 2} y={0} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s} y={s} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 3} y={s} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 2} y={s * 2} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 5} y={s * 2} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 4} y={s * 3} />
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
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 2} y={0} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s} y={s} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 3} y={s} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 2} y={s * 2} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 5} y={s * 2} />
            <rect strokeWidth="0" width={sq} height={sq} x={-s * 4} y={s * 3} />
          </svg>
        </svg>
      </span>
    </span>
  );
}
