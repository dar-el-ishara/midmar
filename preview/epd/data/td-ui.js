/* مِضمار — قسم «مدير فني» (منفصل عن عدّاد الـ٩٢٨).
   المسارات: #/learn/td · #/learn/td/c2 · #/learn/td/c2/l02 */
(function(){
'use strict';
var TD=null;
function td(){ if(!TD)TD=window.MDM_TD||{chapters:[]}; return TD }
function chById(n){ var c=(td().chapters||[]).filter(function(x){return String(x.n)===String(n)}); return c[0]||null }
function lsById(n,o){ var c=chById(n); if(!c)return null; var l=c.lessons.filter(function(x){return String(x.order)===String(o)}); return l[0]||null }
function total(){ var n=0;(td().chapters||[]).forEach(function(c){n+=c.lessons.length}); return n }

function figHTML(b){
  var cap=esc(b.caption||'');
  var kind=esc(b.kind||'');
  return '<figure class="td-fig"><div class="td-figbox"><span>'+esc(kind||'شكل توضيحي')+'</span></div>'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>';
}
function videoHTML(b){
  var yt=String(b.youtube_id||'').replace(/[^A-Za-z0-9_-]/g,'');
  return '<a class="card td-vid" href="https://www.youtube.com/watch?v='+yt+'" target="_blank" rel="noopener">'
    +'<b>▶ '+esc(b.title||'فيديو')+'</b>'
    +(b.why?'<span class="mut">'+esc(b.why)+'</span>':'')
    +'</a>';
}
function blockHTML(b){
  var t=b.type;
  if(t==='h2')return '<h2 id="'+esc(b.id||'')+'">'+esc(b.text||'')+'</h2>';
  if(t==='p')return '<p>'+esc(b.text||'')+'</p>';
  if(t==='list'){
    var tag=b.ordered?'ol':'ul';
    var items=(b.items||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('');
    return '<'+tag+'>'+items+'</'+tag+'>';
  }
  if(t==='table'){
    var head=(b.head||[]).map(function(h){return '<th>'+esc(h)+'</th>'}).join('');
    var rows=(b.rows||[]).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('');
    return '<div class="td-tw"><table class="td-t"><thead><tr>'+head+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
  }
  if(t==='checklist'){
    return '<ul class="td-check">'+(b.items||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
  }
  if(t==='figure')return figHTML(b);
  if(t==='video')return videoHTML(b);
  if(t==='callout'||t==='note')return '<div class="td-note">'+esc(b.text||'')+'</div>';
  if(t==='steps')return '<ol class="td-steps">'+(b.items||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>';
  if(t==='quiz')return '<div class="td-quiz"><b>'+esc(b.q||b.text||'')+'</b></div>';
  if(t==='terms')return '<div class="td-note">'+esc(b.text||'')+'</div>';
  return '<p>'+esc(b.text||'')+'</p>';
}

function vTdHub(){
  var d=td();
  var h='<h1>مدير فني</h1>';
  h+='<p class="mut">مرجع الإدارة الفنية: الفلسفة · المنهج لكل مرحلة سنية · اختيار المدربين وتقييمهم. '+arNum(total())+' درسًا في '+arNum((d.chapters||[]).length)+' فصول — قسم مستقل، مش داخل عدّاد الخطة اليومية.</p>';
  (d.chapters||[]).forEach(function(c){
    h+='<a class="card glass" href="#/learn/td/c'+c.n+'" style="display:block;margin-bottom:10px">'
      +'<div style="display:flex;align-items:center;gap:10px"><span class="badge org">فصل '+arNum(c.n)+'</span><span class="mut" style="margin-right:auto;font-size:12px">'+arNum(c.lessons.length)+' دروس</span><svg class="ico chev"><use href="#i-chev"/></svg></div>'
      +'<b style="display:block;margin-top:8px;font-size:15px">'+esc(c.title)+'</b>'
      +'<span class="mut" style="display:block;margin-top:6px;font-size:12.5px">'+esc(c.lessons.slice(0,3).map(function(l){return l.title.split('·').pop().trim()}).join(' · '))+' …</span>'
      +'</a>';
  });
  return h;
}
function vTdChapter(n){
  var c=chById(n);
  if(!c)return '<h1>مدير فني</h1><p class="mut">الفصل مش موجود.</p><a class="btn ghost block" href="#/learn/td">رجوع للقسم</a>';
  var h='<button class="backbtn" onclick="go(\'#/learn/td\')"><svg class="ico sm"><use href="#i-chev"/></svg>مدير فني</button>';
  h+='<h1>فصل '+arNum(c.n)+'</h1><p class="mut">'+esc(c.title)+' · '+arNum(c.lessons.length)+' دروس</p>';
  c.lessons.forEach(function(l){
    h+='<a class="row" href="#/learn/td/c'+c.n+'/l'+l.order+'"><span class="n"><span class="t">'+esc(l.title)+'</span><span class="s">'+arNum(l.blocks.length)+' بلوك</span></span><svg class="ico chev"><use href="#i-chev"/></svg></a>';
  });
  return h;
}
function vTdLesson(n,o){
  var c=chById(n), l=lsById(n,o);
  if(!c||!l)return '<h1>مدير فني</h1><p class="mut">الدرس مش موجود.</p><a class="btn ghost block" href="#/learn/td">رجوع</a>';
  var idx=c.lessons.indexOf(l);
  var prev=c.lessons[idx-1], next=c.lessons[idx+1];
  var h='<button class="backbtn" onclick="go(\'#/learn/td/c'+c.n+'\')"><svg class="ico sm"><use href="#i-chev"/></svg>فصل '+arNum(c.n)+'</button>';
  h+='<h1 class="lesson-h">'+esc(l.title)+'</h1>';
  h+='<div class="lmeta"><span class="badge org">مدير فني</span><span class="badge">فصل '+arNum(c.n)+'</span><span class="badge">درس '+arNum(l.order)+' من '+arNum(c.lessons.length)+'</span></div>';
  h+='<div class="body td-body">'+l.blocks.map(blockHTML).join('')+'</div>';
  h+='<div class="split" style="margin-top:14px">'
    +(prev?'<a class="tile" href="#/learn/td/c'+c.n+'/l'+prev.order+'"><b>← اللي قبله</b><span>'+esc(prev.title.split('·').pop().trim())+'</span></a>':'<span></span>')
    +(next?'<a class="tile" href="#/learn/td/c'+c.n+'/l'+next.order+'"><b>اللي بعده →</b><span>'+esc(next.title.split('·').pop().trim())+'</span></a>':'<span></span>')
    +'</div>';
  return h;
}
function vTd(a,b){
  if(!a)return vTdHub();
  var m=String(a).match(/^c(\d+)$/);
  if(!m)return vTdHub();
  if(!b)return vTdChapter(m[1]);
  var mm=String(b).match(/^l(\d+)$/);
  if(!mm)return vTdChapter(m[1]);
  return vTdLesson(m[1],mm[1]);
}
window.vTd=vTd;
window.MDM_TD_TOTAL=total;
})();
