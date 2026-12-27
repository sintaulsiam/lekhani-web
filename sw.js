// Lekhani Web Service Worker (Offline Cache Stub)
// Note: Intentionally unregistered; kept as a minimal stub for future offline caching.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});
