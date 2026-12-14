/* مِضمار — «ورقة الدرس» PDF: قالب الطباعة + تقسيم الصفحات.
   كل النص بيرسمه كروم نفسه (تشكيل عربي + bidi)، إحنا بنقيس ونقسّم بس.
   أي فقد نص بين المستند والصفحات = فشل، مش ورقة ناقصة. */
window.MDM_PRINT = (function () {
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var PW = 794, PH = 1123, PADX = 64, PADTOP = 56, PADBOT = 92;
  var BODY = PH - PADTOP - PADBOT; /* 975 */
  var MAXCHARS = 520;              /* أقصى طول فقرة قبل ما تتقسّم */
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function arDate(d) { return toAr(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + toAr(d.getFullYear()); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function isArr(x) { return Object.prototype.toString.call(x) === '[object Array]'; }
  function flat(x) { if (isArr(x)) { var o = []; for (var i = 0; i < x.length; i++) o.push(flat(x[i])); return o.join(' · '); } return String(x == null ? '' : x); }
  function plain(html) { return String(html == null ? '' : html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ===== تقسيم فقرة طويلة عند حدود الجمل، مع إغلاق/فتح الوسوم الناقصة ===== */
  function splitHtml(html, max) {
    var out = [], cur = '', stack = [], plainLen = 0;
    function closeAll() { var s = ''; for (var i = stack.length - 1; i >= 0; i--) s += '</' + stack[i] + '>'; return s; }
    function reopenAll() { var s = ''; for (var j = 0; j < stack.length; j++) s += '<' + stack[j] + '>'; return s; }
    function flush() {
      if (!plainLen) return;
      out.push(cur + closeAll());
      cur = reopenAll(); plainLen = 0;
    }
    var re = /<[^>]+>|[^<]+/g, m;
    while ((m = re.exec(html))) {
      var tok = m[0];
      if (tok.charAt(0) === '<') {
        var cm = tok.match(/^<\s*\/\s*([a-zA-Z0-9]+)/), om = tok.match(/^<\s*([a-zA-Z0-9]+)/);
        if (cm) { var k = stack.lastIndexOf(cm[1].toLowerCase()); if (k >= 0) stack.splice(k, 1); }
        else if (om && !/\/>$/.test(tok) && !/^(br|img|hr|input|meta)$/i.test(om[1])) stack.push(om[1].toLowerCase());
        cur += tok;
        continue;
      }
      /* تقسيم النص عند نهاية جملة (نقطة/سؤال/تعجب/فاصلة منقوطة) متبوعة بمسافة */
      var s = tok, i = 0, last = 0;
      while (i < s.length) {
        var c = s.charAt(i);
        if ((c === '.' || c === '؟' || c === '!' || c === '؛' || c === ':') && i + 1 < s.length && /\s/.test(s.charAt(i + 1))) {
          var piece = s.slice(last, i + 1) + ' ';
          if (plainLen + piece.length > max && plainLen > 0) flush();
          cur += piece; plainLen += piece.length;
          last = i + 1;
          while (last < s.length && /\s/.test(s.charAt(last))) last++;
          i = last;
          continue;
        }
        i++;
      }
      if (last < s.length) {
        var rest = s.slice(last);
        if (plainLen + rest.length > max && plainLen > 0) flush();
        cur += rest; plainLen += rest.length;
      }
    }
    if (plainLen) out.push(cur + closeAll());
    if (!out.length) out.push(html);
    return out;
  }

  function chunkList(items, per) { var g = []; for (var i = 0; i < items.length; i += per) g.push(items.slice(i, i + per)); return g.length ? g : [[]]; }

  /* ===== بناء بلوكات الورقة ===== */
  function blockHtml(b) {
    var out = [], t = b && b.t, x = b && b.x;
    if (t === 'h') { out.push('<div class="blk hblk"><div class="sec">' + flat(x) + '</div></div>'); return out; }
    if (t === 'warn') { splitHtml(String(x == null ? '' : x), MAXCHARS).forEach(function (h) { out.push('<div class="blk card warn"><p>' + h + '</p></div>'); }); return out; }
    if (t === 'ul') {
      var arr = isArr(x) ? x : [x];
      chunkList(arr, 5).forEach(function (grp) {
        if (!grp.length) return;
        var li = grp.map(function (it) {
          if (isArr(it) && it.length === 2) return '<li><div class="pair"><span class="pk">الخطأ:</span><span>' + it[0] + '</span></div><div class="pair ok"><span class="pk">✓ الصح:</span><span>' + it[1] + '</span></div></li>';
          return '<li>' + (isArr(it) ? it.join(' · ') : it) + '</li>';
        }).join('');
        out.push('<div class="blk card"><ul>' + li + '</ul></div>');
      });
      return out;
    }
    if (t === 'table') {
      var rows = isArr(x) ? x : [];
      chunkList(rows, 8).forEach(function (grp) {
        if (!grp.length) return;
        var tr = grp.map(function (r) {
          var cells = isArr(r) ? r : [r];
          return '<tr>' + cells.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
        }).join('');
        out.push('<div class="blk card"><table>' + tr + '</table></div>');
      });
      return out;
    }
    var txt = flat(x);
    if (!txt) return out;
    splitHtml(txt, MAXCHARS).forEach(function (h) { out.push('<div class="blk card"><p>' + h + '</p></div>'); });
    return out;
  }

  function srcBlock(x) {
    var nm = String(x.name || ''), ti = String(x.title || ''), se = String(x.section || ''), h = '';
    var urls = [];
    se = se.replace(/https?:\/\/\S+/g, function (u) { urls.push(u.replace(/[·،,]+$/, '')); return ' '; }).replace(/\s*·\s*$/, '').replace(/\s{2,}/g, ' ').trim();
    if (x.url && urls.indexOf(String(x.url)) < 0) urls.push(String(x.url));
    if (nm) h += '<div class="sn">' + esc(nm) + '</div>';
    var line = (ti && ti !== nm) ? ti : '';
    if (se) line += (line ? ' · ' : '') + se;
    if (line) h += '<div class="si">' + esc(line) + '</div>';
    if (x.as_cited && nm && nm.indexOf(String(x.as_cited)) < 0 && String(x.as_cited).indexOf(nm) < 0) h += '<div class="si">زي ما مكتوب في الدرس: ' + esc(x.as_cited) + '</div>';
    if (x.doi) h += '<div class="si"><a class="sl" href="https://doi.org/' + esc(x.doi) + '">https://doi.org/' + esc(x.doi) + '</a></div>';
    urls.forEach(function (u) { h += '<div class="si"><a class="sl" href="' + esc(u) + '">' + esc(u) + '</a></div>'; });
    if (String(x.confidence || '').trim() === 'مش متأكد') h += '<div class="si">تمرين من إعداد مِضمار · مفيش مصدر متحقق للاسم ده.</div>';
    if (x.quote_ar) h += '<div class="sq">' + esc(x.quote_ar) + '</div>';
    if (x.quote) h += '<div class="sq lat">«' + esc(x.quote) + '»</div>';
    if (x.access) h += '<div class="si">الوصول: ' + esc(x.access) + '</div>';
    if (x.license) h += '<div class="si">الترخيص: ' + esc(x.license) + '</div>';
    if (!h) return '';
    return '<div class="blk card srcb">' + h + '</div>';
  }

  var CSS = [
    "@font-face{font-family:'Cairo';src:url('ce-fonts/fonts/cairo-arabic-400.woff2') format('woff2');font-weight:400;font-display:block}",
    "@font-face{font-family:'Cairo';src:url('ce-fonts/fonts/cairo-arabic-700.woff2') format('woff2');font-weight:700;font-display:block}",
    "@font-face{font-family:'Vazirmatn';src:url('ce-fonts/fonts/vaz-arabic.woff2') format('woff2');font-weight:400;font-display:block}",
    "html,body{margin:0;padding:0;background:#090909;color:#F3E8D6;-webkit-print-color-adjust:exact;print-color-adjust:exact}",
    "body{font-family:'Cairo',sans-serif;font-size:17px;line-height:1.85;direction:rtl;text-align:right}",
    "#flow{width:" + PW + "px;padding:" + PADTOP + "px " + PADX + "px 0}",
    ".blk{margin:0 0 12px;break-inside:avoid;page-break-inside:avoid}",
    ".card{background:#171717;border:1px solid #2A2A2A;border-radius:14px;padding:12px 16px}",
    ".card.warn{border-color:#B3261E;background:#1B1210}",
    ".card p{margin:0}",
    ".ttl{font-family:'Vazirmatn';font-size:29px;line-height:1.5;margin:0 0 8px;color:#F7EDDD}",
    ".meta{color:#A99C8D;font-size:14px;margin:0 0 4px}",
    ".sec{font-family:'Vazirmatn';font-size:20px;color:#F07827;border-bottom:1px solid #2A2A2A;padding-bottom:5px;margin-top:4px}",
    "ul{margin:0;padding-inline-start:22px}li{margin:6px 0}",
    ".pair{display:flex;gap:8px}.pair .pk{color:#A99C8D;flex:0 0 auto}.pair.ok .pk{color:#E8B27C}",
    "table{width:100%;border-collapse:collapse}td{border:1px solid #2A2A2A;padding:7px 10px;font-size:15px;vertical-align:top}",
    ".sn{font-weight:700;color:#F7EDDD;unicode-bidi:plaintext;text-align:start}.si{font-size:14px;color:#A99C8D;margin-top:4px;unicode-bidi:plaintext;text-align:start}",
    ".sl{color:#E8B27C;word-break:break-all;overflow-wrap:anywhere;direction:ltr;unicode-bidi:isolate;display:inline-block;font-size:13px;text-decoration:none}",
    ".sq{font-size:14px;color:#D9CCB8;margin-top:8px;line-height:1.9}",
    ".sq.lat{direction:ltr;unicode-bidi:isolate;text-align:left;opacity:.8}",
    ".lat{direction:ltr;unicode-bidi:isolate}",
    "::-webkit-scrollbar{width:0;height:0}",
    "body{overflow-x:hidden}",
    ".pg{position:relative;width:" + PW + "px;height:" + PH + "px;overflow:hidden;background:#090909}",
    ".pg .bd{position:absolute;top:" + PADTOP + "px;left:" + PADX + "px;width:" + (PW - PADX * 2) + "px;height:" + BODY + "px;overflow:hidden}",
    ".pg .bd>*:last-child{margin-bottom:0}",
    ".pg .ft{position:absolute;bottom:22px;left:" + PADX + "px;width:" + (PW - PADX * 2) + "px;border-top:1px solid #2A2A2A;padding-top:7px;font-size:13px;color:#A99C8D;display:flex;justify-content:space-between}",
    ".pg .ft b{color:#F07827;font-weight:700}"
  ].join('\n');

  /* ===== سكربت التقسيم اللي بيتنفّذ جوه الـWebView ===== */
  var PAGINATE = [
    'window.__mdmPaginate=function(){',
    ' try{',
    '  if(document.fonts&&document.fonts.status!=="loaded")return JSON.stringify({ok:false,why:"fonts"});',
    '  var flow=document.getElementById("flow");if(!flow)return JSON.stringify({ok:false,why:"no flow"});',
    '  var blks=[].slice.call(flow.children);',
    '  var chars0=0;blks.forEach(function(b){chars0+=b.textContent.replace(/\\s/g,"").length;});',
    '  var host=document.getElementById("pages");',
    '  var name=document.body.getAttribute("data-name")||"",date=document.body.getAttribute("data-date")||"";',
    '  function isH(el){return !!(el&&el.className&&(" "+el.className+" ").indexOf(" hblk ")>=0);}',
    '  /* تجميع: العنوان (أو أكتر من عنوان متتالي) + أول كتلة بعده = وحدة واحدة */',
    '  var groups=[],buf=[];',
    '  for(var k=0;k<blks.length;k++){',
    '   if(isH(blks[k])){buf.push(blks[k]);}',
    '   else{var g=buf.concat([blks[k]]);buf=[];groups.push(g);}',
    '  }',
    '  if(buf.length)groups.push(buf);',
    '  var total=0,pg=null,bd=null,i,j;',
    '  function over(){return bd.scrollHeight>bd.clientHeight+1;}',
    '  function newPage(){',
    '   pg=document.createElement("div");pg.className="pg";',
    '   bd=document.createElement("div");bd.className="bd";',
    '   var ft=document.createElement("div");ft.className="ft";',
    '   pg.appendChild(bd);pg.appendChild(ft);host.appendChild(pg);total++;',
    '  }',
    '  newPage();',
    '  for(i=0;i<groups.length;i++){',
    '   var g=groups[i];',
    '   for(j=0;j<g.length;j++)bd.appendChild(g[j]);',
    '   if(over()){',
    '    if(bd.children.length===g.length)return JSON.stringify({ok:false,why:"group too tall",gi:i,n:g.length});',
    '    for(j=0;j<g.length;j++)bd.removeChild(g[j]);',
    '    newPage();',
    '    for(j=0;j<g.length;j++)bd.appendChild(g[j]);',
    '    if(over())return JSON.stringify({ok:false,why:"group too tall",gi:i,n:g.length});',
    '   }',
    '  }',
    '  flow.parentNode.removeChild(flow);',
    '  var fps=document.querySelectorAll(".pg");',
    '  for(i=0;i<fps.length;i++){',
    '   var f=fps[i].querySelector(".ft");',
    '   f.innerHTML="<span><b>"+name+"</b></span><span>"+date+"</span><span>صفحة "+arNum(i+1)+" من "+arNum(fps.length)+"</span>";',
    '  }',
    '  var chars1=0;[].forEach.call(document.querySelectorAll(".pg .bd"),function(x){chars1+=x.textContent.replace(/\\s/g,"").length;});',
    '  var clipped=[];[].forEach.call(document.querySelectorAll(".pg .bd"),function(x,k2){if(x.scrollHeight>x.clientHeight+1)clipped.push(k2+1);});',
    '  /* البوابة: آخر كتلة في أي صفحة مش عنوان */',
    '  var orphan=[];[].forEach.call(fps,function(p,k2){var d2=p.querySelector(".bd");if(d2&&d2.lastElementChild&&isH(d2.lastElementChild))orphan.push(k2+1);});',
    '  var ends=document.querySelectorAll("[data-end]"),lastPg=document.querySelector(".pg:last-child");',
    '  if(chars1!==chars0)return JSON.stringify({ok:false,why:"text lost",a:chars0,b:chars1});',
    '  if(clipped.length)return JSON.stringify({ok:false,why:"clipped",pages:clipped});',
    '  if(orphan.length)return JSON.stringify({ok:false,why:"orphan heading",pages:orphan});',
    '  if(ends.length!==1||!lastPg||!lastPg.querySelector("[data-end]"))return JSON.stringify({ok:false,why:"end marker"});',
    '  return JSON.stringify({ok:true,pages:total,blocks:blks.length,groups:groups.length,chars:chars0});',
    ' }catch(e){return JSON.stringify({ok:false,why:String(e)});}};',
    'function arNum(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d];});}'
  ].join('\n');

  function build(p) {
    p = p || {};
    var blocks = [];
    var head = '<div class="blk"><div class="ttl">' + esc(p.title || '') + '</div>';
    var meta = [];
    if (p.section) meta.push(esc(p.section));
    if (p.level) meta.push(esc(p.level));
    meta.push('مِضمار');
    head += '<div class="meta">' + meta.join(' · ') + '</div></div>';
    blocks.push(head);
    (p.blocks || []).forEach(function (b) { blocks = blocks.concat(blockHtml(b)); });
    var srcs = (p.sources && p.sources.length) ? p.sources : null;
    if (srcs) {
      blocks.push('<div class="blk hblk"><div class="sec">المصادر</div></div>');
      srcs.forEach(function (x) { var h = srcBlock(x || {}); if (h) blocks.push(h); });
    } else if (p.srcLine) {
      blocks.push('<div class="blk hblk"><div class="sec">المصادر</div></div>');
      String(p.srcLine).split(/\s+\+\s+|\n+/).map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (s) {
        blocks.push('<div class="blk card srcb"><div class="si">' + esc(s) + '</div></div>');
      });
    }
    if (!blocks.length) return { ok: false, why: 'empty' };
    /* علامة النهاية على آخر بلوك: البوابة بتتأكد إنها في آخر صفحة */
    blocks[blocks.length - 1] = blocks[blocks.length - 1].replace('<div class="blk', '<div data-end="1" class="blk');
    var name = p.name || '', date = p.date || arDate(new Date());
    var html = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=' + PW + ',initial-scale=1">' +
      '<title>' + esc(p.title || '') + '</title><style>' + CSS + '</style></head>' +
      '<body data-name="' + esc(name) + '" data-date="' + esc(date) + '">' +
      '<div id="flow">' + blocks.join('') + '</div><div id="pages"></div>' +
      '<script>' + PAGINATE + '</script></body></html>';
    var slug = String(p.id || 'lesson').replace(/[^a-zA-Z0-9_-]/g, '');
    var d = new Date();
    var stamp = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    return { ok: true, html: html, blocks: blocks.length, name: 'درس-' + slug + '-' + stamp + '.pdf' };
  }

  return { build: build, PW: PW, PH: PH, BODY: BODY, arDate: arDate, splitHtml: splitHtml };
})();
