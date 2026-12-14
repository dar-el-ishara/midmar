// دوال إحصائية وحسابية نقية (تُختبر في node وفي المتصفح)
(function(root){
 const S={};
 S.num=function(x){return typeof x==="number"&&isFinite(x)};
 S.mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:NaN;
 S.sd=a=>{if(a.length<2)return NaN;const m=S.mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)*(x-m),0)/(a.length-1))};
 S.cv=a=>{const m=S.mean(a);return a.length<2||m===0?NaN:S.sd(a)/m*100};
 S.median=a=>{if(!a.length)return NaN;const b=[...a].sort((x,y)=>x-y),n=b.length;return n%2?b[(n-1)/2]:(b[n/2-1]+b[n/2])/2};
 S.best=(a,better)=>a.length?(better==="lower"?Math.min(...a):Math.max(...a)):NaN;
 // تحويل نص إدخال إلى قائمة محاولات رقمية. يدعم الأرقام العربية والفاصلة العشرية.
 S.parseTrials=function(txt){
  if(txt==null)return [];
  let s=String(txt).replace(/[0-9]/g,d=>"0123456789".indexOf(d)).replace(/[0-9]/g,d=>"0123456789".indexOf(d)).replace(/./g,".");
  const toks=s.split(/[\s؛;|\/،]+/).filter(Boolean);
  const out=[],bad=[];
  toks.forEach(t=>{
   if(/^\d+,\d{1,3}$/.test(t))t=t.replace(",",".");
   t.split(",").filter(Boolean).forEach(u=>{
    if(/^\d+(\.\d+)?$/.test(u)){const v=parseFloat(u);if(isFinite(v))out.push(v);}else bad.push(u);
   });
  });
  return {values:out,bad};
 };
 S.pctChange=(a,b)=>a===0?NaN:(b-a)/Math.abs(a)*100;
 // اتجاه التحسن: better = "lower" أو "higher"
 S.direction=function(prev,curr,better){
  if(curr===prev)return "same";
  const up=curr>prev;
  return (better==="lower"?!up:up)?"improve":"decline";
 };
 // الخطأ المعتاد من الفروق المزدوجة بين جلستين: SD(diff)/sqrt2
 S.typicalError=function(pairs){ // pairs: [[a1,b1],...]
  const d=pairs.map(p=>p[1]-p[0]);
  if(d.length<3)return NaN;
  return S.sd(d)/Math.SQRT2;
 };
 S.swc=function(values){const s=S.sd(values);return isFinite(s)?0.2*s:NaN};
 // تصنيف تغيير: يعتمد على الخطأ المعتاد (te). إن لم يتوفر لا نحكم.
 S.classifyChange=function(prev,curr,better,te){
  const diff=curr-prev;
  const dir=S.direction(prev,curr,better);
  let verdict;
  if(!isFinite(te))verdict="unknown"; // لا يمكن الحكم
  else if(Math.abs(diff)<=te)verdict="within"; // داخل الخطأ
  else verdict=dir==="improve"?"real_improve":dir==="decline"?"real_decline":"within";
  return {diff,pct:S.pctChange(prev,curr),dir,verdict};
 };
 S.fmt=function(v,d){if(!isFinite(v))return "-";return Number(v).toFixed(d===undefined?2:d)};
 // حاسبات
 S.speed=(d,t)=>d/t; // m/s
 S.msToKmh=v=>v*3.6; S.kmhToMs=v=>v/3.6;
 S.accelFromRest=(d,t)=>2*d/(t*t);      // من السكون: a = 2d/t^2 (متوسط)
 S.accel=(v0,v1,t)=>(v1-v0)/t;
 S.jumpFromFlight=t=>9.81*t*t/8*100;    // cm (t بالثواني) h=g t^2/8
 S.sayersPeak=(hcm,mkg)=>60.7*hcm+45.3*mkg-2055; // W (تقدير Sayers 1999)
 S.force_velocity_power=(F,v)=>F*v;
 S.rsi=(h,ct)=>h/ct;
 S.symmetry=(a,b)=>{const lo=Math.min(a,b),hi=Math.max(a,b);return hi===0?NaN:lo/hi*100};
 S.ybalComposite=(a,pm,pl,leg)=>(a+pm+pl)/(3*leg)*100;
 S.cooperVO2=d=>(d-504.9)/44.73;
 S.yyir1VO2=d=>d*0.0084+36.4;
 S.yyir2VO2=d=>d*0.0136+45.3;
 S.legerVO2=(speedKmh,age)=>31.025+3.238*speedKmh-3.248*age+0.1536*speedKmh*age; // Léger 1988 (أعمار 8-19)
 S.cvTrials=a=>S.cv(a);
 S.convert={ms_kmh:v=>v*3.6,kmh_ms:v=>v/3.6,cm_in:v=>v/2.54,in_cm:v=>v*2.54,m_yd:v=>v/0.9144,yd_m:v=>v*0.9144,kg_lb:v=>v/0.45359237,lb_kg:v=>v*0.45359237,m_ft:v=>v/0.3048,ft_m:v=>v*0.3048};
 // CSV (مع حماية من حقن الصيغ في Excel)
 S.csvCell=function(v){let s=v==null?"":String(v);if(/^[=+\-@\t\r]/.test(s)&&!/^-?\d+(\.\d+)?$/.test(s))s="'"+s;if(/[",\n\r]/.test(s))s='"'+s.replace(/"/g,'""')+'"';return s};
 S.toCSV=rows=>"\ufeff"+rows.map(r=>r.map(S.csvCell).join(",")).join("\r\n");
 S.histogram=function(vals,bins){
  if(!vals.length)return[];const mn=Math.min(...vals),mx=Math.max(...vals);
  if(mn===mx)return[{lo:mn,hi:mx,n:vals.length}];
  const k=bins||Math.min(8,Math.max(3,Math.round(Math.sqrt(vals.length)))),w=(mx-mn)/k;
  const h=Array.from({length:k},(_,i)=>({lo:mn+i*w,hi:mn+(i+1)*w,n:0}));
  vals.forEach(v=>{let i=Math.floor((v-mn)/w);if(i>=k)i=k-1;h[i].n++});return h;
 };
 if(typeof module!=="undefined"&&module.exports)module.exports=S;else root.S=S;
})(typeof window!=="undefined"?window:globalThis);
