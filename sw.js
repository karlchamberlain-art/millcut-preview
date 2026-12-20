const CACHE = "mcprev-v2067263";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-3BRFPDUH.js?v=v2067263", "chunk-BHYXS3PY.js?v=v2067263", "chunk-F55IF4AK.js?v=v2067263", "chunk-GB76HMZ6.js?v=v2067263", "chunk-ITX2EDZ6.js?v=v2067263", "chunk-JOMIVEST.js?v=v2067263", "chunk-K3W5FOHJ.js?v=v2067263", "chunk-KMTS5RVZ.js?v=v2067263", "chunk-LUVX3ZVG.js?v=v2067263", "chunk-MADRXYZT.js?v=v2067263", "chunk-PZV5MHZ3.js?v=v2067263", "chunk-SCMJUBRC.js?v=v2067263", "chunk-WEBOUZP4.js?v=v2067263", ];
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
