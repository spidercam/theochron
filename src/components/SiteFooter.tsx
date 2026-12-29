import { useContext } from "react";
import { SkipChromeContext } from "./ChromeContext";
import Link from "./Link";

export function SiteFooter() {
  if (useContext(SkipChromeContext)) return null;
  return (
    <footer className="site-footer wrap">
      <div className="site-footer-inner">
        <p className="site-footer-brand">
          <strong>Theochron Systematic Theology</strong> · Built by{" "}
          <a href="https://cammorgan.com/" rel="noopener">
            Cam Morgan
          </a>
        </p>
        <nav aria-label="Footer navigation" className="site-footer-links">
          <Link href="/learn/">Learn</Link>
          <Link href="/controversies/">Controversies</Link>
          <Link href="/biblical-story/">Biblical Story</Link>
          <Link href="/theologians/">Theologians</Link>
          <Link href="/compare/">Compare</Link>
          <Link href="/timeline/">Timeline</Link>
          <Link href="/traditions/">Traditions</Link>
          <Link href="/sources/">Primary Sources</Link>
          <Link href="/scripture/">Scripture</Link>
          <Link href="/glossary/">Glossary</Link>
          <Link href="/about/">About</Link>
          <Link href="/support/">Support</Link>
        </nav>
      </div>
    </footer>
  );
}
