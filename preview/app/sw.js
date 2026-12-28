/* مِضمار — service worker: الصفحة والأصول الأساسية أوفلاين، والصور والفيديو كاش أول استخدام */
const V = 'midmar-v20';
const SHELL = ['./', './index.html', './index-new.html', './manifest.json', './icon-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => fetch(new Request(u,{cache:'reload'})).then(r => r && r.ok ? c.put(u, r) : null).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* نوع المحتوى المتوقع لكل امتداد — عشان نرفض HTML بستاتوس ٢٠٠ جاي من CDN مكان سكربت */
function expectedType(p) {
  if (/\.js$/.test(p)) return /javascript|ecmascript/i;
  if (/\.json$/.test(p)) return /json/i;
  if (/\.css$/.test(p)) return /css/i;
  if (/\.svg$/.test(p)) return /svg/i;
  if (/\.webmanifest$|manifest\.json$/.test(p)) return /json|manifest/i;
  return null;
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* (٠) فيديوهات الدروس على أصول الـrelease: كاش أول استخدام زي الميديا المحلية */
  if (url.origin !== location.origin) {
    if (/^https:\/\/github\.com\/dar-el-ishara\/midmar\/releases\/download\//.test(req.url)) {
      e.respondWith((async () => {
        try {
          const cache = await caches.open(V);
          const hit = await cache.match(req.url);
          if (hit) return hit;
          const r = await fetch(req);
          if (r && (r.status === 200 || r.type === 'opaque')) { cache.put(req.url, r.clone()).catch(() => {}); }
          return r;
        } catch (err) {
          const cache = await caches.open(V);
          const hit = await cache.match(req.url);
          return hit || Response.error();
        }
      })());
    }
    return;
  }
  const p = url.pathname;

  /* (أ) طلبات التنقل: شبكة أولًا → كاش → index.html أوفلاين */
  if (req.mode === 'navigate' || req.destination === 'document') {
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r && r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(req, cp)); }
        return r;
      } catch (err) {
        const hit = await caches.match(req);
        if (hit) return hit;
        const idx = await caches.match('./index.html');
        return idx || Response.error();
      }
    })());
    return;
  }

  /* (ب) الميديا: كاش أولًا زي ما هي */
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

  /* (د) ملف رسمات الدروس: كاش أولًا — بيتحمّل مرة واحدة وبعدها كل الدروس من الكاش */
  if (/\/data\/lesson-figs\.js$/.test(p)) {
    e.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached && cached.status === 200) return cached;
      try {
        const r = await fetch(req);
        if (r && r.status === 200) { const cp = r.clone(); caches.open(V).then(c => c.put(req, cp)).catch(() => {}); return r; }
        return cached || r;
      } catch (err) {
        const hit = await caches.match(req);
        return hit || Response.error();
      }
    })());
    return;
  }

  /* (ج) أي حاجة تانية (دروس · JSON · سكربتات): شبكة → تحقق نوع المحتوى → كاش → كاش → خطأ.
     ممنوع نرجّع index.html هنا: بيرجع HTML مكان JS وده اللي بيعمل SyntaxError. */
  e.respondWith((async () => {
    try {
      const r = await fetch(req);
      if (!r || !r.ok) return r;
      const ct = (r.headers.get('content-type') || '').toLowerCase();
      const want = expectedType(p);
      const bad = want ? !want.test(ct) : /text\/html/.test(ct);
      if (bad) return Response.error();
      const cp = r.clone(); caches.open(V).then(c => c.put(req, cp));
      return r;
    } catch (err) {
      const hit = await caches.match(req);
      return hit || Response.error();
    }
  })());
});
