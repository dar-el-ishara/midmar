(function(){
const A=window.APP,esc=A.esc,R=A.routes;
// ------- المساعد المحلي (قواعد وقاعدة معرفة محلية، وليس ذكاء اصطناعي)
const ar=s=>String(s||"").toLowerCase().replace(/[ًٌٍَُِّْ]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
function findTest(q){const n=ar(q);let best=null,bl=0;A.allTests().forEach(t=>{[t.ar,t.en,t.pron||"",t.id].forEach(x=>{const k=ar(x).replace(/[«»()]/g,"");if(k.length>2&&n.includes(k)&&k.length>bl){best=t;bl=k.length}});
 const w=ar(t.en).replace(/\(.*\)/g,"").trim();if(w.length>3&&n.includes(w)&&w.length>bl){best=t;bl=w.length}});return best}
const CAPKEY=[["speed",["سرعه","عدو","تسارع","سبرينت"]],["agility",["رشاقه","تغيير الاتجاه","تغيير اتجاه"]],["jump",["قفز","وثب","قدره"]],["endurance",["تحمل","لياقه هوائيه","جري"]],["strength",["قوه","عضلات"]],["balance",["توازن","اتزان","مرونه","حركه"]]];
function answer(q){
 const n=ar(q);
 if(/(تشخيص|شخص|اصابه|إصابه|مرض|علاج|استبعد|استبعاد|اطرد|موهبه|يصلح ام لا|يستحق)/.test(n))return"لا أستطيع إصدار تشخيص طبي أو قرارا باستبعاد لاعب أو الحكم على موهبته. هذه قرارات للمدرب أو للمختص المؤهل بعد تقييم أشمل، وأي ألم أو حالة صحية تُحال لطبيب.";
 if(/(ملخص|تقرير|لخص)/.test(n)){const pl=A.db.players.find(p=>n.includes(ar(p.name))||n.includes(ar(p.code)));if(pl)return`<a class="btn" href="#/reports/player/${pl.id}">افتح تقرير ${esc(A.pname(pl))}</a> التقرير وصفي من بياناتك فقط.`;const tm=A.db.teams.find(t=>n.includes(ar(t.name)));if(tm){const s=A.teamSessions(tm.id).pop();return s?`<a class="btn" href="#/reports/team/${s.id}">تقرير آخر جلسة لفريق ${esc(tm.name)}</a>`:"مفيش جلسات لهذا الفريق."}return"اذكر اسم لاعب أو فريق مسجل في التطبيق، أو افتح شاشة التقارير."}
 if(/(معادله|احسب|حاسبه|حساب)/.test(n)){const m=[["سرعه","speed"],["تسارع","acc"],["قدره","power"],["تحسن","pct"],["انحراف","desc"],["تباين","desc"],["خطا","te"],["تحويل","conv"],["vo2","vo2"]].filter(x=>n.includes(x[0]));return m.length?m.map(x=>`<a class="chip" href="#/calc/${x[1]}">${esc(A.CALCS[x[1]].t)}</a>`).join(" ")+"<br>المعادلة والمثال المحلول داخل كل حاسبة.":`<a class="btn" href="#/calc">كل الحاسبات</a>`}
 if(/(بطاريه|بطاريات)/.test(n))return"القوالب: "+TEMPLATES.map(t=>esc(t.ar)).join("، ")+`. افتح <a href="#/battery">مصمم البطاريات</a> وعدّل حسب هدفك وإمكاناتك وفئتك. لا توجد بطارية واحدة تناسب الجميع.`;
 const t=findTest(q);
 if(t){let f=[];if(/(خطوات|طريقه|كيف|نفذ|تنفيذ)/.test(n))f.push("<b>خطوات التنفيذ:</b><ol class='steps'>"+t.steps.map(s=>`<li>${esc(s)}</li>`).join("")+"</ol>");if(/(ادوات|جهاز|معدات)/.test(n))f.push("<b>الأدوات:</b> "+esc(t.equipment));if(/(راحه)/.test(n))f.push("<b>الراحة:</b> "+esc(t.rest));if(/(خطا|اخطاء)/.test(n))f.push("<b>الأخطاء الشائعة:</b> "+t.errors.map(esc).join("، "));if(/(مرجع|مصدر)/.test(n))f.push("<b>المرجع:</b>"+A.refLi(t.refs));if(/(محاولات|عدد)/.test(n))f.push("<b>المحاولات:</b> "+esc(t.trials));if(!f.length)f.push(`<b>الهدف:</b> ${esc(t.goal)}<br><b>القدرة:</b> ${esc(t.capacity)}<br><b>وحدة القياس:</b> ${esc(t.unit)}`);return`<b>${esc(t.ar)}</b><br>`+f.join("<br>")+`<br><a class="chip" href="#/test/${t.id}">صفحة الاختبار الكاملة</a>`}
 if(/(اقترح|مناسب|اختبار|اختبارات|عايز|اريد)/.test(n)){for(const [c,ks] of CAPKEY){if(ks.some(k=>n.includes(ar(k)))){const ts=A.allTests().filter(x=>x.cat===c);return`اختبارات ${esc(CATS[c].ar)} في المكتبة: `+ts.map(x=>`<a class="chip" href="#/test/${x.id}">${esc(x.ar)}</a>`).join("")+(/(ناشئ|براعم|صغار|طفل|اطفال)/.test(n)?"<br>للأطفال والناشئين: راجع قسم الناشئين، واستخدم المقارنة الفردية وتجنب معايير البالغين.":"")+"<br>اختر حسب هدفك والأدوات المتاحة وعمر اللاعبين."}}}
 const ls=LEVELS.flatMap(l=>l.lessons).filter(x=>n.split(/\s+/).some(w=>w.length>3&&ar(x.ar+x.exp).includes(w))).slice(0,4);
 const g=GLOSSARY.filter(x=>n.includes(ar(x[1]))||n.includes(ar(x[0])));
 if(g.length||ls.length)return g.map(x=>`<b>${esc(x[1])}</b> (<span class="en">${esc(x[0])}</span>): ${esc(x[3])}`).join("<br>")+(ls.length?"<br>دروس ذات صلة: "+ls.map(x=>`<a class="chip" href="#/academy/${x.id}">${esc(x.ar)}</a>`).join(""):"");
 return"لم أفهم سؤالك من قاعدة المعرفة المحلية. جرّب: 'اشرح اختبار T'، 'اقترح اختبارات للسرعة'، 'ما هو الثبات'، 'معادلة السرعة'، 'ملخص لاعب ...'.";
}
R.assistant=()=>({title:"المساعد",html:`<h1>مساعد التقييم الرياضي (محلي)</h1><div class="note">هذا مساعد قائم على قواعد وقاعدة معرفة داخل التطبيق، يعمل بدون إنترنت. ليس ذكاءً اصطناعيا توليديا، ولا يقدم تشخيصا طبيا ولا قرارات استبعاد.</div><div class="card"><input id="aq" placeholder="اسأل: اشرح اختبار T / اقترح اختبارات للسرعة" onkeydown="if(event.key==='Enter')APP.ask()"><button class="btn" onclick="APP.ask()">اسأل</button><div>${["اشرح اختبار 505","اقترح اختبارات للسرعة","ما هو الثبات","معادلة السرعة","بطارية للناشئين"].map(x=>`<a class="chip" href="javascript:APP.ask('${x}')">${x}</a>`).join("")}</div><div id="aa" class="card" style="min-height:60px"></div></div>`});
A.ask=q=>{const el=document.getElementById("aq");q=q||el.value;if(el)el.value=q;document.getElementById("aa").innerHTML=answer(q)};
A.assistantAnswer=answer;
// ------- الإعدادات
R.settings=()=>{const s=A.db.settings;return{title:"الإعدادات",html:`<h1>الإعدادات</h1><div class="card"><label>المظهر</label><select onchange="APP.setTheme(this.value)"><option value="auto" ${s.theme==="auto"?"selected":""}>تلقائي</option><option value="light" ${s.theme==="light"?"selected":""}>فاتح</option><option value="dark" ${s.theme==="dark"?"selected":""}>ليلي</option></select>
<label style="font-weight:400;display:flex;gap:8px"><input style="width:auto;min-height:0" type="checkbox" ${s.anon?"checked":""} onchange="APP.setAnon(this.checked)"> إخفاء أسماء اللاعبين واستخدام الرموز فقط في العرض والتقارير</label></div>
<div class="card"><h3>قفل بالرقم السري</h3><div class="mut">قفل للواجهة لمنع الفتح العرضي. ليس تشفيرا للبيانات على الجهاز.</div><input id="pin" inputmode="numeric" maxlength="8" placeholder="رقم سري (4-8 أرقام)، اتركه فارغا لإلغاء القفل"><button class="btn" onclick="APP.setPin()">حفظ</button></div>
<div class="card"><h3>النسخ الاحتياطي</h3><button class="btn" onclick="APP.backup()">تصدير نسخة احتياطية (JSON)</button><label>استيراد نسخة</label><input type="file" accept=".json,application/json" onchange="APP.restore(this)"><button class="btn" onclick="APP.csvAll()">تصدير كل النتائج CSV</button></div>
<div class="card"><h3>الخطأ المعتاد اليدوي لكل اختبار</h3><div class="mut">اختياري: يُستخدم إذا لم تتوفر بيانات جلستين لحسابه. أدخله من اختبار إعادة أجريته.</div>${A.allTests().map(t=>`<div class="row"><span style="flex:2">${esc(t.ar)}</span><input style="flex:1" inputmode="decimal" value="${esc(A.db.te[t.id]||"")}" onchange="APP.setTe('${t.id}',this.value)"></div>`).join("")}</div>
<div class="card"><button class="btn bad" onclick="APP.wipe()">حذف كل البيانات</button></div>
<div class="card"><h3>تعريف التطبيق</h3><div class="mut">تظهر شاشة التعريف أول مرة عند فتح التطبيق.</div><button class="btn sec" onclick="APP.showIntro()">ما هذا التطبيق؟</button></div><div class="card"><h3>حالة التطبيق</h3><div class="mut">الإصدار 1.0 · البيانات محلية على جهازك ولا تُرسل لأي خادم.</div></div>`}};
A.setTheme=v=>{A.db.settings.theme=v;A.save();A.applyTheme()};
A.applyTheme=()=>{const t=A.db.settings.theme;document.documentElement.dataset.theme=t==="auto"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t};
A.setAnon=v=>{A.db.settings.anon=v;A.save()};
function h53(s){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(16)}
A.setPin=()=>{const v=document.getElementById("pin").value.trim();if(v&&!/^\d{4,8}$/.test(v)){A.toast("4-8 أرقام");return}A.db.settings.pin=v?h53("stap"+v):"";A.save();A.toast(v?"تم تفعيل القفل":"أُلغي القفل")};
A.setTe=(id,v)=>{const x=parseFloat(S.parseTrials(v).values[0]);if(isFinite(x))A.db.te[id]=x;else delete A.db.te[id];A.save()};
A.backup=()=>{if(A.db.players.length&&!A.confirmChildren())return;A.saveFile("sports-testing-backup-"+A.today()+".json","application/json",JSON.stringify(A.db))};
A.restore=inp=>{const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||d.v!==1||!Array.isArray(d.teams))throw 0;if(!confirm("سيستبدل هذا كل البيانات الحالية. متابعة؟"))return;A.db=Object.assign(A.blank(),d);A.save();A.toast("تمت الاستعادة");A.go("#/home");A.render()}catch(e){A.toast("ملف غير صالح")}};r.readAsText(f)};
A.csvAll=()=>{if(!A.confirmChildren())return;const rows=[["team","player_code","player","session","date","test","side","trials","best","unit","notes"]];Object.entries(A.db.results).forEach(([k,r])=>{const [sid,pid,tid,sd]=k.split("|"),s=A.db.sessions.find(x=>x.id===sid),p=A.player(pid),T=A.test(tid);if(!s||!p||!T)return;rows.push([(A.team(s.teamId)||{}).name,p.code,A.pname(p),s.name||"",s.date,T.ar,sd,r.t.join(" "),S.fmt(S.best(r.t,T.better),T.dec),T.unit,r.n||""])});A.saveFile("results-"+A.today()+".csv","text/csv",S.toCSV(rows))};
A.wipe=()=>{if(confirm("حذف كل البيانات نهائيا؟")&&confirm("تأكيد أخير: لا يمكن التراجع (تأكد من وجود نسخة احتياطية).")){A.db=A.blank();A.save();A.go("#/home");A.render()}};
// ------- الإقلاع
function lock(){if(!A.db.settings.pin)return;const d=document.createElement("div");d.className="lock";d.innerHTML='<h2>اختبارات وتقييم اللاعبين</h2><div>أدخل الرقم السري</div><input id="lp" type="password" inputmode="numeric" style="max-width:220px;text-align:center"><button class="btn" id="lb">فتح</button>';document.body.appendChild(d);const go=()=>{if(h53("stap"+document.getElementById("lp").value)===A.db.settings.pin)d.remove();else A.toast("رقم مش صحيح")};document.getElementById("lb").onclick=go;document.getElementById("lp").onkeydown=e=>{if(e.key==="Enter")go()}}
window.addEventListener("hashchange",A.render);
document.addEventListener("DOMContentLoaded",()=>{A.load();A.applyTheme();document.getElementById("btnBack").onclick=()=>window.__back();document.getElementById("btnHome").onclick=()=>A.go("#/home");A.render();lock();if(!A.introSeen())A.showIntro();if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{})});

