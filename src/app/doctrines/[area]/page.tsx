import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { doctrines } from "../../../catalog";
import { areas, fields, studies, type Area } from "../../../studies";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { StudyGuide } from "../../../components/StudyGuide";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_NAME,
  SITE_URL,
} from "../../../lib/seo";

export function generateStaticParams() {
  return areas.map((area) => ({ area }));
}

export async function generateMetadata(props: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area } = await props.params;
  if (!areas.includes(area as Area)) return {};
  const key = area as Area;
  const [label, discipline] = fields[key];
  const areaStudies = studies.filter((s) => s.area === key);
  const title = `${label} (${discipline}) · Systematic Theology · Theochron`;
  const description = `${doctrines[key].description} Compare Christian traditions across ${areaStudies.length} studies and primary historical sources.`;
  return pageMetadata({
    title,
    description,
    path: `/doctrines/${key}/`,
    keywords: [
      label,
      discipline,
      "systematic theology",
      "Christian doctrine",
      ...areaStudies.slice(0, 6).map((s) => s.title),
    ],
  });
}

export default async function DoctrineAreaPage(props: {
  params: Promise<{ area: string }>;
}) {
  const { area } = await props.params;
  if (!areas.includes(area as Area)) notFound();
  const key = area as Area;
  const [label, discipline] = fields[key];
  const areaStudies = studies.filter((s) => s.area === key);
  const url = `${SITE_URL}/doctrines/${key}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${label} (${discipline})`,
        description: doctrines[key].description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        author: AUTHOR_PERSON,
        publisher: PUBLISHER_ORG,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: areaStudies.length,
          itemListElement: areaStudies.map((s, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: s.title,
            description: s.claim,
            url: `${SITE_URL}/studies/${s.id}/`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          { "@type": "ListItem", position: 2, name: label, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="doctrines" />
      <StudyGuide area={key} timeline={false} />
      <SiteFooter />
    </>
  );
}
