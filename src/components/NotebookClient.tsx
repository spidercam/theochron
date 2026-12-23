"use client";

import { useMemo, useState } from "react";
import { readingStudies } from "../readingStudies";
import Link from "next/link";
import {
  AlertTriangle,
  Bookmark,
  BookOpenCheck,
  Check,
  ChevronDown,
  Copy,
  Download,
  Folder,
  FolderPlus,
  Search,
  Tag,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { doctrines } from "../catalog";
import { areas, fields, studies } from "../studies";
import {
  detectImportConflicts,
  useNotebook,
  type ImportPreview,
  type ImportStrategy,
  type NotebookData,
} from "../lib/notebook";
import { resolveSourceById, type ResolvedSource } from "../lib/witnesses";
import {
  copyText,
  formatCitation,
  formatStudyCitation,
  matchesTokens,
  tokenizeQuery,
  type CitationFormat,
} from "../utils";

const studyMap = new Map(studies.map((s) => [s.id, s]));

export function NotebookClient() {
  const {
    data,
    storageError,
    toggleQuote,
    toggleStudy,
    toggleCompleted,
    setNote,
    createFolder,
    toggleFolderItem,
    deleteFolder,
    addTag,
    removeTag,
    importData,
  } = useNotebook();

  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedBib, setCopiedBib] = useState(false);
  const [bibFormat, setBibFormat] = useState<CitationFormat>("chicago");
  const [importError, setImportError] = useState<string | null>(null);
  const [pendingImport, setPendingImport] = useState<{
    payload: Partial<NotebookData>;
    preview: ImportPreview;
  } | null>(null);

  const [query, setQuery] = useState("");
  const [activeFolder, setActiveFolder] = useState<string>("__all__");
  const [activeTag, setActiveTag] = useState<string>("__all__");
  const [newFolderName, setNewFolderName] = useState("");
  const [tagDrafts, setTagDrafts] = useState<Record<string, string>>({});

  const tokens = useMemo(() => tokenizeQuery(query), [query]);
  const folderNames = useMemo(
    () => Object.keys(data.folders).sort((a, b) => a.localeCompare(b)),
    [data.folders],
  );

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const list of Object.values(data.tags)) {
      for (const t of list) set.add(t);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [data.tags]);

  const savedSources = useMemo(
    () =>
      data.savedQuotes
        .map((id) => resolveSourceById(id))
        .filter((e): e is ResolvedSource => Boolean(e)),
    [data.savedQuotes],
  );

  const savedStudies = useMemo(
    () =>
      data.savedStudies
        .map((id) => studyMap.get(id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [data.savedStudies],
  );

  const folderItemSet = useMemo(() => {
    if (activeFolder === "__all__") return null;
    return new Set(data.folders[activeFolder] ?? []);
  }, [activeFolder, data.folders]);

  const filteredStudies = useMemo(() => {
    return savedStudies.filter((s) => {
      const key = `study:${s.id}`;
      if (folderItemSet && !folderItemSet.has(key)) return false;
      if (
        activeTag !== "__all__" &&
        !(data.tags[key] ?? []).includes(activeTag)
      ) {
        return false;
      }
      if (!tokens.length) return true;
      const note = data.notes[key] ?? "";
      const tags = (data.tags[key] ?? []).join(" ");
      return matchesTokens(
        `${s.title} ${s.claim} ${fields[s.area][0]} ${note} ${tags}`,
        tokens,
      );
    });
  }, [savedStudies, folderItemSet, activeTag, tokens, data.notes, data.tags]);

  const filteredSources = useMemo(() => {
    return savedSources.filter((src) => {
      if (folderItemSet && !folderItemSet.has(src.id)) return false;
      if (
        activeTag !== "__all__" &&
        !(data.tags[src.id] ?? []).includes(activeTag)
      ) {
        return false;
      }
      if (!tokens.length) return true;
      const note = data.notes[src.id] ?? "";
      const tags = (data.tags[src.id] ?? []).join(" ");
      return matchesTokens(
        `${src.author} ${src.title} ${src.quote ?? ""} ${src.paraphrase ?? ""} ${src.tradition} ${src.date} ${note} ${tags}`,
        tokens,
      );
    });
  }, [savedSources, folderItemSet, activeTag, tokens, data.notes, data.tags]);

  const completedReadings = readingStudies.filter((r) =>
    data.completedStudies.includes("reading-" + r.id),
  );
  const completedCount = studies.filter((s) =>
    data.completedStudies.includes(s.id),
  ).length;
  const progressPct = Math.round((completedCount / studies.length) * 100);

  function buildMarkdown(): string {
    const lines: string[] = ["# Theochron Study Notebook", ""];
    if (completedCount > 0) {
      lines.push(
        `Reading progress: ${completedCount} / ${studies.length} studies completed (${progressPct}%).`,
        "",
      );
    }
    if (completedReadings.length)
      lines.push(
        "## Completed guided studies",
        "",
        ...completedReadings.map(
          (r) => `- [${r.term}](https://www.theochron.com/readings/${r.id}/)`,
        ),
        "",
      );
    if (filteredStudies.length) {
      lines.push("## Saved Studies", "");
      for (const s of filteredStudies) {
        const key = `study:${s.id}`;
        const done = data.completedStudies.includes(s.id) ? " [Completed]" : "";
        lines.push(
          `- **${s.title}**${done} (${fields[s.area][0]}) — ${s.claim}`,
        );
        lines.push(`  https://www.theochron.com/studies/${s.id}/`);
        if (data.tags[key]?.length) {
          lines.push(`  Tags: ${data.tags[key].map((t) => `#${t}`).join(" ")}`);
        }
        if (data.notes[key]) {
          lines.push(`  > Note: ${data.notes[key]}`);
        }
      }
      lines.push("");
    }
    if (filteredSources.length) {
      lines.push("## Saved Quotations & Witnesses", "");
      for (const src of filteredSources) {
        if (src.catalogEntry) {
          lines.push(formatCitation(src.catalogEntry, "markdown"));
        } else {
          lines.push(
            formatStudyCitation(
              {
                source: `${src.author} · ${src.title}`,
                date: src.date,
                url: src.url,
                quote: src.quote,
                paraphrase: src.paraphrase,
              },
              "markdown",
            ),
          );
        }
        if (data.tags[src.id]?.length) {
          lines.push(
            `- *Tags:* ${data.tags[src.id].map((t) => `#${t}`).join(" ")}`,
          );
        }
        if (data.notes[src.id]) {
          lines.push(`- *Note:* ${data.notes[src.id]}`);
        }
        lines.push("");
      }
    }
    return lines.join("\n");
  }

  function buildBibliography(fmt: CitationFormat): string {
    return filteredSources
      .map((src) =>
        src.catalogEntry
          ? formatCitation(src.catalogEntry, fmt)
          : formatStudyCitation(
              {
                source: `${src.author} · ${src.title}`,
                date: src.date,
                url: src.url,
                quote: src.quote,
                paraphrase: src.paraphrase,
              },
              fmt,
            ),
      )
      .join("\n\n");
  }

  async function copyMarkdown() {
    const ok = await copyText(buildMarkdown());
    if (ok) {
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 2200);
    }
  }

  async function copyBibliography() {
    const ok = await copyText(buildBibliography(bibFormat));
    if (ok) {
      setCopiedBib(true);
      window.setTimeout(() => setCopiedBib(false), 2200);
    }
  }

  function downloadJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "theochron-notebook.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(file: File | null) {
    if (!file) return;
    setImportError(null);
    file.text().then((text) => {
      try {
        const parsed = JSON.parse(text) as Partial<NotebookData>;
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Invalid shape");
        }
        const preview = detectImportConflicts(data, parsed);
        setPendingImport({ payload: parsed, preview });
      } catch {
        setImportError("Could not parse that file as a Theochron JSON backup.");
      }
    });
  }

  function applyPendingImport(strategy: ImportStrategy) {
    if (!pendingImport) return;
    importData(pendingImport.payload, strategy);
    setPendingImport(null);
  }

  function handleCreateFolder(e: React.FormEvent) {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    createFolder(newFolderName);
    setNewFolderName("");
  }

  function handleAddTag(itemId: string) {
    const val = tagDrafts[itemId] ?? "";
    if (!val.trim()) return;
    addTag(itemId, val);
    setTagDrafts((prev) => ({ ...prev, [itemId]: "" }));
  }

  return (
    <main className="wrap ref-page" id="main-content">
      <div className="ref-header">
        <h1>Study Notebook</h1>
        <p>
          Your personal theological research workspace—collections, tags,
          reading progress, margin notes, and bibliography exports stored
          locally in this browser.
        </p>

        {storageError && (
          <div className="notebook-alert" role="alert">
            <AlertTriangle aria-hidden="true" />
            <span>{storageError}</span>
          </div>
        )}

        <div className="notebook-progress-card">
          <Link className="ref-link-pill" href="/learn/#readings">
            {completedReadings.length} of {readingStudies.length} guided studies
            completed →
          </Link>
          <div className="notebook-progress-head">
            <span>
              <BookOpenCheck aria-hidden="true" /> Reading progress:{" "}
              <strong>
                {completedCount} of {studies.length}
              </strong>{" "}
              doctrinal studies completed ({progressPct}%)
            </span>
            <span className="notebook-progress-meta">
              {savedStudies.length} saved studies · {savedSources.length} saved
              sources · {Object.keys(data.notes).length} notes
            </span>
          </div>
          <div
            className="notebook-progress-bar"
            role="progressbar"
            aria-valuenow={completedCount}
            aria-valuemin={0}
            aria-valuemax={studies.length}
            aria-label="Doctrinal studies completed"
          >
            <div style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="study-actions-bar">
          <button type="button" className="pill-btn" onClick={copyMarkdown}>
            {copiedMd ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
            {copiedMd ? "Copied Markdown" : "Copy as Markdown"}
          </button>
          <div className="notebook-bib-group">
            <div className="select-wrap">
              <select
                aria-label="Bibliography format"
                value={bibFormat}
                onChange={(e) =>
                  setBibFormat(e.currentTarget.value as CitationFormat)
                }
              >
                <option value="chicago">Chicago</option>
                <option value="sbl">SBL</option>
                <option value="bibtex">BibTeX</option>
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </div>
            <button
              type="button"
              className="pill-btn"
              onClick={copyBibliography}
              disabled={!filteredSources.length}
            >
              {copiedBib ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
              {copiedBib ? "Copied bibliography" : "Copy bibliography"}
            </button>
          </div>
          <button type="button" className="pill-btn" onClick={downloadJson}>
            <Download aria-hidden="true" />
            Export JSON
          </button>
          <label className="pill-btn" style={{ cursor: "pointer" }}>
            <Upload aria-hidden="true" />
            Import JSON
            <input
              type="file"
              accept="application/json"
              style={{ display: "none" }}
              onChange={(e) => {
                handleImport(e.currentTarget.files?.[0] ?? null);
                e.currentTarget.value = "";
              }}
            />
          </label>
        </div>

        {importError && (
          <p role="alert" className="notebook-alert">
            {importError}
          </p>
        )}

        {pendingImport && (
          <div
            className="notebook-import-panel"
            role="region"
            aria-label="Import backup preview"
          >
            <h3>Review backup before importing</h3>
            <p>
              Found +{pendingImport.preview.newStudies} new studies, +
              {pendingImport.preview.newQuotes} new sources, +
              {pendingImport.preview.newNotes} new notes, and +
              {pendingImport.preview.newFolders} new collections.
              {pendingImport.preview.noteConflicts.length > 0 && (
                <>
                  {" "}
                  <strong>
                    {pendingImport.preview.noteConflicts.length} note{" "}
                    {pendingImport.preview.noteConflicts.length === 1
                      ? "conflict"
                      : "conflicts"}
                  </strong>{" "}
                  detected where both notebooks have different notes for the
                  same item.
                </>
              )}
            </p>
            <div className="study-actions-bar">
              <button
                type="button"
                className="pill-btn"
                onClick={() => applyPendingImport("merge-keep")}
              >
                Merge (keep existing notes)
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => applyPendingImport("merge-prefer-import")}
              >
                Merge (prefer imported notes)
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => applyPendingImport("replace")}
              >
                Replace entire notebook
              </button>
              <button
                type="button"
                className="mini-action"
                onClick={() => setPendingImport(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <section className="notebook-toolbar" aria-label="Collections and search">
        <div className="notebook-folders">
          <div className="notebook-folder-chips">
            <button
              type="button"
              className="folder-chip"
              aria-pressed={activeFolder === "__all__"}
              onClick={() => setActiveFolder("__all__")}
            >
              <Folder aria-hidden="true" /> All saved (
              {savedStudies.length + savedSources.length})
            </button>
            {folderNames.map((name) => (
              <span key={name} className="folder-chip-wrap">
                <button
                  type="button"
                  className="folder-chip"
                  aria-pressed={activeFolder === name}
                  onClick={() => setActiveFolder(name)}
                >
                  <Folder aria-hidden="true" /> {name} (
                  {(data.folders[name] ?? []).length})
                </button>
                <button
                  type="button"
                  className="folder-del"
                  aria-label={`Delete collection ${name}`}
                  onClick={() => {
                    if (activeFolder === name) setActiveFolder("__all__");
                    deleteFolder(name);
                  }}
                >
                  <X aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
          <form className="folder-create" onSubmit={handleCreateFolder}>
            <input
              type="text"
              aria-label="New collection name"
              placeholder="New collection (e.g. Baptism Paper)…"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.currentTarget.value)}
            />
            <button type="submit" className="mini-action">
              <FolderPlus aria-hidden="true" /> Add
            </button>
          </form>
        </div>

        <div className="notebook-search-row">
          <div className="notebook-search-input">
            <Search aria-hidden="true" />
            <input
              type="search"
              aria-label="Search saved studies, sources, notes, and tags"
              placeholder="Search your saved studies, quotations, margin notes, and tags…"
              value={query}
              onChange={(e) => setQuery(e.currentTarget.value)}
            />
          </div>
          {allTags.length > 0 && (
            <div className="select-wrap">
              <select
                aria-label="Filter by tag"
                value={activeTag}
                onChange={(e) => setActiveTag(e.currentTarget.value)}
              >
                <option value="__all__">All tags ({allTags.length})</option>
                {allTags.map((t) => (
                  <option key={t} value={t}>
                    #{t}
                  </option>
                ))}
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </div>
          )}
        </div>
      </section>

      {!savedStudies.length && !savedSources.length ? (
        <div className="empty">
          <Bookmark aria-hidden="true" />
          <h3>Your study notebook is empty</h3>
          <p>
            Save studies or bookmark quotations anywhere on Theochron to build
            your personal reading list, organize collections, and add margin
            notes.
          </p>
          <div className="ref-links" style={{ justifyContent: "center" }}>
            <Link className="pill-btn" href="/">
              Explore doctrines
            </Link>
            <Link className="pill-btn" href="/compare/">
              Compare traditions
            </Link>
          </div>
        </div>
      ) : (
        <>
          {filteredStudies.length > 0 && (
            <section style={{ marginBottom: 36 }}>
              <h2 className="notebook-section-title">
                Saved studies ({filteredStudies.length})
              </h2>
              <div className="ref-grid">
                {filteredStudies.map((s) => {
                  const key = `study:${s.id}`;
                  const completed = data.completedStudies.includes(s.id);
                  const itemTags = data.tags[key] ?? [];
                  return (
                    <article className="ref-card" key={s.id}>
                      <div className="path-meta">
                        <span>{fields[s.area][0]}</span>
                        <div className="notebook-card-actions">
                          <button
                            type="button"
                            className="mini-action"
                            aria-pressed={completed}
                            onClick={() => toggleCompleted(s.id)}
                          >
                            <Check aria-hidden="true" />
                            {completed ? "Completed" : "Mark read"}
                          </button>
                          <button
                            type="button"
                            className="mini-action"
                            aria-label={`Remove ${s.title}`}
                            onClick={() => toggleStudy(s.id)}
                          >
                            <Trash2 aria-hidden="true" /> Remove
                          </button>
                        </div>
                      </div>
                      <h3>
                        <Link href={`/studies/${s.id}/`}>{s.title}</Link>
                      </h3>
                      <p className="notebook-claim">{s.claim}</p>

                      {folderNames.length > 0 && (
                        <div className="notebook-assign-row">
                          {folderNames.map((fname) => {
                            const inFolder = (
                              data.folders[fname] ?? []
                            ).includes(key);
                            return (
                              <button
                                key={fname}
                                type="button"
                                className="mini-folder-pill"
                                aria-pressed={inFolder}
                                onClick={() => toggleFolderItem(fname, key)}
                              >
                                <Folder aria-hidden="true" /> {fname}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <div className="notebook-tags-row">
                        {itemTags.map((t) => (
                          <span key={t} className="notebook-tag">
                            #{t}
                            <button
                              type="button"
                              aria-label={`Remove tag ${t}`}
                              onClick={() => removeTag(key, t)}
                            >
                              <X aria-hidden="true" />
                            </button>
                          </span>
                        ))}
                        <form
                          className="notebook-tag-form"
                          onSubmit={(ev) => {
                            ev.preventDefault();
                            handleAddTag(key);
                          }}
                        >
                          <Tag aria-hidden="true" />
                          <input
                            type="text"
                            aria-label={`Add tag to ${s.title}`}
                            placeholder="Add tag…"
                            value={tagDrafts[key] ?? ""}
                            onChange={(ev) =>
                              setTagDrafts((prev) => ({
                                ...prev,
                                [key]: ev.currentTarget.value,
                              }))
                            }
                          />
                        </form>
                      </div>

                      <div className="note-box">
                        <label htmlFor={`study-note-${s.id}`}>Study note</label>
                        <textarea
                          id={`study-note-${s.id}`}
                          placeholder="Add personal study notes…"
                          value={data.notes[key] ?? ""}
                          onChange={(e) => setNote(key, e.currentTarget.value)}
                        />
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {filteredSources.length > 0 && (
            <section style={{ marginBottom: 36 }}>
              <h2 className="notebook-section-title">
                Saved quotations &amp; witnesses ({filteredSources.length})
              </h2>
              <div className="ref-grid">
                {filteredSources.map((src) => {
                  const itemTags = data.tags[src.id] ?? [];
                  return (
                    <article className="ref-card" key={src.id}>
                      <div className="path-meta">
                        <span>
                          {src.catalogEntry
                            ? doctrines[src.catalogEntry.doctrine].label
                            : src.tradition}{" "}
                          · {src.date}
                        </span>
                        <button
                          type="button"
                          className="mini-action"
                          aria-label={`Remove ${src.author} quotation`}
                          onClick={() => toggleQuote(src.id)}
                        >
                          <Trash2 aria-hidden="true" /> Remove
                        </button>
                      </div>
                      <h3>{src.author}</h3>
                      {src.quote ? (
                        <blockquote style={{ margin: "4px 0", fontSize: 16 }}>
                          “{src.quote}”
                        </blockquote>
                      ) : (
                        src.paraphrase && (
                          <p className="notebook-claim">{src.paraphrase}</p>
                        )
                      )}
                      <p className="notebook-source-meta">
                        <em>{src.title}</em>
                        {src.section ? `, ${src.section}` : ""} ·{" "}
                        <a href={src.url} target="_blank" rel="noreferrer">
                          Primary text
                        </a>
                        {src.workSlug && (
                          <>
                            {" "}
                            ·{" "}
                            <Link href={`/sources/${src.workSlug}/`}>
                              Work archive
                            </Link>
                          </>
                        )}
                      </p>

                      {folderNames.length > 0 && (
                        <div className="notebook-assign-row">
                          {folderNames.map((fname) => {
                            const inFolder = (
                              data.folders[fname] ?? []
                            ).includes(src.id);
                            return (
                              <button
                                key={fname}
                                type="button"
                                className="mini-folder-pill"
                                aria-pressed={inFolder}
                                onClick={() => toggleFolderItem(fname, src.id)}
                              >
                                <Folder aria-hidden="true" /> {fname}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <div className="notebook-tags-row">
                        {itemTags.map((t) => (
                          <span key={t} className="notebook-tag">
                            #{t}
                            <button
                              type="button"
                              aria-label={`Remove tag ${t}`}
                              onClick={() => removeTag(src.id, t)}
                            >
                              <X aria-hidden="true" />
                            </button>
                          </span>
                        ))}
                        <form
                          className="notebook-tag-form"
                          onSubmit={(ev) => {
                            ev.preventDefault();
                            handleAddTag(src.id);
                          }}
                        >
                          <Tag aria-hidden="true" />
                          <input
                            type="text"
                            aria-label={`Add tag to ${src.author}`}
                            placeholder="Add tag…"
                            value={tagDrafts[src.id] ?? ""}
                            onChange={(ev) =>
                              setTagDrafts((prev) => ({
                                ...prev,
                                [src.id]: ev.currentTarget.value,
                              }))
                            }
                          />
                        </form>
                      </div>

                      <div className="note-box">
                        <label htmlFor={`quote-note-${src.id}`}>
                          Margin note
                        </label>
                        <textarea
                          id={`quote-note-${src.id}`}
                          placeholder="Write a margin note…"
                          value={data.notes[src.id] ?? ""}
                          onChange={(ev) =>
                            setNote(src.id, ev.currentTarget.value)
                          }
                        />
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {filteredStudies.length === 0 && filteredSources.length === 0 && (
            <div className="empty">
              <h3>No saved items match your current filter</h3>
              <p>
                Clear your search query, collection, or tag filter to see all
                saved items.
              </p>
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  setQuery("");
                  setActiveFolder("__all__");
                  setActiveTag("__all__");
                }}
              >
                Reset filters
              </button>
            </div>
          )}

          <section className="notebook-area-progress">
            <h2 className="notebook-section-title">
              Progress by doctrinal area
            </h2>
            <div className="area-progress-grid">
              {areas.map((area) => {
                const areaStudies = studies.filter((s) => s.area === area);
                const done = areaStudies.filter((s) =>
                  data.completedStudies.includes(s.id),
                ).length;
                return (
                  <Link
                    key={area}
                    href={`/doctrines/${area}/`}
                    className="area-progress-item"
                  >
                    <span>{fields[area][0]}</span>
                    <strong>
                      {done}/{areaStudies.length}
                    </strong>
                  </Link>
                );
              })}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
