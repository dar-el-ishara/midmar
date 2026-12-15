/* مِضمار v4 — أوفلاين: كاش أولاً مع تحديث في الخلفية */
const CACHE = 'midmar-v4-4';
const SCOPE = '/midmar/preview/';
const SHELL = ['./', './index.html', './blueprint.js', './drill-details.js', './rehab-phases.js', './rehab-tools.js', './rehab-references.js', './injury-media.js', './media/exam-range-motion.webp', './media/medical-on-pitch.webp'];

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    const c = await caches.open(CACHE);
    try { await c.addAll(SHELL); } catch (err) { /* first install may run before deploy settles */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf('midmar-v4') === 0; })
      .map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  let u;
  try { u = new URL(req.url); } catch (err) { return; }
  if (u.origin !== self.location.origin) return;
  if (u.pathname.indexOf(SCOPE) !== 0) return;
  e.respondWith((async function () {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(function (res) {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(function () { return hit || Response.error(); });
    return hit || net;
  })());
});
