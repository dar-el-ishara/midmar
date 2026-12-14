// ===== رسومات خطوات التمارين (SVG مرسوم داخل التطبيق، بلا صور خارجية) =====
// ألوان: برتقالي للجسم، أحمر للمفاصل والأرقام. لا أخضر ولا نصوص إنجليزية.
function figSvg(p){
 const d=x=>x*Math.PI/180, hip=[p.hx||42,p.hy||58];
 const tl=p.tl||26,ll=p.ll||24,sl=p.sl||24,al=p.al||17,hl=p.hl||6.5;
 const T=d(p.t||0);
 const sh=[hip[0]+Math.sin(T)*tl, hip[1]-Math.cos(T)*tl];
 const hd=[sh[0]+Math.sin(T)*(hl+2), sh[1]-Math.cos(T)*(hl+2)];
 const kn=[hip[0]+Math.sin(d(p.a1||0))*ll, hip[1]+Math.cos(d(p.a1||0))*ll];
 const an=[kn[0]+Math.sin(d(p.a2||0))*sl, kn[1]+Math.cos(d(p.a2||0))*sl];
 const fa=d(p.fa!==undefined?p.fa:0), fl=p.fl||9;
 const toe=[an[0]+Math.cos(fa)*fl, an[1]+Math.sin(fa)*fl];
 const a3=d(p.a3!==undefined?p.a3:10), a4=d(p.a4!==undefined?p.a4:(p.a3||10));
 const el=[sh[0]+Math.sin(a3)*al, sh[1]+Math.cos(a3)*al];
 const ha=[el[0]+Math.sin(a4)*al, el[1]+Math.cos(a4)*al];
 return `<g fill="none" stroke="#f5a524" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
 <line x1="${hip[0]}" y1="${hip[1]}" x2="${sh[0]}" y2="${sh[1]}"/>
 <line x1="${hip[0]}" y1="${hip[1]}" x2="${kn[0]}" y2="${kn[1]}"/>
 <line x1="${kn[0]}" y1="${kn[1]}" x2="${an[0]}" y2="${an[1]}"/>
 <line x1="${an[0]}" y1="${an[1]}" x2="${toe[0]}" y2="${toe[1]}"/>
 <line x1="${sh[0]}" y1="${sh[1]}" x2="${el[0]}" y2="${el[1]}"/>
 <line x1="${el[0]}" y1="${el[1]}" x2="${ha[0]}" y2="${ha[1]}"/>
 <circle cx="${hd[0]}" cy="${hd[1]}" r="${hl}"/></g>
 <circle cx="${hip[0]}" cy="${hip[1]}" r="2.6" fill="#e5484d"/>
 <circle cx="${kn[0]}" cy="${kn[1]}" r="2.6" fill="#e5484d"/>`;}
const AR=['1','2','3','4','5'];
function seqSvg(items,gnd){
 gnd=(gnd===undefined)?96:gnd;
 const W=items.length*112;
 let s=`<svg viewBox="0 0 ${W} 126" width="100%" height="auto">`;
 s+=`<line x1="0" y1="${gnd}" x2="${W}" y2="${gnd}" stroke="#8fb3bb" stroke-width="1.5" opacity="0.6"/>`;
 items.forEach((it,i)=>{
  s+=`<g transform="translate(${i*112+12},0)">`;
  s+=`<text x="6" y="16" font-size="13" font-weight="700" fill="#e5484d">${AR[i]}</text>`;
  s+=figSvg(it.p);
  if(it.c)s+=`<text x="50" y="118" font-size="9" fill="#8fb3bb" text-anchor="middle">${it.c}</text>`;
  s+=`</g>`;
  if(i<items.length-1)s+=`<path d="M${i*112+96} 58 l10 0" stroke="#e5484d" stroke-width="2" marker-end="url(#ah)"/>`;
 });
 s+=`<defs><marker id="ah" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L5 3 L0 6 z" fill="#e5484d"/></marker></defs></svg>`;
 return s;}

