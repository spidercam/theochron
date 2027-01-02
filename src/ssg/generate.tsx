import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
import type { ReactNode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";

import { App } from "../App";
import {
  divisionKeys,
  entries,
  getCanonicalWorks,
  type Division,
  type Entry,
} from "../catalog";
import { AppPreferences } from "../components/AppPreferences";
import { SkipChromeContext } from "../components/ChromeContext";
import { ComparisonMatrixClient } from "../components/ComparisonMatrixClient";
import {
  GlossaryClient,
  type GlossarySource,
} from "../components/GlossaryClient";
import { HistoricalTimelineClient } from "../components/HistoricalTimelineClient";
import { Learning } from "../components/Learning";
import { NotebookClient } from "../components/NotebookClient";
import { OfflineRegistrar } from "../components/OfflineRegistrar";
import { ScriptureIndexClient } from "../components/ScriptureIndexClient";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader, type NavSection } from "../components/SiteHeader";
import { DivisionGuide, StudyGuide } from "../components/StudyGuide";
import { glossaryTerms, type GlossaryTerm } from "../content/glossary";
import { readingStudies } from "../content/readingStudies";
import { studyScriptures } from "../scriptures";
import { traditionProfiles } from "../content/traditions";
import { profiles } from "../profiles";
import { areas, fields, studies, type Area } from "../studies";

import AboutPage, { metadata as aboutMeta } from "../app/about/page";
import BiblicalStoryPage, {
  metadata as biblicalStoryMeta,
} from "../app/biblical-story/page";
import ComparePage, { metadata as compareMeta } from "../app/compare/page";
import ControversiesPage, {
  metadata as controversiesMeta,
} from "../app/controversies/page";
import { GET as getDoctrineIndex } from "../app/doctrine-index.json/route";
import DoctrineAreaPage, {
  generateMetadata as doctrineAreaMeta,
} from "../app/doctrines/[area]/page";
import GlossaryPage, { metadata as glossaryMeta } from "../app/glossary/page";
import LearnPage, { metadata as learnMeta } from "../app/learn/page";
import manifest from "../app/manifest";
import NotFoundPage, { metadata as notFoundMeta } from "../app/not-found";
import HomePage, { metadata as homeMeta } from "../app/page";
import ReadingPage, {
  generateMetadata as readingMeta,
} from "../app/readings/[id]/page";
import robots from "../app/robots";
import { metadata as savedMeta } from "../app/saved/page";
import ScripturePage, {
  metadata as scriptureMeta,
} from "../app/scripture/page";
import { GET as getSearchIndex } from "../app/search-index.json/route";
import sitemap from "../app/sitemap";
import { GET as getSourceReviewCsv } from "../app/source-review.csv/route";
import SourceDossierPage, {
  generateMetadata as sourceDossierMeta,
} from "../app/sources/[slug]/page";
import SourcesIndexPage, {
  metadata as sourcesIndexMeta,
} from "../app/sources/page";
import StudyPage, {
  generateMetadata as studyMeta,
} from "../app/studies/[id]/page";
import SupportPage, { metadata as supportMeta } from "../app/support/page";
import TheologianPage, {
  generateMetadata as theologianMeta,
} from "../app/theologians/[slug]/page";
import TheologiansIndexPage, {
  metadata as theologiansIndexMeta,
} from "../app/theologians/page";
import TimelinePage, { metadata as timelineMeta } from "../app/timeline/page";
import TraditionHubPage, {
  generateMetadata as traditionHubMeta,
} from "../app/traditions/[slug]/page";
import TraditionsIndexPage, {
  metadata as traditionsIndexMeta,
} from "../app/traditions/page";

import { renderDocument, type AssetManifest } from "./document";

const headerCache = new Map<string, string>();
function getHeaderHtml(active?: NavSection): string {
  const key = active ?? "";
  let html = headerCache.get(key);
  if (html === undefined) {
    const inner = renderToString(
      <AppPreferences>
        <SiteHeader active={active} />
        <OfflineRegistrar />
      </AppPreferences>,
    );
    html = `<div id="header-root" data-active="${key}">${inner}</div>`;
    headerCache.set(key, html);
  }
  return html;
}

let cachedFooter: string | undefined;
function getFooterHtml(): string {
  if (cachedFooter === undefined) {
    cachedFooter = renderToStaticMarkup(<SiteFooter />);
  }
  return cachedFooter;
}

