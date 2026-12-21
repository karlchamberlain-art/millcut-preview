const CACHE = "mcprev-v97fe4ab";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-2HNAMW5W.js?v=v97fe4ab", "chunk-5BGN67SM.js?v=v97fe4ab", "chunk-6DR5A7RF.js?v=v97fe4ab", "chunk-7IXYTAC7.js?v=v97fe4ab", "chunk-CSK4XZNM.js?v=v97fe4ab", "chunk-IC7B6ZOM.js?v=v97fe4ab", "chunk-INM6XXU6.js?v=v97fe4ab", "chunk-KMTS5RVZ.js?v=v97fe4ab", "chunk-MBSUOF2S.js?v=v97fe4ab", "chunk-MIL7ANPN.js?v=v97fe4ab", "chunk-MUOH6SLN.js?v=v97fe4ab", "chunk-SCMJUBRC.js?v=v97fe4ab", "chunk-VCI6T2EI.js?v=v97fe4ab", ];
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
