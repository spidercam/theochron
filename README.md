# Theochron

A historical reader for systematic theology. The first collection covers Scripture through English excerpts from theologians, confessions, and councils.

## Local development

Run `npm ci` and `npm run dev -- --host 127.0.0.1`. With that server running and Google Chrome installed, run `npm test` in another terminal for the Playwright smoke test. Set `APP_URL` if using a different port. Run `npm run build` for a type-checked static site in `dist/`.

React and TypeScript run in the browser. Vite bundles the catalog, fonts, and interface. Saved quotations use browser local storage.

## Editorial scope

The [catalog](src/catalog.ts) groups excerpts by doctrine topic and tradition. Each work supplies an author or issuing body, a historical date, and a link to the text. Each excerpt supplies its section and one editorial topic. Work keys and section labels form stable bookmark IDs.

Dates refer to the work, edition or public adoption, not the English translation. Calvin uses the 1559 edition, the Baptist confession uses its 1689 adoption, and Philaret uses the 1839 revision. Ellipses indicate cuts. The collection is selective and does not establish a consensus within any tradition.

The topic outline draws on the systematic approach of Herman Bavinck and Wayne Grudem. It is an editorial synthesis. Future collections could cover God, creation, humanity and sin, Christ, salvation, the church, and last things. Earlier Christian witnesses could be grouped as shared sources to avoid assigning modern affiliations retrospectively.

## Assets

Use historical artwork from documented sources and avoid AI-generated imagery. Historical portrait thumbnails come from Wikimedia Commons.
[Martin Luther](https://commons.wikimedia.org/wiki/File:Lucas_Cranach_d.Ä._-_Martin_Luther,_1528_(Veste_Coburg).jpg),
[John Calvin](https://commons.wikimedia.org/wiki/File:Portrait_john_calvin.jpg),
[Dositheos](https://commons.wikimedia.org/wiki/File:Πατριάρχης_Ιεροσολύμων_Δοσίθεος.jpg),
[Philaret](https://commons.wikimedia.org/wiki/File:Filareto_Drozdov.jpg),
[Charles Spurgeon](https://commons.wikimedia.org/wiki/File:Charles_Haddon_Spurgeon_by_Alexander_Melville.jpg),
[Leo XIII](https://commons.wikimedia.org/wiki/File:Papa_Leone_XIII_%283x4_cropped%29.jpeg).

The MIT license covers the project code. Source texts, portraits, and bundled fonts retain their respective rights and licenses.
