// Network-first: always fetch the latest game; cache is only an offline fallback.
// GitHub Pages serves index.html/sw.js with Cache-Control: max-age=600, so a plain
// fetch() can return a stale copy from the browser HTTP cache for up to 10 minutes.
// cache:"no-store" bypasses the HTTP cache so updates reach devices immediately.
const CACHE = "tokyo119-v1-c568bcc5a6";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-store" }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
