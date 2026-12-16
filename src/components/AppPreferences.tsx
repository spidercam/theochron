"use client";

import type { ReactNode } from "react";
import { Preferences } from "@ui-sdk/react/preferences";
import { colorScheme } from "../theme";

export function AppPreferences({ children }: { children: ReactNode }) {
  return <Preferences preferences={[colorScheme]}>{children}</Preferences>;
}
