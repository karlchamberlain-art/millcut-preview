const CACHE = "mcprev-vc9a2fed";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-3AEOJY4T.js?v=vc9a2fed", "chunk-3K7XE4VF.js?v=vc9a2fed", "chunk-5WAK6CRF.js?v=vc9a2fed", "chunk-AFWEGIFT.js?v=vc9a2fed", "chunk-CWFC4GCO.js?v=vc9a2fed", "chunk-D6ITR7JO.js?v=vc9a2fed", "chunk-KMTS5RVZ.js?v=vc9a2fed", "chunk-LUZBHY4B.js?v=vc9a2fed", "chunk-SCMJUBRC.js?v=vc9a2fed", "chunk-WUI3NACG.js?v=vc9a2fed", "chunk-YGAM2N2N.js?v=vc9a2fed", ];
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
