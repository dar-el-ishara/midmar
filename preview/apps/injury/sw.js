// Offline cache: يُحمّل كل ملفات التطبيق مرة واحدة عند أول فتح، وبعدها يعمل بلا إنترنت
const C='injurylab-v53';
const F=['./','./index.html','./app.js','./data1.js','./data2.js','./data3.js','./data4.js','./data5.js','./data6.js','./data7.js','./data8.js','./data9.js','./data10.js','./data11.js','./data12.js','./data13.js','./data14.js','./data15.js','./data16.js','./data17.js','./data18.js','./data19.js','./data20.js','./data21.js','./data22.js','./data23.js','./data24.js','./data25.js','./data26.js','./data27.js','./data28.js','./data29.js','./data30.js','./data31.js','./data32.js','./data33.js','./data34.js','./data35.js','./data36.js','./data37.js','./data38.js','./data39.js','./data40.js','./data41.js','./fonts.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
   const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy)).catch(()=>{});return res;
 }).catch(()=>caches.match('./index.html'))));
});
