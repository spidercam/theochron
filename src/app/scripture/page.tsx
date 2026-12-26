import { fields, studies } from "../../studies";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ScriptureIndexClient } from "../../components/ScriptureIndexClient";
import { JsonLd, pageMetadata, SITE_NAME, SITE_URL } from "../../lib/seo";

const title = "Scripture Index · Proof Texts & Contested Passages · Theochron";
const description = `Browse key Old and New Testament proof texts and contested passages linked across ${studies.length} systematic theology studies.`;

export const metadata = pageMetadata({
  title,
  description,
  path: "/scripture/",
  keywords: [
    "Scripture index",
    "systematic theology proof texts",
    "Bible verses by doctrine",
    "contested biblical passages",
  ],
});

export default function ScripturePage() {
  const url = `${SITE_URL}/scripture/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Scripture Index",
        description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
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
            name: "Scripture Index",
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader active="scripture" />
      <ScriptureIndexClient
        studies={studies.map(({ id, title, area, history, objection }) => ({
          id,
          title,
          discipline: fields[area][0],
          history,
          objection,
        }))}
      />
      <SiteFooter />
    </>
  );
}
