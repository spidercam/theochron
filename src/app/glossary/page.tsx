import { fields, studies } from "../../studies";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { GlossaryClient } from "../../components/GlossaryClient";
import { glossaryTerms } from "../../content/glossary";
import { JsonLd, pageMetadata, SITE_URL } from "../../lib/seo";

const title =
  "Theological Glossary · Greek, Latin & Systematic Terms · Theochron";
const description =
  "Concise definitions of core Greek, Latin, and systematic theology terms linked to historical witnesses and studies.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/glossary/",
  keywords: [
    "theological glossary",
    "systematic theology terms",
    "Latin theological terms",
    "Greek theological terms",
    "Christian doctrine definitions",
  ],
});

export default function GlossaryPage() {
  const url = `${SITE_URL}/glossary/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet",
        name: "Theochron Theological Glossary",
        description,
        url,
        hasDefinedTerm: glossaryTerms.map((t) => ({
          "@type": "DefinedTerm",
          name: t.term,
          ...(t.original ? { alternateName: t.original } : {}),
          description: t.definition,
          url: `${url}#${t.id}`,
        })),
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
          { "@type": "ListItem", position: 2, name: "Glossary", item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="glossary" />
      <GlossaryClient
        fields={fields}
        studies={studies.map(({ id, title }) => ({ id, title }))}
      />
      <SiteFooter />
    </>
  );
}
