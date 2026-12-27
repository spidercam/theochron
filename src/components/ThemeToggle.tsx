"use client";

import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { usePreference } from "@ui-sdk/react/preferences";
import { Toggle, ToggleIcon } from "@ui-sdk/react/toggle";
import { colorScheme, readerPaper } from "../theme";

export function ThemeToggle() {
  const { resolved } = usePreference(colorScheme);
  const dark = resolved === "dark";
  const lastToggle = useRef(-Infinity);

  return (
    <Toggle
      className="theme-toggle"
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      pressed={dark}
      onPressedChange={(pressed, details) => {
        const now = performance.now();
        // Space and Enter emit a key event and a click. Handle one of them.
        if (now - lastToggle.current < 100) return;
        lastToggle.current = now;
        const next = pressed ? "dark" : "light";
        const { system } = colorScheme.get();
        readerPaper.set("default", {
          reason: "toggle-press",
          event: details.event,
        });
        colorScheme.set(next === system ? "system" : next, {
          reason: "toggle-press",
          event: details.event,
        });
      }}
    >
      <ToggleIcon>{dark ? <Sun /> : <Moon />}</ToggleIcon>
    </Toggle>
  );
}
