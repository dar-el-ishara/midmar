/* مِضمار — تنزيل كل الدروس أوفلاين.
   زرار واحد بيحمّل حِزم الدروس الـ١٧ في كاش الـservice worker. التقدم حقيقي (حزمة من حزمة)،
   والكمال من حيث وقف (بيتخطى اللي متكاش فعلًا)، والإلغاء بيوقف على طول.
   الحالة بتتقرأ من الكاش نفسه (مصدر الحقيقة) + تاريخ آخر تنزيل محفوظ في الكاش، مش في localStorage بس.
   الحجم: 6,364,149 بايت على السلك (gzip) — مقاس بـcurl على الحزم الـ١٧ من الموقع المنشور. */
(function(){
  var WIRE_BYTES=7026636;   /* 6,364,149 حزم الدروس + 662,487 صور الرئيسية — مقاسين على السلك من المنشور */
  var STORE_BYTES=36379632; /* مقاس فعلي في الـCache API بعد تنزيل كامل: ١٣٣ مدخل · ٣٦٬٣٧٩٬٦٣٢ بايت (الكاش بيخزن غير مضغوط) */
  var META='data/offline-meta.json';
  var running=false, cancelFlag=false, failed=[];
  var state={cached:0, total:0, meta:null, ready:false};

  function secs(){
    var out=[];
    try{
      var D=(typeof DATA!=='undefined')?DATA:window.DATA;   /* DATA معرّف بـconst — مش على window */
      (D&&D.sections||[]).forEach(function(x){if(x&&x.id)out.push(x.id)});
    }catch(e){}
    return out;
  }
  function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
  function mb(){return 'حوالي '+ar(Math.round(WIRE_BYTES/1048576))+' ميجا'}
  /* التاريخ بالكلام مش بالأرقام والشرطات — الشرطات في سياق عربي بتعمل لبس في الاتجاه */
  var MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  function dateAr(iso){try{var d=new Date(iso);return ar(d.getDate())+' '+MONTHS[d.getMonth()]+' '+ar(d.getFullYear())}catch(e){return ''}}
  function hasCache(){return !!(window.caches&&caches.match)}
  function isCached(u){return hasCache()?caches.match(u).then(function(r){return !!r}).catch(function(){return false}):Promise.resolve(false)}

  function sameOrigin(u){try{return new URL(u,location.href).origin===location.origin}catch(e){return false}}
  function collectImages(){
    var out={},add=function(u){try{var a=new URL(u,location.href);if(a.origin!==location.origin)return;if(!/\.(webp|png|jpg|jpeg|svg|gif)$/i.test(a.pathname))return;out[a.href]=1}catch(e){}};
    try{performance.getEntriesByType('resource').forEach(function(e){add(e.name)})}catch(e){}
    try{
      var els=document.querySelectorAll('*');
      for(var i=0;i<els.length;i++){
        var bg=getComputedStyle(els[i]).backgroundImage;
        if(bg&&bg!=='none'){
          var m=bg.match(/url\(["']?([^"')]+)["']?\)/g)||[];
          m.forEach(function(x){var u=x.replace(/^url\(["']?/,'').replace(/["']?\)$/,'');add(u)});
        }
      }
    }catch(e){}
    return Object.keys(out);
  }
  function chunkURLs(){var out=[];secs().forEach(function(s){var n=(typeof CHUNK_PARTS!=='undefined'&&CHUNK_PARTS[s])||1;for(var i=1;i<=n;i++)out.push('data/lessons/'+s+'.'+i+'.js')});return out}
  function allURLs(){var a=chunkURLs().map(function(u){return new URL(u,location.href).href});return a.concat(collectImages())}
  function cachedSet(){
    if(!hasCache())return Promise.resolve({});
    return caches.keys().then(function(ks){
      return Promise.all(ks.map(function(k){return caches.open(k).then(function(c){return c.keys()})}));
    }).then(function(lists){
      var set={};lists.forEach(function(l){l.forEach(function(r){set[r.url]=1})});return set;
    }).catch(function(){return {}});
  }
  function refresh(){
    var urls=allURLs(); state.total=urls.length;
    return cachedSet().then(function(set){
      var n=0;urls.forEach(function(u){if(set[u])n++});
      state.cached=n;state.ready=true;
      return caches.match(META).then(function(r){return r?r.json():null}).catch(function(){return null});
    }).then(function(m){state.meta=m;return true}).catch(function(){state.ready=true});
  }
  function saveMeta(){
    if(!hasCache())return Promise.resolve();
    try{
      return caches.open('midmar-offline-meta').then(function(c){
        return c.put(META,new Response(JSON.stringify({date:new Date().toISOString(),total:state.total}),{headers:{'content-type':'application/json'}}));
      }).catch(function(){});
    }catch(e){return Promise.resolve()}
  }

  function bar(){
    var pct=state.total?Math.round(state.cached/state.total*100):0;
    return '<div class="pbar" style="margin-top:10px"><i style="width:'+pct+'%"></i></div>'
      +'<p class="hint" style="margin:6px 0 0" id="mdm-off-count">'+ar(state.cached)+' من '+ar(state.total)+' ملف · '+ar(pct)+'٪</p>';
  }

  window.mdmOffHTML=function(){
    var n=state.total||secs().length, allDone=(n>0&&state.cached>=n);
    var h='<div class="card" id="mdm-off-card" style="margin-top:12px">';
    h+='<b style="font-size:14px">الدروس أوفلاين</b>';
    if(running){
      h+='<p class="hint" style="margin:6px 0 0">بيتنزّل دلوقتي — سيب التطبيق مفتوح لحد ما يخلص.</p>';
      h+=bar();
      h+='<button class="btn ghost sm" style="margin-top:10px" onclick="mdmOffCancel()">إلغاء</button>';
    } else if(allDone&&!failed.length){
      h+='<p style="margin:8px 0 0;font-size:13.5px"><b>كل الدروس متاحة أوفلاين ✓</b></p>';
      h+='<p class="hint" style="margin:4px 0 0">'+ar(n)+' ملف'+(state.meta&&state.meta.date?' · آخر تنزيل: '+dateAr(state.meta.date):'')+'</p>';
      h+='<button class="btn ghost sm" style="margin-top:10px" onclick="mdmOffStart()">حدّث التنزيل</button>';
    } else {
      h+='<p class="hint" style="margin:6px 0 0">نزّل كل الدروس مرة واحدة على الواي فاي، وبعدها التطبيق يشتغل من غير نت. الحجم '+mb()+' (بيتحجز على الجهاز حوالي '+ar(Math.round(STORE_BYTES/1048576))+' ميجا) · '+ar(n)+' حزمة.</p>';
      if(state.cached>0)h+='<p class="hint" style="margin:4px 0 0">متكاش عندك '+ar(state.cached)+' من '+ar(n)+' حزمة — بيكمّل من حيث وقف.</p>';
      h+='<button class="btn" style="margin-top:10px;width:100%" onclick="mdmOffStart()">نزّل كل الدروس عشان تشتغل من غير نت</button>';
      if(failed.length){
        h+='<p class="hint" style="margin:8px 0 0;color:#B4232A">فشلت '+ar(failed.length)+' حزمة من '+ar(n)+'.</p>';
        h+='<button class="btn ghost sm" style="margin-top:8px" onclick="mdmOffStart()">جرّب التانيين تاني</button>';
      }
    }
    h+='</div>';
    return h;
  };

  function paint(){
    var el=document.getElementById('mdm-off-card');
    if(!el)return;
    var tmp=document.createElement('div');tmp.innerHTML=window.mdmOffHTML();
    var fresh=tmp.firstChild;
    if(fresh)el.parentNode.replaceChild(fresh,el);
  }

  window.mdmOffStart=function(){
    if(running)return;
    var urls=allURLs();
    if(!urls.length)return;
    running=true;cancelFlag=false;failed=[];state.total=urls.length;
    paint();
    cachedSet().then(function(set){
      (function step(i){
        if(cancelFlag||i>=urls.length){
          running=false;
          return saveMeta().then(function(){return refresh()}).then(function(){paint()});
        }
        var u=urls[i];
        if(set[u]){state.cached++;paint();return step(i+1)}
        return fetch(u).then(function(r){
          if(!r||!r.ok)throw new Error('http');
          return r.arrayBuffer();
        }).then(function(){state.cached++;paint();step(i+1)})
          .catch(function(){failed.push(u);paint();step(i+1)});
      })(0);
    });
  };
  window.mdmOffCancel=function(){cancelFlag=true};

  /* تركيب الزرار في الرئيسية والإعدادات من غير ما نلمس index.html */
  function wrap(name){
    if(typeof window[name]!=='function')return;
    var orig=window[name];
    window[name]=function(){return orig.apply(this,arguments)+window.mdmOffHTML()};
  }
  wrap('vHome');wrap('vSettings');
  refresh().then(function(){
    try{if(typeof window.render==='function')window.render()}catch(e){}
  });
})();
