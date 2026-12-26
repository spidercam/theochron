import type { Metadata } from "next";
export { isIndexedWork, MIN_INDEXED_SOURCE_EXCERPTS } from "../catalog";

export const SITE_URL = "https://www.theochron.com";
export const SITE_NAME = "Theochron";
export const SITE_FULL_NAME = "Theochron Systematic Theology";
export const SITE_PUBLISHED = "2026-12-13";
export const SITE_MODIFIED = new Date().toISOString().slice(0, 10);

export const AUTHOR_PERSON = {
  "@type": "Person",
  "@id": "https://cammorgan.com/#person",
  name: "Cameron Morgan",
  url: "https://cammorgan.com/",
} as const;

export const PUBLISHER_ORG = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_FULL_NAME,
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  founder: AUTHOR_PERSON,
} as const;

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Theochron Systematic Theology — Historical Christian Doctrine",
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  keywords,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
