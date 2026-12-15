import bavinck from "./assets/portraits/bavinck.webp";
import calvin from "./assets/portraits/calvin.webp";
import dositheus from "./assets/portraits/dositheus.webp";
import kuyper from "./assets/portraits/kuyper.webp";
import leo from "./assets/portraits/leo.webp";
import luther from "./assets/portraits/luther.webp";
import philaret from "./assets/portraits/philaret.webp";
import spurgeon from "./assets/portraits/spurgeon.webp";

export const portraits = {
  bavinck: bavinck.src,
  calvin: calvin.src,
  dositheus: dositheus.src,
  kuyper: kuyper.src,
  leo: leo.src,
  luther: luther.src,
  philaret: philaret.src,
  spurgeon: spurgeon.src,
} as const;

export type PortraitKey = keyof typeof portraits;
