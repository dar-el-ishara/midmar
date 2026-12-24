/* مِضمار · إدارة الأكاديمية — عمل بلا اتصال (الشل والملفات المحلية فقط) */
const CACHE = 'midmar-academy-v1';
const CORE = [
  './', './index.html', './css/app.css', './manifest.json',
  './js/main.js', './js/util.js', './js/ui.js', './js/db.js', './js/auth.js', './js/repo.js', './js/repo2.js', './js/data.js',
  './js/stats.js', './js/content.js', './js/router.js', './js/forms.js', './js/validate.js', './js/tests.js',
  './js/screens/index.js', './js/screens/common.js', './js/screens/auth.js', './js/screens/dash.js', './js/screens/academy.js',
  './js/screens/coaches.js', './js/screens/players.js', './js/screens/groups.js', './js/screens/library.js', './js/screens/plans.js',
  './js/screens/sessions.js', './js/screens/assess.js', './js/screens/develop.js', './js/screens/reports.js', './js/screens/settings.js',
  './js/screens/dev.js', './data/plan2015.js', './data/plan-drills.js', './data/boards-index.js', './data/lessons-map.js',
  '../ce-fonts/ce-fonts.css'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