// ------- تحويل الأرقام اللاتينية إلى عربية-هندية في العرض (طبقة العرض فقط)
const SKIPN={SCRIPT:1,STYLE:1,INPUT:1,TEXTAREA:1,SELECT:1,OPTION:1,CODE:1,PRE:1};
const ARD="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
const convNum=t=>String(t).replace(/(\d)\.(\d)/g,(m,a,b)=>a+"\u066B"+b).replace(/[0-9]/g,d=>ARD[+d]).replace(/%/g,"\u066A");
function arabize(node){
 if(node.nodeType===3){const pn=node.parentNode;if(!pn||SKIPN[pn.nodeName])return;
  if(pn.closest&&pn.closest(".en,[data-lat],.srclat,script,style,.ltrnum"))return;
  const v=node.nodeValue;let n=convNum(v);
  if(n!==v)n=n.replace(/(^|[^\u0660-\u0669\u066B])\u0660(?![\u0660-\u0669\u066B])/g,"$1صفر");
  if(n!==v){node.nodeValue=n;if(pn.dataset)pn.dataset.arDone="1";}
  wrapLtr(node);return}
 if(node.nodeType!==1)return;
 if(SKIPN[node.nodeName])return;
 if(node.matches&&node.matches(".en,[data-lat],.srclat"))return;
 if(node.dataset&&node.dataset.arDone==="1")return;
 for(let c=node.firstChild;c;c=c.nextSibling)arabize(c);
 if(node.dataset)node.dataset.arDone="1";
}
window.__arabize=arabize;

