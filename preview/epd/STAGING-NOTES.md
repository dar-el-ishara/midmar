# نسخة اختبار EPD — preview/epd/

مبنية من `git archive HEAD preview/app` (آخر commit `91408a4`) + طبقة EPD فقط.
**صفر ملف من `preview/app/` اتعدّل.**

## الملفات المضافة (16 ملف · 16.22MB)
راجع `staging-epd-delta.txt` في التقرير — نفس القائمة.

## تعديلات `index.html` (14 سطر مضاف · 0 محذوف)
1. **10 سطور** قبل `</head>`: تحميل وحدة EPD (`epd/epd-*.js` + `epd/epd.js`) + `epd-render.js` + `epd-visual.js` + `epd.css`.
   السبب: HEAD مفيهوش أي إشارة لوحدة EPD، فالبلوك ده لازم عشان الوحدة تشتغل.
2. **سطر راوتر واحد**: `else if(page==='epd')html=(window.MIDMAR_EPD_UI)?MIDMAR_EPD_UI.view(parts[1],parts[2],parts[3]):'<h1>منظومة التطوير</h1>';`
   السبب: بدون السطر ده المسار `#/epd/card/...` بيرجع لـ`#/home`.
3. **3 سطور بتاعتنا**: `epd-render.js` · `epd-visual.js` · `epd.css`.

## 4 قواعد CSS — تعديلات اختبار غير معتمدة للنسخة الحية (مش من عندنا)
المصدر: التعديلات غير المعمولة commit في `preview/app/index.html` في الريبو المحلي (mtime 2026-12-26 09:44، مش في HEAD، مش في stash/reflog).
اتضافوا **بس** لأنهم بيمنعوا السكرول الأفقي: قياس 470px → **412px** بالظبط.

> **تحذير:** القواعد الأربعة دي **تعديلات اختبار غير معتمدة للنسخة الحية**. موجودة هنا فقط في نسخة الاختبار، ومش معتمدة للدمج في `preview/app/`.

```css
.badge{...;white-space:normal;max-width:100%;overflow-wrap:anywhere;text-align:start}
.chip{...;max-width:100%;white-space:normal;overflow-wrap:anywhere;text-align:start}
.kv b{...;max-width:46%;overflow-wrap:anywhere}
.kv span{min-width:0;overflow-wrap:anywhere}
```
**أي حاجة تانية من التعديلات الغريبة مش موجودة هنا** (لا `.vst`، ولا سكربتات `boards-*`/`venue*` اللي ملفاتها مش في الريبو).

## القياس بعد التعديل
- 4 كروت (2008 · 2010 · 2018 · 2008-سلامة): `scrollWidth = clientWidth = 412` · 0 خطأ console.
- أول تحميل: 11.97–13.90MB حسب المسار · زمن أول رسمة 876–1789ms.
