import {
  createColorScheme,
  createLocalStorage,
  createPreference,
} from "@ui-sdk/core";

export type ReaderTheme = "light" | "dark";
export type ReaderScale = "sm" | "md" | "lg";

export const colorScheme = createColorScheme({
  storage: createLocalStorage("theochron.theme"),
  global: true,
});

export const readerScale = createPreference({
  values: ["sm", "md", "lg"] as const,
  defaultValue: "md",
  attribute: "data-scale",
  storage: createLocalStorage("theochron.scale"),
  global: true,
});
