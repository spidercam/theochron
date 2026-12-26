"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Link2,
} from "lucide-react";
import { traditionClass, traditions, type Tradition } from "../catalog";
import { areas, fields, studies, type Area, type Study } from "../studies";
import { auditLabel } from "../lib/audit";
import {
  witnessPosition,
  classifyWitnessAuthority,
  studyTaxonomies,
} from "../positions";
import { useNotebook } from "../lib/notebook";
import { getCitationId } from "../lib/witnesses";
import {
  copyText,
  formatStudyCitation,
  matchesTokens,
  tokenizeQuery,
} from "../utils";
import { CiteMenu } from "./CiteMenu";
import { PrintButton } from "./ReaderPrefs";

type Preset = {
  label: string;
  traditions: readonly Tradition[];
};

const PRESETS: readonly Preset[] = [
  { label: "Lutheran vs. Reformed", traditions: ["Lutheran", "Reformed"] },
  {
    label: "Catholic vs. Orthodox",
    traditions: ["Roman Catholic", "Eastern Orthodox"],
  },
  { label: "Reformed vs. Baptist", traditions: ["Reformed", "Baptist"] },
  { label: "Lutheran vs. Anglican", traditions: ["Lutheran", "Anglican"] },
  {
    label: "4-Way Ecumenical",
    traditions: ["Lutheran", "Reformed", "Roman Catholic", "Eastern Orthodox"],
  },
];

function getPositionLabel(study: Study, tradition: Tradition): string | null {
  const tax = studyTaxonomies[study.id];
  if (!tax) return null;
  const posId = tax.mapping[tradition];
  if (!posId) return null;
  return tax.positions.find((p) => p.id === posId)?.label ?? null;
}

function rowHasDifference(
  study: Study,
  selected: readonly Tradition[],
): boolean {
  const stances = new Set<string>();
  const posIds = new Set<string>();
  const tax = studyTaxonomies[study.id];
  for (const t of selected) {
    const view = study.views[t];
    if (!view) continue;
    stances.add(witnessPosition(study, t));
    const pid = tax?.mapping[t];
    if (pid) posIds.add(pid);
  }
  return stances.size > 1 || posIds.size > 1;
}

const DEFAULT_TRADITIONS: Tradition[] = [
  "Lutheran",
  "Reformed",
  "Roman Catholic",
  "Eastern Orthodox",
];

function isDefaultTraditions(list: Tradition[]): boolean {
  return (
    list.length === DEFAULT_TRADITIONS.length &&
    list.every((t, i) => t === DEFAULT_TRADITIONS[i])
  );
}

