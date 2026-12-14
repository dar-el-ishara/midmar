// ===== شاشة التعريف: كل نصها هنا. عدّل هذا الثابت فقط. =====
window.APP_INTRO={
 key:"stap_intro_v1",
 brand:"Testing Assessment Pro",
 title:"اختبارات وتقييم الأداء الرياضي",
 p:"شرح عملي للاختبارات: ما الذي تقيسه، وكيف تنفذها، وكيف تقرأ نتيجتها.",
 points:[
  "مكتبة اختبارات مقيسة: لكل اختبار ما يقيسه وخطوات تنفيذه وأدواته وحدوده.",
  "تسجيل نتائج اللاعبين وحساب الخطأ المعتاد وأصغر تغير مهم لكل لاعب على حدة.",
  "دروس في القياس والثبات والتفسير، ومصادر كل رقم مذكورة في آخر الدرس."
 ],
 btn:"ابدأ",
 again:"ما هذا التطبيق؟"
};
// النواة: قاعدة البيانات المحلية، أدوات واجهة، الراوتر، الرسوم
(function(){
const KEY="stap_db_v1";
const A=window.APP={};
A.esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const esc=A.esc;
// ---------- شاشة التعريف (تظهر أول مرة، وتُفتح من الإعدادات)
A.introSeen=function(){try{return localStorage.getItem(window.APP_INTRO.key)==="1"}catch(e){return false}};
A.showIntro=function(){
 const I=window.APP_INTRO,old=document.getElementById("intro");if(old)old.remove();
 const d=document.createElement("div");d.id="intro";d.className="intro";
 d.innerHTML='<div class="introbox"><div class="introbrand en" dir="ltr">'+esc(I.brand)+'</div><h1 class="introt">'+esc(I.title)+'</h1><p class="introp">'+esc(I.p)+'</p><ul class="intropts">'+I.points.map(x=>"<li>"+esc(x)+"</li>").join("")+'</ul><button class="btn introb" id="introStart">'+esc(I.btn)+'</button></div>';
 document.body.appendChild(d);
 document.getElementById("introStart").onclick=function(){try{localStorage.setItem(I.key,"1")}catch(e){}d.remove();A.go("#/home")};
};
A.uid=p=>p+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
A.blank=()=>({v:1,settings:{theme:"auto",pin:"",anon:false},teams:[],players:[],batteries:[],sessions:[],results:{},custom:[],te:{},progress:{},check:{}});
A.load=function(){try{const r=localStorage.getItem(KEY);A.db=r?Object.assign(A.blank(),JSON.parse(r)):A.blank()}catch(e){A.db=A.blank()}};
A.save=function(){try{localStorage.setItem(KEY,JSON.stringify(A.db))}catch(e){A.toast("تعذر الحفظ: التخزين ممتلئ أو مش متاح")}};
A.toast=function(m){const t=document.getElementById("toast");if(!t)return;t.textContent=m;t.className="on";clearTimeout(A._t);A._t=setTimeout(()=>t.className="",2200)};
A.allTests=()=>window.TESTS.concat(A.db.custom.map(c=>Object.assign({cat:c.cat||"speed",steps:[],errors:[],stop:[],limits:["اختبار مخصص أضافه المستخدم؛ المصدر والبروتوكول مسؤوليته."],refs:[],dec:2},c)));
A.test=id=>A.allTests().find(t=>t.id===id);
A.team=id=>A.db.teams.find(t=>t.id===id);
A.player=id=>A.db.players.find(p=>p.id===id);
A.pname=p=>A.db.settings.anon?(p.code||"لاعب"):(p.name||p.code||"-");
A.age=(dob,at)=>{if(!dob)return null;const d=new Date(dob),n=at?new Date(at):new Date();if(isNaN(d))return null;let a=n.getFullYear()-d.getFullYear();const m=n.getMonth()-d.getMonth();if(m<0||(m===0&&n.getDate()<d.getDate()))a--;return a};
A.today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
A.nowT=()=>{const d=new Date();return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
// ---------- النتائج
const rk=(s,p,t,side)=>s+"|"+p+"|"+t+"|"+(side||"");
A.rk=rk;
A.getRes=(s,p,t,side)=>A.db.results[rk(s,p,t,side)];
A.setRes=function(s,p,t,side,trials,note){
 const k=rk(s,p,t,side);
 if(!trials.length&&!note){delete A.db.results[k];}
 else A.db.results[k]={t:trials,n:note||"",ts:new Date().toISOString()};
 A.save();
};
// قيمة اللاعب في اختبار/جلسة: الأفضل (حسب الاتجاه). للاختبارات ذات الجانبين: لكل جانب على حدة.
A.val=function(s,p,t,side){const r=A.getRes(s,p,t,side);if(!r||!r.t.length)return NaN;const T=A.test(t);return S.best(r.t,T.better)};
A.sessionValues=function(sid,tid,side){const s=A.db.sessions.find(x=>x.id===sid);if(!s)return[];return A.db.players.filter(p=>p.teamId===s.teamId).map(p=>({p,v:A.val(sid,p.id,tid,side)})).filter(x=>isFinite(x.v))};
A.teamSessions=tid=>A.db.sessions.filter(s=>s.teamId===tid).sort((a,b)=>(a.date+(a.time||"")).localeCompare(b.date+(b.time||"")));
A.sides=t=>t.sides?["L","R"]:[""];
A.sideLbl=s=>s==="L"?"اليسار":s==="R"?"اليمين":"";
// الخطأ المعتاد: من بيانات الفريق (جلستان تحتويان اختبارا واحدا للاعبين نفسهم) أو إدخال يدوي
A.typicalErr=function(teamId,tid,side){
 const man=A.db.te[tid];
 const ss=A.teamSessions(teamId).filter(s=>s.tests.includes(tid));
 if(ss.length>=2){
  const a=ss[ss.length-2],b=ss[ss.length-1];
  const pairs=A.db.players.filter(p=>p.teamId===teamId).map(p=>[A.val(a.id,p.id,tid,side),A.val(b.id,p.id,tid,side)]).filter(x=>isFinite(x[0])&&isFinite(x[1]));
  const te=S.typicalError(pairs);
  if(isFinite(te))return{te,src:"محسوب من فروق "+pairs.length+" لاعبين بين جلستين ("+a.date+" و"+b.date+")",n:pairs.length};
 }
 if(isFinite(parseFloat(man)))return{te:parseFloat(man),src:"قيمة أدخلتها يدويا من اختبار إعادة سابق",n:0};
 return{te:NaN,src:"مفيش بيانات خطأ قياس (يلزم ≥3 لاعبين في جلستين أو إدخال يدوي)",n:0};
};
A.verdictHtml=function(c,T,te){
 const unit=T.unit,d=T.dec;
 const sign=c.diff>0?"+":"";
 const raw=`<span class="en">${sign}${S.fmt(c.diff,d)} ${esc(unit)}</span>`;
 const dirTxt=c.dir==="same"?"بدون تغير":(c.dir==="improve"?"اتجاه التحسن":"اتجاه التراجع");
 let v;
 if(c.verdict==="unknown")v=`<span class="neu">تغير خام (${dirTxt})، لا يمكن الحكم لعدم توفر خطأ قياس</span>`;
 else if(c.verdict==="within")v=`<span class="neu">داخل نطاق الخطأ المعتاد (${S.fmt(te,d)})، لا يُعد تحسنا أو تراجعا مؤكدا</span>`;
 else if(c.verdict==="real_improve")v=`<span class="good">تحسن أكبر من الخطأ المعتاد</span>`;
 else v=`<span class="badc">تراجع أكبر من الخطأ المعتاد</span>`;
 return raw+" "+v;
};
// ---------- رسوم SVG
A.lineChart=function(pts,opt){ // pts [{x:label,y:number}]
 opt=opt||{};const W=320,H=160,pl=38,pr=10,pt=12,pb=28;
 const ys=pts.map(p=>p.y).filter(isFinite);if(!ys.length)return '<div class="mut">مفيش بيانات كافية للرسم.</div>';
 let mn=Math.min(...ys),mx=Math.max(...ys);if(mn===mx){mn-=1;mx+=1}const pad=(mx-mn)*.15;mn-=pad;mx+=pad;
 const X=i=>pts.length===1?W/2:pl+i*(W-pl-pr)/(pts.length-1),Y=y=>pt+(H-pt-pb)*(1-(y-mn)/(mx-mn));
 let g='';for(let i=0;i<4;i++){const v=mn+(mx-mn)*i/3,y=Y(v);g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="#8884" /><text x="${pl-4}" y="${y+4}" font-size="9" text-anchor="end" fill="currentColor">${S.fmt(v,opt.dec===undefined?2:opt.dec)}</text>`}
 const pp=pts.map((p,i)=>isFinite(p.y)?`${X(i)},${Y(p.y)}`:null).filter(Boolean);
 const lab=pts.map((p,i)=>`<text x="${X(i)}" y="${H-8}" font-size="8" text-anchor="middle" fill="currentColor">${esc(p.x)}</text>`).join("");
 const dots=pts.map((p,i)=>isFinite(p.y)?`<circle cx="${X(i)}" cy="${Y(p.y)}" r="4" fill="#c8102e"/><text x="${X(i)}" y="${Y(p.y)-7}" font-size="9" text-anchor="middle" fill="currentColor">${S.fmt(p.y,opt.dec===undefined?2:opt.dec)}</text>`:"").join("");
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(opt.label||"رسم بياني")}" style="direction:ltr">${g}<polyline points="${pp.join(" ")}" fill="none" stroke="#c8102e" stroke-width="2"/>${dots}${lab}</svg>`;
};
A.barChart=function(items,opt){ // [{l,v}]
 opt=opt||{};if(!items.length)return"";const W=320,rowH=24,H=items.length*rowH+8,lw=90;
 const mx=Math.max(...items.map(i=>i.v))||1;
 const b=items.map((it,i)=>{const w=(W-lw-50)*it.v/mx;return `<text x="${lw-4}" y="${i*rowH+17}" font-size="10" text-anchor="end" fill="currentColor">${esc(it.l)}</text><rect x="${lw}" y="${i*rowH+5}" width="${Math.max(2,w)}" height="16" rx="3" fill="${it.c||"#d97706"}"/><text x="${lw+w+4}" y="${i*rowH+17}" font-size="10" fill="currentColor">${S.fmt(it.v,opt.dec===undefined?2:opt.dec)}</text>`}).join("");
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="direction:ltr" role="img" aria-label="${esc(opt.label||"أعمدة")}">${b}</svg>`;
};
A.histChart=function(vals,dec){
 const h=S.histogram(vals);if(!h.length)return"";const W=320,H=120,mx=Math.max(...h.map(x=>x.n)),bw=(W-20)/h.length;
 return `<svg viewBox="0 0 ${W} ${H+22}" width="100%" style="direction:ltr" role="img" aria-label="توزيع النتائج">`+h.map((b,i)=>{const bh=(H-14)*b.n/mx;return `<rect x="${10+i*bw+2}" y="${H-bh}" width="${bw-4}" height="${bh}" fill="#c8102e"/><text x="${10+i*bw+bw/2}" y="${H-bh-3}" font-size="9" text-anchor="middle" fill="currentColor">${b.n}</text><text x="${10+i*bw+bw/2}" y="${H+12}" font-size="8" text-anchor="middle" fill="currentColor">${S.fmt(b.lo,dec)}</text>`}).join("")+`</svg>`;
};
// ---------- مصدر الملفات: تصدير/حفظ
A.saveFile=function(name,mime,text){
 if(window.Android&&Android.saveFile){try{Android.saveFile(name,mime,text);return}catch(e){}}
 const blob=new Blob([text],{type:mime}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);A.toast("تم تجهيز الملف: "+name);
};
A.printPage=function(title){if(window.Android&&Android.printPage){try{Android.printPage(title||"report");return}catch(e){}}window.print()};
A.confirmChildren=function(){
 const consent=A.db.players.filter(p=>!p.consent).length;
 return confirm("تنبيه خصوصية: التقرير/الملف يتضمن بيانات لاعبين"+(A.db.players.length&&consent?" (بعضهم دون تسجيل موافقة ولي الأمر)":"")+". هل لديك الصلاحية المناسبة لمشاركته؟ يمكنك في الإعدادات تفعيل 'إخفاء الأسماء' واستخدام الرموز فقط.");
};
// ---------- الراوتر
A.routes={};
A.go=h=>{location.hash=h};
A.render=function(){
 const h=(location.hash||"#/home").slice(2),parts=h.split("/").map(decodeURIComponent),r=A.routes[parts[0]]||A.routes.home;
 const app=document.getElementById("app");
 try{const o=r(parts.slice(1));app.innerHTML=o.html;document.getElementById("ttl").textContent=o.title||"اختبارات وتقييم اللاعبين";if(o.after)o.after(app);}catch(e){app.innerHTML='<div class="card warn">حدث خطأ في عرض الشاشة: '+esc(e.message)+'</div>';console.error(e)}
 window.scrollTo(0,0);
};
window.__back=function(){const h=location.hash||"#/home";if(h==="#/home"||h==="#/"||h==="")return false;history.back();return true};
// عنصر نموذج: حفظ كل الحقول بالاسم
A.formData=root=>{const o={};root.querySelectorAll("[name]").forEach(e=>{o[e.name]=e.type==="checkbox"?e.checked:e.value});return o};
})();
