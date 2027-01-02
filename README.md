# Theochron

**[theochron.com](https://www.theochron.com/)** — A historical reader for systematic theology by [Cameron Morgan](https://cammorgan.com/). Compare ten Christian traditions across 24 doctrinal areas, 100 studies, a [Primary Sources](https://www.theochron.com/sources/) archive, a [Scripture Index](https://www.theochron.com/scripture/), and a [Theological Glossary](https://www.theochron.com/glossary/).

## Local development

With [mise](https://mise.jdx.dev/) installed, run `mise run dev` (or `pnpm install --frozen-lockfile` and `pnpm run dev`) to start the server at `http://127.0.0.1:4310`. With that server running and Google Chrome installed, run `mise run test` (or `pnpm test`) in another terminal after building `dist/` for the smoke and learning tests. Set `APP_URL` if using a different port. Run `mise run build` (or `pnpm run build`) for a type-checked static site in `dist/`.

For a focused rerun against that server, use `pnpm run test:smoke theme`. Choose one or more of `reader`, `support`, `theme`, and `accessibility`. Each run also checks the homepage HTML on production previews. With no arguments all four suites run. Use `pnpm test` for the full check including the learning tests, which read the built `dist/` directory.

`pnpm install --frozen-lockfile` runs the `prepare` script, which installs the tracked [`.githooks/pre-commit`](.githooks/pre-commit) hook as `.git/hooks/pre-commit`. The hook runs `pnpm run format:check`, the same Prettier check as the GitHub Pages workflow. If a commit is blocked, run `pnpm run format`, stage the formatted files, and commit again. After pulling this setup, run `pnpm install` or `pnpm run prepare` once so Git uses the local hook. The installer does not set `core.hooksPath`, so a global hooks directory can still run first and then invoke `.git/hooks/pre-commit`.

React 19 and TypeScript power the interface. The static generator uses esbuild and React to render the initial HTML at build time, link a cacheable stylesheet, and bundle the catalog, subsetted Latin fonts (EB Garamond, Inter, and Source Serif 4, SIL OFL 1.1), and interface. Saved quotations use browser local storage, and view/filter state syncs with URL query parameters for deep linking.

After a build, run `pnpm run test:preview` for the Chrome smoke and learning tests against `dist/`. The command starts its own loopback server on a free port, ignores `APP_URL` and closes the server after the smoke checks. No separate preview process is needed.

## Content, search, and offline reading

Edit the typed collections in [src/content](src/content/). [Works](src/content/works.ts) hold bibliographic metadata and section links. [Excerpts](src/content/excerpts.ts) connect the works to the [outline](src/content/outline.ts). Preserve work keys, section labels, and legacy prefixes when correcting text so saved quotations still resolve. Study comparisons live in [studies](src/content/studies.ts) and [topics](src/content/topics.ts), with [position mappings](src/content/positions.ts) and [Scripture references](src/content/scriptures.ts) keyed by study ID.

Run `pnpm run test:unit` after editorial changes. It checks references, IDs, dates, overrides, and search behavior. The scheduled link checker handles external URLs separately. The production build generates both search files in `dist/`. Homepage filtering uses `doctrine-index.json` and global search uses `search-index.json`, including a fuzzy lookup table. The homepage starts with five featured excerpts and loads the complete quotation collection when the library opens.

The production service worker runs over HTTPS and on secure loopback origins. It caches core pages and search data, then remembers recently visited pages and their assets. Open the pages and interactive tools you plan to use while connected first. Offline access depends on browser storage and does not include external source websites. Query links can reuse a cached page while retaining their filters. Run `pnpm run test:preview` after building to test the exported site and simulate network loss in Chrome.

## Editorial scope

The [catalog](src/catalog.ts) groups primary-source excerpts by doctrine topic and tradition across ten historical streams: Early Church, Lutheran, Reformed, Anglican, Anabaptist, Baptist, Wesleyan, Pentecostal, Roman Catholic, and Eastern Orthodox. Each work supplies an author or issuing body, a historical date, an authority tier, and a link to the primary text. Each excerpt supplies its section and one editorial topic. Work keys and section labels form stable bookmark IDs. The homepage organizes 24 areas into 100 [studies](src/content/studies.ts), including Angelology, Ethics, and Apologetics, alongside curated reading paths, a [Scripture Index](src/content/scriptures.ts), and a [Theological Glossary](src/content/glossary.ts). Each study states a claim, maps key theological positions, and compares selected witnesses side by side or across a chronological timeline. “None” marks insufficient evidence in the quoted passage. “Neutral” marks a qualified or mixed account. The timeline can separate opposing individual witnesses within one tradition. Dates mark sources rather than the origin of a belief.

Use `?study=church` for a subject, `?study=baptism` for a comparison, or `?study=baptism/history` for the timeline. Studies reference stable catalog IDs and supplementary sources. The original ten collections remain available for full-text search and bookmarks.

Use `?doctrine=god` or `?doctrine=creation` to link to a collection. Changing collections retains search and category choices and clears the topic. The switcher counts reflect search and category filters across the library. Saved combines bookmarks across doctrines.

Dates refer to the work, edition or public adoption, not the English translation. Calvin uses the 1559 edition, the Baptist confession uses its 1689 adoption, and Philaret uses the 1839 revision. Ellipses indicate cuts. The collection is selective and does not establish a consensus within any tradition.

The topic outline draws on the systematic approach of Herman Bavinck and Wayne Grudem. It is an editorial synthesis.

The Early Church category groups shared historical sources separately from the nine later traditions. Its excerpts link to public-domain English translations (primarily New Advent and CCEL). Dates prefixed with “c.” are approximate. Select a quotation to see its context, including attribution and dating notes.

## Assets

Use historical artwork from documented sources and avoid AI-generated imagery. Historical portrait thumbnails are cropped 96×96 WebP derivatives of Wikimedia Commons originals:
[Martin Luther](<https://commons.wikimedia.org/wiki/File:Lucas_Cranach_d.Ä._-_Martin_Luther,_1528_(Veste_Coburg).jpg>),
[John Calvin](https://commons.wikimedia.org/wiki/File:Portrait_john_calvin.jpg),
[Dositheos](https://commons.wikimedia.org/wiki/File:Πατριάρχης_Ιεροσολύμων_Δοσίθεος.jpg),
[Philaret](https://commons.wikimedia.org/wiki/File:Filareto_Drozdov.jpg),
[Charles Spurgeon](https://commons.wikimedia.org/wiki/File:Charles_Haddon_Spurgeon_by_Alexander_Melville.jpg),
[Abraham Kuyper](<https://commons.wikimedia.org/wiki/File:Abraham_Kuyper_1905_(1).jpg>),
[Leo XIII](https://commons.wikimedia.org/wiki/File:Papa_Leone_XIII_%283x4_cropped%29.jpeg),
[Herman Bavinck](https://commons.wikimedia.org/wiki/File:HermanBavinckBig.jpg).

The MIT license covers the project code. Source texts, portraits, and bundled fonts retain their respective rights and licenses.

## Deployment

Push to `master` to publish [theochron.com](https://www.theochron.com) through [GitHub Actions](https://github.com/spidercam/theochron/actions/workflows/pages.yml). The workflow type-checks and builds the app, tests the production output in Chrome, and deploys `dist/` to GitHub Pages only after those checks pass. To redeploy the same revision, run the workflow manually on `master`.

GitHub Pages serves the custom domain behind Cloudflare's proxy (with Cloudflare Web Analytics automatic setup). The apex points to GitHub Pages, and `www` aliases `spidercam.github.io`. The workflow needs no Cloudflare credentials.

## Local verification

Check formatting, lint, run unit tests, build and test the production preview with `mise run verify`. Install dependencies first with `pnpm install --frozen-lockfile`. Browser tests require Google Chrome.

### Performance and accessibility

Run `mise run test:site` after building to check the current export at 390 and 1440 pixels. Playwright checks rendering, keyboard focus on interactive pages, horizontal overflow, images and axe WCAG A/AA rules. Automated checks cover the configured routes only.

[Site budgets](.github/site-budget.json) limit the export size and each route's initial local assets. Sizes use KiB, with gzip estimates for text, combined JavaScript and CSS totals, and the largest individual image and font. The load timer measures local navigation through font and content readiness. CI also times the production build and saves measurements in the run summary. Review the failing route and asset changes before adjusting a limit.

### Editorial checks

Run `mise run check:content` after changing studies, sources, reading paths or Scripture references. It runs the integrity suite without a site build. Scripture endpoints use KJV numbering, including single-chapter references and ranges that cross chapters. The [verse counts](tests/fixtures/verse-counts.json) are an offline snapshot of [Seisho Study's counts](https://github.com/spidercam/seisho-study/blob/8f793062623082f5579d6e61f668e86478d4f380/src/data/verse-counts.json). Review changes to that table against the KJV source before updating the snapshot. These checks validate addresses and attribution records, not textual interpretation.
