import { profiles } from "../profiles";
import type { MetadataRoute } from "next";
import { readingStudies } from "../content/readingStudies";
import { getCanonicalWorks } from "../catalog";
import { isIndexedWork, SITE_MODIFIED, SITE_URL } from "../lib/seo";
import { areas, divisionKeys, studies } from "../studies";
import { traditionProfiles } from "../content/traditions";

export const dynamic = "force-static";

const LAST_MODIFIED = new Date(SITE_MODIFIED);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/compare/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/timeline/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/traditions/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sources/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/scripture/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/glossary/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/learn/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/controversies/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/biblical-story/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/theologians/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/about/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/support/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const divisionPages: MetadataRoute.Sitemap = divisionKeys.map((div) => ({
    url: `${SITE_URL}/doctrines/${div}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.92,
  }));

  const areaPages: MetadataRoute.Sitemap = areas.map((area) => ({
    url: `${SITE_URL}/doctrines/${area}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const traditionPages: MetadataRoute.Sitemap = traditionProfiles.map((t) => ({
    url: `${SITE_URL}/traditions/${t.slug}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const studyPages: MetadataRoute.Sitemap = studies.map((s) => ({
    url: `${SITE_URL}/studies/${s.id}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const theologianPages: MetadataRoute.Sitemap = profiles.map((a) => ({
    url: `${SITE_URL}/theologians/${a.slug}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const readingPages: MetadataRoute.Sitemap = readingStudies.map((r) => ({
    url: `${SITE_URL}/readings/${r.id}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const workPages: MetadataRoute.Sitemap = getCanonicalWorks()
    .filter(isIndexedWork)
    .map((w) => ({
      url: `${SITE_URL}/sources/${w.slug}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.65,
    }));

  return [
    ...staticPages,
    ...divisionPages,
    ...areaPages,
    ...traditionPages,
    ...studyPages,
    ...theologianPages,
    ...readingPages,
    ...workPages,
  ];
}
