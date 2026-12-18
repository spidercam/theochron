import { Coffee } from "lucide-react";
import "../../support.css";
import { pageMetadata } from "../../lib/seo";
import { ThemeToggle } from "../../components/ThemeToggle";

const title = "Support Theochron";
const description =
  "Help expand Theochron’s collection of historical theology, maintain the site, and cover hosting costs.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/support/",
});

export default function Support() {
  return (
    <>
      <header>
        <div className="wrap top">
          <a className="brand" href="/">
            <img src="/mark.svg" alt="" width="39" height="39" />
            Theochron
          </a>
          <div className="support-nav">
            <a href="/">← Back to the library</a>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="support">
        <h1>
          Support <em>Theochron</em>
        </h1>
        <p className="intro">
          I built Theochron to make it easier to read what Christians across the
          centuries have written about the same questions. If it’s helped you in
          your studies, I’d be grateful for your support.
        </p>
        <div className="giving">
          <a
            className="coffee"
            href="https://buymeacoffee.com/spidercam"
            target="_blank"
            rel="noreferrer"
          >
            <Coffee aria-hidden="true" />
            Buy me a coffee
          </a>
          <a
            className="sponsor"
            href="https://github.com/sponsors/spidercam"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#bf3989"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M12 21 3.5 12.5a5.7 5.7 0 0 1 8.5-7.6 5.7 5.7 0 0 1 8.5 7.6Z" />
            </svg>
            Sponsor on GitHub
          </a>
        </div>
        <section>
          <h2>Keeping the site online</h2>
          <p>
            Theochron has no ads, subscriptions, or paywalls. Contributions go
            toward domain and hosting expenses as well as the ongoing
            maintenance needed to keep the site running smoothly.
          </p>
        </section>
        <p className="thanks">
          Theochron is free to read. Thank you for being here.
        </p>
      </main>
    </>
  );
}
