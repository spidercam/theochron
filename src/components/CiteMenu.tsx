"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import { citationFormatLabels, copyText, type CitationFormat } from "../utils";

const FORMATS: readonly CitationFormat[] = [
  "plain",
  "sbl",
  "chicago",
  "bibtex",
  "markdown",
];

export function CiteMenu({
  getCitation,
  permalink,
  compact = false,
}: {
  getCitation: (format: CitationFormat) => string;
  permalink?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function handleCopy(label: string, text: string) {
    const ok = await copyText(text);
    if (ok) {
      setCopied(label);
      setOpen(false);
    }
  }

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          className={compact ? "mini-action" : "pill-btn"}
          aria-label="Cite or share"
        >
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? `Copied ${copied}` : "Cite"}
        </PopoverTrigger>
        <PopoverContent align="end" sideOffset={6}>
          <PopoverTitle>Copy citation</PopoverTitle>
          <div className="cite-menu">
            {FORMATS.map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() =>
                  handleCopy(citationFormatLabels[fmt], getCitation(fmt))
                }
              >
                <span>{citationFormatLabels[fmt]}</span>
                <Copy aria-hidden="true" />
              </button>
            ))}
            {permalink && (
              <button
                key="link"
                type="button"
                onClick={() => handleCopy("link", permalink)}
              >
                <span>Copy permalink</span>
                <Link2 aria-hidden="true" />
              </button>
            )}
          </div>
        </PopoverContent>
      </Popover>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${copied} to clipboard` : ""}
      </span>
    </>
  );
}
