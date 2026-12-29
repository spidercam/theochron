"use client";

import { useId } from "react";

export function CardPattern({
  className = "volume-pattern",
  tileSize = 36,
  radiant = false,
}: {
  className?: string;
  tileSize?: number;
  radiant?: boolean;
}) {
  const id = useId();
  const s = tileSize;
  const sq = s + 1;
  const tiles = (
    <>
      <rect width="100%" height="100%" strokeWidth="0" fill={`url(#${id})`} />
      {radiant ? (
        <rect
          width="100%"
          height="100%"
          stroke="none"
          fill={`url(#${id}-tiles)`}
        />
      ) : (
        <svg
          x="100%"
          y="-1"
          overflow="visible"
          className="volume-pattern-squares"
          aria-hidden="true"
        >
          {[
            [2, 0],
            [1, 1],
            [3, 1],
            [2, 2],
            [5, 2],
            [4, 3],
          ].map(([x, y]) => (
            <rect
              key={`${x}-${y}`}
              strokeWidth="0"
              width={sq}
              height={sq}
              x={-s * x}
              y={s * y}
            />
          ))}
        </svg>
      )}
    </>
  );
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
              x={radiant ? "50%" : "100%"}
              y={radiant ? "50%" : "-1"}
            >
              <path d={`M.5 ${s}V.5H${s}`} fill="none" />
            </pattern>
            {radiant && (
              <pattern
                id={id + "-tiles"}
                width={8 * s}
                height={8 * s}
                patternUnits="userSpaceOnUse"
                x="50%"
                y="50%"
              >
                <g className="volume-pattern-squares" stroke="none">
                  {[
                    [0, 1],
                    [1, 0],
                    [2, 3],
                    [3, 2],
                    [4, 6],
                    [6, 4],
                    [7, 7],
                  ].map(([x, y]) => (
                    <rect key={x} x={x * s} y={y * s} width={sq} height={sq} />
                  ))}
                </g>
              </pattern>
            )}
          </defs>
          {tiles}
        </svg>
      </span>
      {!radiant && (
        <>
          <span className="volume-pattern-glow" />
          <span className="volume-pattern-highlight">
            <svg className="volume-pattern-svg" aria-hidden="true">
              {tiles}
            </svg>
          </span>
        </>
      )}
    </span>
  );
}
