const CACHE = "mcprev-va64238f";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-634QEGGJ.js?v=va64238f", "chunk-BZJ6EZKT.js?v=va64238f", "chunk-CLR6YQRB.js?v=va64238f", "chunk-CUQ2QK75.js?v=va64238f", "chunk-ELNOE3JD.js?v=va64238f", "chunk-FX7FZNU5.js?v=va64238f", "chunk-KMTS5RVZ.js?v=va64238f", "chunk-LJ3UB5OU.js?v=va64238f", "chunk-Q3W4ILPW.js?v=va64238f", "chunk-RJRZSCT2.js?v=va64238f", "chunk-SCMJUBRC.js?v=va64238f", "chunk-X3HVOHZ6.js?v=va64238f", "chunk-ZRW6NJS4.js?v=va64238f", ];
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
