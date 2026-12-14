(function(){
/* لون النص حسب خلفية العنصر: غامق على الفاتح، فاتح على الغامق */
function _mdmBgLum(el){
  try{
    var e=el;
    while(e && e!==document.documentElement){
      var cs=getComputedStyle(e);
      var c=cs.backgroundColor||'';
      var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c);
      if(m && (m[4]===undefined || parseFloat(m[4])>0.4)){
        var r=+m[1],g=+m[2],b=+m[3];
        return (0.2126*r+0.7152*g+0.0722*b)/255;
      }
      /* خلفية بتدرّج لوني: ناخد أغمق درجة فيها */
      var bi=cs.backgroundImage||'';
      if(bi && bi!=='none' && bi.indexOf('gradient')>=0){
        var all=bi.match(/rgba?\(\d+,\s*\d+,\s*\d+/g)||[];
        if(all.length){
          var minL=1;
          all.forEach(function(x){var mm=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(x);if(mm){var l=(0.2126*(+mm[1])+0.7152*(+mm[2])+0.0722*(+mm[3]))/255;if(l<minL)minL=l;}});
          return minL;
        }
      }
      e=e.parentElement;
    }
    var bd=getComputedStyle(document.body).backgroundColor||'';
    var mb=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(bd);
    if(mb) return (0.2126*(+mb[1])+0.7152*(+mb[2])+0.0722*(+mb[3]))/255;
  }catch(e){}
  return 1;
}
function _mdmInkOn(el){ return _mdmBgLum(el) < 0.45 ? '#F4F1EA' : '#1B1F24'; }
function _mdmSubOn(el){ return _mdmBgLum(el) < 0.45 ? '#C9C2B4' : '#3E3A34'; }

 var RED='#EDE7D8';  /* كريمي: كان #14171B غامق */
 function paint(){
 try{
 var h=document.querySelector('header#top, header');
 if(h){
 h.style.setProperty('background',RED,'important');
 h.style.setProperty('background-image','none','important');
 h.style.setProperty('border','0','important');
 h.style.setProperty('border-radius','0','important');
 h.style.setProperty('box-shadow','none','important');
 h.querySelectorAll('*').forEach(function(el){
 if(el.tagName==='SMALL') el.style.setProperty('color',_mdmSubOn(el),'important');
 else el.style.setProperty('color',_mdmInkOn(el),'important');
 });
 }
 var lg=document.querySelector('header#top .logo, header .logo');
 if(lg) lg.style.setProperty('display','none','important');
 if(h){
 h.querySelectorAll('button,a,[role="button"],.icon-btn,.btn-icon').forEach(function(el){
 el.style.setProperty('background','transparent','important');
 el.style.setProperty('background-image','none','important');
 el.style.setProperty('border','0','important');
 el.style.setProperty('box-shadow','none','important');
 el.style.setProperty('color','#A34E0E','important');
 });
 h.querySelectorAll('*').forEach(function(el){
 var cs=getComputedStyle(el);
 var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cs.backgroundColor||'');
 if(m){
 var r=+m[1],g=+m[2],b=+m[3];
 if(r>232&&g>232&&b>232){
 el.style.setProperty('background','transparent','important');
 el.style.setProperty('background-image','none','important');
 el.style.setProperty('border-color','transparent','important');
 el.style.setProperty('box-shadow','none','important');
 }
 }
 if(cs.color&&/rgba?\(\d+, \d+, \d+/.test(cs.color)){
 var c=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cs.color);
 var cr=+c[1],cg=+c[2],cb=+c[3];
 if(cr<120&&cg<120&&cb<120) el.style.setProperty('color',_mdmInkOn(el),'important');
 }
 });
 }
 }catch(e){}
 }
 function fonts(){
 try{
 document.body.style.setProperty('font-family','Cairo,system-ui,sans-serif','important');
 document.querySelectorAll('h1,h2,h3,h4,.title,.head').forEach(function(el){
 el.style.setProperty('font-family','"Vazirmatn",Cairo,sans-serif','important');
 });
 }catch(e){}
 }
 /* ===== أيقونات مرسومة بدل الإيموجي (داخل النافيجيشن والأزرار فقط) ===== */
 var P={
 ball:'<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4l3.6 2.6-1.4 4.2h-4.4L8.4 10z"/>',
 home:'<path d="M4 11l8-6.4 8 6.4"/><path d="M6.5 10v9h11v-9"/>',
 search:'<circle cx="10.5" cy="10.5" r="5.6"/><path d="M14.6 14.6L20 20"/>',
 gear:'<circle cx="12" cy="12" r="3.1"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/>',
 book:'<path d="M5 5.5h6a2 2 0 012 2v11a2 2 0 00-2-2H5z"/><path d="M19 5.5h-6a2 2 0 00-2 2v11a2 2 0 012-2h6z"/>',
 fire:'<path d="M12 3.5c3 3.4 4.8 5.8 4.8 8.6a4.8 4.8 0 11-9.6 0c0-2.8 1.8-5.2 4.8-8.6z"/>',
 heart:'<path d="M12 19.5s-6.6-4.2-6.6-8.6A3.9 3.9 0 0112 8.4a3.9 3.9 0 016.6 2.5c0 4.4-6.6 8.6-6.6 8.6z"/>',
 dumbbell:'<path d="M3.5 9.5v5M6.5 7.5v9M17.5 7.5v9M20.5 9.5v5M6.5 12h11"/>',
 chart:'<path d="M4 19.5h16"/><path d="M7 19.5V12M12 19.5V6.5M17 19.5v-5"/>',
 folder:'<path d="M3.8 6.5h6l2 2.4h8.4v10.6H3.8z"/>',
 cap:'<path d="M3 9.6L12 5.6l9 4-9 4z"/><path d="M7 11.6v5.2c0 1.4 2.2 2.6 5 2.6s5-1.2 5-2.6v-5.2"/>',
 star:'<path d="M12 4.4l2.4 5 5.4.7-3.9 3.7 1 5.3-4.9-2.6-4.9 2.6 1-5.3L4.2 10l5.4-.7z"/>',
 plus:'<path d="M12 5.5v13M5.5 12h13"/>',
 x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
 check:'<path d="M5 12.5l4.6 4.5L19 7.5"/>',
 bin:'<path d="M5 7.5h14M9.5 7.5V5h5v2.5M7 7.5l1 12h8l1-12"/>',
 print:'<path d="M7 8.5V4.5h10v4"/><rect x="4" y="8.5" width="16" height="7"/><path d="M7 15.5h10v4H7z"/>',
 pencil:'<path d="M5 19l1-4 9.5-9.5 3 3L9 18z"/>',
 person:'<circle cx="12" cy="8.4" r="3.4"/><path d="M5.5 19.5c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6"/>',
 people:'<circle cx="9" cy="8.6" r="3"/><path d="M3.5 19c0-3 2.5-4.8 5.5-4.8s5.5 1.8 5.5 4.8"/><circle cx="17" cy="9.4" r="2.4"/><path d="M15.6 14.6c2.6.2 4.4 1.8 4.4 4.4"/>',
 calendar:'<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10.5h16M8.5 4v3.5M15.5 4v3.5"/>',
 food:'<path d="M7 4v7a2 2 0 004 0V4M9 11v9M16 4c1.6 1.2 2.4 2.8 2.4 5S17.6 13 16 14v6"/>',
 warn:'<path d="M12 4.6l8 14.4H4z"/><path d="M12 10v4M12 16.6v.1"/>',
 moon:'<path d="M15.6 4.4a7.6 7.6 0 100 15.2 8.4 8.4 0 010-15.2z"/>',
 flask:'<path d="M9 4h6M10.4 4v5.4L5.6 18a1.6 1.6 0 001.4 2.4h10a1.6 1.6 0 001.4-2.4L13.6 9.4V4"/>',
 puzzle:'<path d="M9.5 4.5h5v2.6a1.9 1.9 0 102.6 2.6h2.4v5h-2.6a1.9 1.9 0 10-2.6 2.6v2.2h-5v-2.6a1.9 1.9 0 10-2.6-2.6H4.5v-5h2.6A1.9 1.9 0 109.5 7z"/>',
 play:'<path d="M8 5.5l11 6.5-11 6.5z"/>',
 pause:'<path d="M9 5.5v13M15 5.5v13"/>',
 clock:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/>',
 target:'<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/>',
 brain:'<path d="M9.5 5.5a3 3 0 00-3 3 3 3 0 00-1 5.7c0 2 1.6 3.4 3.6 3.4h.4V5.5z"/><path d="M14.5 5.5a3 3 0 013 3 3 3 0 011 5.7c0 2-1.6 3.4-3.6 3.4h-.4V5.5z"/>',
 bolt:'<path d="M13.4 3.5L6 13.4h5l-1.4 7.1 7.4-9.9h-5z"/>',
 run:'<circle cx="14.5" cy="5.4" r="2"/><path d="M6 20l4.2-4.6-2-3.4 3.4-2.4 3 2.6 3.4.6"/><path d="M12.6 13.6l1.8 6.4"/>',
 eye:'<path d="M2.6 12S6 6.6 12 6.6 21.4 12 21.4 12 18 17.4 12 17.4 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.8"/>',
 pin:'<path d="M12 21s6-5.4 6-10a6 6 0 10-12 0c0 4.6 6 10 6 10z"/><circle cx="12" cy="11" r="2.3"/>',
 globe:'<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8M12 3.6c2.4 2.4 2.4 14.4 0 16.8-2.4-2.4-2.4-14.4 0-16.8z"/>',
 trophy:'<path d="M8 5h8v4.5a4 4 0 11-8 0z"/><path d="M8 6.4H5.4v1.4A2.8 2.8 0 008 10.4M16 6.4h2.6v1.4A2.8 2.8 0 0116 10.4"/><path d="M12 13.6v3.4M8.5 20h7"/>',
 grid:'<rect x="4" y="4" width="6.4" height="6.4"/><rect x="13.6" y="4" width="6.4" height="6.4"/><rect x="4" y="13.6" width="6.4" height="6.4"/><rect x="13.6" y="13.6" width="6.4" height="6.4"/>',
 scale:'<path d="M12 4v15M7 19.5h10M4 8.5h16"/><path d="M4 8.5L1.8 14h4.4zM20 8.5L17.8 14h4.4z"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 hand:'<path d="M9 12V5.6a1.6 1.6 0 013.2 0V11m0-1.4a1.6 1.6 0 013.2 0V12m0-.8a1.6 1.6 0 013.2 0v4.2c0 3-2.4 5.2-5.4 5.2h-1c-2.6 0-4-1.6-4.8-3.6L6 12.6a1.6 1.6 0 012.6-1.8z"/>',
 arrow:'<path d="M5 12h13M13 7l5 5-5 5"/>',
 dot:'<circle cx="12" cy="12" r="3.4"/>',
 layers:'<path d="M12 4l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4"/>'
 };
 var MAP={
 '\u26BD':'ball', '\uD83C\uDFC0':'ball', '\uD83C\uDFBE':'ball', '\uD83C\uDFD0':'ball', '\uD83E\uDD45':'ball',
 '\uD83C\uDFE0':'home', '\uD83C\uDFE1':'home', '\u2302':'home', '\uD83D\uDD0D':'search',
 '\uD83D\uDD0E':'search', '\u2699':'gear', '\uD83D\uDEE0':'gear', '\uD83D\uDD27':'gear',
 '\uD83D\uDCDA':'book', '\uD83D\uDCD6':'book', '\uD83D\uDCD8':'book', '\uD83D\uDCD7':'book',
 '\uD83D\uDCD5':'book', '\uD83D\uDCC4':'book', '\uD83D\uDCD1':'book', '\uD83D\uDCD3':'book', '\u2709':'book',
 '\uD83D\uDCE7':'book', '\uD83D\uDCE8':'book', '\uD83D\uDD25':'fire', '\uD83D\uDCA5':'fire', '\u2764':'heart',
 '\uD83E\uDEC0':'heart', '\uD83D\uDC93':'heart', '\uD83D\uDCAA':'dumbbell', '\uD83C\uDFCB':'dumbbell',
 '\uD83E\uDD38':'dumbbell', '\uD83D\uDCCA':'chart', '\uD83D\uDCC8':'chart', '\uD83D\uDCC9':'chart',
 '\uD83D\uDCCB':'chart', '\uD83D\uDDC2':'folder', '\uD83D\uDCC1':'folder', '\uD83D\uDCC2':'folder',
 '\uD83D\uDDC3':'folder', '\uD83D\uDDC4':'folder', '\uD83C\uDF93':'cap', '\uD83D\uDCDC':'cap',
 '\uD83C\uDFC5':'trophy', '\uD83C\uDFC6':'trophy', '\uD83E\uDD47':'trophy', '\u2605':'star', '\u2606':'star',
 '\u2B50':'star', '\uD83C\uDF1F':'star', '\u2726':'star', '\u2727':'star', '\u2723':'star', '\u2795':'plus',
 '\u271A':'plus', '\uFF0B':'plus', '\u2715':'x', '\u2716':'x', '\u2717':'x', '\u274C':'x', '\u2A2F':'x',
 '\u2713':'check', '\u2714':'check', '\u2705':'check', '\u2611':'check', '\uD83D\uDDD1':'bin',
 '\uD83E\uDDF9':'bin', '\uD83D\uDDA8':'print', '\uD83D\uDCDD':'pencil', '\u270E':'pencil', '\u270F':'pencil',
 '\uD83D\uDD8A':'pencil', '\u270D':'pencil', '\uD83D\uDC64':'person', '\uD83E\uDDD1':'person',
 '\uD83C\uDFC3':'run', '\uD83D\uDEB6':'run', '\uD83E\uDDD8':'person', '\uD83D\uDC65':'people',
 '\uD83E\uDEC2':'people', '\uD83D\uDDD3':'calendar', '\uD83D\uDCC5':'calendar', '\uD83D\uDCC6':'calendar',
 '\u23F0':'clock', '\u23F1':'clock', '\uD83D\uDD50':'clock', '\uD83C\uDF7D':'food', '\uD83E\uDD57':'food',
 '\uD83C\uDF4E':'food', '\uD83E\uDD69':'food', '\uD83D\uDCA7':'food', '\uD83E\uDD64':'food',
 '\uD83C\uDF4C':'food', '\u26A0':'warn', '\u2757':'warn', '\u203C':'warn', '\uD83D\uDEA8':'warn',
 '\uD83D\uDD14':'warn', '\uD83D\uDD12':'warn', '\uD83D\uDD13':'warn', '\uD83D\uDD11':'warn',
 '\uD83C\uDF19':'moon', '\u263E':'moon', '\uD83C\uDF1B':'moon', '\u2600':'dot', '\u263C':'dot',
 '\uD83C\uDF1E':'dot', '\uD83D\uDD2C':'flask', '\uD83E\uDDEA':'flask', '\u2697':'flask',
 '\uD83E\uDDA0':'flask', '\uD83E\uDDE9':'puzzle', '\uD83E\uDDF1':'layers', '\uD83D\uDDFA':'layers',
 '\uD83E\uDDED':'layers', '\u25B6':'play', '\u23F8':'pause', '\u23EF':'play', '\uD83C\uDFAC':'play',
 '\uD83C\uDFA5':'play', '\uD83D\uDCF9':'play', '\uD83C\uDFAF':'target', '\uD83E\uDDE0':'brain',
 '\u26A1':'bolt', '\uD83D\uDC40':'eye', '\uD83D\uDCCD':'pin', '\uD83C\uDF10':'globe', '\u2B1C':'grid',
 '\u25FB':'grid', '\u25FC':'grid', '\u2B1B':'grid', '\uD83D\uDD32':'grid', '\uD83D\uDD33':'grid',
 '\u25D0':'grid', '\u25C6':'dot', '\u25CF':'dot', '\uD83D\uDD34':'dot', '\uD83D\uDD35':'dot',
 '\uD83D\uDFE2':'dot', '\uD83D\uDFE1':'dot', '\uD83D\uDD18':'dot', '\u27A1':'arrow', '\u279C':'arrow',
 '\u27F6':'arrow', '\u2192':'arrow', '\u2B05':'arrow', '\u2B06':'arrow', '\u2B07':'arrow', '\u270B':'hand',
 '\uD83E\uDD1A':'hand', '\uD83D\uDC4B':'hand', '\uD83D\uDE4C':'hand', '\uD83D\uDC4F':'hand', '\u2696':'scale',
 '\u2630':'menu', '\u2637':'menu', '\u25A4':'menu', '\u2263':'menu'
 };;;
 var ICON_CLS='mdm-ic';
 function isEmoji(ch){
 var o=ch.codePointAt(0);
 return (o>=0x1F000&&o<=0x1FAFF)||(o>=0x2600&&o<=0x27BF)||(o>=0x2B00&&o<=0x2BFF)||o===0xFE0F||o===0x200D||o===0x20E3;
 }
 var GLYPH={'\u2726':'star', '\u2727':'star', '\u2723':'star', '\u275D':'book', '\u275E':'book', '\u2630':'menu', '\u2713':'check', '\u2714':'check', '\u270E':'pencil', '\u270F':'pencil', '\u25C6':'dot', '\u25CF':'dot', '\u25B8':'play', '\u25BE':'arrow', '\u26A0':'warn'};;
 function svgFor(ch){
 var key=MAP[ch]||GLYPH[ch]; if(!key) return '';
 return '<svg class="'+ICON_CLS+'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[key]+'</svg>';
 }
 function injectStyle(){
 if(document.getElementById('mdm-ic-style')) return;
 var st=document.createElement('style'); st.id='mdm-ic-style';
 st.textContent='.mdm-ichost{display:inline-flex;align-items:center;justify-content:center;line-height:0;vertical-align:-.2em}'
 +'svg.mdm-ic{width:20px;height:20px;flex:0 0 20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
 +'nav svg.mdm-ic,.tabs svg.mdm-ic,#tabbar svg.mdm-ic,.tabbar svg.mdm-ic{width:22px;height:22px;flex:0 0 22px}';
 (document.head||document.documentElement).appendChild(st);
 }
 function dataIcons(){
 try{
 injectStyle();
 document.querySelectorAll('[data-mdm-ic]').forEach(function(el){
 if(el.getAttribute('data-mdm-done')==='1') return;
 var nm=el.getAttribute('data-mdm-ic');
 var body=P[nm];
 if(!body) return;
 el.innerHTML='<svg class="'+ICON_CLS+'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
 el.setAttribute('data-mdm-done','1');
 });
 }catch(e){}
 }
 function icons(){
 try{
 injectStyle();
 var SEL='nav a,nav button,nav span,[role="tab"],[data-tab],.tab,.tabs a,.tabbar a,#tabbar a,#tabs a,.ic,.icon,.short > i,.short i,header button,header a,header [role="button"],header .icon,header .ic,.top button,.topbar button,.hbtn,header span,header i,header small';
 document.querySelectorAll(SEL).forEach(function(host){
 if(!host||host.querySelector('.'+ICON_CLS)) return;
 var tw=document.createTreeWalker(host,NodeFilter.SHOW_TEXT,null,false),n,hit=null;
 while((n=tw.nextNode())){
 var v=(n.nodeValue||'').trim();
 if(!v||v.length>4) continue;
 var cs=Array.from(v);
 if(cs.every(function(c){return isEmoji(c)||/\s/.test(c);})&&cs.some(isEmoji)){hit=n;break;}
 }
 if(!hit) return;
 var html=Array.from(hit.nodeValue.trim()).map(svgFor).join('');
 if(!html){ hit.nodeValue=''; return; }
 var sp=document.createElement('span'); sp.className='mdm-ichost'; sp.innerHTML=html;
 hit.parentNode.replaceChild(sp,hit);
 });
 }catch(e){}
 }
 /* شيل الصناديق الاعتذارية */
 var BAD=/تحتاج مراجعة مصدرية|لا يوجد مرجع محدد|محتوى غير مصدره/;
 function stripApologetic(){
 try{
 document.querySelectorAll('div,p,section,aside').forEach(function(el){
 if(el.children.length>2) return;
 var t=(el.textContent||'').trim();
 if(!t||t.length>160||!BAD.test(t)) return;
 el.parentNode&&el.parentNode.removeChild(el);
 });
 }catch(e){}
 }
 /* الأرقام بتتحول لعربي في _ar-digits.js — مفيش تحويل للاتيني هنا */
 function latin(){}

 /* رموز نصية في وسط المحتوى → أيقونة مرسومة */
 function inlineGlyphs(){
 try{
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),n;
 var todo=[];
 while((n=w.nextNode())){
 var v=n.nodeValue;
 if(!v||v.length>240) continue;
 var pn=n.parentNode;
 if(!pn||(pn.closest&&pn.closest('script,style,code,pre,textarea,svg,.mdm-ichost'))) continue;
 var t=v.trim(); if(!t) continue;
 var first=Array.from(t)[0];
 if(!(GLYPH[first]||isEmoji(first))) continue;
 todo.push(n);
 if(todo.length>=60) break;
 }
 todo.forEach(function(node){
 var chars=Array.from(node.nodeValue.trim()), k=0;
 while(k<chars.length&&(GLYPH[chars[k]]||isEmoji(chars[k]))) k++;
 if(!k) return;
 var svgs=chars.slice(0,k).map(function(c){return svgFor(c);}).join('');
 if(!svgs) return;
 var rest=chars.slice(k).join('').replace(/^\s+/,'');
 var frag=document.createDocumentFragment();
 var sp=document.createElement('span'); sp.className='mdm-ichost'; sp.innerHTML=svgs;
 frag.appendChild(sp);
 if(rest) frag.appendChild(document.createTextNode(' '+rest));
 node.parentNode.replaceChild(frag,node);
 });
 }catch(e){}
 }
 function all(){
 dataIcons();paint();fonts();icons();inlineGlyphs();stripApologetic();latin();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
 [300,900,1800,3000].forEach(function(t){setTimeout(all,t);});
 window.addEventListener('hashchange',function(){setTimeout(all,250);});
 /* مفيش مؤقت — فيه مراقب DOM تحت */
 try{
 var tmr=null;
 new MutationObserver(function(){
 if(tmr) return;
 tmr=setTimeout(function(){tmr=null; latin();}, 80);
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
 }catch(e){}
 try{window.__mdmSkin='1.3';}catch(e){}
})();

/* MDM-BACKBAR: زرار رجوع ثابت في هيدر كل تطبيق فرعي — خطوة واحدة، ولو مفيش تاريخ يرجع للمنصة */
(function(){
  function goBack(){
    try{
      if(window.__midmarBack && typeof window.__midmarBack==='function'){ window.__midmarBack(); return; }
      var h=(location.hash||'').replace(/^#\/?/,'');
      if(h && history.length>1){ history.back(); return; }
    }catch(e){}
    try{ location.href='../../index.html'; }catch(e2){}
  }
  window.__midmarGoBack = goBack;
  function mount(){
    var h=document.querySelector('header#top, header, header#hd');
    if(!h || h.querySelector('.mdm-back')) return;
    h.style.position='fixed'; h.style.top='0'; h.style.left='0'; h.style.right='0'; h.style.width='100%'; h.style.zIndex='90';
    var pad=Math.round(h.getBoundingClientRect().height)||56;
    if(document.body.getAttribute('data-mdm-pad')!==String(pad)){
      document.body.setAttribute('data-mdm-pad',String(pad));
      document.body.style.paddingTop=pad+'px';
      document.body.style.boxSizing='border-box';
    }
    var b=document.createElement('button');
    b.className='mdm-back';
    b.type='button';
    b.setAttribute('aria-label','رجوع');
    b.textContent='رجوع →';
    b.style.cssText='flex:0 0 auto;margin-inline-end:8px;min-height:40px;min-width:64px;padding:0 10px;background:transparent;border:0;color:#fff;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center';
    b.onclick=goBack;
    var back=h.querySelector('.back, [data-back], #back');
    if(!back){
      h.querySelectorAll('button,a,[role="button"]').forEach(function(x){
        if(!back && /رجوع|الرئيسية/.test(x.textContent||'')) back=x;
      });
    }
    if(back && !back.classList.contains('mdm-back')){ back.onclick=goBack; return; }
    if(back) return;
    h.insertBefore(b,h.firstChild);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 700);
})();

/* MDM-NAVGUARD: امنع الدوسة اللي بتيجي مع فتح الشاشة (ghost click) في التطبيقات الفرعية */
(function(){
  window.__mdmNavAt = Date.now();
  window.addEventListener('hashchange', function(){ window.__mdmNavAt = Date.now(); });
  document.addEventListener('click', function(ev){
    if (Date.now() - (window.__mdmNavAt || 0) < 350) { ev.stopPropagation(); ev.preventDefault(); }
  }, true);
})();


/* www3 round5: أزرار الروابط .btn بتاخد نص غامق على البرتقالي.
   بعض التطبيقات بتحقن قاعدة .card a.btn بنص أبيض (تباين 2.83)، والقاعدة دي بتتحقن بعد ستايل التطبيق فبتغلب. */
(function () {
  function add() {
    try {
      var ORA = 'rgb(240, 120, 39)';
      function apply() {
        var els = document.querySelectorAll('a.btn[href]:not(.sec):not(.ghost),a.btn[href]:not(.sec):not(.ghost) *');
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          var a = (el.closest && el.closest('a.btn')) || el;
          var bg = '';
          try { bg = getComputedStyle(a).backgroundColor; } catch (e) {}
          var col = (bg === ORA) ? '#1A1000' : '#F4F1EA';
          try { el.style.setProperty('color', col, 'important'); el.style.setProperty('fill', col, 'important'); } catch (e) {}
        }
      }
      var tmr = null;
      function soon() { clearTimeout(tmr); tmr = setTimeout(function () { try { apply(); } catch (e) {} }, 60); }
      try {
        new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
      } catch (e) {}
    } catch (e) {}
  }
  if (document.readyState === 'complete') setTimeout(add, 400);
  else window.addEventListener('load', function () { setTimeout(add, 400); });
})();

/* زرار الرجوع في التطبيقات اللي مش التطبيق الرئيسي: لو التطبيق عنده رجوع داخلي استخدمه،
   وإلا ارجع في تاريخ الصفحة، وإلا سيب القرار للطبقة الأصلية. */
if (!window.midmarBack) {
  window.midmarBack = function () {
    try { if (typeof window.__midmarBack === 'function') { window.__midmarBack(); return '1'; } } catch (e) {}
    try { if (history.length > 1) { history.back(); return '1'; } } catch (e) {}
    return '0';
  };
}
