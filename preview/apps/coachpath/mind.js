/* خرائط ذهنية تتولد من محتوى الدرس نفسه — SVG داخل الصفحة */
(function(){
 const AR=n=>String(n).replace(/\d/g,d=>'0123456789'[d]);
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function wrap(t,max){t=String(t||'').replace(/\s+/g,' ').trim();const w=t.split(' ');const out=[];let ln='';
  for(const x of w){if((ln+' '+x).trim().length<=max)ln=(ln+' '+x).trim();else{if(ln)out.push(ln);ln=x}}
  if(ln)out.push(ln);return out}
 function cut(t,n){t=String(t||'').replace(/\s+/g,' ').trim();if(t.length<=n)return t;const p=t.slice(0,n);const k=p.lastIndexOf(' ');return (k>n*0.6?p.slice(0,k):p)+'…'}
 function svg(les,subjTitle){
  const B=[];
  if(les.intro)B.push(['الفكرة',les.intro]);
  if(les.terms&&les.terms.length)B.push(['مصطلحات',les.terms.slice(0,3).map(t=>String(t[0]).replace(/[·،\s]+$/,'').trim()).join('، ')]);
  if(les.field&&les.field.length)B.push(['في الملعب',les.field[0]]);
  if(les.goals&&les.goals.length)B.push(['الهدف',les.goals[0]]);
  if(les.mistakes&&les.mistakes.length)B.push(['تجنّب',les.mistakes[0]]);
  if(les.sum)B.push(['الخلاصة',les.sum]);
  const cols=2, CW=168, GAPX=8, GAPY=8, PAD=8, W=352;
  const colX=[PAD, PAD+CW+GAPX];
  const rows=Math.ceil(B.length/cols);
  const heights=B.map(b=>{const lines=wrap(b[1],16);return Math.max(56,34+lines.length*15)});
  const rowH=[];for(let r=0;r<rows;r++){rowH[r]=Math.max(heights[r*cols]||0,heights[r*cols+1]||0)}
  const hubL=wrap(les.ar||'',30).slice(0,2);
  const hubH=hubL.length>1?78:58, hubY=PAD;
  let y=hubY+hubH+22; const pos=[];
  for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){const i=r*cols+c;if(i>=B.length)continue;pos[i]={x:colX[c],y:y,h:rowH[r]}}y+=rowH[r]+GAPY}
  const H=y+PAD-4;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="خريطة ذهنية للدرس" style="display:block;max-width:100%;height:auto">`;
  s+=`<defs><style>.mh{font:800 15px Cairo,sans-serif;fill:#fff}.mb{font:700 12.5px Cairo,sans-serif;fill:#1f2328}.mt{font:800 12.5px Cairo,sans-serif;fill:#c8102e}.mc{fill:none;stroke:#c8102e;stroke-width:1.6;opacity:.55}</style></defs>`;
  s+=`<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="#0D0F12"/>`;
  s+=`<rect x="${PAD}" y="${hubY}" width="${W-2*PAD}" height="${hubH}" rx="14" fill="#1f2328"/>`;
  hubL.forEach((ln,k)=>{s+=`<text class="mh" style="font-family:Cairo,sans-serif!important;font-weight:800!important;font-size:15px!important" x="${W/2}" y="${hubY+24+k*19}" text-anchor="middle" direction="rtl">${esc(ln)}</text>`});
  s+=`<text x="${W/2}" y="${hubY+(hubL.length>1?66:44)}" text-anchor="middle" direction="rtl" style="font-family:Cairo,sans-serif!important;font-weight:700!important;font-size:11.5px!important;fill:#1B1F24">${esc(subjTitle||'')}</text>`;
  const hy=hubY+hubH;
  B.forEach((b,i)=>{
   const p=pos[i];if(!p)return;
   const cx=p.x+CW/2;
   s+=`<path class="mc" d="M ${W/2} ${hy} L ${W/2} ${p.y-9} L ${cx} ${p.y-9} L ${cx} ${p.y}" stroke-linejoin="round"/>`;
   s+=`<rect x="${p.x}" y="${p.y}" width="${CW}" height="${p.h}" rx="12" fill="#1B1F24" stroke="#30343A"/>`;
   s+=`<rect x="${p.x+CW-4}" y="${p.y+8}" width="4" height="${p.h-16}" rx="2" fill="#F87171"/>`;
   s+=`<text class="mt" style="font-family:Cairo,sans-serif!important;font-weight:800!important;font-size:12.5px!important" x="${p.x+CW-14}" y="${p.y+19}" text-anchor="start" direction="rtl">${esc(b[0])}</text>`;
   wrap(b[1],16).forEach((ln,k)=>{s+=`<text class="mb" style="font-family:Cairo,sans-serif!important;font-weight:700!important;font-size:11.5px!important" x="${p.x+CW-14}" y="${p.y+36+k*15}" text-anchor="start" direction="rtl">${esc(ln)}</text>`});
  });
  s+='</svg>';
  return s;
 }
 function card(les,subjTitle){
  return `<div class="card"><h2 class="sec">خريطة الدرس</h2>${svg(les,subjTitle)}<small style="color:var(--mute);display:block;margin-top:8px">الخريطة مولّدة من عناوين الدرس ومصطلحاته وخلاصته، مش رسمة ثابتة.</small></div>`;
 }
  const ARD=['0','1','2','3','4','5','6','7','8','9'];
 const ORD=['','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
 function ordW(n){return ORD[n]||String(n)}
 function cntW(n){return n===10?'عشرة':n===11?'أحد عشر':n===12?'اثنا عشر':String(n)}
 function weeksW(n){return n===10?'عشرة أسابيع':n===11?'أحد عشر أسبوعًا':n===12?'اثنا عشر أسبوعًا':cntW(n)+' أسبوعًا'}
 function agesW(a){const m=String(a||'').match(/(\d+)\D+(\d+)/);if(!m)return String(a||'');const ar=x=>String(x).replace(/\d/g,d=>ARD[+d]);const hi=+m[2];return 'من '+ar(+m[1])+' إلى '+ar(hi)+' '+(hi<=8?'سنوات':'سنة')}
function stageSvg(st){
  const CW=160, GAPX=16, GAPY=10, PAD=8, W=352;
  const colX=[W-PAD-CW, PAD];
  const B=st.items.map(it=>{
    const sub=['الأسبوع '+ordW(it.week),'من '+cntW(st.weeks)];
    if(it.state!=='ok')sub.push('تمرين عام');
    const subL=sub.reduce((a,t)=>a.concat(wrap(t,13)),[]);
    return {t:wrap(it.name,17).slice(0,2),sub:sub,subL:subL,ok:it.state==='ok'};
  });
  const rows=Math.ceil(B.length/2);
  const hOf=b=>10+b.t.length*17+b.subL.length*14+8;
  const rowH=[];for(let r=0;r<rows;r++){const a=B[r*2],b=B[r*2+1];rowH[r]=Math.max(a?hOf(a):0,b?hOf(b):0)}
  const hubH=52,hubY=PAD;
  let y=hubY+hubH+24;const pos=[];
  for(let r=0;r<rows;r++){for(let c=0;c<2;c++){const i=r*2+c;if(i>=B.length)continue;pos[i]={x:colX[c],y:y,h:rowH[r]}}y+=rowH[r]+GAPY}
  const H=y+PAD-2;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="خريطة ذهنية للقسم" style="display:block;max-width:100%;height:auto">`;
  s+=`<defs><style>.sh{font:800 16px Cairo,sans-serif;fill:#fff}.ss{font:800 12.5px Cairo,sans-serif;fill:#1B1F24}.sb{font:800 13px Cairo,sans-serif;fill:#1f2328}.sp{font:700 11px Cairo,sans-serif;fill:#3E3A34}.sc{fill:none;stroke:#c8102e;stroke-width:1.4;opacity:.5}.dgx{font-weight:800;font-size:1.26em;letter-spacing:.5px}</style></defs>`;
  s+=`<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="#0D0F12"/>`;
  s+=`<rect x="${PAD}" y="${hubY}" width="${W-2*PAD}" height="${hubH}" rx="14" fill="#1f2328"/>`;
  s+=`<text class="sh" style="font-family:Cairo,sans-serif!important;font-weight:800!important;font-size:16px!important" x="${W/2}" y="${hubY+24}" text-anchor="middle" direction="rtl">${esc(st.ar)}</text>`;
  s+=`<text class="ss" style="font-family:Cairo,sans-serif!important;font-weight:800!important;font-size:12.5px!important" x="${W/2}" y="${hubY+42}" text-anchor="middle" direction="rtl">\u200F${esc(agesW(st.ages)+' · '+weeksW(st.weeks)+' · الحصة ستون دقيقة')}</text>`;
  const hy=hubY+hubH;
  B.forEach((b,i)=>{
   const p=pos[i];if(!p)return;
   const cx=p.x+CW/2;
   s+=`<path class="sc" d="M ${W/2} ${hy} L ${W/2} ${p.y-10} L ${cx} ${p.y-10} L ${cx} ${p.y}" stroke-linejoin="round"/>`;
   s+=`<rect x="${p.x}" y="${p.y}" width="${CW}" height="${p.h}" rx="12" fill="#1B1F24" stroke="${b.ok?'#30343A':'#F07827'}"/>`;
   s+=`<rect x="${p.x+CW-4}" y="${p.y+8}" width="4" height="${p.h-16}" rx="2" fill="${b.ok?'#c8102e':'#d97706'}"/>`;
   b.t.forEach((ln,k)=>{s+=`<text class="sb" style="font-family:Cairo,sans-serif!important;font-weight:800!important;font-size:12.5px!important" x="${p.x+CW-12}" y="${p.y+19+k*17}" text-anchor="start" direction="rtl">${esc(ln)}</text>`});
   b.subL.forEach((ln,k)=>{s+=`<text class="sp" style="font-family:Cairo,sans-serif!important;font-weight:700!important;font-size:10px!important" x="${p.x+CW-12}" y="${p.y+19+b.t.length*17+k*14}" text-anchor="start" direction="rtl">${esc(ln)}</text>`});
  });
  s=s.replace(/(<text[^>]*>)([\s\S]*?)(<\/text>)/g,function(m,a,b,c){return a+b.replace(/([\u0660-\u0669]+)/g,'<tspan class="dgx" style="font-weight:800;letter-spacing:.5px">$1</tspan>')+c});
 s+='</svg>';
  return s}
window.MIND={svg,card,stage:stageSvg};
})();
