/* تطبيع النص العربي — مصدر واحد للتطبيق وللبوابات.
   ممنوع أي نسخة تانية في app.js أو في أي سكربت فحص: الاتنين بيقروا من هنا. */
(function (g) {
  var AR = "٠١٢٣٤٥٦٧٨٩", FA = "۰۱۲۳۴۵۶۷۸۹";

  /* الخريطة حرف بحرف. أي حرف مش موجود بيرجع زي ما هو.
     الإبراز بيستخدم نفس الدالة دي، فأي إضافة هنا لازم تكون حرف → حرف أو حرف → فاضي. */
  function mapChar(c) {
    var k = c.charCodeAt(0);
    /* التشكيل والعلامات اللي بتتشال */
    if (k >= 0x064B && k <= 0x0652) return "";       /* فتحة ضمة كسرة سكون شدة تنوين */
    if (k === 0x0670) return "";                      /* ألف خنجرية */
    if (k === 0x0640) return "";                      /* تطويل */
    if (k >= 0x06D6 && k <= 0x06ED) return "";        /* علامات قرآنية */
    if (k >= 0x0610 && k <= 0x061A) return "";        /* علامات تشكيل زايدة */
    if (k === 0x0653 || k === 0x0654 || k === 0x0655) return ""; /* مدّة وهمزة فوق/تحت */
    /* توحيد الألف بكل أشكالها */
    if (c === "أ" || c === "إ" || c === "آ" || c === "ٱ" || c === "ٲ" || c === "ٳ") return "ا";
    if (c === "ة") return "ه";
    if (c === "ى" || c === "ی" || c === "ئ") return "ي";
    if (c === "ؤ") return "و";
    if (c === "ک") return "ك";
    /* الأرقام */
    var i = AR.indexOf(c); if (i >= 0) return String(i);
    i = FA.indexOf(c); if (i >= 0) return String(i);
    /* علامات الضرب والجمع اللي بتيجي في برامج التدريب */
    if (c === "×" || c === "✕" || c === "⨯") return "x";
    if (c === "–" || c === "—" || c === "ـ") return "-";
    /* ترقيم عربي زايد */
    if (c === "٫" || c === "٬" || c === "۔" || c === "٪") return " ";
    return c;
  }

  function mapStr(s) {
    var out = "", i, m;
    for (i = 0; i < s.length; i++) { m = mapChar(s.charAt(i)); out += m; }
    return out;
  }

  function norm(s) {
    if (Object.prototype.toString.call(s) === "[object Array]") s = s.join(" · ");
    else if (s && typeof s === "object") s = s.name_ar || s.name || s.title || "";
    if (s === null || s === undefined) s = "";
    if (typeof s !== "string") s = String(s);
    return mapStr(s).replace(/\s+/g, " ").toLowerCase().trim();
  }

  /* التوكينز: حروف وأرقام بس. الكلمة حرف واحد بتتشال إلا لو رقم. */
  function tokens(s) {
    var n = norm(s), parts = n.split(/[^\p{L}\p{N}]+/u), out = [], i, t;
    for (i = 0; i < parts.length; i++) {
      t = parts[i];
      if (!t) continue;
      if (t.length < 2 && !/^[0-9]$/.test(t)) continue;
      out.push(t);
    }
    return out;
  }

  /* من غير «ال» في أول الكلمة */
  function stripAl(t) { return (t && t.length > 3 && t.indexOf("ال") === 0) ? t.slice(2) : t; }

  var API = { norm: norm, tokens: tokens, mapChar: mapChar, mapStr: mapStr, stripAl: stripAl, ver: 1 };
  g.MDM_NORM = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
