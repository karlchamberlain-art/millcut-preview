const CACHE = "mcprev-v32dd11d";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-3XFVMA3U.js?v=v32dd11d", "chunk-4DZERH5W.js?v=v32dd11d", "chunk-AVG4K72Z.js?v=v32dd11d", "chunk-KMTS5RVZ.js?v=v32dd11d", "chunk-N5WRWVD3.js?v=v32dd11d", "chunk-P2ZGXUWS.js?v=v32dd11d", "chunk-PPOHIC3O.js?v=v32dd11d", "chunk-QKO5U27G.js?v=v32dd11d", "chunk-RJ3DKTTN.js?v=v32dd11d", "chunk-SCMJUBRC.js?v=v32dd11d", "chunk-XK4ZXE4U.js?v=v32dd11d", "chunk-XZ63P4VX.js?v=v32dd11d", "chunk-ZP37Q4JA.js?v=v32dd11d", ];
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
