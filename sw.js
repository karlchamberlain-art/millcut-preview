const CACHE = "mcprev-vf6aa6a9";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-26YDRE3K.js?v=vf6aa6a9", "chunk-5DWLTKO2.js?v=vf6aa6a9", "chunk-7GDYWSHK.js?v=vf6aa6a9", "chunk-A7KFBR26.js?v=vf6aa6a9", "chunk-AZRONB6N.js?v=vf6aa6a9", "chunk-CRVGJCIA.js?v=vf6aa6a9", "chunk-D5RU6UCG.js?v=vf6aa6a9", "chunk-EW5B5FYJ.js?v=vf6aa6a9", "chunk-GWLSX2OP.js?v=vf6aa6a9", "chunk-JDGX26QV.js?v=vf6aa6a9", "chunk-JXXNRGO2.js?v=vf6aa6a9", "chunk-OYTONNTY.js?v=vf6aa6a9", "chunk-SUW254CL.js?v=vf6aa6a9", "chunk-WMACSTMM.js?v=vf6aa6a9", "tex/marble.jpg", "tex/marble_rough.jpg", "tex/metro.jpg", "tex/oak.jpg", "tex/oak_rough.jpg", "tex/oaklight.jpg", "tex/oaklight_rough.jpg", "tex/oakwarm.jpg", "tex/plaster.jpg", "tex/plaster_rough.jpg", "tex/terrazzo.jpg", "tex/walnut.jpg", ];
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
