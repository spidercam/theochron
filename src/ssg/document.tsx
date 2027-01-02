import {
  OG_IMAGE,
  SITE_FULL_NAME,
  SITE_NAME,
  type PageMetadata,
} from "../lib/seo";

export interface AssetManifest {
  css: string;
  supportCss: string;
  preloadFonts: string[];
  entries: Record<string, string>;
  entryPreloads?: Record<string, string[]>;
}

function escapeAttr(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeText(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderHeadTags(meta: PageMetadata): string {
  const parts: string[] = [];
  if (meta.title) {
    parts.push(`<title>${escapeText(meta.title)}</title>`);
  }
  if (meta.description) {
    parts.push(
      `<meta name="description" content="${escapeAttr(meta.description)}">`,
    );
  }
  parts.push(
    `<meta name="application-name" content="${escapeAttr(SITE_FULL_NAME)}">`,
  );
  parts.push(`<meta name="author" content="Cameron Morgan">`);
  parts.push(`<link rel="author" href="https://cammorgan.com/">`);
  parts.push(`<meta name="creator" content="Cameron Morgan">`);
  parts.push(`<meta name="publisher" content="${escapeAttr(SITE_FULL_NAME)}">`);
  if (meta.keywords?.length) {
    parts.push(
      `<meta name="keywords" content="${escapeAttr(meta.keywords.join(","))}">`,
    );
  }
  if (meta.robots) {
    const directives = [
      meta.robots.index === false ? "noindex" : "index",
      meta.robots.follow === false ? "nofollow" : "follow",
    ];
    parts.push(`<meta name="robots" content="${directives.join(", ")}">`);
  }
  if (meta.alternates?.canonical) {
    parts.push(
      `<link rel="canonical" href="${escapeAttr(meta.alternates.canonical)}">`,
    );
  }
  parts.push(`<link rel="icon" href="/mark.svg">`);
  parts.push(`<link rel="manifest" href="/manifest.webmanifest">`);

  const og = meta.openGraph;
  if (og) {
    if (og.title)
      parts.push(
        `<meta property="og:title" content="${escapeAttr(og.title)}">`,
      );
    if (og.description)
      parts.push(
        `<meta property="og:description" content="${escapeAttr(og.description)}">`,
      );
    if (og.url)
      parts.push(`<meta property="og:url" content="${escapeAttr(og.url)}">`);
    parts.push(
      `<meta property="og:site_name" content="${escapeAttr(og.siteName ?? SITE_NAME)}">`,
    );
    parts.push(
      `<meta property="og:locale" content="${escapeAttr(og.locale ?? "en_US")}">`,
    );
    parts.push(
      `<meta property="og:type" content="${escapeAttr(og.type ?? "website")}">`,
    );
    for (const img of og.images ?? [OG_IMAGE]) {
      parts.push(`<meta property="og:image" content="${escapeAttr(img.url)}">`);
      if (img.width)
        parts.push(`<meta property="og:image:width" content="${img.width}">`);
      if (img.height)
        parts.push(`<meta property="og:image:height" content="${img.height}">`);
      if (img.alt)
        parts.push(
          `<meta property="og:image:alt" content="${escapeAttr(img.alt)}">`,
        );
    }
  }

  const tw = meta.twitter;
  if (tw) {
    parts.push(
      `<meta name="twitter:card" content="${escapeAttr(tw.card ?? "summary_large_image")}">`,
    );
    if (tw.title)
      parts.push(
        `<meta name="twitter:title" content="${escapeAttr(tw.title)}">`,
      );
    if (tw.description)
      parts.push(
        `<meta name="twitter:description" content="${escapeAttr(tw.description)}">`,
      );
    for (const img of tw.images ?? [OG_IMAGE.url]) {
      parts.push(`<meta name="twitter:image" content="${escapeAttr(img)}">`);
    }
  }

  return parts.join("");
}

export function renderDocument({
  meta,
  assets,
  body,
  entry,
  props,
  extraCss,
}: {
  meta: PageMetadata;
  assets: AssetManifest;
  body: string;
  entry: string;
  props?: unknown;
  extraCss?: string;
}): string {
  const preloads = assets.preloadFonts
    .map(
      (href) =>
        `<link rel="preload" as="font" type="font/woff2" crossorigin href="${escapeAttr(href)}">`,
    )
    .join("");
  const modulePreloads = (assets.entryPreloads?.[entry] ?? [])
    .map((href) => `<link rel="modulepreload" href="${escapeAttr(href)}">`)
    .join("");
  const stylesheets = [
    `<link rel="stylesheet" href="${escapeAttr(assets.css)}">`,
    extraCss ? `<link rel="stylesheet" href="${escapeAttr(extraCss)}">` : "",
  ].join("");
  const propsTag =
    props !== undefined
      ? `<script id="__THEOCHRON__" type="application/json">${JSON.stringify(props).replaceAll("<", "\\u003c")}</script>`
      : "";
  const entryScript = `<script type="module" src="${escapeAttr(assets.entries[entry])}"></script>`;

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="strict-origin-when-cross-origin"><meta name="theme-color" media="(prefers-color-scheme: light)" content="#f2f4ee"><meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1e1b18">${renderHeadTags(meta)}${preloads}${modulePreloads}${stylesheets}</head><body>${body}${propsTag}${entryScript}</body></html>`;
}
