/* Sulfuric Proxy SW: supports UV (stock) + Scramjet. No backend hosted by you; transport uses public Wisp. */
importScripts('./uv/uv.bundle.js');
importScripts('./uv/uv.config.js');
importScripts('./uv/uv.sw.js');

importScripts('./scram/scramjet.all.js');

const uv = new UVServiceWorker();
let scramjet = null;
try {
  const { ScramjetServiceWorker } = $scramjetLoadWorker();
  scramjet = new ScramjetServiceWorker();
} catch (e) {
  // Scramjet unavailable (e.g. its IndexedDB/config failed to load).
  // Ultraviolet routing below still works on its own.
  scramjet = null;
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  // Only intercept requests that are actually headed for a proxy engine.
  // Everything else (page navigations like index.svg/index.html, static
  // assets, fonts) is left to the browser's normal network handling.
  // Previously this worker respondWith()'d every request and fell back to
  // fetch(event.request), which can reject for navigation requests and
  // surface to the user as ERR_FAILED ("site can't be reached").
  try {
    if (scramjet && scramjet.route(event)) {
      event.respondWith((async () => {
        await scramjet.loadConfig();
        return await scramjet.fetch(event);
      })());
      return;
    }
  } catch (e) {
    // Scramjet routing failed; fall through to UV / normal handling.
  }
  try {
    if (uv.route(event)) {
      event.respondWith(uv.fetch(event));
    }
  } catch (e) {
    // Not a UV request either; browser handles it normally.
  }
});
