const CACHE_NAME = "theochron-offline-v4";
const ASSETS = "theochron-assets-v2";
const MAX_CACHE_ENTRIES = 120;
const MAX_ASSET_ENTRIES = 320;
const PRECACHE_URLS = [
  "/",
  "/compare/",
  "/timeline/",
  "/glossary/",
  "/saved/",
  typeof DecompressionStream === "function"
    ? "/search-index.json.gz"
    : "/search-index.json",
  "/doctrine-index.json",
  "/mark.svg",
  "/paper.webp",
];

async function pruneCache(cache, limit = MAX_CACHE_ENTRIES) {
  const keys = await cache.keys();
  const excess = keys.length - limit;
  if (excess <= 0) return;
  const removable = keys.filter((key) => {
    const url = new URL(key.url);
    return url.search || !PRECACHE_URLS.includes(url.pathname);
  });
  await Promise.all(removable.slice(0, excess).map((key) => cache.delete(key)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.add("/");
      await Promise.allSettled(
        PRECACHE_URLS.slice(1).map((path) => cache.add(path)),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter(
            (key) =>
              (key.startsWith("theochron-offline-") && key !== CACHE_NAME) ||
              (key.startsWith("theochron-assets-") && key !== ASSETS),
          )
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

async function remember(path, cacheName) {
  const cache = await caches.open(cacheName);
  if (await cache.match(path)) return;
  await cache.add(new Request(path, { cache: "force-cache" }));
  await pruneCache(
    cache,
    cacheName === ASSETS ? MAX_ASSET_ENTRIES : MAX_CACHE_ENTRIES,
  );
}

self.addEventListener("message", (event) => {
  if (event.data?.type !== "remember-page") return;
  const { pathname, assets } = event.data;
  const tasks = [];
  if (/^\/[a-z0-9/-]*\/$/.test(pathname) && !pathname.includes("//"))
    tasks.push(remember(pathname, CACHE_NAME));
  for (const path of new Set(assets)) {
    if (path.startsWith("/assets/") && !path.includes(".."))
      tasks.push(remember(path, ASSETS));
  }
  event.waitUntil(Promise.allSettled(tasks));
});

function offlineNotice() {
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <title>Offline · Theochron</title>
    <style>body{margin:0;background:#f2f4ee;color:#1c2821;font:1.15rem/1.6 Georgia,serif}a{color:#00743e}@media(prefers-color-scheme:dark){body{background:#1e1b18;color:#ede8df}a{color:#79dc9d}}main{max-width:36rem;margin:12vh auto;padding:1.25rem}</style>
    <main><h1>You’re offline</h1><p>This page isn’t stored on this device. Reconnect to open it, or return to the <a href="/">reader</a> or <a href="/glossary/">glossary</a>.</p></main></html>`,
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  const asset = url.pathname.startsWith("/assets/");
  const navigation = req.mode === "navigate";
  // The export serves identical HTML for each query on a page. Keep the
  // browser URL intact for the reader and never serve HTML for RSC requests.
  const key = navigation ? url.pathname : req;
  const result = (async () => {
    const cache = await caches.open(asset ? ASSETS : CACHE_NAME);
    const cached = await cache.match(key);
    if (asset && cached) return { response: cached };
    let response;
    try {
      response = await fetch(req);
    } catch (error) {
      if (cached) return { response: cached };
      if (navigation) return { response: offlineNotice() };
      throw error;
    }
    if (!response.ok || response.type !== "basic" || response.status === 206)
      return { response };
    const saved = cache
      .put(key, response.clone())
      .then(
        () =>
          !cached &&
          pruneCache(cache, asset ? MAX_ASSET_ENTRIES : MAX_CACHE_ENTRIES),
      );
    return { response, saved };
  })();
  event.respondWith(result.then(({ response }) => response));
  event.waitUntil(result.then(({ saved }) => saved).catch(() => undefined));
});
