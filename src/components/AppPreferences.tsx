"use client";

import type { ReactNode } from "react";
import { Preferences } from "@ui-sdk/react/preferences";
import { colorScheme, readerScale } from "../theme";

export function AppPreferences({ children }: { children: ReactNode }) {
  return (
    <Preferences preferences={[colorScheme, readerScale]}>
      {children}
    </Preferences>
  );
}
