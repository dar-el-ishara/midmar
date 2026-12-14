/* مِضمار — بيبني midmar-daily-plan-50.json و midmar-daily-tracking.json من داتا التطبيق.
   التشغيل: حط الملف في assets/www جوه نسخة التطبيق (اللي فيه data/) وشغّل: node midmar-plan-build.js */
global.window={};const fs=require('fs');const W=window;
function load(f){try{eval(fs.readFileSync(f,'utf8'))}catch(e){console.log('ERR',f,e.message)}}
['data/library/midmar-library.js','data/study-plan.js','data/exam-bank.js','data/football-facts.js','data/lesson-videos.js','data/lesson-img.js','data/section-videos.js','data/db/question_bank.js'].forEach(load);
const L=W.MIDMAR_LIBRARY_PACK,SP=W.MIDMAR_STUDY_PLAN,E=W.MIDMAR_EXAM_BANK,F=W.MIDMAR_FACTS;
const LV=W.MDM_LESSON_VIDEOS||{},LI=W.MDM_LESSON_IMG||{},SV=W.MDM_SECTION_VIDEOS||{},QB=W.MDM_DB_QUESTIONS.questions;

const lib={}; for(const k of Object.keys(L.centers)){(L.centers[k].lessons||[]).forEach(l=>{if(!lib[l.id])lib[l.id]=l})}
const svAt=new Set(); Object.keys(SV).forEach(k=>{const v=SV[k];(Array.isArray(v)?v:[v]).forEach(x=>{if(typeof x.at==='string')svAt.add(x.at); else if(Array.isArray(x.at))x.at.forEach(i=>svAt.add(i))})});
const GEN=W.MDM_LESSON_GEN||{};
const vidOf=id=>{const d=LV[id]; if(d&&(d.url||d.video_id||d.video_generated))return d; const g=GEN[id]; if(g&&fs.existsSync('assets/www/'+g))return {video_generated:g}; return null};
const imgOf=id=>{const v=LI[id]; return Array.isArray(v)?v:(v?[v]:[])} ;

// 1) ordered lesson pool
const pool=SP.days.flatMap(d=>d.items.map(it=>({id:it.ref_id,title:it.title,section:it.section})))
  .filter(x=>lib[x.id]);
// exam question index
const qIndex=[]; E.days.forEach(d=>{(d.questions||[]).forEach((q,i)=>qIndex.push({id:'ex'+d.day+'-'+(i+1),day:d.day,ref_id:q.ref_id,type:q.type,q:q.q,section:q.section,o:q.o,a:q.a,accept:q.accept,key_points:q.key_points,why:q.why}))});
const qByRef={}; qIndex.forEach(q=>{(qByRef[q.ref_id]=qByRef[q.ref_id]||[]).push(q)});