function renderStaticContent(node: ReactNode): string {
  return renderToStaticMarkup(
    <SkipChromeContext.Provider value={true}>
      {node}
    </SkipChromeContext.Provider>,
  );
}

function renderStandardStaticPage({
  active,
  content,
  withFooter = true,
}: {
  active?: NavSection;
  content: ReactNode;
  withFooter?: boolean;
}): string {
  return (
    getHeaderHtml(active) +
    renderStaticContent(content) +
    (withFooter ? getFooterHtml() : "")
  );
}

function renderInteractivePage({
  active,
  jsonLdHtml,
  clientNode,
  withFooter = true,
}: {
  active?: NavSection;
  jsonLdHtml?: string;
  clientNode: ReactNode;
  withFooter?: boolean;
}): string {
  return (
    (jsonLdHtml ?? "") +
    getHeaderHtml(active) +
    `<div id="page-root">${renderToString(clientNode)}</div>` +
    (withFooter ? getFooterHtml() : "")
  );
}

function extractJsonLd(node: ReactNode): string {
  // Find <JsonLd> directly in the top-level fragment without rendering sibling page trees.
  if (node && typeof node === "object" && "props" in node) {
    const el = node as {
      type?: unknown;
      props?: { children?: ReactNode; data?: unknown };
    };
    if (el.props?.data && typeof el.type === "function") {
      return renderToStaticMarkup(node);
    }
    const children = Array.isArray(el.props?.children)
      ? el.props.children
      : [el.props?.children];
    for (const child of children) {
      if (
        child &&
        typeof child === "object" &&
        "props" in child &&
        (child as { props?: { data?: unknown } }).props?.data
      ) {
        return renderToStaticMarkup(child as ReactNode);
      }
    }
  }
  return "";
}

