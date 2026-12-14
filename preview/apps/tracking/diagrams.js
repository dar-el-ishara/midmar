'use strict';
// SVG diagrams for lessons. All hand-drawn top-view course layouts; sizes not to scale.
function lessonDiagram(key){
  var raw=(window.DGMS&&DGMS[key])?DGMS[key]():'';
  if(!raw) return '';
  try{
    var doc=new DOMParser().parseFromString('<div>'+raw+'</div>','text/html');
    var root=doc.body.firstElementChild, notes=[];
    root.querySelectorAll('text').forEach(function(t){
      var txt=(t.textContent||'').trim();
      if(!/[0-9\u0660-\u0669]/.test(txt)) return;
      if(txt.length<=3&&/^[0-9\u0660-\u0669]+$/.test(txt)){try{t.style.setProperty('font-size','22px')}catch(e){}return}
      notes.push(txt); t.remove();
    });
    var line=notes.length?('<p class="dgmnotes">'+notes.map(function(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;');}).join(' · ')+'</p>'):'';
    return root.innerHTML+line;
  }catch(e){ return raw; }
}
window.DGMS=(function(){
const C='#1f2328',M='#8a7f6d',B='#e2d9c6';
const cone=(x,y)=>`<path d="M${x-5} ${y} L${x} ${y-9} L${x+5} ${y} Z" fill="${C}"/>`;
const line=(x1,y1,x2,y2,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${d?M:C}" stroke-width="1.5" ${d?'stroke-dasharray="4 3"':''}/>`;
const lbl=(x,y,t,cls)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${cls||''}">${t}</text>`;
const svg=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" class="dgm" role="img">${inner}</svg>`;

// Animated runner that moves smoothly along each course (SMIL, fully offline).
const RUNFIG='<g stroke="#e8e8e8" stroke-width="2" stroke-linecap="round" fill="none"><circle cx="0" cy="-11" r="3.2" fill="#f76b15" stroke="none"/><path d="M0 -8 L0 -2 M0 -6 L-5 -3 M0 -6 L5 -8 M0 -2 L-4 4 M0 -2 L5 3"/></g>';
// One-way run: fades out at the end so the loop restart is invisible.
const runOnce=(path,dur)=>`<g opacity="0"><animateMotion dur="${dur}s" begin="0.4s" repeatCount="indefinite" rotate="auto" path="${path}" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.03;0.82;0.9;1" dur="${dur}s" begin="0.4s" repeatCount="indefinite"/>${RUNFIG}</g>`;
// Shuttle run: path returns to its start, so the loop is seamless.
const runLoop=(path,dur)=>`<g><animateMotion dur="${dur}s" repeatCount="indefinite" rotate="auto" path="${path}" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1"/>${RUNFIG}</g>`;

return{
sprint:()=>svg(400,150,
 lbl(200,20,'مضمار مستقيم — نفس الخط لكل محاولة')+
 line(40,100,360,100)+
 cone(40,100)+cone(360,100)+runOnce('M40 100 L360 100',3)+
 lbl(40,120,'البداية')+lbl(360,120,'خط النهاية','dm')+
 lbl(200,85,'المسافة الرسمية للاختبار مقيسة بشريط لا بالخطوات','dm')+
 lbl(40,60,'وضع ثابت','dm')+`<text x="360" y="60" text-anchor="middle" class="dm">التوقيت يقف عند الصدر</text>`),
illinois:()=>svg(400,230,
 lbl(200,16,'مضمار إلينوي: طوله 10 أمتار، وعرضه 5 أمتار (المقاسات الرسمية)')+
 cone(200,40)+cone(60,60)+cone(340,60)+
 cone(200,80)+cone(200,120)+cone(200,160)+
 cone(60,200)+cone(340,200)+
 line(200,40,60,60,1)+line(60,60,200,80,1)+line(200,80,200,120,1)+line(200,120,200,160,1)+line(200,160,60,200,1)+line(60,200,340,200,1)+
 lbl(200,215,'يبدأ اللاعب نائماً على بطنه عند المخروط السفلي ثم يتبع المسار','dm')+lbl(330,30,'↑ البداية','dm')+runOnce('M200 44 L60 62 L200 82 L200 158 L62 198 L336 198',9)),
t505:()=>svg(400,180,
 lbl(200,18,'اختبار 505: اندفاع 10 أمتار، ثم دوران 180 درجة، ثم عودة 5 أمتار')+
 line(40,120,360,120)+
 cone(40,120)+cone(280,120)+cone(360,120)+
 lbl(40,140,'البداية')+lbl(280,140,'خط الدوران 15 مترًا')+lbl(360,140,'خط 10 أمتار')+
 lbl(160,105,'يندفع 10 أمتار ثم يعود','dm')+
 `<path d="M285 110 A 14 14 0 1 1 285 130" fill="none" stroke="${C}" stroke-width="1.5"/>`+
 lbl(320,90,'دوران 180 درجة على الخط','dm')+runLoop('M44 120 L276 120 L44 120',6)),
ttest:()=>svg(400,200,
 lbl(200,16,'اختبار T: جري أمامي 9٫14 متر، ثم جانبي 4٫57 متر لكل جهة، ثم رجوع خلفيًا')+
 cone(200,170)+cone(200,60)+cone(60,60)+cone(340,60)+
 line(200,170,200,60,1)+line(200,60,60,60,1)+line(200,60,340,60,1)+
 lbl(200,190,'البداية A')+lbl(200,50,'B')+lbl(60,50,'C')+lbl(340,50,'D')+
 lbl(280,120,'A→B أمامياً','dm')+lbl(130,80,'B→C جانباً','dm')+lbl(280,80,'C→D جانباً ثم D→B ثم B→A خلفياً','dm')+runLoop('M200 166 L200 64 L64 60 L336 60 L200 64 L200 166',10)),
yoyo:()=>svg(400,190,
 lbl(200,16,'يويو المتقطع: جري 20 مترًا ذهابًا وعودة بإيقاع صوتي، ثم تعافٍ نشط 10 ثوانٍ')+
 line(60,80,340,80)+line(60,140,340,140)+
 cone(60,80)+cone(340,80)+cone(60,140)+cone(340,140)+
 lbl(200,70,'مسار الجري 20 مترًا')+lbl(200,160,'مسار التعافي 5 أمتار (مشي أو هرولة)','dm')+
 lbl(60,60,'B','dm')+lbl(340,60,'A','dm')+lbl(60,175,'C','dm')+
 lbl(200,105,'A → B → A = شوط واحد، والإيقاع يتسارع تدريجياً','dm')+runLoop('M336 80 L64 80 L336 80 L336 138 L64 138 L336 80',9)),
beep:()=>svg(400,150,
 lbl(200,16,'اختبار البيب: مكوك 20 مترًا بين خطين مع صافرات تتسارع')+
 line(60,80,340,80)+cone(60,80)+cone(340,80)+
 lbl(60,105,'الخط 1')+lbl(340,105,'الخط 2')+
 lbl(200,65,'20 مترًا')+
 lbl(200,130,'تصل قبل الصافرة أو تُحتسب محاولة فاشلة؛ التوقف بعد فشلتين متتاليتين','dm')+runLoop('M64 80 L336 80 L64 80',4.5)),
broad:()=>svg(400,150,
 lbl(200,16,'القفز العريض من الثبات')+
 line(60,110,360,110)+
 `<rect x="60" y="60" width="60" height="50" fill="none" stroke="${B}"/>`+
 lbl(90,90,'قفز')+ lbl(90,130,'من الثبات','dm')+
 `<path d="M120 70 Q 230 20 330 75" fill="none" stroke="${C}" stroke-width="1.5" marker-end="url(#a)"/>`+
 lbl(330,95,'الهبوط بقدمين')+lbl(225,130,'تقاس المسافة من الخط لأقرب كعب','dm')+runOnce('M124 100 Q 230 30 326 84',2.2)),
vjump:()=>svg(400,190,
 lbl(200,16,'القفز العمودي: الفرق بين أقصى وصول واقفاً وأعلى لمسة قافزاً')+
 line(330,30,330,170)+
 lbl(345,60,'أعلى لمسة','dm')+lbl(345,120,'الوصول واقفاً','dm')+
 line(300,55,330,55,1)+line(300,115,330,115,1)+
 `<path d="M315 115 L 315 55" stroke="${C}" stroke-width="2" marker-end="url(#a)"/>`+
 lbl(260,90,'النتيجة','dm')+
 `<circle cx="200" cy="150" r="16" fill="none" stroke="${C}" stroke-width="1.5"/>`+lbl(200,185,'واقف جانباً للحائط','dm')+runLoop('M315 150 L315 78 L315 150',2.4)),
pushup:()=>svg(400,190,
 lbl(200,18,'تمرين الضغط: الجسم خط مستقيم، النزول بالصدر قرب الأرض ثم الصعود')+
 line(30,150,370,150)+
 lbl(200,170,'اليدان بعرض الكتفين، والجذع مشدود طوال الحركة','dm')+
 `<g><animateTransform attributeName="transform" type="rotate" values="0 320 145;-13 320 145;-13 320 145;0 320 145;0 320 145" keyTimes="0;0.35;0.5;0.85;1" dur="3.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1;0 0 1 1"/>`+
 '<line x1="320" y1="145" x2="130" y2="100" stroke="#e8e8e8" stroke-width="3" stroke-linecap="round"/>'+
 '<circle cx="118" cy="96" r="10" fill="#f76b15"/>'+
 '</g>'+
 '<line x1="155" y1="106" x2="155" y2="150" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 lbl(330,135,'محور أصابع القدمين','dm')),
plank:()=>svg(400,190,
 lbl(200,18,'البلانك: ثبات الجسم مستقيماً على الساعدين وأصابع القدمين')+
 line(30,150,370,150)+
 lbl(200,170,'لا يهبط الحوض ولا يرتفع؛ التنفس طبيعي طوال الزمن','dm')+
 `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 0" dur="2.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/>`+
 '<line x1="112" y1="112" x2="312" y2="112" stroke="#e8e8e8" stroke-width="3" stroke-linecap="round"/>'+
 '<circle cx="100" cy="106" r="10" fill="#f76b15"/>'+
 '<line x1="140" y1="114" x2="140" y2="150" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 '<line x1="312" y1="114" x2="318" y2="150" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 '</g>'+
 `<g><circle cx="355" cy="55" r="16" fill="none" stroke="#f76b15" stroke-width="2"/><line x1="355" y1="55" x2="355" y2="43" stroke="#f76b15" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 355 55" to="360 355 55" dur="12s" repeatCount="indefinite"/></line></g>`+
 lbl(355,90,'الزمن يتراكم','dm')),
balance:()=>svg(400,200,
 lbl(200,18,'اختبار التوازن على قدم واحدة: ثبات الوضعية أطول زمن ممكن')+
 line(120,170,280,170)+
 lbl(200,192,'العينان مفتوحتان، الذراعان بجانب الجسم أو على الحوض، لكل قدم محاولة','dm')+
 `<g><animateTransform attributeName="transform" type="rotate" values="-3 200 168;3 200 168;-3 200 168" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/>`+
 '<line x1="200" y1="168" x2="200" y2="120" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 '<path d="M200 120 L186 96 M200 120 L214 96 M200 120 L200 84" stroke="#e8e8e8" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
 '<path d="M200 120 L176 140" stroke="#8a7f6d" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
 '<circle cx="200" cy="72" r="9" fill="#f76b15"/>'+
 '</g>'+
 `<g><circle cx="340" cy="60" r="16" fill="none" stroke="#f76b15" stroke-width="2"/><line x1="340" y1="60" x2="340" y2="48" stroke="#f76b15" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 340 60" to="360 340 60" dur="10s" repeatCount="indefinite"/></line></g>`+
 lbl(340,95,'يسجَّل الزمن','dm')),
pitch:(zones)=>{const Z={gk:[200,315],cb1:[140,255],cb2:[260,255],lb:[60,230],rb:[340,230],dm:[200,195],cm1:[150,150],cm2:[250,150],am:[200,105],lw:[70,80],rw:[330,80],st:[200,55]};
 let dots='';for(const k in Z){const on=zones.includes(k);dots+=`<circle cx="${Z[k][0]}" cy="${Z[k][1]}" r="${on?11:6}" fill="${on?C:'none'}" stroke="${on?C:M}" stroke-width="1.5"/>`}
 return svg(400,345,`<rect x="30" y="15" width="340" height="315" rx="8" fill="none" stroke="${B}" stroke-width="2"/>`+
 line(30,172,370,172)+`<circle cx="200" cy="172" r="34" fill="none" stroke="${B}" stroke-width="2"/>`+
 `<rect x="120" y="15" width="160" height="55" fill="none" stroke="${B}" stroke-width="2"/><rect x="120" y="275" width="160" height="55" fill="none" stroke="${B}" stroke-width="2"/>`+dots+
 lbl(200,342,'المراكز المضيئة هي موضوع هذا الدرس (الشكل توضيحي لطريقة 4-2-3-1)','dm'))}
}})();

// Numbered step illustrations: one drawn panel per written step (dark/red/orange, Arabic only).
function stepGlyph(kind,x,y){
 var R='#c8102e',O='#f76b15',T='#e8e8e8';
 if(kind==='cone')return '<path d="M'+(x-9)+','+(y+8)+' L'+x+','+(y-10)+' L'+(x+9)+','+(y+8)+' Z" fill="'+O+'"/><rect x="'+(x-12)+'" y="'+(y+8)+'" width="24" height="3" rx="1.5" fill="'+O+'"/>';
 if(kind==='ball')return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="none" stroke="'+T+'" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="'+R+'"/>';
 if(kind==='watch')return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="none" stroke="'+O+'" stroke-width="2"/><path d="M'+x+','+y+' L'+x+','+(y-6)+' M'+x+','+y+' L'+(x+4)+','+y+'" stroke="'+O+'" stroke-width="2" stroke-linecap="round"/><rect x="'+(x-2)+'" y="'+(y-13)+'" width="4" height="4" fill="'+O+'"/>';
 if(kind==='whistle')return '<circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="'+R+'" stroke-width="2"/><path d="M'+(x+5)+','+(y-5)+' L'+(x+13)+','+(y-9)+' L'+(x+13)+','+(y-3)+' L'+(x+6)+','+y+'" stroke="'+R+'" stroke-width="2" fill="none"/>';
 if(kind==='run')return '<circle cx="'+x+'" cy="'+(y-10)+'" r="3.5" fill="'+T+'"/><path d="M'+x+','+(y-6)+' L'+(x-1)+','+(y+2)+' L'+(x-6)+','+(y+10)+' M'+(x-1)+','+(y+2)+' L'+(x+6)+','+(y+9)+' M'+x+','+(y-4)+' L'+(x-8)+','+y+' M'+x+','+(y-4)+' L'+(x+8)+','+(y-7)+'" stroke="'+T+'" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M'+(x+12)+','+(y+12)+' L'+(x+20)+','+(y+12)+'" stroke="'+R+'" stroke-width="2"/><path d="M'+(x+12)+','+(y+8)+' L'+(x+18)+','+(y+8)+'" stroke="'+R+'" stroke-width="2"/>';
 if(kind==='arrow')return '<path d="M'+(x-12)+','+y+' L'+(x+8)+','+y+' M'+(x+2)+','+(y-6)+' L'+(x+10)+','+y+' L'+(x+2)+','+(y+6)+'" stroke="'+O+'" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
 return '<circle cx="'+x+'" cy="'+(y-9)+'" r="3.5" fill="'+T+'"/><path d="M'+x+','+(y-5)+' L'+x+','+(y+5)+' M'+x+','+(y-2)+' L'+(x-7)+','+(y+2)+' M'+x+','+(y-2)+' L'+(x+7)+','+(y+2)+' M'+x+','+(y+5)+' L'+(x-5)+','+(y+13)+' M'+x+','+(y+5)+' L'+(x+5)+','+(y+13)+'" stroke="'+T+'" stroke-width="2" fill="none" stroke-linecap="round"/>';
}
function stepKindOf(txt){
 if(/مخروط|مخاريط|علامة/.test(txt))return 'cone';
 if(/كرة|بالكرة/.test(txt))return 'ball';
 if(/ساعة|وقت|ثانية|ثواني|دقيقة|توقيت/.test(txt))return 'watch';
 if(/صافرة|إشارة/.test(txt))return 'whistle';
 if(/جري|اركض|سبرينت|يركض|سرعة/.test(txt))return 'run';
 if(/اتجاه|غيّر|التفاف|استدارة|يمين|يسار/.test(txt))return 'arrow';
 return 'player';
}
function wrapAr(t,max){var words=t.split(/\s+/),lines=[],cur='';for(var i=0;i<words.length;i++){var w=words[i];if((cur+' '+w).trim().length>max&&cur){lines.push(cur.trim());cur=w}else cur=cur+' '+w;if(lines.length===3)break}if(cur&&lines.length<3)lines.push(cur.trim());if(lines.length===3&&words.join(' ').length>lines.join(' ').length)lines[2]=lines[2].replace(/…?$/,'')+'…';return lines}
window.stepIllustration=function(steps){
 if(!steps||!steps.length)return '';
 var cards=steps.map(function(st,i){
  var g=stepGlyph(stepKindOf(st),60,60);
  var n=(typeof ar==='function')?ar(i+1):String(i+1);
  return '<div class="stepcard"><div class="steph"><span class="stepn">'+n+'</span>'+
    '<svg class="stepg" viewBox="0 0 120 120" aria-hidden="true" focusable="false">'+g+'</svg></div>'+
    '<p>'+String(st).replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</p></div>';
 }).join('');
 return '<div class="stepcards">'+cards+'</div>';
};

// After all scripts load, wrap renderLessonBody to append numbered step illustrations after the written steps.
window.addEventListener('load',function(){
 if(typeof renderLessonBody!=='function'||renderLessonBody._stepsWrapped)return;
 var orig=renderLessonBody;
 var wrapped=function(l){
  var html=orig(l);
  if(l&&l.steps&&l.steps.length)html=html.replace(/<ol class="lsteps">[\s\S]*?<\/ol>/,function(m){return m+window.stepIllustration(l.steps)});
  return html;
 };
 wrapped._stepsWrapped=true;
 window.renderLessonBody=wrapped;
});

// ---- Technical lesson step diagrams (top view, numbered steps) ----
(function(){
const S='#1f2328', R='#c8102e', O='#d97706', L='#e2d9c6', BG='#fffaf0';
const AN=['0','1','2','3','4','5','6','7','8','9'];
const ar=n=>String(n).split('').map(c=>AN[+c]).join('');
const DEFS='<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="'+R+'"/></marker><marker id="ahd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="'+S+'"/></marker></defs>';
const svg=inner=>`<svg viewBox="0 0 320 184" class="dgm" role="img">${DEFS}${inner}</svg>`;
const box=(x,y,w,h,dash)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${L}" stroke-width="1.5"${dash?' stroke-dasharray="5 4"':''}/>`;
const atk=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${R}"/>`;
const def=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${S}"/>`;
const ball=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${S}"/>`;
const cone=(x,y)=>`<path d="M${x-4} ${y+3} L${x} ${y-4} L${x+4} ${y+3} Z" fill="${O}"/>`;
const arr=(d,c)=>`<path d="${d}" fill="none" stroke="${c||R}" stroke-width="2" stroke-linecap="round" marker-end="url(#${c===S?'ahd':'ah'})"/>`;
const step=(x,y,n)=>`<g><circle cx="${x}" cy="${y}" r="12" fill="${BG}" stroke="${S}" stroke-width="1.2"/><text x="${x}" y="${y+7}" text-anchor="middle" style="font-size:20px;fill:${S}">${ar(n)}</text></g>`;
const tx=(x,y,t,size)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size||12}px;fill:${S}">${t}</text>`;

const D={
 control:()=>svg(box(30,20,260,110)+
   atk(80,55)+ball(88,58)+arr('M95 60 q10 8 4 18',R)+
   atk(150,45)+ball(158,48)+arr('M165 50 q10 8 4 18',R)+
   atk(220,80)+ball(228,83)+arr('M235 85 q-8 10 -18 6',R)+
   atk(120,105)+ball(128,108)+arr('M135 110 q10 -6 8 -16',R)+
   tx(160,176,'مساحة 15 مترًا في 15 مترًا · كرة لكل لاعب · رأس مرفوع')+step(40,140,1)+step(56,140,2)+step(72,140,3)),

 firsttouch:()=>svg(box(25,25,270,100)+
   atk(150,75)+ball(150,88)+
   arr('M265 60 L175 72',S)+tx(255,52,'التمريرة')+
   box(45,55,34,34,true)+tx(62,105,'مربع الهدف')+
   arr('M140 80 L85 75',R)+step(150,120,1)+step(105,120,2)+step(62,120,3)),

 shortpass:()=>svg(box(25,25,270,100)+
   atk(70,45)+ball(78,48)+arr('M85 50 L145 70',R)+
   atk(155,75)+ball(163,78)+arr('M168 80 L225 60',R)+
   atk(230,52)+ball(238,55)+arr('M235 48 L80 40',S)+
   tx(160,176,'4 ضد 4 زائد 3 · ثلاث لمسات كحد أقصى')+step(60,140,1)+step(160,140,2)+step(250,140,3)),

 longpass:()=>svg(box(25,25,120,100)+box(175,25,120,100)+
   `<line x1="160" y1="25" x2="160" y2="125" stroke="${L}" stroke-width="1.5" stroke-dasharray="5 4"/>`+
   atk(60,70)+ball(68,73)+arr('M78 70 Q160 30 210 62',R)+
   atk(215,65)+ball(223,68)+arr('M225 72 L245 100',R)+
   tx(160,176,'تحويل اللعب إلى الجهة الفارغة')+step(60,140,1)+step(215,140,2)),

 passacc:()=>svg(box(25,30,270,95)+
   atk(60,78)+ball(68,81)+arr('M78 78 L215 78',R)+
   atk(225,78)+box(238,70,18,18,true)+tx(247,105,'مربع متر في متر')+
   tx(160,45,'12 متراً')+`<line x1="60" y1="55" x2="225" y2="55" stroke="${L}" stroke-width="1" stroke-dasharray="4 4"/>`+
   tx(160,176,'10 تمريرات متتالية تلمس المربع')+step(60,140,1)+step(225,140,2)),

 dribble:()=>svg(box(25,25,270,100)+
   `<line x1="60" y1="25" x2="60" y2="125" stroke="${L}" stroke-width="1.5"/>`+
   `<line x1="260" y1="25" x2="260" y2="125" stroke="${L}" stroke-width="1.5"/>`+
   atk(80,75)+ball(88,78)+arr('M92 80 Q130 50 165 72',R)+def(180,78)+
   arr('M175 70 Q205 55 240 70',R)+tx(160,176,'قناة 8 أمتار · استلام أثناء الحركة')+
   step(80,140,1)+step(180,140,2)+step(240,140,3)),

 mastery:()=>svg(box(25,25,270,100)+
   cone(80,40)+cone(120,105)+cone(165,40)+cone(210,105)+
   atk(50,75)+ball(58,78)+arr('M62 78 Q80 45 100 72 Q120 100 140 72 Q160 45 180 72 Q200 100 225 72',R)+
   tx(160,176,'تحكم قريب · باطن ثم خارجي ثم نعل')+step(50,140,1)+step(140,140,2)+step(225,140,3)),

 shootacc:()=>svg(`<rect x="110" y="14" width="100" height="16" fill="none" stroke="${S}" stroke-width="2"/>`+
   `<rect x="114" y="18" width="14" height="8" fill="${L}"/><rect x="192" y="18" width="14" height="8" fill="${L}"/>`+
   box(35,45,250,80)+atk(160,100)+ball(160,110)+
   arr('M150 96 L125 34',R)+arr('M170 96 L196 34',R)+
   tx(160,176,'4 مناطق في المرمى · 10 تسديدات')+step(160,140,1)+step(125,70,2)+step(196,70,3)),

 finish:()=>svg(`<rect x="110" y="14" width="100" height="16" fill="none" stroke="${S}" stroke-width="2"/>`+
   box(30,45,260,80)+atk(250,60)+ball(250,70)+arr('M245 72 Q200 95 165 88',R)+
   atk(150,90)+arr('M150 84 L145 40',R)+def(175,75)+
   tx(160,176,'عرضية مرتدة · إنهاء داخل 5 ثوانٍ')+step(250,140,1)+step(150,140,2)+step(145,140,3)),

 weakfoot:()=>svg(box(25,30,270,95)+
   atk(120,78)+ball(128,81)+arr('M135 76 L215 62',R)+arr('M132 86 L210 100',S)+
   tx(240,60,'القوية')+tx(238,106,'الضعيفة')+
   box(215,52,26,26,true)+box(210,92,26,26,true)+
   tx(160,176,'نصف كل تمرين بالقدم الضعيفة')+step(120,140,1)+step(228,140,2)),

 cross:()=>svg(`<rect x="110" y="14" width="100" height="16" fill="none" stroke="${S}" stroke-width="2"/>`+
   box(30,45,260,80)+atk(255,95)+ball(255,105)+arr('M250 100 Q200 60 150 45',R)+
   atk(120,52)+arr('M115 58 L135 40',R)+atk(175,95)+arr('M180 95 L170 50',R)+
   tx(160,176,'توقيت الجري قبل العرضية')+step(255,140,1)+step(175,140,2)),

 header:()=>svg(box(25,30,270,95)+
   atk(80,80)+ball(80,62)+arr('M80 58 Q120 22 160 55',S)+
   atk(170,72)+arr('M170 66 Q150 95 105 92',R)+
   tx(120,45,'رمي')+tx(160,110,'تخفيف إلى القدم')+
   tx(160,176,'2–3 دقائق فقط · الجبهة لا قمة الرأس')+step(80,140,1)+step(170,140,2)),

 attack1v1:()=>svg(`<rect x="110" y="14" width="100" height="16" fill="none" stroke="${S}" stroke-width="2"/>`+
   box(30,45,260,80)+atk(255,60)+ball(255,70)+arr('M250 70 Q200 78 170 80',R)+
   def(160,82)+arr('M158 74 Q130 60 120 44',R)+
   tx(160,176,'دخول للداخل · قرار واحد · إنهاء')+step(255,140,1)+step(160,140,2)+step(120,140,3)),

 defend:()=>svg(`<rect x="110" y="14" width="100" height="16" fill="none" stroke="${S}" stroke-width="2"/>`+
   box(30,45,260,80)+atk(200,70)+ball(200,60)+arr('M196 62 Q160 55 130 50',S)+
   def(175,78)+`<path d="M175 78 Q190 95 220 100" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"/>`+
   tx(150,120,'المسار المسموح: للخارج')+
   tx(160,176,'أغلق الداخل · لا تدخل قبل المساندة')+step(200,140,1)+step(175,140,2))
};
Object.assign(window.DGMS||{},D);
window.DGMS=Object.assign(window.DGMS||{},D);
})();
