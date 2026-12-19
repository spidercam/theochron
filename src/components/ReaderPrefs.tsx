"use client";

import { BookOpenText, SlidersHorizontal } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import { usePreference } from "@ui-sdk/react/preferences";
import {
  colorScheme,
  readerPaper,
  readerScale,
  type ReaderScale,
  type ReaderTheme,
} from "../theme";

export function ReaderPrefs() {
  const { resolved } = usePreference(colorScheme);
  const { value: paper } = usePreference(readerPaper);
  const { value: scale } = usePreference(readerScale);

  const theme: ReaderTheme =
    resolved === "dark" ? "dark" : paper === "sepia" ? "sepia" : "light";

  function updateTheme(next: ReaderTheme) {
    const { system } = colorScheme.get();
    if (next === "dark") {
      readerPaper.set("default");
      colorScheme.set(system === "dark" ? "system" : "dark");
    } else if (next === "sepia") {
      colorScheme.set(system === "light" ? "system" : "light");
      readerPaper.set("sepia");
    } else {
      readerPaper.set("default");
      colorScheme.set(system === "light" ? "system" : "light");
    }
  }

  function updateScale(next: ReaderScale) {
    readerScale.set(next);
  }

  return (
    <Popover>
      <PopoverTrigger
        className="icon-btn"
        aria-label="Reading theme and text size"
        title="Reading theme and text size"
      >
        <BookOpenText aria-hidden="true" />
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
