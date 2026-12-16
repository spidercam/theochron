import "../../support.css";
import { ThemeToggle } from "../../components/ThemeToggle";
export const metadata = {
  title: "Support Theochron",
  description:
    "Help me expand Theochron’s collection of historical theology, maintain the site, and cover server costs.",
  alternates: { canonical: "https://theochron.com/support.html" },
};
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
          <script
            src="https://cdnjs.buymeacoffee.com/1.0.0/button.prod.min.js"
            data-name="bmc-button"
            data-slug="spidercam"
            data-color="#FFDD00"
            data-emoji=""
            data-font="Cookie"
            data-text="Buy me a coffee"
            data-outline-color="#000000"
            data-font-color="#000000"
            data-coffee-color="#ffffff"
          ></script>
          <a className="coffee" href="https://buymeacoffee.com/spidercam">
            Buy me a coffee
          </a>
          <a className="sponsor" href="https://github.com/sponsors/spidercam">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#bf3989"
              stroke-width="2"
              aria-hidden="true"
            >
              <path d="M12 21 3.5 12.5a5.7 5.7 0 0 1 8.5-7.6 5.7 5.7 0 0 1 8.5 7.6Z" />
            </svg>
            Sponsor on GitHub
          </a>
        </div>
        <section>
          <h2>What your gift supports</h2>
          <p>
            <strong>The collection.</strong> I find passages in books,
            confessions, and council documents, check each quotation against its
            source, and organize the excerpts by doctrine.
          </p>
          <p>
            <strong>Site maintenance.</strong> Your support gives me time to
            correct errors, replace broken links, and improve how you search and
            compare passages.
          </p>
          <p>
            <strong>Running costs.</strong> Gifts also help cover the domain and
            any server costs as the collection grows.
          </p>
        </section>
        <p className="thanks">
          Theochron is free to read. Thank you for being here.
        </p>
      </main>
    </>
  );
}
