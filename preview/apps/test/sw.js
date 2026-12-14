const C="stap-v4";const F=["./","index.html","css/app.css","js/data_refs.js","js/data_tests.js","js/data_academy.js","js/data_deep.js","js/data_deep2.js","js/stepart.js","js/data_misc.js","js/stats.js","js/core.js","js/views.js","js/views2.js","js/boot.js","manifest.json","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
