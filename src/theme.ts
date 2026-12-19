import {
  createColorScheme,
  createLocalStorage,
  createPreference,
} from "@ui-sdk/core";

export type ReaderTheme = "light" | "sepia" | "dark";
export type ReaderScale = "sm" | "md" | "lg";

export const colorScheme = createColorScheme({
  storage: createLocalStorage("theochron.theme"),
  global: true,
});

export const readerPaper = createPreference({
  values: ["default", "sepia"] as const,
  defaultValue: "default",
  attribute: "data-paper",
  storage: createLocalStorage("theochron.paper"),
  global: true,
});

export const readerScale = createPreference({
  values: ["sm", "md", "lg"] as const,
  defaultValue: "md",
  attribute: "data-scale",
  storage: createLocalStorage("theochron.scale"),
  global: true,
});
