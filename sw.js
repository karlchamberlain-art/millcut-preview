const CACHE = "mcprev-vb3fe7e8";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-2FTKN5TC.js?v=vb3fe7e8", "chunk-3KNBCAMN.js?v=vb3fe7e8", "chunk-FJAMWEYX.js?v=vb3fe7e8", "chunk-KMTS5RVZ.js?v=vb3fe7e8", "chunk-NKCDRPZQ.js?v=vb3fe7e8", "chunk-NM7FYTOV.js?v=vb3fe7e8", "chunk-SCMJUBRC.js?v=vb3fe7e8", "chunk-TZKC7L65.js?v=vb3fe7e8", "chunk-UF3OPJTJ.js?v=vb3fe7e8", "chunk-UI4L2BBO.js?v=vb3fe7e8", "chunk-UN5HJGL4.js?v=vb3fe7e8", "chunk-VNBD5EGM.js?v=vb3fe7e8", "chunk-XSDLRB7V.js?v=vb3fe7e8", ];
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
