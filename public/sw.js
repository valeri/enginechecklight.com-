// The ECLight app moved to /ai/ (its worker is /ai/sw.js). This file removes the old
// root-scope worker from devices that installed it before the move.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll())
    .then((clients) => clients.forEach((c) => c.navigate(c.url))));
});
