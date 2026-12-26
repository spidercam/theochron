const CACHE_NAME = "theochron-offline-v2";
const MAX_CACHE_ENTRIES = 120;
const PRECACHE_URLS = [
  "/",
  "/compare/",
  "/timeline/",
  "/glossary/",
  "/saved/",
  "/search-index.json",
];

async function pruneCache(cache) {
  const keys = await cache.keys();
  if (keys.length <= MAX_CACHE_ENTRIES) return;
  const excess = keys.length - MAX_CACHE_ENTRIES;
  const removable = keys.filter((key) => {
    const url = new URL(key.url);
    return url.search || !PRECACHE_URLS.includes(url.pathname);
  });
  await Promise.all(removable.slice(0, excess).map((key) => cache.delete(key)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => undefined))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (k) => k.startsWith("theochron-offline-") && k !== CACHE_NAME,
            )
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const lookup = caches.open(CACHE_NAME).then(async (cache) => ({
    cache,
    cached: await cache.match(req),
  }));
  const network = lookup.then(({ cached }) => {
    // Next fingerprints production chunks and media in the export.
    if (cached && url.pathname.startsWith("/_next/static/")) return cached;
    return fetch(req);
  });

  event.respondWith(lookup.then(({ cached }) => cached || network));
  // Keep background refreshes alive even after returning a cached response.
  event.waitUntil(
    Promise.all([lookup, network])
      .then(async ([{ cache, cached }, res]) => {
        if (res === cached || !res.ok || res.type !== "basic") return;
        await cache.put(req, res.clone());
        if (!cached) await pruneCache(cache);
      })
      .catch(() => undefined),
  );
});
