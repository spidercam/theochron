"use client";

import { Moon, Sun } from "lucide-react";
import { usePreference } from "@ui-sdk/react/preferences";
import { Toggle, ToggleIcon } from "@ui-sdk/react/toggle";
import { colorScheme } from "../theme";

export function ThemeToggle() {
  const { resolved, system } = usePreference(colorScheme);
  const dark = resolved === "dark";

  return (
    <Toggle
      className="theme-toggle"
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      pressed={dark}
      onPressedChange={(pressed, details) => {
        const next = pressed ? "dark" : "light";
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
