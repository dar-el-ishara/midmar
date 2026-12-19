/* مِضمار — ربط الوسائط بالدروس (دفعة ١): ١٦ صورة + ٢٧ فيديو على ٣٣ درس.
   شغل وقت التشغيل — مفيش تعديل في بيانات الدروس نفسها، ولو الملف اتشال مفيش حاجة بتتكسر. */
(function(){
'use strict';
var IMG={"09-111": ["lessons__ssu-L02-1.webp", "lessons__ssu-L02-2.webp"], "09-114": ["lessons__ssu-L04-1.webp"], "09-120": ["lessons__ssu-L07-1.webp", "lessons__ssu-L07-2.webp"], "09-115": ["lessons__ssu-L09-1.webp", "lessons__ssu-L09-2.webp"], "09-119": ["lessons__ssu-L88-1.webp", "lessons__ssu-L88-2.webp"], "09-112": ["lessons__ssu-L90-1.webp"], "09-077": ["lessons__d-s9-an1.webp"], "09-078": ["lessons__d-s9-an2.webp"], "09-082": ["lessons__d-s9-an6.webp"], "09-083": ["lessons__d-s9-an7.webp"], "09-085": ["lessons__d-s9-an9.webp"], "09-086": ["lessons__d-s9-an10.webp"]};
var VID={"day004": "09-111", "day005": "09-113", "day007": "09-109", "day008": "09-112", "day010": "09-115", "day011": "09-116", "day012": "09-117", "day013": "09-120", "day014": "09-033", "day016": "18-003", "day017": "09-086", "day023": "18-011", "day027": "10-013", "day028": "10-014", "day030": "09-083", "d-s1-g6": "09-006", "d-s11-r4": "12-037", "d-s11-r5": "12-038", "d-s16-d8": "16-062", "d-s16-d10": "16-064", "d-s16-d12": "16-066", "d-s17-pl1": "16-055", "d-s17-pl10": "16-070", "d-s17-pl11": "16-071", "d-s8-ml10": "09-075", "d-s8-ml11": "09-076", "d-s9-an5": "09-081"};
if(typeof MIMG!=='undefined'){
  for(var k in IMG){
    var arr=MIMG[k]||(MIMG[k]=[]);
    for(var i=0;i<IMG[k].length;i++){if(arr.indexOf(IMG[k][i])<0)arr.push(IMG[k][i])}
  }
}
if(typeof VMEDIA!=='undefined'){
  for(var f in VID){
    for(var j=0;j<VMEDIA.length;j++){
      if(VMEDIA[j].f===f){
        var v=VMEDIA[j],lid=VID[f];
        v.l=lid;
        if(typeof VM_L!=='undefined'){
          var lst=VM_L[lid]||(VM_L[lid]=[]);
          var dup=false;for(var z=0;z<lst.length;z++)if(lst[z].f===f)dup=true;
          if(!dup)lst.push(v);
        }
        break;
      }
    }
  }
}
})();
