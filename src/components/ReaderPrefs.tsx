"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, BookOpenText, SlidersHorizontal } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import {
  applyReaderPrefs,
  readReaderPrefs,
  type ReaderScale,
  type ReaderTheme,
} from "../lib/notebook";

export function ReaderPrefs() {
  const [theme, setTheme] = useState<ReaderTheme>("light");
  const [scale, setScale] = useState<ReaderScale>("md");

  useEffect(() => {
    const prefs = readReaderPrefs();
    setTheme(prefs.theme);
    setScale(prefs.scale);
    applyReaderPrefs(prefs.theme, prefs.scale);
  }, []);

  function updateTheme(next: ReaderTheme) {
    setTheme(next);
    applyReaderPrefs(next, scale);
  }

  function updateScale(next: ReaderScale) {
    setScale(next);
    applyReaderPrefs(theme, next);
  }

  return (
    <Popover>
      <PopoverTrigger
        className="icon-btn"
        aria-label="Reading theme and text size"
      >
        {theme === "dark" ? (
          <Moon aria-hidden="true" />
        ) : theme === "sepia" ? (
          <BookOpenText aria-hidden="true" />
        ) : (
          <Sun aria-hidden="true" />
        )}
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8}>
        <PopoverTitle>Reader preferences</PopoverTitle>
        <div className="prefs-panel">
          <div className="prefs-row">
            <span>Theme</span>
            <div className="prefs-group" role="group" aria-label="Color theme">
              {(
                [
                  ["light", "Light"],
                  ["sepia", "Sepia"],
                  ["dark", "Dark"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={theme === value}
                  onClick={() => updateTheme(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="prefs-row">
            <span>Reading size</span>
            <div className="prefs-group" role="group" aria-label="Text size">
              {(
                [
                  ["sm", "Small"],
                  ["md", "Medium"],
                  ["lg", "Large"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={scale === value}
                  onClick={() => updateScale(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function PrintButton() {
  return (
    <button
      type="button"
      className="pill-btn"
      onClick={() => window.print()}
      aria-label="Print study sheet"
    >
      <SlidersHorizontal aria-hidden="true" />
      Print sheet
    </button>
  );
}
