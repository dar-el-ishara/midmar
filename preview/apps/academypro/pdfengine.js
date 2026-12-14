/* محرك الطباعة العربية: النص بيتبعت لـ pdf-lib/fontkit زي ما هو (من غير reshaper)،
   والـbidi بيتعمل هنا على مستوى المقاطع (عربي / أرقام / لاتيني) وكل سطر ملفوف بـActualText. */
(function (g) {
  const PL = () => g.PDFLib;
  const MM = 72 / 25.4;
  const SIZES = { A4: [210, 297], A5: [148, 210], A3: [297, 420] };
  const COLORS = {
    ink: [31, 35, 40], red: [200, 16, 46], bg: [255, 250, 240],
    card: [239, 230, 210], line: [226, 217, 198], white: [255, 255, 255], mute: [100, 96, 88]
  };
  const rgbc = c => PL().rgb(c[0] / 255, c[1] / 255, c[2] / 255);

  // ---------- تصنيف الحروف ----------
  function isAr(c) { return (c >= 0x0600 && c <= 0x06FF && !isDig(c) && !(c >= 0x66A && c <= 0x66C)) || (c >= 0x0750 && c <= 0x077F) || (c >= 0xFB50 && c <= 0xFDFF) || (c >= 0xFE70 && c <= 0xFEFF) || c === 0x200F; }
  function isDig(c) { return (c >= 0x30 && c <= 0x39) || (c >= 0x660 && c <= 0x669) || (c >= 0x6F0 && c <= 0x6F9); }
  function isLat(c) { return (c >= 0x41 && c <= 0x5A) || (c >= 0x61 && c <= 0x7A) || (c >= 0xC0 && c <= 0x24F); }
  const NUMSEP = new Set(['.', ',', ':', '/', '-', '٫', '٬', '%', '+']);
  const MIRROR = { '(': ')', ')': '(', '[': ']', ']': '[', '<': '>', '>': '<', '«': '»', '»': '«' };

  // يرجع مقاطع بالترتيب المنطقي: {t, d:'r'|'l', k:'ar'|'num'|'lat'|'neu'}
  function runs(text) {
    text = String(text).replace(/[0-9]/g, x => '0123456789'[x]);
    const ch = Array.from(text);
    const type = ch.map(s => {
      const c = s.codePointAt(0);
      if (isAr(c)) return 'R';
      if (isDig(c)) return 'D';
      if (c >= 0x66A && c <= 0x66C) return 'N';
      if (isLat(c)) return 'L';
      if (c >= 0x64B && c <= 0x65F) return 'R';
      return 'N';
    });
    // رقم مركّب: أرقام وبينها فواصل
    for (let i = 1; i < ch.length - 1; i++) {
      if (type[i] === 'N' && NUMSEP.has(ch[i]) && type[i - 1] === 'D' && type[i + 1] === 'D') type[i] = 'D';
    }
    // اتجاه كل حرف: R عربي، D/L شمال-يمين. المحايد حسب الجيران.
    const dir = type.map(t => (t === 'R' ? 'r' : t === 'N' ? null : 'l'));
    for (let i = 0; i < ch.length; i++) {
      if (dir[i] !== null) continue;
      let j = i; while (j < ch.length && dir[j] === null) j++;
      const prev = i > 0 ? dir[i - 1] : null, next = j < ch.length ? dir[j] : null;
      // المحايد بين لاتيني/رقم من الجهتين بيتبعهم (ماعدا المسافة قبل/بعد رقم داخل جملة عربية)
      const d = (prev === 'l' && next === 'l' && /^[ .\-/:'_&@#]*$/.test(ch.slice(i, j).join('')) && ch.slice(i, j).length <= 1 && type[i - 1] === 'L' && type[j] === 'L') ? 'l' : 'r';
      for (let k = i; k < j; k++) dir[k] = d;
    }
    const out = [];
    for (let i = 0; i < ch.length; i++) {
      let t = ch[i];
      if (dir[i] === 'r' && MIRROR[t]) t = MIRROR[t];
      const k = type[i] === 'R' ? 'ar' : type[i] === 'D' ? 'num' : type[i] === 'L' ? 'lat' : 'neu';
      const last = out[out.length - 1];
      if (last && last.d === dir[i] && (dir[i] === 'r' || true)) { last.t += t; if (k !== 'neu' && last.k === 'neu') last.k = k; else if (k !== 'neu' && last.k !== k) last.k = 'mix'; }
      else out.push({ t, d: dir[i], k });
    }
    return out;
  }

  class Engine {
    constructor() { this.cache = {}; }
    async init(fontBytes, boldBytes) {
      const { PDFDocument } = PL();
      this.doc = await PDFDocument.create();
      this.doc.registerFontkit(g.fontkit);
      this.font = await this.doc.embedFont(fontBytes, { subset: false });
      this.fontB = boldBytes ? await this.doc.embedFont(boldBytes, { subset: false }) : this.font;
    }
    // pdf-lib بيبني مصفوفة العروض /W من الحروف اللي ليها Unicode بس — فالجلايفات المركّبة (lig / presentation forms)
    // بتاخد العرض الافتراضي 1000 وبتتراكب. بنكتب /W كاملة لكل جلايفات الخط.
    async fixWidths() {
      const { PDFName, PDFNumber, PDFArray } = PL();
      const ctx = this.doc.context;
      for (const f of new Set([this.font, this.fontB])) {
        await f.embed();
        const fkf = f.embedder.font, sc = 1000 / fkf.unitsPerEm;
        const t0 = ctx.lookup(f.ref), desc = ctx.lookup(t0.get(PDFName.of('DescendantFonts')));
        const cid = ctx.lookup(desc.get(0));
        const ws = []; for (let i = 0; i < fkf.numGlyphs; i++) ws.push(PDFNumber.of(Math.round(fkf.getGlyph(i).advanceWidth * sc)));
        cid.set(PDFName.of('W'), ctx.obj([0, ctx.obj(ws)]));
      }
    }
    // عرض مقطع واحد (من غير bidi)
    _w(s, size, b) { return (b ? this.fontB : this.font).widthOfTextAtSize(s, size); }
    // عرض نص بالكامل (bidi) — الأرقام حرف حرف
    width(text, size, b) {
      let w = 0;
      for (const r of runs(text)) w += this._runW(r, size, b);
      return w;
    }
    _runW(r, size, b) {
      if (r.d === 'r') return this._w(r.t, size, b);
      // مقطع شمال-يمين: لاتيني كله مرة، والأرقام العربية حرف حرف
      let w = 0;
      for (const seg of this._ltrSegs(r.t)) w += seg.digits ? Array.from(seg.t).reduce((a, c) => a + this._w(c, size, b), 0) : this._w(seg.t, size, b);
      return w;
    }
    _ltrSegs(t) {
      const out = [];
      for (const c of Array.from(t)) {
        const cp = c.codePointAt(0);
        const dg = (cp >= 0x660 && cp <= 0x669) || (cp >= 0x6F0 && cp <= 0x6F9) || c === '٫' || c === '٬';
        const last = out[out.length - 1];
        if (last && last.digits === dg) last.t += c; else out.push({ t: c, digits: dg });
      }
      return out;
    }
    // رسم سطر بحيث تكون حافته اليمنى عند xr. align: 'r' | 'l' | 'c' (xr = الحافة اليمنى / أو اليسرى / المنتصف)
    line(page, text, x, y, size, o = {}) {
      text = String(text == null ? '' : text);
      if (!text) return 0;
      const color = rgbc(o.color || COLORS.ink);
      const w = this.width(text, size, o.bold);
      let right = x;
      if (o.align === 'l') right = x + w; else if (o.align === 'c') right = x + w / 2;
      const rs = runs(text);
      const { PDFName, PDFString, PDFHexString, PDFOperator, PDFDict } = PL();
      const hex = utf16hex(text);
      const ctx = this.doc.context;
      const props = ctx.obj({ ActualText: PDFHexString.of(hex) });
      page.pushOperators(PDFOperator.of('BDC', [PDFName.of('Span'), props]));
      let cx = right; // نمشي من اليمين لليسار بترتيب المقاطع المنطقي
      const draw = (s, xx, bold) => {
        page.drawText(s, { x: xx, y, size, font: bold ? this.fontB : this.font, color });
      };
      for (const r of rs) {
        const rw = this._runW(r, size, o.bold);
        const left = cx - rw;
        if (r.d === 'r') draw(r.t, left, o.bold);
        else {
          let px = left;
          for (const seg of this._ltrSegs(r.t)) {
            if (seg.digits) for (const c of Array.from(seg.t)) { draw(c, px, o.bold); px += this._w(c, size, o.bold); }
            else { draw(seg.t, px, o.bold); px += this._w(seg.t, size, o.bold); }
          }
        }
        cx = left;
      }
      page.pushOperators(PDFOperator.of('EMC', []));
      if (o.underline) page.drawLine({ start: { x: right - w, y: y - size * 0.15 }, end: { x: right, y: y - size * 0.15 }, thickness: 0.6, color });
      return w;
    }
    // تقسيم نص لسطور بعرض أقصى
    wrap(text, size, maxW) {
      const out = [];
      for (const para of String(text == null ? '' : text).split('\n')) {
        const words = para.split(/\s+/).filter(Boolean);
        if (!words.length) { out.push(''); continue; }
        let cur = '';
        for (const w of words) {
          const t = cur ? cur + ' ' + w : w;
          if (this.width(t, size) <= maxW || !cur) cur = t; else { out.push(cur); cur = w; }
        }
        // كلمة أطول من العرض: نقطّعها
        out.push(cur);
      }
      const fin = [];
      for (const l of out) {
        if (this.width(l, size) <= maxW) { fin.push(l); continue; }
        let cur = '';
        for (const c of Array.from(l)) { if (this.width(cur + c, size) > maxW && cur) { fin.push(cur); cur = c; } else cur += c; }
        fin.push(cur);
      }
      return fin;
    }
  }
  function utf16hex(s) {
    let h = 'FEFF';
    for (let i = 0; i < s.length; i++) h += s.charCodeAt(i).toString(16).padStart(4, '0').toUpperCase();
    return h;
  }

  // ---------- مستند بصفحات وجداول ----------
  // opts: {size:'A4', landscape, margin:mm, title, subtitle, orgName, nA (دالة تحويل الأرقام), footerNote}
  class Doc {
    constructor(eng, opts) {
      this.e = eng; this.o = Object.assign({ size: 'A4', landscape: false, margin: 15 }, opts);
      let [w, h] = SIZES[this.o.size] || SIZES.A4;
      if (this.o.landscape) [w, h] = [h, w];
      this.W = w * MM; this.H = h * MM; this.m = this.o.margin * MM;
      this.k = Math.max(0.8, Math.min(1.4, (Math.min(w, h) / 210))); // مقياس الخط حسب المقاس
      this.pages = [];
      this.nA = this.o.nA || (x => String(x));
      this.newPage(true);
    }
    fs(n) { return n * this.k; }
    newPage(first) {
      this.page = this.e.doc.addPage([this.W, this.H]);
      this.page.drawRectangle({ x: 0, y: 0, width: this.W, height: this.H, color: rgbc(COLORS.white) });
      this.pages.push(this.page);
      this.y = this.H - this.m;
      this.header(first);
    }
    header(first) {
      const p = this.page, e = this.e, o = this.o, R = this.W - this.m, L = this.m;
      if (first || o.repeatHeader) {
        const hh = this.fs(first ? 40 : 24);
        p.drawRectangle({ x: L, y: this.y - hh, width: R - L, height: hh, color: rgbc(COLORS.ink) });
        p.drawRectangle({ x: R - 5, y: this.y - hh, width: 5, height: hh, color: rgbc(o.accent || COLORS.red) });
        let orgX = L + 12;
        if (first && o.logo) { const lh = hh - 8, lw = Math.min(lh * o.logo.width / o.logo.height, lh * 2.2), lhh = lw * o.logo.height / o.logo.width; p.drawRectangle({ x: L + 4, y: this.y - hh + 4, width: lw + 8, height: lh, color: rgbc(COLORS.white) }); p.drawImage(o.logo, { x: L + 8, y: this.y - hh + 4 + (lh - Math.min(lhh, lh)) / 2, width: lw * Math.min(1, lh / lhh), height: Math.min(lhh, lh) }); orgX = L + lw + 22; }
        if (first) {
          const tR = R - 14, area = tR - orgX;
          let ts = this.fs(17), tw = e.width(o.title || '', ts, true);
          if (area > 40 && tw > area) { ts = Math.max(this.fs(9), ts * area / tw); tw = e.width(o.title || '', ts, true); }
          if (o.orgName) {
            const avail = tR - tw - 12 - orgX;
            if (avail > 30) {
              let os = this.fs(11); const ow = e.width(o.orgName, os);
              if (ow > avail) os = Math.max(this.fs(7.5), os * avail / ow);
              if (e.width(o.orgName, os) <= avail + 0.5) e.line(p, o.orgName, orgX, this.y - this.fs(18), os, { color: COLORS.white, align: 'l' });
            }
          }
          e.line(p, o.title || '', tR, this.y - this.fs(18), ts, { color: COLORS.white, bold: true });
          if (o.subtitle) e.line(p, o.subtitle, R - 14, this.y - this.fs(33), this.fs(10.5), { color: COLORS.line });
        } else {
          e.line(p, o.title || '', R - 14, this.y - this.fs(16), this.fs(12), { color: COLORS.white, bold: true });
        }
        this.y -= hh + this.fs(10);
      }
    }
    signBlock() {
      const o = this.o; if (!o.signer) return;
      this.need(this.fs(60)); this.y -= this.fs(24); const R = this.W - this.m;
      this.e.line(this.page, o.signerTitle || 'المسؤول', R, this.y, this.fs(11), { bold: true });
      this.e.line(this.page, o.signer, R, this.y - this.fs(16), this.fs(11));
      this.page.drawLine({ start: { x: R - 150, y: this.y - this.fs(44) }, end: { x: R, y: this.y - this.fs(44) }, thickness: 0.7, color: rgbc(COLORS.mute) });
      this.e.line(this.page, 'التوقيع', R, this.y - this.fs(56), this.fs(9), { color: COLORS.mute });
      this.y -= this.fs(60);
    }
    footerAll() {
      const n = this.pages.length;
      this.pages.forEach((p, i) => {
        const y = this.m * 0.55;
        p.drawLine({ start: { x: this.m, y: y + this.fs(10) }, end: { x: this.W - this.m, y: y + this.fs(10) }, thickness: 0.6, color: rgbc(COLORS.line) });
        this.e.line(p, 'صفحة ' + this.nA(i + 1) + ' من ' + this.nA(n), this.W / 2, y, this.fs(8.5), { color: COLORS.mute, align: 'c' });
        if (this.o.footerNote) this.e.line(p, this.o.footerNote, this.W - this.m, y, this.fs(8.5), { color: COLORS.mute });
        if (this.o.contact) this.e.line(p, this.o.contact, this.W / 2, y - this.fs(11), this.fs(8.5), { color: COLORS.mute, align: 'c' });
        if (this.o.stamp) this.e.line(p, this.o.stamp, this.m, y, this.fs(8.5), { color: COLORS.mute, align: 'l' });
      });
    }
    need(h) { if (this.y - h < this.m + this.fs(22)) this.newPage(false); }
    gap(h) { this.y -= h; }
    text(t, o = {}) {
      const size = this.fs(o.size || 11), lh = size * 1.55, maxW = this.W - 2 * this.m - (o.indent || 0);
      for (const l of this.e.wrap(t, size, maxW)) {
        this.need(lh);
        this.e.line(this.page, l, this.W - this.m - (o.indent || 0), this.y - size, size, o);
        this.y -= lh;
      }
    }
    h2(t) {
      const size = this.fs(13.5); this.need(size * 3);
      this.y -= size * 0.4;
      this.e.line(this.page, t, this.W - this.m, this.y - size, size, { bold: true });
      this.y -= size * 1.25;
      this.page.drawLine({ start: { x: this.m, y: this.y }, end: { x: this.W - this.m, y: this.y }, thickness: 1.2, color: rgbc(COLORS.red) });
      this.y -= size * 0.6;
    }
    // حقول (اسم: قيمة) في شبكة عمودين أو أكتر
    fields(items, cols = 2) {
      const size = this.fs(10.5), cw = (this.W - 2 * this.m) / cols;
      for (let i = 0; i < items.length; i += cols) {
        const row = items.slice(i, i + cols);
        const prep = row.map(([k, v]) => ({ k, lines: this.e.wrap(String(v == null || v === '' ? '—' : v), size, cw - this.fs(14)) }));
        const h = Math.max(...prep.map(p => (1 + p.lines.length) * size * 1.5)) + this.fs(6);
        this.need(h);
        prep.forEach((p, j) => {
          const xr = this.W - this.m - j * cw;
          this.page.drawRectangle({ x: xr - cw + 3, y: this.y - h + 2, width: cw - 6, height: h - 4, color: rgbc(COLORS.bg), borderColor: rgbc(COLORS.line), borderWidth: 0.7 });
          this.e.line(this.page, p.k, xr - 8, this.y - size * 1.2, size * 0.88, { color: COLORS.red, bold: true });
          p.lines.forEach((l, n) => this.e.line(this.page, l, xr - 8, this.y - size * (2.55 + n * 1.5), size, {}));
        });
        this.y -= h;
      }
      this.y -= this.fs(4);
    }
    // جدول: cols [{h, w (نسبة), align}] بترتيب من اليمين لليسار. rows: مصفوفة نصوص
    table(cols, rows, o = {}) {
      const size = this.fs(o.size || 10), pad = this.fs(4);
      const total = cols.reduce((a, c) => a + (c.w || 1), 0), full = this.W - 2 * this.m;
      const ws = cols.map(c => (c.w || 1) / total * full);
      const drawHead = () => {
        const hh = size * 2.1; this.need(hh * 2);
        this.page.drawRectangle({ x: this.m, y: this.y - hh, width: full, height: hh, color: rgbc(COLORS.card), borderColor: rgbc(COLORS.line), borderWidth: 0.7 });
        let xr = this.W - this.m;
        cols.forEach((c, i) => { this.e.line(this.page, c.h, xr - pad, this.y - size * 1.4, size * 0.95, { bold: true }); xr -= ws[i]; });
        this.y -= hh;
      };
      drawHead();
      const minH = size * (o.rowLines || 1) * 1.45 + pad * 2;
      rows.forEach((row, ri) => {
        const cells = row.map((v, i) => this.e.wrap(String(v == null ? '' : v), size, ws[i] - pad * 2));
        const h = Math.max(minH, Math.max(...cells.map(c => c.length)) * size * 1.45 + pad * 2);
        if (this.y - h < this.m + this.fs(22)) { this.newPage(false); drawHead(); }
        let xr = this.W - this.m;
        this.page.drawRectangle({ x: this.m, y: this.y - h, width: full, height: h, color: rgbc(ri % 2 ? COLORS.bg : COLORS.white), borderColor: rgbc(COLORS.line), borderWidth: 0.5 });
        cells.forEach((lines, i) => {
          lines.forEach((l, n) => {
            const yy = this.y - pad - size * 1.05 - n * size * 1.45;
            const al = cols[i].align;
            if (al === 'c') this.e.line(this.page, l, xr - ws[i] / 2, yy, size, { align: 'c' });
            else this.e.line(this.page, l, xr - pad, yy, size, {});
          });
          xr -= ws[i];
        });
        // خطوط عمودية
        this.y -= h;
      });
      this.y -= this.fs(6);
    }
    async save() { if (this.o.sign) this.signBlock(); this.footerAll(); await this.e.fixWidths(); return await this.e.doc.save(); }
  }

  g.PDFE = { Engine, Doc, runs, SIZES, COLORS };
  if (typeof module !== 'undefined') module.exports = g.PDFE;
})(typeof window !== 'undefined' ? window : globalThis);
