import type { PageMetadata as Metadata } from "../lib/seo";
import Link from "../components/Link";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found · Theochron",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="wrap ref-page flow" id="main-content">
        <div className="ref-header flow">
          <h1>Page not found</h1>
          <p>
            The doctrine, study, or source you requested could not be found in
            this collection.
          </p>
          <div className="study-actions-bar">
            <Link className="pill-btn" href="/">
              Return to Doctrines
            </Link>
            <Link className="pill-btn" href="/scripture/">
              Browse Scripture Index
            </Link>
            <Link className="pill-btn" href="/glossary/">
              Browse Glossary
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
