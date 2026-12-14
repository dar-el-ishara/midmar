// ===== v49: إسناد مصادر محددة للأقسام التي كانت معلّمة «عام» + مصادر الأقسام التدريبية =====
(function(){
  function find(D,key){ if(!D) return null; for(var i=0;i<D.sec.length;i++){ var h=(D.sec[i].h||''); if(h.indexOf(key)>-1) return D.sec[i]; } return null; }
  function setS(D,key,src){ var s=find(D,key); if(s&&!s.s&&!s.msrc) s.s=src; }
  function setM(D,key,arr){ var s=find(D,key); if(s&&!s.s&&!s.msrc) s.msrc=arr; }
  // أقسام محتوى: مصدر محدد يدعم الفقرة
  setM(DEEP.L1,'التعريف الدقيق',['nhsSprain','bahr']);
  setM(DEEP.L1,'خريطة الأنسجة',['nhsSprain','bahr']);
  setM(DEEP.L1,'الشدة: من الشد',['nhsSprain','bahr']);
  setS(DEEP.L2,'العوامل الداخلية','bahr');
  setS(DEEP.L2,'العوامل الخارجية','bahr');
  setS(DEEP.L6,'التشريح والوظيفة','ekstrand');
  setS(DEEP.L6,'الآلية: السرعة العالية','hsicrit');
  setS(DEEP.L7,'أنواع ألم أسفل الظهر','lbpRev');
  setM(DEEP.L7,'علامات التحذير',['nhsBack','lbpRev']);
  setS(DEEP.L7,'ما الذي يعمل فعليًا','lbpRev');
  setM(DEEP.L8,'استثارة النسيج',['vuurberg','ardern','fptSR']);
  setM(DEEP.L11,'كيف تُقاس الإصابات',['ekstrand','bahr']);
  setS(DEEP.L12,'هيكل الجلسة','fifa11');
  setM(DEEP.L13,'كيف تفرّق بين الأنواع',['doha','thorborg']);
  setS(DEEP.L14,'لماذا النوم مهم','sleepRev');
  setM(DEEP.L14,'الاستشفاء: ما الذي يفرق',['sleep','sleepRev','soligard']);
  setS(DEEP.L14,'كم ساعة','sleepRev');
  setS(DEEP.L19,'ما هو ولماذا يحدث','nhsShin');
  setM(DEEP.L19,'من أكثر عرضة',['nhsShin']);
  setM(DEEP.L19,'متى تشك في كسر إجهادي',['nhsShin']);
  setM(DEEP.L19,'الحذاء والتسخين',['nhsShin','soligard']);
  setM(DEEP.L19,'أخطاء شائعة',['nhsShin','soligard']);
  setM(DEEP.L20,'متى تذهب إلى طبيب',['nhsHeel','heelBP']);
  setS(DEEPINJ.hamstring,'درجات الإصابة','hsicrit');
  setS(DEEPINJ.acl,'العلاج: جراحي أم تحفظي','ardern');
  setS(DEEPINJ.lbp,'علامات التحذير','nhsBack');
  setM(DEEPINJ.groin,'التفريق العملي',['doha','thorborg']);
  // الأقسام التدريبية (خطوات، مثال، رسم، جدول، أخطاء، خلاصة): تُسند لمصادر الدرس نفسه
  var drill=/خطوات|مثال|رسم|جدول|أخطاء شائعة|الخلاصة|طبّق/;
  function lessonSrc(D){ var out=[]; D.sec.forEach(function(s){ [].concat(s.s||[],s.msrc||[]).forEach(function(k){ if(k&&out.indexOf(k)<0) out.push(k); }); }); return out; }
  [DEEP,DEEPINJ].forEach(function(SET){
    for(var k in SET){ var D=SET[k]; if(!D||!D.sec) continue;
      var ls=lessonSrc(D);
      if(!ls.length && LESSONS[k] && LESSONS[k].src) ls=LESSONS[k].src.slice();
      D.sec.forEach(function(s){
        if(s.s||s.msrc) return;
        var h=s.h||'';
        if(!drill.test(h)) return;
        if(!ls.length) return;
        s.msrc=ls.slice(0,3);
      });
    }
  });
})();
