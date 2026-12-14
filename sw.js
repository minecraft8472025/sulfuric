/* Sulfuric Proxy SW: supports UV (stock) + Scramjet. No backend hosted by you; transport uses public Wisp. */
importScripts('./uv/uv.bundle.js');
importScripts('./uv/uv.config.js');
importScripts('./uv/uv.sw.js');

importScripts('./scram/scramjet.all.js');
importScripts('./baremux/index.js');

const uv = new UVServiceWorker();
// UV's bundled BareClient only talks plain HTTP to a same-origin Bare
// server (config.bare, default /bare/), which a static host doesn't have.
// BareMux's BareClient instead routes through the epoxy/Wisp transport
// the page configured (in a worker it links to the page's connection via
// self.clients), so swap it in. This is what makes UV work static-only.
try {
  uv.bareClient = new BareMux.BareClient();
} catch (e) {
  // Fall back to UV's built-in BareClient (needs a real /bare/ server).
}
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

// NOTE: UVServiceWorker in this UV version has no route() method (older
// examples that call uv.route(event) throw "not a function", which made
// every proxied request fall through to the network and surface as a
// 404 / ERR_FAILED). Its fetch() checks the prefix itself, so we test
// the prefix here and only respondWith() for actual proxy routes.
function isUVRequest(event) {
  try {
    const prefix = (uv.config && uv.config.prefix) || self.__uv$config?.prefix;
    if (!prefix) return false;
    const url = new URL(event.request.url);
    return url.origin === self.location.origin && url.pathname.startsWith(prefix);
  } catch (e) {
    return false;
  }
}

self.addEventListener('fetch', (event) => {
  // Only intercept requests actually headed for a proxy engine. Everything
  // else (page navigations like index.svg/index.html, static assets,
  // fonts) is left to the browser's normal network handling: respondWith
  // is never called for them, so they cannot fail through this worker.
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
  if (isUVRequest(event)) {
    event.respondWith(uv.fetch(event));
  }
});
