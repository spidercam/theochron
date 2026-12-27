import type { PageMetadata as Metadata } from "../../../lib/seo";
function notFound(): never {
  throw new Error("Not found");
}
import {
  divisions,
  divisionKeys,
  divisionForDoctrine,
  doctrines,
  type Division,
} from "../../../catalog";
import { areas, fields, studies, type Area } from "../../../studies";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { DivisionGuide, StudyGuide } from "../../../components/StudyGuide";
import {
  AUTHOR_PERSON,
  JsonLd,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_NAME,
  SITE_URL,
} from "../../../lib/seo";

export function generateStaticParams() {
  return [
    ...divisionKeys.map((area) => ({ area })),
    ...areas.map((area) => ({ area })),
  ];
}

export async function generateMetadata(props: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area } = await props.params;
  if (divisionKeys.includes(area as Division)) {
    const divKey = area as Division;
    const div = divisions[divKey];
    const title = `${div.roman}. ${div.title} · Systematic Theology · Theochron`;
    const description = `${div.description} Explore ${div.doctrines.length} theological ${div.doctrines.length === 1 ? "discipline" : "disciplines"} across primary Christian witnesses.`;
    return pageMetadata({
      title,
      description,
      path: `/doctrines/${divKey}/`,
      keywords: [
        div.title,
        "systematic theology",
        "Christian doctrine",
        ...div.doctrines.map((d) => fields[d][0]),
      ],
    });
  }
  if (!areas.includes(area as Area)) return {};
  const key = area as Area;
  const [label, discipline] = fields[key];
  const areaStudies = studies.filter((s) => s.area === key);
  const title = `${label} (${discipline}) · Systematic Theology · Theochron`;
  const description = `${doctrines[key].description} Compare Christian traditions across ${areaStudies.length} ${areaStudies.length === 1 ? "study" : "studies"} and primary historical sources.`;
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
  if (divisionKeys.includes(area as Division)) {
    const divKey = area as Division;
    const div = divisions[divKey];
    const url = `${SITE_URL}/doctrines/${divKey}/`;
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          name: `${div.roman}. ${div.title}`,
          description: div.description,
          url,
          isPartOf: {
            "@type": "WebSite",
            name: SITE_NAME,
            url: `${SITE_URL}/`,
          },
          author: AUTHOR_PERSON,
          publisher: PUBLISHER_ORG,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: div.doctrines.length,
            itemListElement: div.doctrines.map((d, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: fields[d][0],
              description: doctrines[d].description,
              url: `${SITE_URL}/doctrines/${d}/`,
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
            {
              "@type": "ListItem",
              position: 2,
              name: `${div.roman}. ${div.title}`,
              item: url,
            },
          ],
        },
      ],
    };

    return (
      <>
        <JsonLd data={jsonLd} />
        <SiteHeader active="doctrines" />
        <DivisionGuide division={divKey} />
        <SiteFooter />
      </>
    );
  }

  if (!areas.includes(area as Area)) notFound();
  const key = area as Area;
  const [label, discipline] = fields[key];
  const parentDivKey = divisionForDoctrine(key);
  const parentDiv = divisions[parentDivKey];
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
          {
            "@type": "ListItem",
            position: 2,
            name: `${parentDiv.roman}. ${parentDiv.title}`,
            item: `${SITE_URL}/doctrines/${parentDivKey}/`,
          },
          { "@type": "ListItem", position: 3, name: label, item: url },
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
