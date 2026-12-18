import type { MetadataRoute } from "next";
import { getCanonicalWorks } from "../catalog";
import { areas, studies } from "../studies";

export const dynamic = "force-static";

const BASE = "https://www.theochron.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/sources/`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/scripture/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/glossary/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/support/`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const areaPages: MetadataRoute.Sitemap = areas.map((area) => ({
    url: `${BASE}/doctrines/${area}/`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const studyPages: MetadataRoute.Sitemap = studies.map((s) => ({
    url: `${BASE}/studies/${s.id}/`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const workPages: MetadataRoute.Sitemap = getCanonicalWorks().map((w) => ({
    url: `${BASE}/sources/${w.slug}/`,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticPages, ...areaPages, ...studyPages, ...workPages];
}
