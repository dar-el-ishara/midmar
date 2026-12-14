// عرض دروس النسخة 3: 850 كلمة على الأقل، مراجع مربوطة بجمل، 3 أسئلة بإجابة مخفية، أخطاء شائعة، وعداد أرقام حقيقي على صفحة الأكاديمية.
(function(){
const A=window.APP,esc=A.esc,R=A.routes;
const V=window.V3||{};
const cit=t=>esc(String(t||"")).replace(/\[(\d+)\]/g,'<sup class="cit">[$1]</sup>');
const txt=L=>{let s=[L.intro||""];(L.secs||[]).forEach(c=>{s.push(c.h||"");s=s.concat(c.p||[],c.steps||[],c.bul||[])});(L.terms||[]).forEach(t=>s=s.concat(t));(L.mistakes||[]).forEach(m=>s=s.concat(m));(L.qa||[]).forEach(q=>s=s.concat(q));s.push(L.fb||"");return s.join(" ")};
const wc=s=>s.replace(/[^\u0600-\u06FF\w\s]/g," ").split(/\s+/).filter(x=>x.length>1).length;
const oldwc=x=>{let s=(x.exp||"")+" "+(x.ex||"")+" "+(x.fb||"")+" "+(x.intro||"");(x.secs||[]).forEach(c=>{s+=" "+(c.h||"")+" "+(c.p||[]).join(" ")+" "+(c.steps||[]).join(" ")+" "+(c.bul||[]).join(" ")});(x.terms||[]).forEach(t=>s+=" "+t.join(" "));return wc(s)};
A.v3wc=L=>wc(txt(L));
const uniqText=L=>{const seen=new Set(),out=[];txt(L).split(/[.!؟?\n]+/).map(x=>x.trim()).filter(x=>x.length>3).forEach(s=>{const n=s.replace(/[\u064B-\u0652]/g,"").replace(/\s+/g," ").trim();if(!seen.has(n)){seen.add(n);out.push(s)}});return out.join(" ")};
const uwc=L=>wc(uniqText(L));
A.uwcText=str=>{const seen=new Set(),out=[];String(str||"").split(/[.!؟?\n]+/).map(x=>x.trim()).filter(x=>x.length>3).forEach(x=>{const n=x.replace(/[\u064B-\u0652]/g,"").replace(/\s+/g," ").trim();if(!seen.has(n)){seen.add(n);out.push(x)}});return wc(out.join(" "))};

A.v3Body=L=>{
 let h='<p class="lead">'+cit(L.intro)+'</p>';
 if(L.fig)h+='<div class="fig">'+L.fig+'</div>';
 (L.secs||[]).forEach(c=>{h+='<h3>'+esc(c.h)+'</h3>';(c.p||[]).forEach(t=>h+='<p>'+cit(t)+'</p>');
  if(c.steps&&c.steps.length)h+='<ol class="steps">'+c.steps.map(s=>'<li>'+cit(s)+'</li>').join("")+'</ol>';
  if(c.bul&&c.bul.length)h+='<ul>'+c.bul.map(b=>'<li>'+cit(b)+'</li>').join("")+'</ul>';});
 h+='<h3>مصطلحات الدرس</h3><div class="tbl"><table><tr><th>العربي</th><th>المصطلح اللاتيني</th><th>المعنى</th></tr>'+(L.terms||[]).map(t=>'<tr><td>'+esc(t[0])+'</td><td class="en">'+esc(t[1])+'</td><td>'+esc(t[2])+'</td></tr>').join("")+'</table></div>';
 h+='<h3>أخطاء شائعة</h3>'+(L.mistakes||[]).map(m=>'<div class="warn"><b>'+esc(m[0])+'</b><br>لماذا يضر: '+esc(m[1])+'<br><b>التصحيح:</b> '+esc(m[2])+'</div>').join("");
 h+='<h3>أسئلة مراجعة (الإجابة مخفية)</h3>'+L.qa.map((q,i)=>'<details class="qa"><summary>'+(i+1)+'. '+esc(q[0])+'</summary><p>'+cit(q[1])+'</p></details>').join("");
 h+='<h3>التطبيق على كرة القدم</h3><p>'+cit(L.fb)+'</p>';
 h+='<h3>المراجع التي قرأتها</h3><ol class="srcs">'+L.src.map((k,i)=>{const s=(window.V3SRC||{})[k]||{t:k,u:""};return '<li><b>['+(i+1)+']</b> <div class="srcar">'+esc(s.ar||'')+'</div><div class="srclat en" dir="ltr">'+esc(s.t)+'</div>'+(s.u?'<a class="chip noprint" target="_blank" rel="noopener" href="'+esc(s.u)+'">ابحث في المصادر</a>':'')+'</li>'}).join("")+'</ol>';
 h+='<div class="note">كل رقم في هذا الدرس مأخوذ من ملخص المصدر المذكور بجانبه، وكل رأي شخصي مكتوب بجانبه «استنتاج مني». مفيش معايير ولا تصنيفات لفظية بلا مصدر.</div>';
 return h;
};
A.v3Stats=()=>{const rows=window.LEVELS.flatMap(l=>l.lessons).map(x=>{const v=V[x.id];const all=v?null:[x.intro||""].concat((x.secs||[]).map(c=>[c.h||"",(c.p||[]).join(" "),(c.steps||[]).join(" "),(c.bul||[]).join(" ")].join(" ")),(x.terms||[]).map(t=>t.join(" ")),x.q||"",(x.o||[]).join(" "),x.why||"").join(" ");const w=v?uwc(v):(x.secs?A.uwcText(all):oldwc(x));const refs=v?(v.src||[]).length:((x.src||[]).length);const qa=v?(v.qa||[]).length:0;const mk=v?(v.mistakes||[]).length:0;return{id:x.id,ar:x.ar,w:w,refs:refs,qa:qa,mk:mk,done:(w>=900)}});
 const n=rows.length;const ws=rows.map(r=>r.w);const min=Math.min.apply(null,ws);const avg=Math.round(ws.reduce((a,b)=>a+b,0)/n);const deep=rows.filter(r=>r.done).length;const anim=Object.keys(window.STEPART||{}).length;const tests=(window.TESTS||[]).length;return{n:n,deep:deep,min:min,avg:avg,anim:anim,tests:tests,rows:rows}};
const mrow=(v,l)=>'<div class="mstat"><b>'+v+'</b><span>'+l+'</span></div>';
const banner=()=>{const s=A.v3Stats();
 return '<div class="card lv" style="--c:#c2410c"><b>أرقام المحتوى (محسوبة من الدروس نفسها)</b><div class="mstats">'
 +mrow(s.deep+' من '+s.n,'دروس فوق 900 كلمة فريدة (بعد حذف الجمل المكررة)')
 +mrow(s.min+' كلمة','أقصر درس بالكلمات الفريدة')
 +mrow(s.avg+' كلمة','متوسط الكلمات الفريدة للدروس المعمّقة')
 +mrow(s.anim+' من '+s.tests,'اختبارات بشرح ورسم متحرك')
 +'</div></div>'};
const orig=R.academy;
R.academy=p=>{
 if(p[0]){const L=V[p[0]];
  if(L){const done=A.db.progress[p[0]];
   return{title:L.ar,html:'<div class="card lv" style="--c:#c2410c"><h1>'+esc(L.ar)+'</h1><div class="en mut">'+esc(L.en||"")+'</div><div class="mut">طول الدرس: '+uwc(L)+' كلمة فريدة · مراجع: '+(L.src||[]).length+' · أسئلة: '+(L.qa||[]).length+'</div>'+A.v3Body(L)+(done?'<div class="good">أكملت هذا الدرس</div>':'')+'</div>'};
  }}
 const r=orig(p);
 if(!p[0]&&r&&r.html){r.html=banner()+r.html}
 return r;
};
})();
