/* Roden er nu en almindelig forside uden app-cache. Denne service worker rydder
   de gamle caches fra den tid, hvor Bio Atlas lå i roden, og afmelder sig selv. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll())
      .then(cs => cs.forEach(c => c.navigate(c.url)))
      .catch(() => {})
  );
});
