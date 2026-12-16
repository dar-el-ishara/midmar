#!/usr/bin/env node
/* يبني خريطة الروابط اللي البيلد بيحطها في الصفحة (window.MIDMAR_LINKS)
   من: midmar-library.js (lesson_ids + drillIds) + drill-app-map.json (library_id → app_id)
   التشغيل: node preview/data/library/build-drill-links.js
   يطبع JSON جاهز للحقن: {"d2l":{appDrillId:[lessonIds]},"u2d":{appUnitId:[appDrillIds]}} */
const fs=require('fs'),path=require('path');
const dir=__dirname;
const libRaw=fs.readFileSync(path.join(dir,'midmar-library.js'),'utf8');
const P=JSON.parse(libRaw.slice(libRaw.indexOf('{'),libRaw.lastIndexOf('}')+1));
const MAP=JSON.parse(fs.readFileSync(path.join(dir,'drill-app-map.json'),'utf8'));
const map=MAP.pairs||{};
const appHtml=fs.readFileSync(path.join(dir,'../../app/index.html'),'utf8');
const a=appHtml.indexOf('id="D40">')+'id="D40">'.length, b=appHtml.indexOf('</script>',a);
const DATA=JSON.parse(appHtml.slice(a,b));
const appUnitIds=new Set((DATA.units||[]).map(u=>u.id));
const appDrillIds=new Set((DATA.drills||[]).map(d=>d.id));
const d2l={},u2d={},report={linkedDrills:0,links:0,unmapped:0,unmappedLinks:0,units:0,unitRefs:0,unitRefsUnmapped:0};
for(const d of (P.centers&&P.centers.c1&&P.centers.c1.drills)||[]){
  const appId=map[d.id];
  const ls=(d.lesson_ids||[]).slice();
  if(!appId||!appDrillIds.has(appId)){ report.unmapped++; report.unmappedLinks+=ls.length; continue; }
  if(!ls.length) continue;
  d2l[appId]=Array.from(new Set((d2l[appId]||[]).concat(ls))); report.linkedDrills++; report.links+=ls.length;
}
for(const u of (P.centers&&P.centers.c1&&P.centers.c1.units)||[]){
  if(!appUnitIds.has(u.id)) continue;
  const ids=[];
  for(const did of (u.drillIds||[])){
    const appId=map[did];
    if(appId&&appDrillIds.has(appId)) ids.push(appId); else report.unitRefsUnmapped++;
  }
  if(ids.length){ u2d[u.id]=ids; report.units++; report.unitRefs+=ids.length; }
}
process.stderr.write(JSON.stringify(report)+'\n');
process.stdout.write(JSON.stringify({d2l,u2d}));
