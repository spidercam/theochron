"use client";

import { lazyComponent } from "../lib/lazy";
import {
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { SkipChromeContext } from "./ChromeContext";
import { PrimaryNav } from "./PrimaryNav";
import { Link } from "./Link";
import { Bookmark, Search } from "lucide-react";
import { useNotebook } from "../lib/notebook";
import { ReaderPrefs } from "./ReaderPrefs";
import { ThemeToggle } from "./ThemeToggle";
import { CardPattern } from "./CardPattern";

const UnifiedSearch = lazyComponent(
  () => import("./UnifiedSearch").then((m) => m.UnifiedSearch),
  { ssr: false },
);

export type NavSection =
  | "doctrines"
  | "compare"
  | "timeline"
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
  const skipChrome = useContext(SkipChromeContext);
  const { data } = useNotebook();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);
  const [mac, setMac] = useState(true);

  const openSearch = useCallback(() => {
    setSearchMounted(true);
    setSearchOpen(true);
  }, []);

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
        openSearch();
        return;
      }
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !typing) {
        e.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  const savedTotal = data.savedQuotes.length + data.savedStudies.length;

  if (skipChrome) return null;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header>
        <div className="wrap top">
          <Link prefetch={false} className="brand" href="/">
            <img src="/mark.svg" alt="" width="39" height="39" />
            Theochron
          </Link>
          <PrimaryNav label="Primary navigation">
            <Link
              prefetch={false}
              href="/"
              aria-current={active === "doctrines" ? "page" : undefined}
            >
              Doctrines
            </Link>
            <Link
              prefetch={false}
              href="/compare/"
              aria-current={active === "compare" ? "page" : undefined}
            >
              Compare
            </Link>
            <Link
              prefetch={false}
              href="/timeline/"
              aria-current={active === "timeline" ? "page" : undefined}
            >
              Timeline
            </Link>
            <Link
              prefetch={false}
              href="/#scope=all&tab=Timeline"
              aria-current={active === "library" ? "page" : undefined}
            >
              Library
            </Link>
            <Link
              prefetch={false}
              href="/scripture/"
              aria-current={active === "scripture" ? "page" : undefined}
            >
              Scripture
            </Link>
            <Link
              prefetch={false}
              href="/glossary/"
              aria-current={active === "glossary" ? "page" : undefined}
            >
              Glossary
            </Link>
            <Link
              prefetch={false}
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
              aria-label={`Search ${mac ? "⌘ K" : "Ctrl K"} — studies, quotes, scripture, and glossary`}
              title={mac ? "Search (⌘K)" : "Search (Ctrl+K)"}
              aria-haspopup="dialog"
              onClick={openSearch}
            >
              <Search aria-hidden="true" />
              <span>Search</span>
              <kbd>{mac ? " ⌘ K" : " Ctrl K"}</kbd>
            </button>
            <Link
              prefetch={false}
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
      <div className="page-pattern-band" aria-hidden="true">
        <CardPattern className="volume-pattern page-pattern" tileSize={48} />
      </div>
      {searchMounted && (
        <UnifiedSearch open={searchOpen} onOpenChange={setSearchOpen} />
      )}
    </>
  );
}
