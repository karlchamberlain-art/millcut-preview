const CACHE = "mcprev-v8e6dfd1";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-7GKWTA6K.js?v=v8e6dfd1", "chunk-A5G6HSH2.js?v=v8e6dfd1", "chunk-DHAOPDEE.js?v=v8e6dfd1", "chunk-E5KUQZKO.js?v=v8e6dfd1", "chunk-G6VFCF5O.js?v=v8e6dfd1", "chunk-GOVONQHV.js?v=v8e6dfd1", "chunk-J4HINTRP.js?v=v8e6dfd1", "chunk-L5VNTLND.js?v=v8e6dfd1", "chunk-RPSK4G5X.js?v=v8e6dfd1", ];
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
