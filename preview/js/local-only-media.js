(function () {
  'use strict';
  var message = 'الفيديو مش متاح';
  var localOrigin = 'https://appassets.androidplatform.net';
  function packagedPath(raw) {
    try {
      var u=new URL(raw, document.baseURI);
      if (u.origin === localOrigin && /^(\/media\/|\/img\/lessons\/)/.test(u.pathname)) return u.pathname.slice(1);
      if (u.protocol === 'file:' && /^\/android_asset\/www\/(media\/|img\/lessons\/)/.test(u.pathname)) return u.pathname.slice('/android_asset/www/'.length);
    } catch(e) { }
    return '';
  }
  window.MDM_mediaUrl = function (raw) {
    if (!raw || !window.MidmarNative) return raw;
    var p = packagedPath(raw);
    return p ? localOrigin + '/' + p : raw;
  };
  window.MDM_videoAvailable = function (raw) {
    if (!raw) return false;
    var p=packagedPath(raw);
    if (p && window.MidmarNative && MidmarNative.localVideoAvailable) return !!MidmarNative.localVideoAvailable(p);
    return !external(raw);
  };
  var CARD_SEL = '.mpCard,.ytSecCard,.secVid,.vidCard,.lesVid,.xd-card,.ytLessonCard,.lessonVid';
  function dropCard(el) {
    var card = el.closest ? el.closest(CARD_SEL) : null;
    if (!card) {
      var p = el.parentElement, hops = 0;
      while (p && hops < 6) {
        try { if (p.matches && p.matches(CARD_SEL)) { card = p; break; } } catch (e) {}
        p = p.parentElement; hops++;
      }
    }
    /* كارت المحتوى (.xd-card) مالوش دعوة يتشال لما يبقى جواه لينك خارجي —
       ده بيمسح معلومة كاملة. بنشيل العنصر نفسه بس. */
    if (card && card.classList && card.classList.contains('xd-card')) { if (el.parentNode) el.parentNode.removeChild(el); return; }
    if (card && card.parentNode) { card.parentNode.removeChild(card); return; }
    if (el.parentNode) el.parentNode.removeChild(el);
  }
  function fallback(v) {
    if (!v || v.dataset.mdmUnavailable) return;
    v.dataset.mdmUnavailable = '1';
    try { var _c = v.closest && v.closest('#d50vid'); if (_c) _c.setAttribute('data-mounted', '1'); } catch (e) {}
    dropCard(v);
  }
  function external(raw) {
    if (!raw) return false;
    try {
      var url = new URL(raw, document.baseURI);
      if (url.origin === localOrigin && /^(\/media\/|\/img\/lessons\/)/.test(url.pathname)) return false;
      return ['http:','https:','mailto:','tel:','intent:','market:'].includes(url.protocol) && url.origin !== location.origin;
    } catch (e) { return false; }
  }
  function check(node) {
    if (!(node instanceof Element)) return;
    var list = node.matches('a[href], [onclick], video, audio, source[src], img[src], iframe[src]') ? [node] : [];
    Array.prototype.push.apply(list,node.querySelectorAll('a[href], [onclick], video, audio, source[src], img[src], iframe[src]'));
    list.forEach(function (el) {
      if (!el.isConnected) return;
      /* مشغّل فيديو المستخدم نفسه في «حلّل ماتش»: مشغّل مقصود، مش محتوى خارجي */
      try { if (el.closest && el.closest('[data-ma-keep]')) return; } catch (e) {}
      if (el.tagName === 'A' && external(el.getAttribute('href'))) {
        /* لينكات المصادر (.srcl داخل بلوك .srcd) مقصودة تتفتح برة التطبيق — متتشالش */
        if (el.classList && el.classList.contains('srcl')) {
          if (el.getAttribute('data-mdmsrc') === '1') return;
          var _u = el.getAttribute('href') || '';
          el.setAttribute('data-mdmsrc', '1');
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener');
          el.setAttribute('onclick', "event.preventDefault();try{if(window.MidmarNative&&MidmarNative.openExternal){MidmarNative.openExternal('" + _u.replace(/'/g, "\\'") + "')}else{window.open('" + _u.replace(/'/g, "\\'") + "','_blank')}}catch(e){}");
          return;
        }
        /* كارت «فيديو يوتيوب» مقصود يفتح على النت — بنحوّله لفتح خارجي بدل ما نشيل اللينك ونسيب كارت بلا زرار */
        var _inYtCard = (el.closest && el.closest('.secYt'));
        if (el.getAttribute('data-mdmsrc') === '1') return;
        if (_inYtCard && (/youtu\.be|youtube\.com/i.test(el.href) || /يوت\.وب/i.test(el.textContent))) {
          var _yu = el.getAttribute('href') || '';
          el.setAttribute('data-mdmsrc', '1');
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener');
          el.setAttribute('onclick', "event.preventDefault();try{if(window.MidmarNative&&MidmarNative.openExternal){MidmarNative.openExternal('" + _yu.replace(/'/g, "\\'") + "')}else{window.open('" + _yu.replace(/'/g, "\\'") + "','_blank')}}catch(e){}");
          return;
        }
        if (/يوت.وب|شاهد الفيديو|شوف الماتش/i.test(el.textContent) || /youtu\.be|youtube\.com/i.test(el.href)) {
          dropCard(el);
        } else {
          var text=document.createElement('span'); text.textContent=el.textContent;
          if (!/^(افتح|شوف|شاهد|اعرض)(\s|$)/.test(text.textContent.trim()) && !/^افتح المصدر/.test(text.textContent.trim())) el.replaceWith(text);
          else el.remove();
        }
      } else if (el.tagName === 'IFRAME' && el.getAttribute('data-mdm-yt') === '1') {
        /* مشغّل يوتيوب جوه التطبيق: مقصود، مش محتوى خارجي */
        return;
      } else if (el.tagName === 'IFRAME' && external(el.getAttribute('src'))) fallback(el);
      else if (/^(VIDEO|AUDIO|SOURCE|IMG)$/.test(el.tagName)) {
        var source = el.getAttribute('src');
        if (source) {
          var p = packagedPath(source);
          if (el.tagName === 'VIDEO' && window.MidmarNative && MidmarNative.localVideoAvailable && p && !MidmarNative.localVideoAvailable(p)) { fallback(el); return; }
          var url = window.MDM_mediaUrl(source);
          if (url !== source) el.setAttribute('src', url);
          else if (el.tagName === 'VIDEO' && external(source)) fallback(el);
          if (el.tagName === 'SOURCE' && url !== source && el.parentElement && typeof el.parentElement.load === 'function') el.parentElement.load();
        }
      } else if (el.hasAttribute('onclick')) {
        var code=el.getAttribute('onclick') || '';
        /* كروت يوتيوب مش وسائط محلية: بتفتح على النت بشكل مقصود — الحارس ميشيلهاش.
           بنشيل بس كروت الفيديو المحلي اللي ملفها مش موجود. */
        if (/\b(?:MDM\.(?:openLessonVideo|openSectionVideo)|MidmarNative\.openExternal)\s*\(/.test(code) && /media\/|file:|appassets/.test(code)) {
          el.removeAttribute('onclick');
          if (/يوت.وب|فيديو|ماتش/i.test(el.textContent) || /youtu\.be|youtube\.com/i.test(code)) fallback(el);
          else if (el.tagName === 'BUTTON') el.remove();
        }
      }
    });
  }
  function start() { check(document.body); }
  var obs=new MutationObserver(function (changes) {
    changes.forEach(function (c) {
      if (c.type==='attributes') check(c.target);
      else c.addedNodes.forEach(check);
    });
  });
  obs.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href','src','onclick']});
  document.addEventListener('error',function(e){
    var t=e.target;
    if (t && t.closest && t.closest('[data-ma-keep]')) return;
    if (t && t.tagName==='VIDEO' && window.MDM_mediaUrl(t.getAttribute('src')) === t.getAttribute('src')) fallback(t);
    else if(t && t.tagName==='SOURCE' && t.parentNode && t.parentNode.tagName==='VIDEO') {
      var v=t.parentNode;if (t===v.querySelector('source:last-of-type')) fallback(v);
    }
  },true);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(a&&a.classList&&a.classList.contains('srcl')&&a.closest&&a.closest('.srcd'))return;
    if(a&&external(a.getAttribute('href'))){e.preventDefault(); e.stopImmediatePropagation();}
  },true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
