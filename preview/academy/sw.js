/* مِضمار · إدارة الأكاديمية — Service Worker (قالب: بيتولّد منه sw.js عند كل بناء)
   BUILD: بصمة البناء · CACHE: اسم كاش مربوط بالبصمة · index.html/التنقل: network-first · الأصول: cache-first */
const BUILD = '20261225003407-1afbc4';
const CACHE = 'midmar-academy-' + BUILD;
const CORE = [
  './', './index.html', './css/app.css', './manifest.json', './data/build.js',
  './js/main.js', './js/util.js', './js/ui.js', './js/db.js', './js/auth.js', './js/repo.js', './js/repo2.js', './js/data.js',
  './js/stats.js', './js/content.js', './js/router.js', './js/forms.js', './js/validate.js', './js/tests.js',
  './js/screens/index.js', './js/screens/common.js', './js/screens/auth.js', './js/screens/dash.js', './js/screens/academy.js',
  './js/screens/coaches.js', './js/screens/players.js', './js/screens/groups.js', './js/screens/library.js', './js/screens/plans.js',
  './js/screens/sessions.js', './js/screens/assess.js', './js/screens/develop.js', './js/screens/reports.js', './js/screens/settings.js',
  './js/screens/dev.js', './data/plan2015.js', './data/plan-drills.js', './data/boards-index.js', './data/lessons-map.js',
  '../ce-fonts/ce-fonts.css'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(CORE.map(u => cache.add(new Request(u, { cache: 'reload' }))));
    // ملاحظة: مش بنعمل skipWaiting تلقائيًا — النسخة الجديدة بتستنى، والتطبيق بيعرض
    // إشعار «فيه نسخة جديدة — اضغط للتحديث» وبعد الضغط بس بتبدّل.
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: 'window' });
    for (const c of clients) c.postMessage({ type: 'midmar-activated', build: BUILD });
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'get-build') event.source && event.source.postMessage({ type: 'midmar-build', build: BUILD });
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  const isDocument = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html') || url.pathname.endsWith('/data/build.js');

  if (isDocument) {
    // الشبكة أولًا: أي نسخة جديدة تظهر فورًا · والكاش بديل عند انقطاع الاتصال
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: 'no-store' });
        const cache = await caches.open(CACHE);
        cache.put(req, fresh.clone()).catch(() => { });
        return fresh;
      } catch (e) {
        const cache = await caches.open(CACHE);
        const hit = (await cache.match(req)) || (await cache.match('./index.html'));
        return hit || new Response('مفيش اتصال ومفيش نسخة محفوظة', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  // الأصول: كاش أولًا (الكاش مربوط ببصمة البناء، فأي بناء جديد = كاش جديد)
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone()).catch(() => { });
      return res;
    } catch (e) {
      return new Response('', { status: 504 });
    }
  })());
});
