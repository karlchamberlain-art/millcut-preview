const CACHE = "mcprev-va35e524";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-6IGXL4VA.js?v=va35e524", "chunk-6YCWRT3E.js?v=va35e524", "chunk-7T3ZSSTZ.js?v=va35e524", "chunk-7ZHAOUE4.js?v=va35e524", "chunk-A7DUT6JG.js?v=va35e524", "chunk-CD4E7DA2.js?v=va35e524", "chunk-CX3K7RL2.js?v=va35e524", "chunk-FOTXYBPI.js?v=va35e524", "chunk-KMTS5RVZ.js?v=va35e524", "chunk-M4LLCMRL.js?v=va35e524", "chunk-MKGQNBET.js?v=va35e524", "chunk-SCMJUBRC.js?v=va35e524", "chunk-SEFS2DSW.js?v=va35e524", ];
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
