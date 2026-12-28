const CACHE = "mcprev-v3da4ba9";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-6ZSEF3RU.js?v=v3da4ba9", "chunk-7X6XNTJ6.js?v=v3da4ba9", "chunk-AYPIYXL4.js?v=v3da4ba9", "chunk-AZRONB6N.js?v=v3da4ba9", "chunk-I5RADWRI.js?v=v3da4ba9", "chunk-JDGX26QV.js?v=v3da4ba9", "chunk-KVXMGUNL.js?v=v3da4ba9", "chunk-QZ74RRKE.js?v=v3da4ba9", "chunk-SZRHXCUZ.js?v=v3da4ba9", "chunk-ULAO4ABH.js?v=v3da4ba9", "chunk-WE5RFFAQ.js?v=v3da4ba9", "chunk-X2LTDEVW.js?v=v3da4ba9", "chunk-XBQ3TOA2.js?v=v3da4ba9", "tex/marble.jpg", "tex/marble_rough.jpg", "tex/metro.jpg", "tex/oak.jpg", "tex/oak_rough.jpg", "tex/oaklight.jpg", "tex/oaklight_rough.jpg", "tex/oakwarm.jpg", "tex/plaster.jpg", "tex/plaster_rough.jpg", "tex/terrazzo.jpg", "tex/walnut.jpg", ];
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
