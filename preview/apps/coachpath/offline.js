/* الصور أوفلاين: بعد أول دخول بالكود، التطبيق يُنزّل صور الدروس ويحفظها على الهاتف
 لت الدروس تفتح بدون نت. التخزين في Cache API (ليس مسارًا عامًا ولا اسمًا متوقّعًا)،
 والروابط تأتي موقّعة من get-assets بعد التحقق من الكود. */
window.OFF=(function(){
const CACHE='imgstore-v1', BASE='https://coach.app/imgcache/', STAT='offstat', AVG=window.IMGKEYS_AVG||45056;
let MAP={},RUNNING=false,PAUSE=false,DONE=0,TOTAL=0,BYTES=0;
const lsget=(k,d)=>{try{const v=LS.get(k,null);return v==null?d:v}catch(e){return d}};
function keys(){
 if(window.IMGKEYS&&window.IMGKEYS.length)return window.IMGKEYS.slice();
 const out=[];
 try{
 const A=window.ACAD||{};
 Object.keys(A).forEach(k=>{
 const S=A[k];
 ((S&&S.levels)||[]).forEach(lv=>{
 (lv.chapters||[]).forEach(c=>{
 (c.lessons||[]).forEach(l=>{
 (l.figs||[]).forEach(f=>{if(f[0]&&String(f[0]).indexOf('<svg')!==0)out.push(String(f[0]))});
 });
 });
 });
 });
 }catch(e){}
 try{Object.keys(window.STILLS||{}).forEach(y=>{(window.STILLS[y]||[]).forEach(f=>out.push('stills/'+f))})}catch(e){}
 return Array.from(new Set(out));
}
function url(key){return MAP[key]||null}
async function has(key){
 try{const c=await caches.open(CACHE);const r=await c.match(BASE+key);return !!r}catch(e){return false}
}
async function putBlob(key,blob){
 try{const c=await caches.open(CACHE);await c.put(new Request(BASE+key),new Response(blob,{headers:{'Content-Type':blob.type||'image/jpeg','Cache-Control':'max-age=31536000'}}));return true}catch(e){return false}
}
async function loadBlob(key){
 if(MAP[key])return MAP[key];
 try{const c=await caches.open(CACHE);const r=await c.match(BASE+key);if(!r)return null;const b=await r.blob();MAP[key]=URL.createObjectURL(b);return MAP[key]}catch(e){return null}
}
async function hydrateUrls(){
 const ks=keys();let n=0;
 for(const k of ks){if(await loadBlob(k))n++}
 return n;
}
function stat(){return lsget(STAT,{done:0,total:0,bytes:0,at:0})}
function setStat(o){LS.set(STAT,o)}
function mb(){const s=stat();const b=s.bytes||(s.done*AVG);return (b/1048576).toFixed(1)}
function ui(){
 if(typeof OPEN_ACCESS!=='undefined'&&OPEN_ACCESS&&!lsget('code','')&&!RUNNING){const y=document.getElementById('offbar');if(y)y.remove();return}
 if(document.querySelector('.pin')){const x=document.getElementById('offbar');if(x)x.remove();return}
 let b=document.getElementById('offbar');
 if(!b){b=document.createElement('div');b.id='offbar';b.className='offbar';document.body.appendChild(b);document.body.classList.add('hasoff');}
 const s=stat();
 const p=s.total?Math.round(s.done*100/s.total):0;
 const label=RUNNING?'بينزّل الصور':(s.total&&s.done>=s.total?'الصور محفوظة على الموبايل':'صور الدروس');
 b.innerHTML=`<span>${label} <b>${AR(s.done)}/${AR(s.total||TOTAL||0)}</b></span><i><u style="width:${p}%"></u></i>`+
 (RUNNING?`<button id="offp">وقف</button>`:(s.total&&s.done>=s.total?`<button id="offc"><span data-mdm-ic="check"></span></button>`:`<button id="offs">نزّل</button>`));
 const s1=document.getElementById('offs'),p1=document.getElementById('offp'),c1=document.getElementById('offc');
 if(s1)s1.onclick=()=>start();
 if(p1)p1.onclick=()=>{PAUSE=true;p1.textContent='بيقف...'};
 if(c1)c1.onclick=()=>b.remove();
}
async function start(){
 if(RUNNING)return;
 if(!window.ASSET||typeof ASSET.signed!=='function')return;
 RUNNING=true;PAUSE=false;
 const ks=keys();TOTAL=ks.length;
 const s0=stat();
 let done=s0.done>ks.length?0:s0.done,bytes=s0.bytes||0;
 ui();
 const t0=Date.now();
 for(let i=0;i<ks.length;i+=20){
 if(PAUSE)break;
 const chunk=ks.slice(i,i+20);
 let urls={};
 if(typeof OPEN_ACCESS!=='undefined'&&OPEN_ACCESS&&!lsget('code','')){urls={};chunk.forEach(k=>{urls[k]=k})}else{try{urls=await ASSET.signed(chunk)}catch(e){urls={}}}
 let got=0,ci=0;
 const worker=async()=>{
 while(ci<chunk.length&&!PAUSE){
 const k=chunk[ci++],u=urls[k];
 if(!u)continue;
 try{
 const r=await fetch(u,{cache:'no-store'});
 if(r.ok){const b=await r.blob();if(await putBlob(k,b)){got++;bytes+=b.size}}
 }catch(e){}
 }
 };
 await Promise.all([worker(),worker(),worker(),worker(),worker(),worker()]);
 if(!got&&!PAUSE){/* السيرفر ماردّش روابط: نوقف بدل ما نلف على 400 صورة بدون فايدة */
 const s=stat();s.total=ks.length;s.at=Date.now();setStat(s);RUNNING=false;ui();
 note('مش قادر أنزّل الصور دلوقتي. اتأكد من النت وادخل الكود تاني، وبعدين جرّب «نزّل الصور».');
 return;
 }
 done=Math.min(ks.length,done+got);
 const s=stat();s.done=done;s.total=ks.length;s.bytes=bytes;s.at=Date.now();setStat(s);
 ui();
 }
 RUNNING=false;
 const s=stat();s.done=done;s.total=ks.length;s.bytes=bytes;s.at=Date.now();setStat(s);
 ui();
 if(window.ASSET)ASSET.apply();
 if(document.getElementById('offcard'))offCard();
 const left=ks.length-done;
 if(!PAUSE&&left===0)setTimeout(()=>{const b=document.getElementById('offbar');if(b)b.remove()},2500);
 else if(left>0&&!PAUSE)note('نزّل '+AR(left)+' صورة لسه. جرّب «نزّل الصور» تاني وهيكمّل من غير ما يعيد اللي خلص.');
 return {done,total:ks.length,seconds:Math.round((Date.now()-t0)/1000)};
}
function note(t){try{const h=document.getElementById('offnote');if(h)h.textContent=t}catch(e){}}
async function autoStart(){
 const s=stat();
 if(s.total&&s.done>=s.total)return;
 if(!navigator.onLine)return;
 if(!window.ASSET||typeof ASSET.signed!=='function')return;
 if(!lsget('code','')&&!(typeof OPEN_ACCESS!=='undefined'&&OPEN_ACCESS))return;
 start();
}
async function clear(){
 try{const c=await caches.open(CACHE);const ks=await c.keys();for(const r of ks){if(r.url.indexOf(BASE)===0)await c.delete(r)}}catch(e){}
 MAP={};setStat({done:0,total:0,bytes:0,at:0});ui();if(window.ASSET)ASSET.apply();
 if(document.getElementById('offcard'))offCard();
 return true;
}
return {keys,has,url,loadBlob,hydrateUrls,start,autoStart,ui,stat,setStat,clear,mb,CACHE,BASE};
})();
