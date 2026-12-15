/* Gideon AI — Service Worker mínimo.
   Es "red primero": los cambios llegan solos; subí CACHE (v4, v5...) solo para limpiar cachés viejos. */
const CACHE = 'gideon-v3';
const CORE = ['./', './index.html', './manifest.json', './assets/icons/gideon-192.png'];

self.addEventListener('install', e => {
  // Cada recurso por separado: si uno falta, el resto igual se guarda.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Red primero, caché como respaldo sin conexión.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});