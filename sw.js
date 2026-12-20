const CACHE = "mcprev-va436d8e";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-2AQDFZRQ.js?v=va436d8e", "chunk-2V2GUOE5.js?v=va436d8e", "chunk-62VXSSE5.js?v=va436d8e", "chunk-CN4ZKBEK.js?v=va436d8e", "chunk-HDU2BCQN.js?v=va436d8e", "chunk-JTOTAZ2C.js?v=va436d8e", "chunk-KMTS5RVZ.js?v=va436d8e", "chunk-OBVDRYE3.js?v=va436d8e", "chunk-SCMJUBRC.js?v=va436d8e", "chunk-SFO2FDET.js?v=va436d8e", "chunk-T7KHLLJN.js?v=va436d8e", "chunk-WF7HKHA6.js?v=va436d8e", "chunk-WGZXYPL2.js?v=va436d8e", ];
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
