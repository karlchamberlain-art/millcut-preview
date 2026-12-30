const CACHE = "mcprev-v5b00553";
const SHELL = ["./", "index.html", "app.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "chunk-3DS3T3EE.js?v=v5b00553", "chunk-7QTETJ5G.js?v=v5b00553", "chunk-A6DK5GGT.js?v=v5b00553", "chunk-AB6GH7MW.js?v=v5b00553", "chunk-AJT5LVVB.js?v=v5b00553", "chunk-AZRONB6N.js?v=v5b00553", "chunk-CQAQBMMQ.js?v=v5b00553", "chunk-EW5B5FYJ.js?v=v5b00553", "chunk-FXE6ODXX.js?v=v5b00553", "chunk-FZWZZPYG.js?v=v5b00553", "chunk-ILI6W6SK.js?v=v5b00553", "chunk-JBRJXE2Y.js?v=v5b00553", "chunk-JDGX26QV.js?v=v5b00553", "chunk-VOZQV74O.js?v=v5b00553", "tex/marble.jpg", "tex/marble_rough.jpg", "tex/metro.jpg", "tex/oak.jpg", "tex/oak_rough.jpg", "tex/oaklight.jpg", "tex/oaklight_rough.jpg", "tex/oakwarm.jpg", "tex/plaster.jpg", "tex/plaster_rough.jpg", "tex/terrazzo.jpg", "tex/walnut.jpg", ];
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
