const CACHE = "mcprev-vfd8f3cb";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-2AQDFZRQ.js?v=vfd8f3cb", "chunk-62VXSSE5.js?v=vfd8f3cb", "chunk-ATD3ISSR.js?v=vfd8f3cb", "chunk-CN4ZKBEK.js?v=vfd8f3cb", "chunk-HP4FXLDD.js?v=vfd8f3cb", "chunk-JTOTAZ2C.js?v=vfd8f3cb", "chunk-KMTS5RVZ.js?v=vfd8f3cb", "chunk-OMCXG3TK.js?v=vfd8f3cb", "chunk-SCMJUBRC.js?v=vfd8f3cb", "chunk-SFO2FDET.js?v=vfd8f3cb", "chunk-T7KHLLJN.js?v=vfd8f3cb", "chunk-WF7HKHA6.js?v=vfd8f3cb", "chunk-Y7UCSCPV.js?v=vfd8f3cb", ];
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