const EXFIG={
 e1:{gnd:80,it:[{p:{hx:44,hy:72,t:-85,a1:125,a2:40,a3:-75},c:'استلقاء'},{p:{hx:44,hy:62,t:-70,a1:115,a2:50,a3:-75},c:'ارفع الحوض'},{p:{hx:44,hy:54,t:-64,a1:100,a2:58,a3:-75},c:'خط واحد'}]},
 e2:{gnd:84,it:[{p:{hx:44,hy:50,t:10,a1:2,a2:-88,a3:15},c:'ركوع'},{p:{hx:44,hy:50,t:40,a1:2,a2:-88,a3:65},c:'ميل بطيء'},{p:{hx:44,hy:50,t:68,a1:2,a2:-88,a3:92},c:'امسك نفسك'}]},
 e3:{gnd:96,it:[{p:{hx:42,hy:56,t:0,a1:0,a2:0,a3:10},c:'قف'},{p:{hx:42,hy:56,t:0,a1:0,a2:12,a3:30},c:'ارفع رجل'},{p:{hx:42,hy:56,t:0,a1:0,a2:12,a3:75},c:'ثبات 30ث'}]},
 e4:{gnd:96,it:[{p:{hx:42,hy:54,t:5,a1:0,a2:0,a3:80},c:'قف'},{p:{hx:42,hy:62,t:20,a1:40,a2:-15,a3:85},c:'انزل'},{p:{hx:42,hy:70,t:30,a1:70,a2:-30,a3:90},c:'ارجع'}]},
 e5:{gnd:96,it:[{p:{hx:42,hy:56,t:0,a1:0,a2:0,a3:8,fa:0},c:'قف'},{p:{hx:42,hy:52,t:0,a1:0,a2:0,a3:8,fa:45},c:'ارفع الكعب'},{p:{hx:42,hy:60,t:0,a1:0,a2:0,a3:8,fa:0},c:'انزل ببطء'}]},
 e4b:{gnd:100,it:[{p:{hx:44,hy:44,t:5,a1:5,a2:5,a3:60},c:'على الصندوق'},{p:{hx:44,hy:60,t:15,a1:30,a2:10,a3:60},c:'انزل ببطء'},{p:{hx:44,hy:72,t:20,a1:55,a2:-5,a3:60},c:'لمس خفيف'}]},
 e6:{gnd:96,it:[{p:{hx:42,hy:40,t:10,a1:20,a2:20,a3:60},c:'قفزة'},{p:{hx:42,hy:58,t:20,a1:45,a2:5,a3:70},c:'هبوط'},{p:{hx:42,hy:66,t:25,a1:60,a2:-10,a3:75},c:'ثبات'}]},
 e7:{gnd:92,it:[{p:{hx:46,hy:64,t:-78,a1:82,a2:80,a3:2,a4:92},c:'مرفقين'},{p:{hx:46,hy:62,t:-80,a1:84,a2:82,a3:2,a4:92},c:'خط واحد'},{p:{hx:46,hy:62,t:-80,a1:84,a2:82,a3:2,a4:92},c:'تنفس'}]},
 e8:{gnd:96,it:[{p:{hx:36,hy:58,t:10,a1:15,a2:-5,a3:20},c:'شريط'},{p:{hx:42,hy:64,t:10,a1:30,a2:-10,a3:25},c:'خطوة'},{p:{hx:50,hy:64,t:10,a1:30,a2:-10,a3:25},c:'خطوة تانية'}]},
 e9:{gnd:80,it:[{p:{hx:44,hy:72,t:-85,a1:150,a2:160,a3:-70},c:'منشفة'},{p:{hx:44,hy:72,t:-85,a1:158,a2:165,a3:-70},c:'ارفع'},{p:{hx:44,hy:72,t:-85,a1:165,a2:170,a3:-70},c:'25 ثانية'}]},
 e10:{gnd:96,it:[{p:{hx:42,hy:56,t:0,a1:0,a2:0,a3:10,fa:45},c:'أطراف'},{p:{hx:42,hy:54,t:0,a1:0,a2:0,a3:10,fa:50},c:'امشي'},{p:{hx:42,hy:58,t:0,a1:0,a2:0,a3:10,fa:-30},c:'كعبين'}]},
 e11:{gnd:96,it:[{p:{hx:42,hy:54,t:5,a1:0,a2:0,a3:10},c:'قف'},{p:{hx:46,hy:62,t:10,a1:45,a2:20,a3:30},c:'خطوة'},{p:{hx:46,hy:70,t:12,a1:60,a2:40,a3:40},c:'انزل'}]},
 e12:{gnd:96,it:[{p:{hx:36,hy:56,t:5,a1:10,a2:5,a3:30},c:'قف'},{p:{hx:42,hy:44,t:5,a1:10,a2:5,a3:40},c:'قفز'},{p:{hx:52,hy:62,t:8,a1:25,a2:-5,a3:45},c:'هبوط'}]},
 e13:{gnd:96,it:[{p:{hx:38,hy:56,t:15,a1:20,a2:5,a3:60},c:'جري'},{p:{hx:44,hy:58,t:18,a1:35,a2:-10,a3:80},c:'تباطؤ'},{p:{hx:54,hy:58,t:12,a1:10,a2:20,a3:70},c:'لف'}]},
 e14:{gnd:96,it:[{p:{hx:44,hy:56,t:10,a1:10,a2:10,a3:80},c:'حائط'},{p:{hx:44,hy:56,t:12,a1:25,a2:10,a3:85},c:'قدّم الحوض'},{p:{hx:44,hy:58,t:12,a1:30,a2:10,a3:85},c:'25ث'}]},
 e15:{gnd:80,it:[{p:{hx:44,hy:72,t:-85,a1:125,a2:40,a3:-75},c:'استلقاء'},{p:{hx:44,hy:60,t:-66,a1:110,a2:52,a3:-75},c:'ارفع'},{p:{hx:44,hy:52,t:-60,a1:96,a2:60,a3:-75},c:'حوض أفقي'}]},
 e16:{gnd:92,it:[{p:{hx:46,hy:58,t:-90,a1:0,a2:0,a3:0,a4:0,ll:18,sl:16},c:'أربع'},{p:{hx:46,hy:58,t:-90,a1:88,a2:88,a3:0,a4:0,ll:18,sl:16},c:'مدّ الرجل للخلف'},{p:{hx:46,hy:58,t:-90,a1:0,a2:0,a3:0,a4:0,ll:18,sl:16},c:'ارجع'}]},
 e17:{gnd:96,it:[{p:{hx:42,hy:54,t:0,a1:0,a2:0,a3:0,a4:80},c:'مرفق 90'},{p:{hx:42,hy:54,t:0,a1:0,a2:0,a3:0,a4:110},c:'لخارج'},{p:{hx:42,hy:54,t:0,a1:0,a2:0,a3:0,a4:80},c:'ببطء'}]},
 e18:{gnd:96,it:[{p:{hx:40,hy:56,t:10,a1:15,a2:5,a3:40},c:'جري خفيف'},{p:{hx:44,hy:56,t:12,a1:40,a2:-10,a3:70},c:'رفع ركبة'},{p:{hx:48,hy:58,t:12,a1:20,a2:10,a3:60},c:'خطوة جانبية'}]}
};
