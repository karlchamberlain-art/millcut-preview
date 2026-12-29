const CACHE = "mcprev-va6f9b54";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-4VGQCY4S.js?v=va6f9b54", "chunk-5ZSHNQ5E.js?v=va6f9b54", "chunk-6M6W5KN5.js?v=va6f9b54", "chunk-AO6KVMSS.js?v=va6f9b54", "chunk-AZRONB6N.js?v=va6f9b54", "chunk-EW5B5FYJ.js?v=va6f9b54", "chunk-F3CWHKSA.js?v=va6f9b54", "chunk-G3IABPUY.js?v=va6f9b54", "chunk-HI4BQHSG.js?v=va6f9b54", "chunk-IWJNXILW.js?v=va6f9b54", "chunk-JDGX26QV.js?v=va6f9b54", "chunk-NLIPDN5G.js?v=va6f9b54", "chunk-OBS7LAXW.js?v=va6f9b54", "chunk-XMOBXUOP.js?v=va6f9b54", "tex/marble.jpg", "tex/marble_rough.jpg", "tex/metro.jpg", "tex/oak.jpg", "tex/oak_rough.jpg", "tex/oaklight.jpg", "tex/oaklight_rough.jpg", "tex/oakwarm.jpg", "tex/plaster.jpg", "tex/plaster_rough.jpg", "tex/terrazzo.jpg", "tex/walnut.jpg", ];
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