function buildSitemapXml(): string {
  const items = sitemap();
  const urls = items
    .map((item) => {
      const lastmod =
        item.lastModified instanceof Date
          ? item.lastModified.toISOString()
          : item.lastModified
            ? String(item.lastModified)
            : "";
      return [
        "<url>",
        `<loc>${item.url}</loc>`,
        lastmod ? `<lastmod>${lastmod}</lastmod>` : "",
        item.changeFrequency
          ? `<changefreq>${item.changeFrequency}</changefreq>`
          : "",
        item.priority !== undefined
          ? `<priority>${item.priority}</priority>`
          : "",
        "</url>",
      ].join("");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function buildRobotsTxt(): string {
  const cfg = robots();
  const rules = Array.isArray(cfg.rules) ? cfg.rules : [cfg.rules];
  const lines: string[] = [];
  for (const rule of rules) {
    const agents = Array.isArray(rule.userAgent)
      ? rule.userAgent
      : [rule.userAgent ?? "*"];
    for (const agent of agents) lines.push(`User-Agent: ${agent}`);
    if (rule.allow) {
      const allows = Array.isArray(rule.allow) ? rule.allow : [rule.allow];
      for (const a of allows) lines.push(`Allow: ${a}`);
    }
  }
  if (cfg.sitemap) {
    lines.push("", `Sitemap: ${cfg.sitemap}`);
  }
  return lines.join("\n") + "\n";
}

interface OutputFile {
  relPath: string;
  content: string | Uint8Array;
}

export async function generateSite({
  outDir,
  assets,
  shard,
}: {
  outDir: string;
  assets: AssetManifest;
  shard?: number;
}): Promise<{ pageCount: number; fileCount: number }> {
  const files: OutputFile[] = [];
  const runShard = (id: number) => shard === undefined || shard === id;
  const addPage = (routePath: string, html: string) => {
    const relPath =
      routePath === "/404.html"
        ? "404.html"
        : routePath === "/"
          ? "index.html"
          : `${routePath.replace(/^\/|\/$/g, "")}/index.html`;
    files.push({ relPath, content: html });
  };

  if (runShard(0)) {
    // 1. Home page (/)
    const homeReadings = [
      "clement",
      "simplicity",
      "creating",
      "smalcald",
      "institutes",
    ]
      .map((work) => entries.find((entry) => entry.work === work))
      .filter((e): e is Entry => Boolean(e));
    const homeStudies = studies.map(({ id, title, area }) => ({
      id,
      title,
      area,
    }));
    const homeProps = {
      readings: homeReadings,
      fields,
      studies: homeStudies,
    };
    const homeJsonLd = extractJsonLd(HomePage());
    const homeAppHtml = renderToString(
      <AppPreferences>
        <App {...homeProps} />
        <OfflineRegistrar />
      </AppPreferences>,
    );
    addPage(
      "/",
      renderDocument({
        meta: homeMeta,
        assets,
        body: `${homeJsonLd}<div id="app">${homeAppHtml}</div>`,
        entry: "home",
        props: homeProps,
      }),
    );
  }

  // 2. Interactive top-level pages (shard 1)
  if (runShard(1)) {
    addPage(
      "/compare/",
      renderDocument({
        meta: compareMeta,
        assets,
        body: renderInteractivePage({
          active: "compare",
          jsonLdHtml: extractJsonLd(ComparePage()),
          clientNode: <ComparisonMatrixClient />,
        }),
        entry: "compare",
      }),
    );

    addPage(
      "/timeline/",
      renderDocument({
        meta: timelineMeta,
        assets,
        body: renderInteractivePage({
          active: "timeline",
          jsonLdHtml: extractJsonLd(TimelinePage()),
          clientNode: <HistoricalTimelineClient />,
        }),
        entry: "timeline",
      }),
    );

    const glossaryRelatedSourceIds: Record<string, string[]> = {};
    const glossarySourcesById: Record<string, GlossarySource> = {};
    const glossaryRelatedScriptures: Record<string, string[]> = {};
    const glossaryReadingIds = readingStudies.map((r) => r.id);

    for (const term of glossaryTerms as readonly GlossaryTerm[]) {
      const needles = [
        term.term.toLowerCase().split("(")[0].trim(),
        ...(term.original
          ? [
              term.original
                .toLowerCase()
                .replace(/[^a-z\s]/g, "")
                .trim(),
            ]
          : []),
      ].filter((n) => n.length >= 4);
      const direct = entries
        .filter((e) => {
          if (e.doctrine !== term.area) return false;
          const hay =
            `${e.quote} ${e.topic} ${e.title} ${e.context ?? ""}`.toLowerCase();
          return needles.some((n) => hay.includes(n));
        })
        .slice(0, 3);
      if (direct.length) {
        glossaryRelatedSourceIds[term.id] = direct.map((e) => {
          if (!glossarySourcesById[e.id]) {
            glossarySourcesById[e.id] = {
              id: e.id,
              author: e.author,
              title: e.title,
              section: e.section,
              year: e.year,
              ...(e.approximate ? { approximate: e.approximate } : {}),
              tradition: e.tradition,
              quote: e.quote,
              url: e.url,
            };
          }
          return e.id;
        });
      }

      const refs = new Set<string>();
      for (const sid of term.studies) {
        for (const sc of studyScriptures[sid] ?? []) {
          refs.add(sc.ref);
          if (refs.size >= 4) break;
        }
        if (refs.size >= 4) break;
      }
      if (refs.size) glossaryRelatedScriptures[term.id] = Array.from(refs);
    }

    const glossaryProps = {
      fields,
      studies: studies.map(({ id, title }) => ({ id, title })),
      relatedSourceIds: glossaryRelatedSourceIds,
      sourcesById: glossarySourcesById,
      relatedScriptures: glossaryRelatedScriptures,
      readingIds: glossaryReadingIds,
    };
    addPage(
      "/glossary/",
      renderDocument({
        meta: glossaryMeta,
        assets,
        body: renderInteractivePage({
          active: "glossary",
          jsonLdHtml: extractJsonLd(GlossaryPage()),
          clientNode: <GlossaryClient {...glossaryProps} />,
        }),
        entry: "glossary",
        props: glossaryProps,
      }),
    );

    const scriptureProps = {
      studies: studies.map(({ id, title, area, history, objection }) => ({
        id,
        title,
        discipline: fields[area][0],
        history,
        objection,
      })),
    };
    addPage(
      "/scripture/",
      renderDocument({
        meta: scriptureMeta,
        assets,
        body: renderInteractivePage({
          active: "scripture",
          jsonLdHtml: extractJsonLd(ScripturePage()),
          clientNode: <ScriptureIndexClient {...scriptureProps} />,
        }),
        entry: "scripture",
        props: scriptureProps,
      }),
    );

    addPage(
      "/saved/",
      renderDocument({
        meta: savedMeta,
        assets,
        body: renderInteractivePage({
          active: "saved",
          clientNode: <NotebookClient />,
          withFooter: false,
        }),
        entry: "saved",
      }),
    );

    addPage(
      "/learn/",
      renderDocument({
        meta: learnMeta,
        assets,
        body: renderInteractivePage({
          jsonLdHtml: extractJsonLd(LearnPage()),
          clientNode: <Learning />,
        }),
        entry: "learn",
      }),
    );
  }

  // 3. Static top-level pages (shard 0)
  if (runShard(0)) {
    addPage(
      "/about/",
      renderDocument({
        meta: aboutMeta,
        assets,
        body: renderStandardStaticPage({
          active: "about",
          content: <AboutPage />,
        }),
        entry: "shell",
      }),
    );

    addPage(
      "/biblical-story/",
      renderDocument({
        meta: biblicalStoryMeta,
        assets,
        body: renderStandardStaticPage({
          content: <BiblicalStoryPage />,
        }),
        entry: "shell",
      }),
    );

    addPage(
      "/controversies/",
      renderDocument({
        meta: controversiesMeta,
        assets,
        body: renderStandardStaticPage({
          content: <ControversiesPage />,
        }),
        entry: "shell",
      }),
    );

    addPage(
      "/sources/",
      renderDocument({
        meta: sourcesIndexMeta,
        assets,
        body: renderStandardStaticPage({
          active: "library",
          content: <SourcesIndexPage />,
        }),
        entry: "shell",
      }),
    );

    addPage(
      "/support/",
      renderDocument({
        meta: supportMeta,
        assets,
        body: renderStandardStaticPage({
          active: "support",
          content: <SupportPage />,
        }),
        entry: "shell",
        extraCss: assets.supportCss,
      }),
    );

    addPage(
      "/theologians/",
      renderDocument({
        meta: theologiansIndexMeta,
        assets,
        body: renderStandardStaticPage({
          content: <TheologiansIndexPage />,
        }),
        entry: "shell",
      }),
    );

    addPage(
      "/traditions/",
      renderDocument({
        meta: traditionsIndexMeta,
        assets,
        body: renderStandardStaticPage({
          active: "traditions",
          content: <TraditionsIndexPage />,
        }),
        entry: "shell",
      }),
    );

    addPage(
      "/404.html",
      renderDocument({
        meta: notFoundMeta,
        assets,
        body: renderStandardStaticPage({
          content: <NotFoundPage />,
          withFooter: false,
        }),
        entry: "shell",
      }),
    );

    // 4. Doctrines (divisions + areas)
    for (const divKey of divisionKeys) {
      const params = Promise.resolve({ area: divKey });
      const [meta, pageNode] = await Promise.all([
        doctrineAreaMeta({ params }),
        DoctrineAreaPage({ params }),
      ]);
      const props = { kind: "division" as const, division: divKey as Division };
      addPage(
        `/doctrines/${divKey}/`,
        renderDocument({
          meta,
          assets,
          body: renderInteractivePage({
            active: "doctrines",
            jsonLdHtml: extractJsonLd(pageNode),
            clientNode: <DivisionGuide division={divKey} />,
          }),
          entry: "doctrine",
          props,
        }),
      );
    }

    for (const area of areas) {
      const params = Promise.resolve({ area });
      const [meta, pageNode] = await Promise.all([
        doctrineAreaMeta({ params }),
        DoctrineAreaPage({ params }),
      ]);
      const props = { kind: "area" as const, area: area as Area };
      addPage(
        `/doctrines/${area}/`,
        renderDocument({
          meta,
          assets,
          body: renderInteractivePage({
            active: "doctrines",
            jsonLdHtml: extractJsonLd(pageNode),
            clientNode: <StudyGuide area={area} timeline={false} />,
          }),
          entry: "doctrine",
          props,
        }),
      );
    }
  }

  // 5. Studies (split 1/3 on shard 1, 2/3 on shard 2)
  const studySplit = Math.ceil(studies.length / 3);
  const studyRanges: Array<[number, number, number]> = [
    [1, 0, studySplit],
    [2, studySplit, studies.length],
  ];
  for (const [shardId, startIdx, endIdx] of studyRanges) {
    if (!runShard(shardId)) continue;
    for (let idx = startIdx; idx < endIdx; idx++) {
      const s = studies[idx];
      const params = Promise.resolve({ id: s.id });
      const [meta, pageNode] = await Promise.all([
        studyMeta({ params }),
        StudyPage({ params }),
      ]);
      const props = {
        kind: "study" as const,
        area: s.area as Area,
        studyId: s.id,
      };
      addPage(
        `/studies/${s.id}/`,
        renderDocument({
          meta,
          assets,
          body: renderInteractivePage({
            active: "doctrines",
            jsonLdHtml: extractJsonLd(pageNode),
            clientNode: (
              <StudyGuide area={s.area} studyId={s.id} timeline={false} />
            ),
          }),
          entry: "doctrine",
          props,
        }),
      );
    }
  }

  if (runShard(3)) {
    // 6. Guided readings
    for (const r of readingStudies) {
      const params = Promise.resolve({ id: r.id });
      const [meta, pageNode] = await Promise.all([
        readingMeta({ params }),
        ReadingPage({ params }),
      ]);
      addPage(
        `/readings/${r.id}/`,
        renderDocument({
          meta,
          assets,
          body: renderStandardStaticPage({
            content: pageNode,
          }),
          entry: "reading",
        }),
      );
    }

    // 7. Primary source works
    for (const w of getCanonicalWorks()) {
      const params = Promise.resolve({ slug: w.slug });
      const [meta, pageNode] = await Promise.all([
        sourceDossierMeta({ params }),
        SourceDossierPage({ params }),
      ]);
      addPage(
        `/sources/${w.slug}/`,
        renderDocument({
          meta,
          assets,
          body: renderStandardStaticPage({
            active: "library",
            content: pageNode,
          }),
          entry: "shell",
        }),
      );
    }

    // 8. Theologians
    for (const p of profiles) {
      const params = Promise.resolve({ slug: p.slug });
      const [meta, pageNode] = await Promise.all([
        theologianMeta({ params }),
        TheologianPage({ params }),
      ]);
      addPage(
        `/theologians/${p.slug}/`,
        renderDocument({
          meta,
          assets,
          body: renderStandardStaticPage({
            content: pageNode,
          }),
          entry: "shell",
        }),
      );
    }

    // 9. Traditions
    for (const t of traditionProfiles) {
      const params = Promise.resolve({ slug: t.slug });
      const [meta, pageNode] = await Promise.all([
        traditionHubMeta({ params }),
        TraditionHubPage({ params }),
      ]);
      addPage(
        `/traditions/${t.slug}/`,
        renderDocument({
          meta,
          assets,
          body: renderStandardStaticPage({
            active: "traditions",
            content: pageNode,
          }),
          entry: "shell",
        }),
      );
    }
  }

  const pageCount = files.length;

  // 10. Data & metadata endpoints
  if (runShard(0)) {
    const [searchJson, doctrineJson, sourceReviewCsv] = await Promise.all([
      Promise.resolve(getSearchIndex()).then((r) => r.text()),
      Promise.resolve(getDoctrineIndex()).then((r) => r.text()),
      Promise.resolve(getSourceReviewCsv()).then((r) => r.text()),
    ]);

    files.push(
      { relPath: "search-index.json", content: searchJson },
      { relPath: "search-index.json.gz", content: gzipSync(searchJson) },
      { relPath: "doctrine-index.json", content: doctrineJson },
      { relPath: "source-review.csv", content: sourceReviewCsv },
      { relPath: "sitemap.xml", content: buildSitemapXml() },
      { relPath: "robots.txt", content: buildRobotsTxt() },
      {
        relPath: "manifest.webmanifest",
        content: JSON.stringify(manifest()),
      },
    );
  }

  // Create unique directories once, then write all files concurrently
  const dirs = new Set<string>();
  for (const file of files) {
    dirs.add(path.dirname(path.join(outDir, file.relPath)));
  }
  await Promise.all([...dirs].map((dir) => mkdir(dir, { recursive: true })));
  await Promise.all(
    files.map((file) =>
      writeFile(path.join(outDir, file.relPath), file.content),
    ),
  );

  return { pageCount, fileCount: files.length };
}
