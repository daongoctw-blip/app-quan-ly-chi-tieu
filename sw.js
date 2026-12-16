/* ===== SERVICE WORKER - SO THU CHI ===== */

const CACHE_NAME = "so-thu-chi-v2";

const APP_PATH = "/app-quan-ly-chi-tieu/";

const APP_FILES = [
  APP_PATH,
  APP_PATH + "index.html",
  APP_PATH + "manifest.json",
  APP_PATH + "icon_192.png",
  APP_PATH + "icon_512.png"
];

/* ===== CAI DAT ===== */

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
  );

  self.skipWaiting();
});

/* ===== KICH HOAT ===== */

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

/* ===== XU LY TRUY CAP ===== */

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match(APP_PATH + "index.html")
      )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached =>
      cached || fetch(request)
    )
  );
});
