/* تحويل أرقام متن الدروس إلى الأرقام الهندية مع إبقاء الوحدات الإنجليزية،
   ولف كل زوج (رقم + وحدة) في <span class="en"> عبر علامتين محجوزتين. */
(function(){
var S={tokens:0,wrapped:0,lessons:0};
var UNITS="kcal\\/kg|g\\/kg|mg\\/kg|mmol\\/L|mL\\/kg|ml\\/kg|L\\/h|g\\/L|kcal|mmol|mL|ml|kg|cm|km|mg|min|sec|g|L|h|s|m|%";
var RE_PAIR=new RegExp("(?<![A-Za-z0-9])(\\d+(?:[.,]\\d+)?)(\\s*)("+UNITS+")(?![A-Za-z])","g");
var RE_NUM=/(?<![A-Za-z0-9])\d+(?![A-Za-z])/g;
function arNum(x){return String(x).replace(/[0-9]/g,function(d){return "0123456789"[+d]})}
var RE_RUN=/(?<![A-Za-z0-9])(\d[\d.,\s+\u00d7\u00f7=\u2212-]*\d)(?![A-Za-z])/g;
var RE_CODE=/(?<![A-Za-z0-9\uE000-\uE007])(\d{1,4}(?:[-\u2013\/]\d{1,4})+)(?![A-Za-z0-9])/g;
function conv(s){
  if(s==null)return s;s=String(s);
  var out=String(s).replace(RE_CODE,function(m){
    var segs=m.split(/[-\u2013\/]/),big=0;
    segs.forEach(function(x){if(x.length>big)big=x.length});
    return "\uE006"+m+"\uE007";
  });
  out=out.replace(RE_RUN,function(m){return /[+\u00d7\u00f7=]/.test(m)?"\uE002"+m+"\uE003":m});
  out=out.replace(RE_PAIR,function(m,num,sp,unit){S.tokens++;S.wrapped++;return "\uE000"+arNum(num)+sp+unit+"\uE001"});
  out=out.replace(RE_NUM,function(m){if(/^(1[89]|20)\d\d$/.test(m))return m;S.tokens++;return arNum(m)});
  return out;
}
function arr(a){return a?a.map(conv):a}
function applyLesson(l){
  (l.sections||[]).forEach(function(s){s.h=conv(s.h);s.p=arr(s.p)||[]});
  l.objectives=arr(l.objectives);l.review=arr(l.review);l.mistakes=arr(l.mistakes);
  if(l.steps&&l.steps.items)l.steps.items=arr(l.steps.items);
  (l.examples||[]).forEach(function(e){e.t=conv(e.t);e.x=conv(e.x)});
  l.summary=conv(l.summary);l.simple=conv(l.simple);
  (l.quiz||[]).forEach(function(q){q.q=conv(q.q);q.o=arr(q.o)||[];q.why=conv(q.why)});
  S.lessons++;
}
function apply(){
  var L=window.SSU_LESSONS||[],G=window.SSU_GLOSSARY||[];
  L.forEach(applyLesson);
  G.forEach(function(g){g.def=conv(g.def)});
}
window.SSU_NUMERALS={apply:apply,conv:conv,stats:S};
})();
