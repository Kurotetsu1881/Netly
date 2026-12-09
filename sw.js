/* Netly service worker: önce ağ (güncel config.js), çevrimdışıysa önbellek. */
importScripts('version.js');
const CACHE = 'netly-' + self.NETLY_VERSION;
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'engine.js', 'config.js', 'backend.js', 'prefs.js', 'version.js', 'firebase-config.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo-mark.png', 'icons/favicon.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  /* Önbelleği ağdan taze dosyalarla doldur; yeni sürüm kullanıcı "Güncelle"ye basana kadar bekler. */
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => fetch(u, { cache: 'reload' }).then((r) => { if (r.ok) return c.put(u, r); }).catch(() => { })))));
});
self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Önbellekten hemen yanıtla (hızlı açılış, çevrimdışı çalışır), arkada tazele (sonraki açılışta güncel). */
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' ? await c.match('index.html') : null);
    const net = fetch(req, { cache: 'no-cache' }).then((res) => { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || Response.error();
  }));
});
