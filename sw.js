/* Sulfuric Proxy SW: supports UV (stock) + Scramjet. No backend hosted by you; transport uses public Wisp. */
importScripts('./uv/uv.bundle.js');
importScripts('./uv/uv.config.js');
importScripts('./uv/uv.sw.js');

importScripts('./scram/scramjet.all.js');

const uv = new UVServiceWorker();
const { ScramjetServiceWorker } = $scramjetLoadWorker();
const scramjet = new ScramjetServiceWorker();

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  event.respondWith((async () => {
    try {
      await scramjet.loadConfig();
      if (scramjet.route(event)) {
        return await scramjet.fetch(event);
      }
    } catch (e) {
      // scramjet not ready; fall through
    }
    if (uv.route(event)) {
      return await uv.fetch(event);
    }
    return await fetch(event.request);
  })());
});
