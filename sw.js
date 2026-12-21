const CACHE = "mcprev-v174dadd";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-4VIJJPCT.js?v=v174dadd", "chunk-7T5Z3BDN.js?v=v174dadd", "chunk-7ZEI7NUD.js?v=v174dadd", "chunk-B7BZD7TZ.js?v=v174dadd", "chunk-D5GCX4J5.js?v=v174dadd", "chunk-FPGDRT6C.js?v=v174dadd", "chunk-HIRXRYRD.js?v=v174dadd", "chunk-KMTS5RVZ.js?v=v174dadd", "chunk-KOBEV7IP.js?v=v174dadd", "chunk-QFN2QO7O.js?v=v174dadd", "chunk-QFXQB75T.js?v=v174dadd", "chunk-SCMJUBRC.js?v=v174dadd", "chunk-TGUQQ3ZV.js?v=v174dadd", ];
self.addEventListener("message", (e) => { if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting(); });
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
