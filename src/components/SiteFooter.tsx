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
          <Link prefetch={false} href="/learn/">
            Learn
          </Link>
          <Link prefetch={false} href="/controversies/">
            Controversies
          </Link>
          <Link prefetch={false} href="/biblical-story/">
            Biblical Story
          </Link>
          <Link prefetch={false} href="/theologians/">
            Theologians
          </Link>
          <Link prefetch={false} href="/compare/">
            Compare
          </Link>
          <Link prefetch={false} href="/timeline/">
            Timeline
          </Link>
          <Link prefetch={false} href="/traditions/">
            Traditions
          </Link>
          <Link prefetch={false} href="/sources/">
            Primary Sources
          </Link>
          <Link prefetch={false} href="/scripture/">
            Scripture
          </Link>
          <Link prefetch={false} href="/glossary/">
            Glossary
          </Link>
          <Link prefetch={false} href="/about/">
            About
          </Link>
          <Link prefetch={false} href="/support/">
            Support
          </Link>
        </nav>
      </div>
    </footer>
  );
}
