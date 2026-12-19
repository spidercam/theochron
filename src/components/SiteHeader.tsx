"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PrimaryNav } from "./PrimaryNav";
import Link from "next/link";
import { Bookmark, Search } from "lucide-react";
import { useNotebook } from "../lib/notebook";
import { ReaderPrefs } from "./ReaderPrefs";
import { ThemeToggle } from "./ThemeToggle";
import { UnifiedSearch } from "./UnifiedSearch";

export type NavSection =
  | "doctrines"
  | "library"
  | "traditions"
  | "scripture"
  | "glossary"
  | "saved"
  | "about"
  | "support";

export function SiteHeader({
  active,
  rightSlot,
}: {
  active?: NavSection;
  rightSlot?: ReactNode;
}) {
  const { data } = useNotebook();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mac, setMac] = useState(true);

  useEffect(() => {
    setMac(
      /mac|iphone|ipad|ipod/i.test(
        navigator.platform || navigator.userAgent || "",
      ),
    );
    function onKey(e: KeyboardEvent) {
      const activeEl = document.activeElement;
      const typing =
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement ||
        (activeEl instanceof HTMLElement && activeEl.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const savedTotal = data.savedQuotes.length + data.savedStudies.length;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header>
        <div className="wrap top">
          <Link className="brand" href="/">
            <img src="/mark.svg" alt="" width="39" height="39" />
            Theochron
          </Link>
          <PrimaryNav label="Primary navigation">
            <Link
              href="/"
              aria-current={active === "doctrines" ? "page" : undefined}
            >
              Doctrines
            </Link>
            <Link
              href="/?scope=all&tab=Timeline"
              aria-current={active === "library" ? "page" : undefined}
            >
              Library
            </Link>
            <Link
              href="/scripture/"
              aria-current={active === "scripture" ? "page" : undefined}
            >
              Scripture
            </Link>
            <Link
              href="/glossary/"
              aria-current={active === "glossary" ? "page" : undefined}
            >
              Glossary
            </Link>
            <Link
              href="/support/"
              aria-current={active === "support" ? "page" : undefined}
            >
              Support
            </Link>
          </PrimaryNav>
          <div className="header-utils">
            <button
              type="button"
              className="search-trigger"
              aria-label="Search studies, quotes, scripture, and glossary"
              title={mac ? "Search (⌘K)" : "Search (Ctrl+K)"}
              aria-haspopup="dialog"
              onClick={() => setSearchOpen(true)}
            >
              <Search aria-hidden="true" />
              <span>Search</span>
              <kbd>{mac ? "⌘ K" : "Ctrl K"}</kbd>
            </button>
            <Link
              href="/saved/"
              className="saved"
              aria-label="Saved notebook"
              title="Saved notebook"
              aria-current={active === "saved" ? "page" : undefined}
            >
              <Bookmark
                aria-hidden="true"
                fill={active === "saved" ? "currentColor" : "none"}
              />
              <span>Saved{savedTotal ? ` (${savedTotal})` : ""}</span>
              {savedTotal > 0 && (
                <b className="saved-badge" aria-hidden="true">
                  {savedTotal}
                </b>
              )}
            </Link>
            <span className="header-divider" aria-hidden="true" />
            <ReaderPrefs />
            <ThemeToggle />
            {rightSlot}
          </div>
        </div>
      </header>
      <UnifiedSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
