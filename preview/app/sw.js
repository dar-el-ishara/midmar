/* مِضمار — service worker: الصفحة والأصول الأساسية أوفلاين، والصور والفيديو كاش أول استخدام */
const V = 'midmar-v7';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon.ico', './data/terms-index.js', './data/lib-facets.js', './data/lib-units.js', './data/lib12-views.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const p = url.pathname;
  const isMedia = /\/(media|videos|thumbs)\//.test(p) || /\.(webp|jpg|jpeg|png|mp4|ico)$/.test(p);
  if (isMedia) {
    e.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached && cached.status === 200) return cached;
      const full = new Request(req.url, { method: 'GET', credentials: 'same-origin', mode: 'same-origin' });
      const cache = await caches.open(V);
      try {
        const r = await fetch(full);
        if (r && r.status === 200) { cache.put(full, r.clone()); return r; }
        return r;
      } catch (err) {
        const fb = await cache.match(full);
        if (fb) return fb;
        if (cached) return cached;
        return Response.error();
      }
    })());
    return;
  }
  e.respondWith(fetch(req).then(r => {
    if (r && r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(req, cp)); }
    return r;
  }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html'))));
});
