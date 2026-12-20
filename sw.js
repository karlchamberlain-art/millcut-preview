const CACHE = "mcprev-v4409977";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-2YXSXKUR.js?v=v4409977", "chunk-6R4PRO45.js?v=v4409977", "chunk-76UPHS7N.js?v=v4409977", "chunk-DIY5FHGS.js?v=v4409977", "chunk-EFSW7IWJ.js?v=v4409977", "chunk-FAFGU2VZ.js?v=v4409977", "chunk-KMTS5RVZ.js?v=v4409977", "chunk-LIBFRXDA.js?v=v4409977", "chunk-SCMJUBRC.js?v=v4409977", "chunk-SE6WVBEI.js?v=v4409977", "chunk-SXXXWUJM.js?v=v4409977", "chunk-TEVIYHRI.js?v=v4409977", "chunk-ZYJSVETP.js?v=v4409977", ];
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
