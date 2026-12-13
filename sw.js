// Ghar Khata service worker — makes the app installable and lets the shell open offline.
// Bump CACHE_VERSION only if you want to force-clear old caches.
const CACHE_VERSION = 'v1';
const CACHE = 'ghar-khata-' + CACHE_VERSION;
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
// Third-party files the app needs to boot (Firebase SDK, Chart.js, fonts). Firestore/Auth API calls are NOT touched.
const CDN_HOSTS = ['www.gstatic.com', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ghar-khata-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Same-origin (the app itself): network first so a new GitHub push shows up immediately, cache as offline fallback.
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('index.html')))
    );
    return;
  }

  // CDN libraries: cache first, refresh in background.
  if (CDN_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.match(req).then((hit) => {
        const refresh = fetch(req)
          .then((res) => { caches.open(CACHE).then((c) => c.put(req, res.clone())); return res; })
          .catch(() => hit);
        return hit || refresh;
      })
    );
  }
});
