// ===== v52: استكمال حقول المصادر (كانت 10 مصادر تظهر undefined) =====
(function(){
  var F={
   nhsHeel:{n:"NHS: Heel pain - causes and self-care (nhs.uk/conditions/heel-pain)",l:"إنجليزي",lv:"متوسط"},
   achillesCM:{n:"Conservative management of Achilles tendinopathy - J Athl Train 2020 (PMC7249277)",l:"إنجليزي",lv:"متقدم"},
   amsterdam:{n:"Consensus statement on concussion in sport: the 6th International Conference (Amsterdam 2022) - Br J Sports Med 2023",l:"إنجليزي",lv:"متقدم"},
   sleepMA:{n:"Sleep problems and injury risk among juveniles: systematic review and meta-analysis - 2017 (PMC5575330)",l:"إنجليزي",lv:"متقدم"},
   munich:{n:"Terminology and classification of muscle injuries in sport: the Munich consensus statement - 2013 (PMC3607100)",l:"إنجليزي",lv:"متقدم"},
   thorborg:{n:"Exercise and load management of adductor strains, ruptures and long-standing adductor-related groin pain - 2023 (PMC10569248)",l:"إنجليزي",lv:"متقدم"},
   lbpRev:{n:"Low back pain in athletes - review 2015 (PMC4592766)",l:"إنجليزي",lv:"متوسط"},
   ioc2020:{n:"IOC consensus: methods for recording and reporting epidemiological data on injury and illness in sport (STROBE-SIIS) - 2020",l:"إنجليزي",lv:"متقدم"},
   adductorRTS:{n:"Return to sport after criteria-based rehabilitation of acute adductor injuries in male athletes - 2020 (PMC6990618)",l:"إنجليزي",lv:"متقدم"},
   silbernagel:{n:"Continued sports activity using a pain-monitoring model in Achilles tendinopathy: randomized controlled trial - 2007 (PMID 17307888)",l:"إنجليزي",lv:"متقدم"}
  };
  if(SRC.amsterdam&&SRC.amsterdam.d)SRC.amsterdam.d=SRC.amsterdam.d.replace('أدوات SCAT6 وSCOAT6','أدوات تقييم الارتجاج SCAT6 وSCOAT6');
  for(var k in F){ if(SRC[k]){ for(var f in F[k]) if(!SRC[k][f]) SRC[k][f]=F[k][f]; } }
})();
