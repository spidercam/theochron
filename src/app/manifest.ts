import { areas, divisionKeys, studies } from "../studies";

export default function manifest() {
  return {
    name: "Theochron — Systematic Theology",
    short_name: "Theochron",
    description: `Compare Christian traditions across ${divisionKeys.length} parts of systematic theology, ${areas.length} doctrinal disciplines, ${studies.length} studies, and two thousand years of primary quotations.`,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f2f4ee",
    theme_color: "#00743e",
    icons: [
      {
        src: "/mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