export function ComparisonMatrixClient() {
  const { data, toggleQuote } = useNotebook();
  const savedSet = useMemo(() => new Set(data.savedQuotes), [data.savedQuotes]);

  const [selected, setSelected] = useState<Tradition[]>(DEFAULT_TRADITIONS);
  const [area, setArea] = useState<"all" | Area>("all");
  const [diffOnly, setDiffOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<{
    studyId: string;
    tradition: Tradition;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from URL hash (preferred) or legacy query params on mount
  useEffect(() => {
    const syncFromUrl = () => {
      const hashRaw = window.location.hash.replace(/^#/, "");
      const params = new URLSearchParams(
        hashRaw || window.location.search.replace(/^\?/, ""),
      );
      const rawTrads = params.get("traditions");
      if (rawTrads) {
        const parsed = rawTrads
          .split(",")
          .map((s) => s.trim())
          .filter((s): s is Tradition =>
            (traditions as readonly string[]).includes(s),
          );
        if (parsed.length >= 2) setSelected(parsed);
      }
      const rawArea = params.get("area");
      if (rawArea && (areas as readonly string[]).includes(rawArea)) {
        setArea(rawArea as Area);
      }
      if (params.get("diff") === "1") setDiffOnly(true);
      const rawQ = params.get("q");
      if (rawQ) setQuery(rawQ);
    };
    syncFromUrl();
    setHydrated(true);
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, []);

  // Sync non-default URL state to hash so canonical /compare/ stays clean
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (!isDefaultTraditions(selected)) {
      params.set("traditions", selected.join(","));
    }
    if (area !== "all") params.set("area", area);
    if (diffOnly) params.set("diff", "1");
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    const nextUrl = qs
      ? `${window.location.pathname}#${qs}`
      : window.location.pathname;
    if (
      `${window.location.pathname}${window.location.search}${window.location.hash}` !==
      nextUrl
    ) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [hydrated, selected, area, diffOnly, query]);

  const tokens = useMemo(() => tokenizeQuery(query), [query]);

  const filteredStudies = useMemo(() => {
    return studies.filter((s) => {
      if (area !== "all" && s.area !== area) return false;
      if (diffOnly && !rowHasDifference(s, selected)) return false;
      if (!tokens.length) return true;
      return matchesTokens(
        `${s.title} ${s.claim} ${s.group} ${fields[s.area][0]}`,
        tokens,
      );
    });
  }, [area, diffOnly, selected, tokens]);

  const stats = useMemo(() => {
    let agreements = 0;
    let divergences = 0;
    for (const s of filteredStudies) {
      if (rowHasDifference(s, selected)) divergences++;
      else agreements++;
    }
    return { agreements, divergences };
  }, [filteredStudies, selected]);

  function toggleTradition(t: Tradition) {
    setSelected((prev) => {
      if (prev.includes(t)) {
        if (prev.length <= 2) return prev;
        return prev.filter((x) => x !== t);
      }
      return traditions.filter((tr) => prev.includes(tr) || tr === t);
    });
  }

  async function copyShareUrl() {
    const ok = await copyText(window.location.href);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    }
  }

  async function copyMarkdownTable() {
    const header = `| Doctrine | ${selected.join(" | ")} |`;
    const sep = `| --- | ${selected.map(() => "---").join(" | ")} |`;
    const rows = filteredStudies.map((s) => {
      const cells = selected.map((t) => {
        const view = s.views[t];
        if (!view) return "—";
        const pos = getPositionLabel(s, t);
        const label = witnessPosition(s, t);
        return pos ? `${pos} (${label})` : label;
      });
      return `| [${s.title}](https://www.theochron.com/studies/${s.id}/) | ${cells.join(" | ")} |`;
    });
    const ok = await copyText([header, sep, ...rows].join("\n"));
    if (ok) {
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 2000);
    }
  }

  return (
    <main className="wrap ref-page compare-page" id="main-content">
      <div className="ref-header">
        <h1>Doctrinal Comparison Matrix</h1>
        <p>
          Compare two or more Christian traditions across all {studies.length}{" "}
          doctrinal studies. Highlight agreements and divergences, and click any
          cell to inspect supporting primary sources.
        </p>
        <div className="study-actions-bar">
          <button type="button" className="pill-btn" onClick={copyShareUrl}>
            {copiedLink ? (
              <Check aria-hidden="true" />
            ) : (
              <Link2 aria-hidden="true" />
            )}
            {copiedLink ? "Copied link" : "Share comparison"}
          </button>
          <button
            type="button"
            className="pill-btn"
            onClick={copyMarkdownTable}
          >
            {copiedMd ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
            {copiedMd ? "Copied Markdown" : "Copy Markdown table"}
          </button>
          <PrintButton />
        </div>
      </div>

      <section className="matrix-controls" aria-label="Comparison controls">
        <div className="matrix-presets">
          <span className="matrix-label">Presets</span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="search-chip"
              onClick={() => setSelected([...p.traditions])}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div
          className="matrix-traditions"
          role="group"
          aria-label="Select traditions to compare"
        >
          <span className="matrix-label">Traditions (min 2)</span>
          <div className="matrix-trad-pills">
            {traditions.map((t) => {
              const active = selected.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  className={`trad-toggle ${traditionClass(t)}`}
                  aria-pressed={active}
                  disabled={active && selected.length <= 2}
                  onClick={() => toggleTradition(t)}
                >
                  <span className="tradition-dot" aria-hidden="true" />
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="matrix-filter-row">
          <input
            type="search"
            aria-label="Filter doctrines in comparison"
            placeholder="Filter doctrines (e.g. baptism, justification, trinity)…"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
          />
          <div className="select-wrap">
            <select
              aria-label="Filter by doctrinal area"
              value={area}
              onChange={(e) => setArea(e.currentTarget.value as "all" | Area)}
            >
              <option value="all">All {areas.length} doctrinal areas</option>
              {areas.map((a) => (
                <option key={a} value={a}>
                  {fields[a][0]}
                </option>
              ))}
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" />
          </div>
          <button
            type="button"
            className="pill-btn"
            aria-pressed={diffOnly}
            onClick={() => setDiffOnly((v) => !v)}
          >
            {diffOnly ? "Showing differences only" : "Differences only"}
          </button>
        </div>

        <p className="method" aria-live="polite">
          Showing <strong>{filteredStudies.length}</strong> doctrines across{" "}
          <strong>{selected.length}</strong> traditions:{" "}
          <strong>{stats.divergences}</strong> divergences ·{" "}
          <strong>{stats.agreements}</strong> agreements.
        </p>
      </section>

      <div className="matrix-scroll">
        <table className="matrix-table">
          <thead>
            <tr>
              <th scope="col" className="matrix-col-doctrine">
                Doctrine
              </th>
              {selected.map((t) => (
                <th key={t} scope="col" className={traditionClass(t)}>
                  <span className="matrix-th-inner">
                    <span className="tradition-dot" aria-hidden="true" />
                    {t}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredStudies.map((study) => {
              const differs = rowHasDifference(study, selected);
              const isRowExpanded = expanded?.studyId === study.id;
              const expandedView = isRowExpanded
                ? study.views[expanded.tradition]
                : undefined;

              return (
                <Fragment key={study.id}>
                  <tr
                    className={differs ? "matrix-row-diff" : "matrix-row-agree"}
                  >
                    <th scope="row" className="matrix-doctrine-cell">
                      <span className="matrix-area-tag">
                        {fields[study.area][0]} ·{" "}
                        <span
                          className={
                            differs
                              ? "matrix-status-diff"
                              : "matrix-status-agree"
                          }
                        >
                          {differs ? "Diverges" : "Agrees"}
                        </span>
                      </span>
                      <Link
                        prefetch={false}
                        href={`/studies/${study.id}/`}
                        className="matrix-study-link"
                      >
                        {study.title}
                      </Link>
                    </th>
                    {selected.map((t) => {
                      const view = study.views[t];
                      const posLabel = getPositionLabel(study, t);
                      const auth = classifyWitnessAuthority(study, t);
                      const isCellOpen =
                        isRowExpanded && expanded.tradition === t;

                      if (!view) {
                        return (
                          <td key={t} className="matrix-cell-empty">
                            <span>No cited witness</span>
                          </td>
                        );
                      }

                      return (
                        <td
                          key={t}
                          className={`matrix-cell ${traditionClass(t)}`}
                        >
                          <button
                            type="button"
                            className="matrix-cell-btn"
                            aria-expanded={isCellOpen}
                            onClick={() =>
                              setExpanded(
                                isCellOpen
                                  ? null
                                  : { studyId: study.id, tradition: t },
                              )
                            }
                          >
                            <span className="matrix-cell-top">
                              <span className="stance">
                                {witnessPosition(study, t)}
                              </span>
                              {isCellOpen ? (
                                <ChevronUp aria-hidden="true" />
                              ) : (
                                <ChevronDown aria-hidden="true" />
                              )}
                            </span>
                            {posLabel && (
                              <strong className="matrix-pos-label">
                                {posLabel}
                              </strong>
                            )}
                            <span className="matrix-auth-label">
                              {auth.label} · {view.sources.length}{" "}
                              {view.sources.length === 1 ? "source" : "sources"}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                  {isRowExpanded && expandedView && (
                    <tr
                      key={`${study.id}-detail`}
                      className="matrix-detail-row"
                    >
                      <td colSpan={selected.length + 1}>
                        <div
                          className={`matrix-detail-panel ${traditionClass(expanded.tradition)}`}
                        >
                          <div className="matrix-detail-head">
                            <div>
                              <strong>
                                {expanded.tradition} on {study.title}
                              </strong>{" "}
                              <span className="stance">
                                {witnessPosition(study, expanded.tradition)}
                              </span>
                              <p>{expandedView.summary}</p>
                            </div>
                            <Link
                              prefetch={false}
                              href={`/studies/${study.id}/`}
                              className="mini-action"
                            >
                              Full study <ArrowUpRight aria-hidden="true" />
                            </Link>
                          </div>
                          <div className="matrix-detail-sources">
                            {expandedView.sources.map((src) => {
                              const cid = getCitationId(
                                study.id,
                                expanded.tradition,
                                src,
                              );
                              const saved = savedSet.has(cid);
                              return (
                                <div className="evidence" key={cid}>
                                  {src.quote ? (
                                    <blockquote>“{src.quote}”</blockquote>
                                  ) : (
                                    src.paraphrase && <p>{src.paraphrase}</p>
                                  )}
                                  <div className="evidence-foot">
                                    <a
                                      href={src.url}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      {auditLabel(src)} · {src.date} ·{" "}
                                      {src.source}{" "}
                                      <ArrowUpRight aria-hidden="true" />
                                    </a>
                                    <div className="evidence-actions">
                                      <button
                                        type="button"
                                        className="mini-action"
                                        aria-pressed={saved}
                                        onClick={() => toggleQuote(cid)}
                                      >
                                        <Bookmark
                                          aria-hidden="true"
                                          fill={saved ? "currentColor" : "none"}
                                        />
                                        {saved ? "Saved" : "Save"}
                                      </button>
                                      <CiteMenu
                                        compact
                                        getCitation={(fmt) =>
                                          formatStudyCitation(src, fmt)
                                        }
                                      />
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
