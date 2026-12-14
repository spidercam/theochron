import calvin from "./assets/portraits/calvin.webp";
import dositheus from "./assets/portraits/dositheus.webp";
import leo from "./assets/portraits/leo.webp";
import luther from "./assets/portraits/luther.webp";
import philaret from "./assets/portraits/philaret.webp";
import spurgeon from "./assets/portraits/spurgeon.webp";

export const portraits = {
  calvin,
  dositheus,
  leo,
  luther,
  philaret,
  spurgeon,
} as const;

export type PortraitKey = keyof typeof portraits;
