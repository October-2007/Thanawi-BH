/* Service worker — Thanawi BH (2026-12-31)
   الشبكة أولًا دائمًا عشان الطالب يشوف أحدث نسخة، والكاش احتياط إذا انقطع الإنترنت بس.
   وجوده مع site.webmanifest يخلّي Chrome يعرض «تثبيت التطبيق». */
var CACHE = "thanawi-bh-v1";

self.addEventListener("install", function (event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  /* الملفات الكبيرة ما تنحفظ في الكاش */
  if (/\.(apk|pdf|zip|mp4|mp3)$/i.test(url.pathname)) return;

  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: false }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("./");
        return Response.error();
      });
    })
  );
});
