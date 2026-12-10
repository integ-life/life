// app.integ.life was retired on 2026-12-10. This worker replaces the old app's
// worker: it takes over, deletes every cache, unregisters itself and reloads open
// tabs so they show the static retired page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate('/'));
  })());
});
