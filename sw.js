const CACHE = "mcprev-vd45371e";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-E3LFQ6U4.js?v=vd45371e", "chunk-F3ZEYLU2.js?v=vd45371e", "chunk-FKARXWRM.js?v=vd45371e", "chunk-IL24LCXT.js?v=vd45371e", "chunk-IR73HZWN.js?v=vd45371e", "chunk-KMTS5RVZ.js?v=vd45371e", "chunk-M73ZKUFQ.js?v=vd45371e", "chunk-MABTKIS7.js?v=vd45371e", "chunk-RHQWYSIH.js?v=vd45371e", "chunk-RNZWMCYV.js?v=vd45371e", "chunk-SCMJUBRC.js?v=vd45371e", "chunk-SDBZVXM5.js?v=vd45371e", "chunk-XMWE4OTH.js?v=vd45371e", ];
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