// أقل حجم خط لأي عقدة فيها رقم عربي-هندي: 18 بكسل
function bumpDigits(root){
 let n=0;
 root.querySelectorAll("*").forEach(e=>{
  if(e.dataset&&e.dataset.fsDone==="1")return;
  let has=false;
  for(const c of e.childNodes){if(c.nodeType===3&&/[\u0660-\u0669]/.test(c.nodeValue)){has=true;break}}
  if(!has)return;
  const fs=parseFloat(getComputedStyle(e).fontSize)||16;
  if(fs<18){e.style.fontSize="18px";if(e.dataset)e.dataset.fsBumped="1";n++}
  if(e.dataset)e.dataset.fsDone="1";
 });
 return n;
}
window.__bumpDigits=bumpDigits;

// أكواد وأرقام مركبة (4-3-3، 30-15، 2026-12-05، 5/10): تُعزل باتجاه لاتيني حتى لا تنقلب في RTL
const CMPLX=/[\u0660-\u0669]+(?:\s*[-\u2013\u2014\/]\s*[\u0660-\u0669]+)+/;
function wrapLtr(node){
 const t=node.nodeValue;if(!t||t.length>400)return;
 if(!CMPLX.test(t))return;
 const pn=node.parentNode;if(!pn)return;
 const re=new RegExp(CMPLX.source,"g");
 const frag=document.createDocumentFragment();let last=0,m;
 while((m=re.exec(t))){if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));
  const sp=document.createElement("span");sp.className="ltrnum";sp.dir="ltr";sp.textContent=m[0];frag.appendChild(sp);last=m.index+m[0].length}
 if(!frag.childNodes.length)return;
 if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
 pn.replaceChild(frag,node);if(pn.dataset)pn.dataset.arDone="1";
}

function startArabize(){
 const app=document.getElementById("app");if(!app)return;
 arabize(app);
 const ttl=document.getElementById("ttl");if(ttl)arabize(ttl);
 arabize(app);bumpDigits(app);
 let busy=false,again=false,ticks=0;
 function pass(ms){
   busy=true;ticks++;
   try{
     if(ms)ms.forEach(m=>{
       if(m.type==="characterData"){if(m.target)arabize(m.target)}
       else{m.addedNodes.forEach(n=>arabize(n))}
     });
     else arabize(app);
     bumpDigits(app);
   }finally{
     busy=false;
     if(again){again=false;setTimeout(()=>pass(null),0)}
   }
 }
 const mo=new MutationObserver(ms=>{
   if(busy){again=true;return}
   if(ticks>4000){mo.disconnect();console.warn("arabize: حارس الحلقة أوقف المراقب");return}
   pass(ms);
 });
 mo.observe(app,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",startArabize);else startArabize();

})();
