import type { MetadataRoute } from "next";

import { areas, divisionKeys, studies } from "../studies";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Theochron — Systematic Theology",
    short_name: "Theochron",
    description: `Compare Christian traditions across ${divisionKeys.length} parts of systematic theology, ${areas.length} doctrinal disciplines, ${studies.length} studies, and two thousand years of primary quotations.`,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#faf9f6",
    theme_color: "#832e24",
    icons: [
      {
        src: "/mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
