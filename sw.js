const CACHE = "mcprev-v4ef5ab9";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-AH6YRC76.js?v=v4ef5ab9", "chunk-BY7B65JC.js?v=v4ef5ab9", "chunk-EDEWETPF.js?v=v4ef5ab9", "chunk-KMTS5RVZ.js?v=v4ef5ab9", "chunk-LS4CE4QM.js?v=v4ef5ab9", "chunk-LYPEE2N7.js?v=v4ef5ab9", "chunk-SCMJUBRC.js?v=v4ef5ab9", "chunk-UZWAWZWT.js?v=v4ef5ab9", "chunk-WCW6C3EU.js?v=v4ef5ab9", "chunk-X2FD6H7J.js?v=v4ef5ab9", "chunk-XQ3NQRPD.js?v=v4ef5ab9", ];
self.addEventListener("install", (e) => {
  // Take over at once. Do not wait for every tab to close.
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => fetch(u, { cache: "reload" }).then((r) => (r.ok ? c.put(u, r) : null)).catch(() => null)))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.indexOf("mcprev-") === 0).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first, skipping the browser's own HTTP cache (GitHub Pages lets it hold files for 10 minutes),
// so a phone with signal always gets the newest app. Offline it falls back to the saved copy.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-store" })
      .then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