// 2) choose lessons: 2/day, different sections
const days=[]; const used=new Set(); let p=0;
const usedQB=new Set(); let qbp=0; const usedQ=new Set(); let fillQ=0;
for(let k=1;k<=50;k++){
  const picks=[];
  while(picks.length<2 && p<pool.length){
    const cand=pool[p++];
    if(used.has(cand.id))continue;
    if(picks.length===1 && cand.section===picks[0].section)continue;
    picks.push(cand); used.add(cand.id);
  }
  days.push({day:k,lessons:picks});
}
// fallback if pool exhausted
// 3) terms
const termPoolBySection={};
Object.keys(lib).forEach(id=>{const l=lib[id]; (Array.isArray(l.terms)?l.terms:[]).forEach((x,i)=>{const ar=Array.isArray(x)?x[0]:x.ar; const en=Array.isArray(x)?x[1]:x.en; const def=Array.isArray(x)?x[2]:x.def; const say=Array.isArray(x)?x[3]:x.say; if(!ar)return; const sec=l.subjAr||l.section||''; (termPoolBySection[sec]=termPoolBySection[sec]||[]).push({id:id+':t'+(i+1),ar,en,def,say})})});
function termsFor(l, n){
  const out=[]; const t=lib[l.id]&&lib[l.id].terms;
  if(Array.isArray(t)) t.slice(0,n).forEach((x,i)=>{
    const ar=Array.isArray(x)?x[0]:x.ar, en=Array.isArray(x)?x[1]:x.en, def=Array.isArray(x)?x[2]:x.def, say=Array.isArray(x)?x[3]:x.say;
    out.push({id:l.id+':t'+(i+1),ar,en,def,say});
  });
  return out;
}
// 4) build
const outDays=[];
for(const D of days){
  const k=D.day;
  const [l1,l2]=D.lessons;
  let terms=[...termsFor(l1,4),...termsFor(l2,4)];
  const seenT={}; terms=terms.filter(t=>{const k2=t.ar; if(seenT[k2])return false; seenT[k2]=1; return true});
  if(terms.length<8){
    const pool=(termPoolBySection[l1.section]||[]).concat(termPoolBySection[l2.section]||[]);
    for(const t of pool){ if(terms.length>=8)break; if(seenT[t.ar])continue; seenT[t.ar]=1; terms.push(t) }
  }
  // review questions: today's 10 + spaced 10
  const todayQ=[];
  for(const l of D.lessons){ (qByRef[l.id]||[]).forEach(q=>{ if(todayQ.length<10 && !todayQ.find(x=>x.id===q.id)) todayQ.push(q) }) }
  const prevDays=[k-1,k-3,k-7].filter(x=>x>=1);
  const spacedQ=[];
  for(const pd of prevDays){
    for(const l of days[pd-1].lessons){
      (qByRef[l.id]||[]).forEach(q=>{ if(spacedQ.length<10 && !spacedQ.find(x=>x.id===q.id) && !todayQ.find(y=>y.id===q.id)) spacedQ.push(q) });
    }
    if(spacedQ.length>=10)break;
  }
  // fill from exam day pool if short
  const seenQ={}; let tq=todayQ.filter(q=>{if(seenQ[q.id])return false;seenQ[q.id]=1;return true});
  let sq=spacedQ.filter(q=>{if(seenQ[q.id])return false;seenQ[q.id]=1;return true});
  while(tq.length+sq.length<20 && fillQ<qIndex.length){
    const q=qIndex[fillQ++]; if(seenQ[q.id])continue; seenQ[q.id]=1;
    if(sq.length<10)sq.push(q); else tq.push(q);
  }
  const reviewQ=[...tq,...sq].slice(0,20);
  // spaced review lessons
  const revLessons=[];
  for(const pd of prevDays){ const l=days[pd-1].lessons[0]; revLessons.push({id:l.id,title:l.title,section:l.section,from_day:pd,why:'مراجعة متباعدة: '+(k-pd)+' يوم بعد الدراسة'}) }
  // quick quiz from bank
  const quiz=[];
  while(quiz.length<5 && qbp<QB.length){ const q=QB[qbp++]; if(usedQB.has(q.id))continue; if((q.difficulty||1)>2)continue; usedQB.add(q.id); quiz.push({id:q.id,type:q.type,difficulty:q.difficulty,q:q.question_ar,o:q.options_ar,a:q.answer_index,evidence:q.evidence_ar}) }
  const facts=(F.facts||[]).filter(f=>f.day===k).map(f=>({id:f.id,title:f.title,video_url:(f.video&&f.video.url)||null}));
  outDays.push({
    day:k, focus:l1.section, minutes:120,
    blocks:[
      {order:1,type:'درس_جديد',minutes:30,lesson_id:l1.id,title:l1.title,section:l1.section,open:'MDM.openCLesson("'+l1.id+'")'},
      {order:2,type:'درس_ثاني_من_قسم_مختلف',minutes:25,lesson_id:l2.id,title:l2.title,section:l2.section,open:'MDM.openCLesson("'+l2.id+'")'},
      {order:3,type:'مصطلحات',minutes:20,count:terms.length,terms},
      {order:4,type:'أسئلة_مراجعة',minutes:20,count:reviewQ.length,questions:reviewQ.map(q=>({id:q.id,ref_id:q.ref_id,type:q.type,q:q.q,o:q.o,a:q.a,section:q.section}))},
      {order:5,type:'مراجعة_اللي_فات',minutes:15,count:revLessons.length,lessons:revLessons},
      {order:6,type:'اختبار_سريع',minutes:10,count:quiz.length,questions:quiz}
    ],
    bonus:{type:'معلومات_الكورة',minutes:10,note:'خارج الـ١٢٠ دقيقة — طلبه ١٠ ديسمبر (٥ معلومات كل يوم بفيديو)',count:facts.length,facts}
  });
}
const plan={
 meta:{name:'مِضمار — خطة ٥٠ يوم (٦ بنود × ١٢٠ دقيقة)',generated:'2026-12-12',source_version:'v0.40.1',
  rules:{total_minutes:120,blocks:6,no_drills:true,science_only:true,two_lessons_from_different_sections:true,spaced_review_gaps:[1,3,7]},
  counts:{days:50,lessons:days.reduce((a,d)=>a+d.lessons.length,0),unique_lessons:used.size}},
 days:outDays
};
fs.writeFileSync('/downloads/midmar-daily-plan-50.json',JSON.stringify(plan,null,1));
// validation
let errs=[];
outDays.forEach(d=>{
  const sum=d.blocks.reduce((a,b)=>a+b.minutes,0);
  if(sum!==120)errs.push('day '+d.day+' minutes '+sum);
  if(d.blocks.length!==6)errs.push('day '+d.day+' blocks');
  if(d.blocks[0].section===d.blocks[1].section)errs.push('day '+d.day+' same section');
  if(d.blocks[3].count!==20)errs.push('day '+d.day+' reviewQ '+d.blocks[3].count);
  if(d.blocks[5].count!==5)errs.push('day '+d.day+' quiz '+d.blocks[5].count);
  if(d.blocks[2].count<6)errs.push('day '+d.day+' terms '+d.blocks[2].count);
});
console.log('errors',errs.slice(0,10),'n',errs.length);
console.log('unique lessons',used.size,'blocks ok');
// tracking
const track={meta:{generated:'2026-12-12',source_version:'v0.40.1',note:'بيتحدّث كل ما وكيل يبعت دفعة'},summary:{},days:[],lessons:{}};
let tv=0,ti=0,tot=0,full=0;
outDays.forEach(d=>{
  const les=d.blocks.slice(0,2).map(b=>{
    const v=vidOf(b.lesson_id), im=imgOf(b.lesson_id), sv=false;
    const hasV=!!v||sv;
    const rec={id:b.lesson_id,title:b.title,section:b.section,day:d.day,video:hasV,video_source:v?(v.url||v.video_id||v.video_generated):(sv?'section':'none'),image:im.length>0,image_files:im.length};
    tot++; if(hasV)tv++; if(im.length)ti++;
    track.lessons[b.lesson_id]=rec;
    return rec;
  });
  const complete=les.every(x=>x.video&&x.image); if(complete)full++;
  track.days.push({day:d.day,lessons:les,complete,missing_video:les.filter(x=>!x.video).map(x=>x.id),missing_image:les.filter(x=>!x.image).map(x=>x.id)});
});
track.summary={lessons:tot,with_video:tv,with_image:ti,complete_lessons:outDays.flatMap(d=>d.blocks.slice(0,2)).filter(b=>vidOf(b.lesson_id)&&imgOf(b.lesson_id).length).length,complete_days:full};
fs.writeFileSync('/downloads/midmar-daily-tracking.json',JSON.stringify(track,null,1));
console.log(JSON.stringify(track.summary));
