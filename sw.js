// Guarda la pantalla de la app en el teléfono para que abra al instante.
// Los datos NO se guardan acá: siempre se piden a Apps Script.
const V = 'reintegros-deea68d49b';
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  const key = r.mode === 'navigate' ? './' : r;
  // Al instante desde el teléfono y, por detrás, se baja la versión nueva para la próxima vez.
  e.respondWith(caches.open(V).then(c => c.match(key).then(hit => {
    const red = fetch(r).then(res => { if (res.ok) c.put(key, res.clone()); return res; }).catch(() => hit);
    if (hit) { e.waitUntil(red); return hit; }
    return red;
  })));
});
