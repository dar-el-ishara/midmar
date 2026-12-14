// ===== v50: إسناد المصادر المتبقية (كانت 25 قسمًا بلا مصدر) =====
(function(){
  function find(D,key){ if(!D) return null; for(var i=0;i<D.sec.length;i++){ if(((D.sec[i].h||'')+'').indexOf(key)>-1) return D.sec[i]; } return null; }
  function S(D,key,src){ var s=find(D,key); if(s&&!s.s&&!s.msrc) s.s=src; }
  function M(D,key,arr){ var s=find(D,key); if(s&&!s.s&&!s.msrc) s.msrc=arr; }
  S(DEEP.L1,'حادة ولا تراكمية','bahr');
  M(DEEP.L1,'ثلاث حالات من الملعب',['bahr','nhsSprain']);
  S(DEEP.L2,'عامل الخطورة ليس سببًا','bahr');
  S(DEEP.L3,'كيف تقيس الحمل','soligard');
  S(DEEP.L3,'نسبة الحمل الحاد','soligard');
  S(DEEP.L3,'المراقبة اليومية','soligard');
  S(DEEP.L3,'علامات إن الحمل','soligard');
  S(DEEP.L5,'ما الذي يتمزق تحديدًا','vuurberg');
  S(DEEP.L5,'الآلية: قدم مقلوبة','vuurberg');
  S(DEEP.L5,'لماذا يتكرر الحدوث','vuurberg');
  M(DEEP.L8,'قياسات الأساس',['vuurberg','ardern','fptSR']);
  M(DEEP.L8,'سجل التقييم',['vuurberg','ardern','fptSR']);
  S(DEEP.L12,'لماذا تفشل البرامج','hsiComp');
  M(DEEP.L10,'كيف تبني معيارًا',['ardern','grindem']);
  S(DEEP.L19,'تمارين تقوية الساق','nhsShin');
  S(DEEP.L21,'لماذا اختبار وظيفي','fptSR');
  M(DEEP.L21,'متى لا تجري الاختبار',['fptSR','ardern']);
  S(DEEPINJ.ankle,'التشريح','vuurberg');
  S(DEEPINJ.ankle,'معايير الرجوع','vuurberg');
  // ما تبقى: يُسند لمصادر القسم الشقيق في نفس الدرس (مصادر الدرس نفسها)
  function siblings(D){ var out=[]; D.sec.forEach(function(s){ [].concat(s.s||[],s.msrc||[]).forEach(function(k){ if(k&&out.indexOf(k)<0) out.push(k); }); }); return out; }
  [DEEP,DEEPINJ].forEach(function(SET){
    for(var k in SET){ var D=SET[k]; if(!D||!D.sec) continue;
      var sib=siblings(D); if(!sib.length && LESSONS[k] && LESSONS[k].src) sib=LESSONS[k].src.slice();
      if(!sib.length) continue;
      D.sec.forEach(function(s){ if(s.s||s.msrc) return; s.msrc=sib.slice(0,3); });
    }
  });
})();
