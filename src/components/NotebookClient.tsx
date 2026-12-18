"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, Check, Copy, Download, Trash2, Upload } from "lucide-react";
import { displayYear, doctrines, entriesById, type Entry } from "../catalog";
import { fields, studies } from "../studies";
import { useNotebook } from "../lib/notebook";
import { copyText, formatCitation } from "../utils";

const studyMap = new Map(studies.map((s) => [s.id, s]));

export function NotebookClient() {
  const { data, toggleQuote, toggleStudy, setNote, importData } = useNotebook();
  const [copiedMd, setCopiedMd] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const savedEntries = data.savedQuotes
    .map((id) => entriesById.get(id))
    .filter((e): e is Entry => Boolean(e));

  const savedStudies = data.savedStudies
    .map((id) => studyMap.get(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  function buildMarkdown(): string {
    const lines: string[] = ["# Theochron Study Notebook", ""];
    if (savedStudies.length) {
      lines.push("## Saved Studies", "");
      for (const s of savedStudies) {
        lines.push(`- **${s.title}** (${fields[s.area][0]}) — ${s.claim}`);
        lines.push(`  https://www.theochron.com/studies/${s.id}/`);
        if (data.notes[`study:${s.id}`]) {
          lines.push(`  > Note: ${data.notes[`study:${s.id}`]}`);
        }
      }
      lines.push("");
    }
    if (savedEntries.length) {
      lines.push("## Saved Quotations", "");
      for (const e of savedEntries) {
        lines.push(formatCitation(e, "markdown"));
        if (data.notes[e.id]) {
          lines.push(`- *Note:* ${data.notes[e.id]}`);
        }
        lines.push("");
      }
    }
    return lines.join("\n");
  }

  async function copyMarkdown() {
    const ok = await copyText(buildMarkdown());
    if (ok) {
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 2200);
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
        const parsed = JSON.parse(text);
        importData(parsed);
      } catch {
        setImportError("Could not parse that file as a Theochron JSON backup.");
      }
    });
  }

  return (
    <main className="wrap ref-page" id="main-content">
      <div className="ref-header">
        <h1>Study Notebook</h1>
        <p>
          Your saved studies, primary quotations, and margin notes—stored
          locally in this browser with one-click Markdown and JSON backup.
        </p>
        <div className="study-actions-bar">
          <button type="button" className="pill-btn" onClick={copyMarkdown}>
            {copiedMd ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
            {copiedMd ? "Copied Markdown" : "Copy as Markdown"}
          </button>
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
              onChange={(e) => handleImport(e.currentTarget.files?.[0] ?? null)}
            />
          </label>
        </div>
        {importError && (
          <p role="alert" style={{ color: "var(--red)", marginTop: 10 }}>
            {importError}
          </p>
        )}
      </div>

      {!savedStudies.length && !savedEntries.length ? (
        <div className="empty">
          <Bookmark aria-hidden="true" />
          <h3>Your study notebook is empty</h3>
          <p>
            Save studies or bookmark quotations anywhere on Theochron to build
            your personal reading list and add margin notes.
          </p>
          <Link className="pill-btn" href="/">
            Explore doctrines
          </Link>
        </div>
      ) : (
        <>
          {savedStudies.length > 0 && (
            <section style={{ marginBottom: 36 }}>
              <h2
                style={{
                  font: "500 28px/1.2 var(--display)",
                  marginBottom: 14,
                }}
              >
                Saved studies ({savedStudies.length})
              </h2>
              <div className="ref-grid">
                {savedStudies.map((s) => (
                  <article className="ref-card" key={s.id}>
                    <div className="path-meta">
                      <span>{fields[s.area][0]}</span>
                      <button
                        type="button"
                        className="mini-action"
                        aria-label={`Remove ${s.title}`}
                        onClick={() => toggleStudy(s.id)}
                      >
                        <Trash2 aria-hidden="true" /> Remove
                      </button>
                    </div>
                    <h3>
                      <Link href={`/studies/${s.id}/`}>{s.title}</Link>
                    </h3>
                    <p
                      style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}
                    >
                      {s.claim}
                    </p>
                    <div className="note-box">
                      <label htmlFor={`study-note-${s.id}`}>Study note</label>
                      <textarea
                        id={`study-note-${s.id}`}
                        placeholder="Add personal study notes…"
                        value={data.notes[`study:${s.id}`] ?? ""}
                        onChange={(e) =>
                          setNote(`study:${s.id}`, e.currentTarget.value)
                        }
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {savedEntries.length > 0 && (
            <section>
              <h2
                style={{
                  font: "500 28px/1.2 var(--display)",
                  marginBottom: 14,
                }}
              >
                Saved quotations ({savedEntries.length})
              </h2>
              <div className="ref-grid">
                {savedEntries.map((e) => (
                  <article className="ref-card" key={e.id}>
                    <div className="path-meta">
                      <span>
                        {doctrines[e.doctrine].label} · {displayYear(e)}
                      </span>
                      <button
                        type="button"
                        className="mini-action"
                        aria-label={`Remove ${e.author} quotation`}
                        onClick={() => toggleQuote(e.id)}
                      >
                        <Trash2 aria-hidden="true" /> Remove
                      </button>
                    </div>
                    <h3>{e.author}</h3>
                    <blockquote style={{ margin: "4px 0", fontSize: 16 }}>
                      “{e.quote}”
                    </blockquote>
                    <p
                      style={{ margin: 0, fontSize: 13, color: "var(--muted)" }}
                    >
                      <em>{e.title}</em>, {e.section}
                    </p>
                    <div className="note-box">
                      <label htmlFor={`quote-note-${e.id}`}>Margin note</label>
                      <textarea
                        id={`quote-note-${e.id}`}
                        placeholder="Write a margin note…"
                        value={data.notes[e.id] ?? ""}
                        onChange={(ev) => setNote(e.id, ev.currentTarget.value)}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
