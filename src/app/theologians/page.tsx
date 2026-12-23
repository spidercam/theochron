import Link from "next/link";
import { profiles } from "../../profiles";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { pageMetadata } from "../../lib/seo";
export const metadata = pageMetadata({
  title: "Theologians & councils · Theochron",
  description:
    "Historical authors, confessions and councils with linked readings.",
  path: "/theologians/",
});
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="wrap ref-page flow">
        <div className="ref-header">
          <h1>Theologians &amp; councils</h1>
          <p>
            Browse individual writers, the communities that issued confessions,
            and suggested authors for further reading. Dates refer to works in
            the collection.
          </p>
        </div>
        <div className="ref-grid">
          {profiles.map((a) => (
            <Link
              prefetch={false}
              className="ref-card flow"
              href={`/theologians/${a.slug}/`}
              key={a.slug}
            >
              <span className="field-name">{a.tradition}</span>
              <h2>{a.name}</h2>
              <p>
                {a.yearRange
                  ? a.yearRange + " · " + a.entries.length + " excerpts"
                  : "Further reading"}
              </p>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
