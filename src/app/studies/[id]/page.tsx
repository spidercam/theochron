import type { PageMetadata as Metadata } from "../../../lib/seo";
function notFound(): never {
  throw new Error("Not found");
}
import {
  divisions,
  divisionForDoctrine,
  fields,
  studies,
} from "../../../studies";
import { glossaryForStudy } from "../../../content/glossary";
import { studyScriptures } from "../../../scriptures";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { StudyGuide } from "../../../components/StudyGuide";
import {
  AUTHOR_PERSON,
  JsonLd,
  OG_IMAGE,
  pageMetadata,
  PUBLISHER_ORG,
  SITE_MODIFIED,
  SITE_PUBLISHED,
  SITE_URL,
} from "../../../lib/seo";

export function generateStaticParams() {
  return studies.map((s) => ({ id: s.id }));
}

export async function generateMetadata(props: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await props.params;
  const study = studies.find((s) => s.id === id);
  if (!study) return {};
  const [areaLabel, discipline] = fields[study.area];
  const title = `${study.title} · ${areaLabel} · Theochron`;
  const description = `${study.claim} Compare Early Church, Lutheran, Reformed, Baptist, Roman Catholic, and Eastern Orthodox witnesses.`;
  return pageMetadata({
    title,
    description,
    path: `/studies/${study.id}/`,
    type: "article",
    keywords: [
      study.title,
      study.group,
      areaLabel,
      discipline,
      "systematic theology",
      "Christian doctrine",
    ],
  });
}

export default async function StudyPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const study = studies.find((s) => s.id === id);
  if (!study) notFound();
  const [areaLabel, discipline] = fields[study.area];
  const parentDivKey = divisionForDoctrine(study.area);
  const parentDiv = divisions[parentDivKey];
  const url = `${SITE_URL}/studies/${study.id}/`;
  const terms = glossaryForStudy(study.id);
  const scriptures = studyScriptures[study.id] ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: study.title,
        description: study.claim,
        url,
        mainEntityOfPage: url,
        image: OG_IMAGE.url,
        inLanguage: "en",
        datePublished: SITE_PUBLISHED,
        dateModified: SITE_MODIFIED,
        author: AUTHOR_PERSON,
        creator: AUTHOR_PERSON,
        articleSection: `${areaLabel} (${discipline})`,
        about: [
          { "@type": "Thing", name: study.title },
          { "@type": "Thing", name: areaLabel },
        ],
        mentions: [
          ...terms.map((t) => ({
            "@type": "DefinedTerm",
            name: t.term,
            url: `${SITE_URL}/glossary/#${t.id}`,
          })),
          ...scriptures.slice(0, 6).map((sc) => ({
            "@type": "CreativeWork",
            name: sc.ref,
          })),
        ],
        publisher: PUBLISHER_ORG,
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
          {
            "@type": "ListItem",
            position: 3,
            name: areaLabel,
            item: `${SITE_URL}/doctrines/${study.area}/`,
          },
          { "@type": "ListItem", position: 4, name: study.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="doctrines" />
      <StudyGuide area={study.area} studyId={study.id} timeline={false} />
      <SiteFooter />
    </>
  );
}
