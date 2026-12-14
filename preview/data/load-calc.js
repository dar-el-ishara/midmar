/* حاسبة الحمل التدريبي — بيانات موثّقة من ملف الأداة، كل رقم جنبه مصدره */
window.MDM_LOAD = {"id":"load-calculator","name":"حاسبة الحمل التدريبي","version":1,"intro":"الأداة بتحسب حمل الجلسة من كلام اللاعب عن نفسه، وبتقارنه بمراجع منشورة، وبتنبّه على علامات الإفراط. كل رقم في الملف ده جنبه مصدره. ","sources":[{"id":"s1","ar":"طريقة التقييم الذاتي للجهد بعد الجلسة — مراجعة الصلاحية والاستخدام","en":"Session-RPE Method for Training Load Monitoring (Frontiers in Neuroscience, 2017)","url":"https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2017.00612/full"},{"id":"s2","ar":"القيم المرجعية لشدة الحمل الداخلي والخارجي عند لاعبي الكرة الشباب — مراجعة منهجية","en":"Reference Values for External and Internal Training Intensity Monitoring in Young Male Soccer Players (IJERPH)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC8622615/"},{"id":"s3","ar":"الإصابات الناتجة عن فرط الاستخدام والإفراط في التدريب والاحتراق عند الرياضيين الصغار — تقرير الأكاديمية الأمريكية لطب الأطفال","en":"Overuse Injuries, Overtraining, and Burnout in Young Athletes (Pediatrics, AAP, 2024)","url":"https://publications.aap.org/pediatrics/article/153/2/e2023065129/196435/Overuse-Injuries-Overtraining-and-Burnout-in-Young"},{"id":"s4","ar":"معايير القواعد الأساسية — كرة القدم الكندية ٢٠٢٦","en":"Canada Soccer Grassroots Standards 2026","url":"https://www.canadasoccer.com/wp-content/uploads/2026/02/2026-CS-GrassrootsStandards-EN_final91.pdf"},{"id":"s5","ar":"بيان الإجماع الدولي حول تدريب المقاومة عند الشباب ٢٠١٤","en":"Position statement on youth resistance training: the 2014 International Consensus","url":"https://www.itpamembers.org/wp-content/uploads/2012/01/Position-statement-on-youth-Resistance-Training-the-2014-Internation-Consensus-1.pdf"},{"id":"s6","ar":"بيان الموقف الرسمي للرابطة الوطنية الأمريكية للقوة والتكييف حول تدريب المقاومة عند الشباب ٢٠٠٩","en":"NSCA Position Statement on Youth Resistance Training (2009)","url":"https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"},{"id":"s7","ar":"تحليل خمس سنوات للحمل الأسبوعي بين الفئات العمرية في أكاديمية نخبة","en":"How Do Young Soccer Players Train? A 5-Year Analysis of Weekly Training Load (JSCR)","url":"https://opus.lib.uts.edu.au/bitstream/10453/181623/3/How%20Do%20Young%20Soccer%20Players%20Train%20A%205-Year%20Analysis%20of%20Weekly%20Training%20Load%20and%20its%20Variability%20Between%20Age%20Groups%20in%20an%20Elite%20Youth%20Academy.pdf"}],"method":{"ar":"طريقة التقييم الذاتي للجهد بعد الجلسة","en":"session-RPE","formula":"حمل الجلسة = شدة الجهد (من صفر إلى ١٠) × مدة الجلسة بالدقايق","unitAr":"وحدة اعتبارية","unitEn":"arbitrary unit","when":"بعد الجلسة بنص ساعة، بسؤال واحد: «التمرين كان عامل إيه؟»","example":{"minutes":87,"rpe":4,"load":348,"text":"جلسة ٨٧ دقيقة بجهد ٤ = ٣٤٨ وحدة اعتبارية","source":"s1"},"notes":["اللاعب لازم يتعوّد على السلّم قبل ما الأرقام تبقى معتمدة","الرقم بيوصف متوسط شدة الجلسة كلها، مش أشد لحظة فيها"],"source":"s1"},"rpeScale":[{"value":0,"ar":"راحة","en":"Rest","used":true},{"value":1,"ar":"سهل جداً","en":"Very Easy","used":true},{"value":2,"ar":"سهل","en":"Easy","used":true},{"value":3,"ar":"متوسط","en":"Moderate","used":true},{"value":4,"ar":"صعب شوية","en":"Somewhat Hard","used":true},{"value":5,"ar":"صعب","en":"Hard","used":true},{"value":6,"ar":"","en":"","used":true,"noLabel":true},{"value":7,"ar":"صعب جداً","en":"Very Hard","used":true},{"value":8,"ar":"","en":"","used":true,"noLabel":true},{"value":9,"ar":"","en":"","used":true,"noLabel":true},{"value":10,"ar":"أقصى جهد","en":"Maximal","used":true}],"rpeScaleSource":"s1","sessionLoadReference":[{"ar":"حمل الجلسة المنشور عند الفئات تحت ١٥ إلى تحت ١٧","min":156,"max":394,"ages":"تحت ١٥ – تحت ١٧","source":"s2"},{"ar":"حمل الجلسة في دراسة أحدث عند تحت ١٧","preSeason":640,"inSeason":595,"sessionMinutes":{"preSeason":96,"inSeason":95},"note":"القيم أعلى لأن مدة الجلسة كانت حوالي ٩٦ دقيقة","source":"s2"}],"ageBands":[{"id":"b5_8","ages":"٥ – ٨ سنين","practiceMinutes":{"min":30,"max":60,"source":"s4","row":"تحت ٦ – تحت ٧"},"matchDaysPerWeek":1,"matchMaxMinutes":30,"maxMatchMinutesPerPlayerPerDay":60,"practiceToMatchRatio":"١ : ١ أو ٢ : ١","seasonWeeks":{"min":6,"max":16},"matchFormat":"٣ ضد ٣","ballSize":3,"sessionLoadRange":null,"sessionLoadNote":"المراجع المنشورة لحمل الجلسة بالوحدة الاعتبارية بتبدأ من تحت ١٤ سنة، فمفيش نطاق منشور للسن ده. الأداة تعرض دقايق اللعب وعدد المباريات بدل الوحدات، وما تعرضش رقم حمل للفئة دي. ","source":"s4"},{"id":"b9_11","ages":"٩ – ١١ سنة","practiceMinutes":{"min":45,"max":75,"source":"s4","row":"تحت ٨ – تحت ٩ (وللفئة الأكبر ٦٠ – ٧٥)"},"matchDaysPerWeek":1,"matchMaxMinutes":40,"maxMatchMinutesPerPlayerPerDay":80,"practiceToMatchRatio":"٢ : ١ أو ٣ : ١","seasonWeeks":{"min":6,"max":22},"matchFormat":"٤ ضد ٤ أو ٥ ضد ٥ (وللفئة الأكبر ٧ ضد ٧)","ballSize":"٣ أو ٤ (وللفئة الأكبر ٤)","sessionLoadRange":null,"sessionLoadNote":"نفس السبب: مفيش حمل جلسة منشور بالوحدة الاعتبارية لده السن. استخدم دقايق اللعب. ","source":"s4"},{"id":"b12_16","ages":"١٢ – ١٦ سنة","practiceMinutes":{"min":60,"max":90,"source":"s4","row":"تحت ١٢ – تحت ١٣"},"matchDaysPerWeek":1,"matchMaxMinutes":{"u12":70,"u13":80,"source":"s4"},"maxMatchMinutesPerPlayerPerDay":120,"practiceToMatchRatio":"٢ : ١ أو ٣ : ١","seasonWeeks":{"min":10,"max":22},"matchFormat":"٩ ضد ٩","ballSize":"٤ في تحت ١٢ و٥ في تحت ١٣","sessionLoadRange":{"min":156,"max":394,"source":"s2"},"sessionLoadNote":"النطاق المنشور لتحت ١٥ – تحت ١٧. الجدول اللي اتقرا بيغطي تحت ٤ إلى تحت ١٣، فالفئة ١٤ – ١٦ مش في الجدول ده ومحتاجة مرجع تاني. ","source":"s4"}],"weeklyRules":[{"ar":"يوم أو يومين راحة على الأقل في الأسبوع من المباريات والتدريب النوعي","value":"١ – ٢ يوم","source":"s3"},{"ar":"راحة سنوية كافية بين المواسم","value":"مطلوبة","source":"s3"},{"ar":"اللاعب اللي بيتمرن كل يوم بنفس الحمل بيعمل «رتابة» عالية، والرتابة العالية مع حمل عالي مرتبطة ببداية الإفراط في التدريب","value":"تحذير","source":"s1"},{"ar":"الرتابة = متوسط حمل الأسبوع ÷ الانحراف المعياري لحمل أيام الأسبوع","formula":"الرتابة = المتوسط ÷ الانحراف المعياري","source":"s1"},{"ar":"إجهاد التدريب = حمل الأسبوع × الرتابة","formula":"الإجهاد = حمل الأسبوع × الرتابة","source":"s1"},{"ar":"نسبة الحمل الحاد للمزمن اقترحت كطريقة لرصد اللاعبين المعرضين للخطر، لكن التقرير نفسه بيقول إن الآراء حولها متباينة","value":"مؤشر مقترح مش حد ثابت","source":"s3"}],"weeklyExample":{"text":"مثال حسابي على أسبوع للفئة ١٢ – ١٦: ٣ حصص كل واحدة ٢٠٠ وحدة + مباراة ٣٠٠ وحدة = ٩٠٠ وحدة في الأسبوع","sessions":[200,200,200],"match":300,"total":900,"note":"ده مثال جمع مش قيمة مرجعية. النطاق المرجعي المنشور هو حمل الجلسة الواحدة، ومفيش نطاق أسبوعي منشور بنفس الدقة"},"overtrainingSigns":[{"ar":"نزول في الأداء من غير سبب واضح","source":"s3"},{"ar":"إجهاد مستمر مش بيروح بالراحة العادية","source":"s3"},{"ar":"اضطراب في النوم","source":"s3"},{"ar":"تغيّر في المزاج","source":"s3"},{"ar":"زيادة الإصابات والمرض","source":"s3"},{"ar":"فقدان الاهتمام أو الدافع، وأعراض اكتئاب زي المزاج المنخفض وفقدان المتعة في الأنشطة","source":"s3"}],"overtrainingNote":"التقرير بيقول إن تشخيص الإفراط في التدريب تشخيص استبعاد، يعني بيتشال قبله أسباب تانية زي الأنيميا والعدوى واضطراب الغدد. أي حالة طبية تروح لطبيب، والأداة مش تشخيص. ","percent1RM":{"formula":"الوزن = أقصى وزن لمرة واحدة × (النسبة ÷ ١٠٠)","bands":[{"stage":"مبتدئ أول مرة","sets":"١ – ٢ مجموعة","intensityPctMax":60,"reps":null,"source":"s5"},{"stage":"بعد إتقان الحركة","sets":"٢ – ٤ مجموعات","reps":"٦ – ١٢ تكرار","intensityPctMax":80,"source":"s5"},{"stage":"متقدم بتقنية ثابتة","sets":"مراحل دورية","reps":"٦ تكرار أو أقل","intensityPctMin":85,"note":"بس لو التقنية ثابتة","source":"s5"}],"cautions":[{"ar":"اختبار أقصى وزن لمرة واحدة آمن عند الأطفال والمراهقين بشرط فترة تعوّد قبل الاختبار وإشراف مختص مؤهل","source":"s6"},{"ar":"اختبار أقصى وزن من غير إشراف أو بتقنية غلط مايتعملش عند الأطفال والمراهقين تحت أي ظرف","source":"s6"},{"ar":"الشباب غير المدربين أصحاب التقنية الضعيفة: استخدام نسبة من أقصى وزن لتحديد الشدة عادةً مش ضروري، والأفضل تحديد نطاق تكرارات لتطوير التقنية","source":"s5"}]},"uiTexts":{"safe":"داخل النطاق المنشور","watch":"برا النطاق المنشور","noReference":"مفيش نطاق منشور للسن ده","ask":"اللاعب كان حاسس إن التمرين عامل إيه من صفر لـ١٠؟"}};

(function () {
  var D = window.MDM_LOAD || {};
  var SRC = {};
  (D.sources || []).forEach(function (s, i) { SRC[s.id] = { n: i + 1, s: s }; });
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ref(id) {
    var r = SRC[id]; if (!r) return '';
    return '<div class="muted" style="margin-top:6px;font-size:14px">المرجع ' + ar(r.n) + ' — ' + esc(r.s.ar) + '</div>';
  }
  function band(id) { for (var i = 0; i < (D.ageBands || []).length; i++) if (D.ageBands[i].id === id) return D.ageBands[i]; return null; }
  var st = { band: 'b12_16', minutes: '', rpe: null, tab: 'session', days: ['', '', '', '', '', '', ''], mins: ['', '', '', '', '', '', ''], prev3: ['', '', ''], age: '' };
  try { var sv = JSON.parse(localStorage.getItem('mdm_loadcalc') || '{}'); if (sv) { if (sv.band) { st.band = sv.band; st.minutes = sv.minutes || ''; st.rpe = (sv.rpe === 0 || sv.rpe) ? sv.rpe : null; } if (sv.tab) st.tab = sv.tab; if (Object.prototype.toString.call(sv.days) === '[object Array]' && sv.days.length === 7) st.days = sv.days; if (Object.prototype.toString.call(sv.mins) === '[object Array]' && sv.mins.length === 7) st.mins = sv.mins; if (Object.prototype.toString.call(sv.prev3) === '[object Array]' && sv.prev3.length === 3) st.prev3 = sv.prev3; if (sv.age != null) st.age = sv.age; } } catch (e) {}
  function save() { try { localStorage.setItem('mdm_loadcalc', JSON.stringify(st)); } catch (e) {} }

  /* الأرقام المركّبة والنسب بتتعزل في bdi باتجاه LTR، وإلا «٢ : ١» بتظهر «١ : ٢» في سياق عربي */
  function isoNum(v) {
    var t = String(v == null ? '' : v), out = '', i = 0, m;
    var re = /[\u0660-\u0669\d]+(?:\s*:\s*[\u0660-\u0669\d]+)+/g;
    while ((m = re.exec(t))) {
      out += esc(t.slice(i, m.index)) + '<bdi dir="ltr">' + esc(m[0].replace(/\s*:\s*/g, ':')) + '</bdi>';
      i = m.index + m[0].length;
    }
    out += esc(t.slice(i));
    return out;
  }
  function bandCard(b) {
    var rows = [];
    if (b.practiceMinutes) rows.push(['دقايق التدريب في الحصة', ar(b.practiceMinutes.min) + ' – ' + ar(b.practiceMinutes.max) + ' دقيقة', b.practiceMinutes.source]);
    if (b.matchDaysPerWeek != null) rows.push(['أيام المباريات في الأسبوع', ar(b.matchDaysPerWeek), b.source]);
    if (b.matchMaxMinutes != null) rows.push(['أقصى دقايق مباراة', (typeof b.matchMaxMinutes === 'object' ? ('تحت ١٢: ' + ar(b.matchMaxMinutes.u12) + ' · تحت ١٣: ' + ar(b.matchMaxMinutes.u13)) : ar(b.matchMaxMinutes)) + ' دقيقة', b.source]);
    if (b.maxMatchMinutesPerPlayerPerDay != null) rows.push(['أقصى دقايق مباراة للاعب في اليوم', ar(b.maxMatchMinutesPerPlayerPerDay) + ' دقيقة', b.source]);
    if (b.practiceToMatchRatio) rows.push(['نسبة التدريب للمباراة', b.practiceToMatchRatio, b.source]);
    if (b.seasonWeeks) rows.push(['أسابيع الموسم', ar(b.seasonWeeks.min) + ' – ' + ar(b.seasonWeeks.max) + ' أسبوع', b.source]);
    if (b.matchFormat) rows.push(['نظام المباراة', b.matchFormat, b.source]);
    if (b.ballSize != null) rows.push(['حجم الكرة', typeof b.ballSize === 'number' ? ar(b.ballSize) : b.ballSize, b.source]);
    return '<div class="card">' + rows.map(function (r) {
      return '<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0)">' +
        '<span style="opacity:.85">' + esc(r[0]) + '</span><b style="text-align:end">' + isoNum(r[1]) + '</b></div>';
    }).join('') + (b.sessionLoadNote ? '<div class="muted" style="margin-top:8px;line-height:1.9">' + esc(b.sessionLoadNote) + '</div>' : '') + '</div>';
  }

  function result(b) {
    var m = parseFloat(st.minutes);
    var ok = m > 0 && st.rpe != null;
    if (!b.sessionLoadRange) {
      return '<div class="card"><div id="lc-verdict" data-verdict="none" style="font-family:var(--fh);font-size:17px">' + esc(D.uiTexts.noReference) + '</div>' +
        '<div class="muted" style="margin-top:6px;line-height:1.9">الأداة بتعرض دقايق اللعب وعدد المباريات للفئة دي، وما بتعرضش رقم حمل. </div></div>';
    }
    if (!ok) return '<div class="card"><div class="muted" style="line-height:1.9">اكتب دقايق الجلسة واختار الجهد من فوق، والحمل هيظهر هنا على طول. </div></div>';
    var load = Math.round(m * st.rpe);
    var R = b.sessionLoadRange;
    var status = (load >= R.min && load <= R.max) ? { t: D.uiTexts.safe, c: 'var(--accent2)' } : { t: D.uiTexts.watch, c: '#d94f3d' };
    return '<div class="card"><div class="muted">حمل الجلسة</div>' +
      '<div id="lc-load" data-load="' + load + '" style="font-size:44px;line-height:1.2;font-weight:700">' + ar(load) + '</div>' +
      '<div class="muted">' + esc(D.method.unitAr) + ' · ' + ar(m) + ' دقيقة × جهد ' + ar(st.rpe) + '</div>' +
      '<div id="lc-verdict" data-verdict="' + (status.t === D.uiTexts.safe ? 'safe' : 'watch') + '" style="margin-top:10px;font-family:var(--fh);color:' + status.c + '">' + esc(status.t) + '</div>' +
      '<div class="muted" style="margin-top:8px;line-height:1.9">النطاق المنشور للجلسة الواحدة: ' + ar(R.min) + ' – ' + ar(R.max) + ' ' + esc(D.method.unitAr) + '</div>' +
      ref(R.source) + '</div>';
  }

  /* ===== التفريغ: تحميل الأسبوع كله وتفكيكه =====
     كل رقم بيتحسب وقت الرسم من مدخلات المستخدم + قواعد الملف المرجعية. مفيش حد رقمي مخترع. */
  function num(x) {
    var t = String(x == null ? '' : x).replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); }).replace(/,/g, '.');
    var q = parseFloat(t);
    return isFinite(q) ? q : 0;
  }
  function fnum(x, d) {
    var s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    return '<bdi dir="ltr">' + ar(s) + '</bdi>';
  }
  function rowOut(id, label, val) {
    return '<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0)">' +
      '<span style="opacity:.85">' + esc(label) + '</span><b id="' + id + '" style="text-align:end;font-weight:700">' + val + '</b></div>';
  }
  function weekNums() {
    var all = st.days.map(function (x) { var q = num(x); return q > 0 ? q : 0; });
    var total = all.reduce(function (a, b) { return a + b; }, 0);
    if (!(total > 0)) return null;
    var n = all.filter(function (q) { return q > 0; }).length;
    /* قرار تصميم (المواصفة §٢/٥): القسمة على ٧ لأن الأسبوع ٧ أيام كاملة، والأيام الصفر بتتحسب صفر */
    var mean = total / 7;
    var s2 = all.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0);
    var sd = Math.sqrt(s2 / 7);
    var mono = sd > 0 ? (mean / sd) : null;
    var strain = (mono != null) ? (total * mono) : null;
    var minTotal = st.mins.reduce(function (a, b) { return a + num(b); }, 0);
    var hours = minTotal > 0 ? (minTotal / 60) : null;
    var rest = all.filter(function (q) { return q <= 0; }).length;
    var p = st.prev3.map(function (x) { return num(x); });
    var inc = p[2] > 0 ? ((total - p[2]) / p[2] * 100) : null;
    /* قرار تصميم (المواصفة §٢/٩): المتوسط شامل الأسبوع الحالي */
    var chronic = (p[0] > 0 && p[1] > 0 && p[2] > 0) ? ((total + p[0] + p[1] + p[2]) / 4) : null;
    var acwr = (chronic != null && chronic > 0) ? (total / chronic) : null;
    return { n: n, total: total, mean: mean, sd: sd, mono: mono, strain: strain, hours: hours,
      rest: rest, inc: inc, chronic: chronic, acwr: acwr, vals: all.filter(function (q) { return q > 0; }) };
  }
  function weekView(b) {
    var h = '<div class="section-title"><h2>تفريغ الأسبوع</h2><span class="muted">حمل كل يوم</span></div>';
    h += '<div class="card"><div class="muted" style="line-height:1.9">اكتب حمل كل يوم بالوحدة الاعتبارية (شدة الجهد × الدقايق). سيبه فاضي لو مفيش تدريب. الدقايق اختيارية، وبتستخدم في ساعات الأسبوع.</div>';
    st.days.forEach(function (v, i) {
      h += '<div style="display:flex;align-items:center;gap:8px;padding:6px 0">' +
        '<span style="min-width:52px;opacity:.85">يوم ' + ar(i + 1) + '</span>' +
        '<input type="text" inputmode="numeric" dir="ltr" value="' + esc(v) + '" placeholder="الحمل" oninput="MDM_LOADCALC.setDay(' + i + ',this.value)" style="flex:1;min-width:0;padding:10px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-family:var(--fh);font-size:17px">' +
        '<input type="text" inputmode="numeric" dir="ltr" value="' + esc(st.mins[i]) + '" placeholder="دقايق" oninput="MDM_LOADCALC.setMin(' + i + ',this.value)" style="width:84px;padding:10px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-family:var(--fh);font-size:17px"></div>';
    });
    h += '</div>';
    h += '<div class="section-title"><h2>الأسابيع اللي فاتت</h2></div><div class="card">' +
      '<div class="muted" style="line-height:1.9">حمل الأسبوع كامل بالوحدة الاعتبارية. النسبة الحاد/المزمن محتاجة التلاتة.</div>';
    ['قبل ٣ أسابيع', 'قبل أسبوعين', 'الأسبوع اللي فات'].forEach(function (lbl, i) {
      h += '<div style="display:flex;align-items:center;gap:10px;padding:6px 0"><span style="min-width:118px;opacity:.85">' + lbl + '</span>' +
        '<input type="text" inputmode="numeric" dir="ltr" value="' + esc(st.prev3[i]) + '" oninput="MDM_LOADCALC.setPrev(' + i + ',this.value)" style="flex:1;min-width:0;padding:10px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-family:var(--fh);font-size:17px"></div>';
    });
    h += '<div style="display:flex;align-items:center;gap:10px;padding:6px 0"><span style="min-width:118px;opacity:.85">سن اللاعب</span>' +
      '<input type="text" inputmode="numeric" dir="ltr" value="' + esc(st.age) + '" placeholder="اختياري" oninput="MDM_LOADCALC.setAge(this.value)" style="flex:1;min-width:0;padding:10px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-family:var(--fh);font-size:17px"></div>' +
      '<div class="muted" style="margin-top:6px;line-height:1.85">لو السن أقل من ١٨، تظهر تنبيهات الناشئين.</div></div>';
    var w = weekNums();
    if (!w) {
      h += '<div class="card"><div class="muted" style="line-height:1.9">مفيش حمل مسجل. اكتب حمل يوم واحد على الأقل، والحساب هيظهر هنا.</div></div>';
      return h;
    }
    var age = num(st.age);
    var youth = age > 0 && age < 18;
    var acwrTone = '';
    if (w.acwr != null) {
      if (w.acwr >= 1.5) acwrTone = 'red';
      else if (w.acwr >= 0.8 && w.acwr <= 1.3) acwrTone = 'green';
      else acwrTone = 'gray';
    }
    var ACOL = { green: 'var(--accent2)', gray: '#8a8175', red: '#d94f3d' };
    var ANAME = { green: 'داخل النطاق المنشور', gray: 'برا النطاق المنشور', red: 'قفزة كبيرة' };
    var AEXPL = {
      green: 'داخل النطاق اللي الدراسات المنشورة وصفته',
      gray: 'برا النطاق المنشور، ومفيش تصنيف منشور للفئة دي',
      red: 'قفزة كبيرة. الدراسات على بالغين وصفت النطاق ده بارتباط أقوى بالإصابات، وغالبًا في الأسبوع اللي بعده'
    };
    h += '<div class="card"><div class="muted">حمل الأسبوع</div>' +
      '<div id="lw-total" data-total="' + Math.round(w.total) + '" style="font-size:40px;line-height:1.2;font-weight:700">' + ar(Math.round(w.total)) + '</div>' +
      '<div class="muted">' + esc(D.method.unitAr) + ' في ' + ar(w.n) + ' يوم تدريب</div>' +
      rowOut('lw-mean', 'متوسط اليوم', fnum(w.mean, 1)) +
      rowOut('lw-sd', 'الانحراف المعياري', fnum(w.sd, 1)) +
      rowOut('lw-mono', 'الرتابة', w.mono != null ? fnum(w.mono, 2) : 'مش محسوبة') +
      rowOut('lw-strain', 'الجهد', w.strain != null ? fnum(w.strain, 0) : 'مش محسوب') +
      (w.mono == null ? '<div class="muted" style="margin-top:8px;line-height:1.9">الأسبوع كله بنفس الحمل؛ ده مش خطأ حسابي.</div>' : '') +
      '<div class="muted" style="margin-top:8px;line-height:1.9">مفيش حد رقمي منشور للرتابة؛ قارن اللاعب بنفسه في الأسابيع اللي فاتت</div>' +
      rowOut('lw-hours', 'ساعات الأسبوع', w.hours != null ? (fnum(w.hours, 1) + ' ساعة') : 'اكتب دقايق الأيام') +
      rowOut('lw-rest', 'أيام الراحة الكاملة', ar(w.rest)) +
      '</div>';
    h += '<div class="card"><div class="muted">النسب</div>' +
      rowOut('lw-inc', 'نسبة الزيادة الأسبوعية', w.inc != null ? (fnum(w.inc, 1) + '٪') : 'مخفية (مفيش أسبوع سابق)') +
      (w.inc != null && w.inc > 10 ? '<div style="margin-top:6px">' + '<span style="color:#d94f3d;font-family:var(--fh)">قفزة كبيرة</span></div>' : '') +
      (w.inc != null ? '<div class="muted" style="margin-top:6px;line-height:1.9">القاعدة دي من بالغين في رياضات تانية، ووصف للحساب مش حكم</div>' : '') +
      rowOut('lw-chronic', 'المزمن', w.chronic != null ? fnum(w.chronic, 0) : 'محتاج ٤ أسابيع على الأقل') +
      rowOut('lw-acwr', 'النسبة الحاد/المزمن', w.acwr != null ? (fnum(w.acwr, 2) + ' · <span style="color:' + ACOL[acwrTone] + ';font-family:var(--fh)">' + esc(ANAME[acwrTone]) + '</span>') : 'محتاج ٤ أسابيع على الأقل') +
      (w.acwr != null ? '<div class="muted" style="margin-top:6px;line-height:1.9">' + esc(AEXPL[acwrTone]) + '</div>' : '') +
      (youth && (w.acwr != null || w.inc != null) ? '<div class="muted" style="margin-top:6px;line-height:1.9">الأرقام دي من بالغين؛ مفيش مصدر لحدودها على الأطفال</div>' : '') +
      '<div class="muted" style="margin-top:10px;line-height:1.9">مفيش دراسة بتحسب احتمال إصابة فردي. الأرقام دي وصف للحساب ومقارنة بالنطاقات المنشورة، مش تنبؤ.</div>' +
      '</div>';
    var alerts = [];
    if (w.inc != null && w.inc > 10) alerts.push('الحمل زاد أكتر من ١٠٪ عن الأسبوع اللي فات.');
    if (w.acwr != null && w.acwr >= 1.5) alerts.push('قفزة كبيرة: النسبة ١٫٥ أو أعلى، وده فوق النطاق المنشور.');
    if (youth && w.hours != null && w.hours > age) alerts.push('ساعات الرياضة المنظمة أكتر من عمر اللاعب. توصية مقترحة، مش حد متحقق.');
    if (youth && w.hours != null && w.hours > 16) alerts.push('أكتر من ١٦ ساعة في الأسبوع. مقترح ومحتاج تحقق.');
    if (youth && w.rest === 0) alerts.push('مفيش يوم راحة كامل. التوصية يوم لـيومين في الأسبوع.');
    if (youth && (w.acwr != null || w.inc != null)) alerts.push('الأرقام دي من بالغين.');
    if (alerts.length) {
      h += '<div class="section-title"><h2>تنبيهات</h2></div><div class="card" id="lw-alerts" data-count="' + alerts.length + '">' +
        alerts.map(function (t) { return '<div style="padding:6px 0;line-height:1.9">' + esc(t) + '</div>'; }).join('') + '</div>';
    }
    var R = b && b.sessionLoadRange;
    if (R) {
      var out = w.vals.filter(function (x) { return x < R.min || x > R.max; }).length;
      h += '<div class="card"><div class="muted">مقارنة الأيام بالنطاق المنشور للجلسة الواحدة: ' + ar(R.min) + ' إلى ' + ar(R.max) + ' ' + esc(D.method.unitAr) + '</div>' +
        '<div id="lw-verdict" data-out="' + out + '" style="margin-top:8px;font-family:var(--fh);font-size:17px">' +
        (out ? (ar(out) + ' يوم برا النطاق المنشور') : 'كل الأيام داخل النطاق المنشور') + '</div>' +
        '<div class="muted" style="margin-top:8px;line-height:1.9">النطاق المنشور للجلسة الواحدة مش للأسبوع. الملف مفيش فيه نطاق أسبوعي منشور، فالأداة بتعرض أرقام الأسبوع من غير حكم عليه.</div>' +
        ref(R.source) + '</div>';
    }
    var wr = (D.weeklyRules || []);
    var acwr = wr.filter(function (r) { return /الحاد للمزمن/.test(r.ar); })[0];
    if (acwr) h += '<div class="card"><div style="line-height:1.9">' + esc(acwr.ar) + '</div><div class="muted" style="margin-top:6px">' + esc(acwr.value || '') + '</div>' + ref(acwr.source) + '</div>';
    return h;
  }

  function howView() {
    var rows = [
      '١. حمل الجلسة = جهد الجلسة × مدة الجلسة.',
      '٢. الحمل اليومي = مجموع حمل كل جلسات اليوم.',
      '٣. الحمل الأسبوعي = مجموع الحمل اليومي للأيام السبعة، والأيام الصفر بتتحسب صفر.',
      '٤. متوسط اليوم = الحمل الأسبوعي ÷ ٧.',
      '٥. الانحراف المعياري = الجذر التربيعي لمتوسط مربعات الفروق بين كل يوم والمتوسط، والمتوسط على ٧. قرار تصميم: القسمة على ٧ لأن الأسبوع ٧ أيام كاملة.',
      '٦. الرتابة = المتوسط ÷ الانحراف المعياري. لو الانحراف صفر، الرتابة مش محسوبة، ومفيش قسمة على صفر.',
      '٧. الجهد = حمل الأسبوع × الرتابة. لو الرتابة مش محسوبة، الجهد مش محسوب.',
      '٨. نسبة الزيادة = (حمل الأسبوع − حمل الأسبوع اللي فات) ÷ حمل الأسبوع اللي فات × ١٠٠، وتظهر لو الأسبوع اللي فات أكبر من صفر.',
      '٩. المزمن = (حمل الأسبوع + حمل التلات أسابيع اللي فاتت) ÷ ٤. قرار تصميم: المتوسط شامل الأسبوع الحالي.',
      '١٠. الحاد = حمل الأسبوع.',
      '١١. النسبة الحاد/المزمن = الحاد ÷ المزمن، وتظهر لو فيه تلات أسابيع سابقة على الأقل.',
      '١٢. ساعات الأسبوع = مجموع دقايق كل الجلسات ÷ ٦٠.',
      '١٣. أيام الراحة الكاملة = عدد الأيام اللي حملها صفر.'
    ];
    return '<div class="section-title"><h2>إزاي بنحسب</h2></div><div class="card">' +
      rows.map(function (t) { return '<div style="padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0);line-height:1.95">' + esc(t) + '</div>'; }).join('') +
      '<div class="muted" style="margin-top:10px;line-height:1.9">التقريب للعرض: الحمل بدون كسور · النسبة بمنزلتين · الرتابة بمنزلتين · الساعات بمنزلة واحدة · النسبة المئوية بمنزلة واحدة.</div>' +
      '</div>';
  }
  function aboutView() {
    var lim = [
      '١. مفيش دراسة بتحسب احتمال إصابة فردي. الأرقام دي وصف للحساب ومقارنة بالنطاقات المنشورة، مش تنبؤ.',
      '٢. مش بتحدد حمل آمن لطفل. كل الحدود الرقمية من بالغين، واللي للناشئين توصيات مقترحة محتاجة تحقق.',
      '٣. مش بتحسب حمل الفريق كمؤشر. لو ظهر مجموع، هو جمع حسابي لحمل اللاعبين، ومش بيتضرب في عدد اللاعبين.',
      '٤. مش بتفرّق بين نوع الحمل. جري وقوة وماتش وتكتيك بيتجمعوا في رقم واحد.',
      '٥. بتعتمد على تقدير اللاعب. لو مش فاهم المقياس أو بيجامله، الرقم بيتأثر.',
      '٦. مفيش حد رقمي للرتابة والجهد. بيتقارنوا بتاريخ اللاعب نفسه.',
      '٧. مفيش حد أسبوعي منشور للحمل حسب السن. اللي موجود حدود ساعات.',
      '٨. مش بديل عن تقييم طبي ولا عن متابعة الألم والنوم والشكوى.'
    ];
    return '<div class="section-title"><h2>عن الحاسبة</h2><span class="muted">حدود الأداة</span></div><div class="card">' +
      lim.map(function (t) { return '<div style="padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0);line-height:1.95">' + esc(t) + '</div>'; }).join('') +
      '</div>';
  }

  var CALC = {};
  CALC.setTab = function (t) { st.tab = t; save(); if (window.MDM && MDM.render) MDM.render(); };
  CALC.setDay = function (i, v) { st.days[i] = v; save(); if (window.MDM && MDM.render) MDM.render(); };
  CALC.setMin = function (i, v) { st.mins[i] = v; save(); if (window.MDM && MDM.render) MDM.render(); };
  CALC.setPrev = function (i, v) { st.prev3[i] = v; save(); if (window.MDM && MDM.render) MDM.render(); };
  CALC.setAge = function (v) { st.age = v; save(); if (window.MDM && MDM.render) MDM.render(); };

  CALC.view = function () {
    var b = band(st.band) || band('b12_16');
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button>';
    h += '<h1>' + esc(D.name) + '</h1>';
    h += '<div class="chips" style="margin-bottom:10px">' +
      '<button class="chip' + (st.tab !== 'week' ? ' on' : '') + '" onclick="MDM_LOADCALC.setTab(\'session\')">حساب الجلسة</button>' +
      '<button class="chip' + (st.tab === 'week' ? ' on' : '') + '" onclick="MDM_LOADCALC.setTab(\'week\')">تفريغ الأسبوع</button>' +
      '<button class="chip' + (st.tab === 'how' ? ' on' : '') + '" onclick="MDM_LOADCALC.setTab(\'how\')">إزاي بنحسب</button>' +
      '<button class="chip' + (st.tab === 'about' ? ' on' : '') + '" onclick="MDM_LOADCALC.setTab(\'about\')">عن الحاسبة</button></div>';
    if (st.tab === 'how') return h + howView();
    if (st.tab === 'about') return h + aboutView();
    if (st.tab === 'week') {
      h += '<div class="section-title"><h2>الفئة العمرية</h2></div>';
      h += '<div class="chips">' + (D.ageBands || []).map(function (x) {
        return '<button class="chip' + (x.id === st.band ? ' on' : '') + '" onclick="MDM_LOADCALC.setBand(\'' + x.id + '\')">' + esc(x.ages) + '</button>';
      }).join('') + '</div>';
      h += weekView(b);
      return h;
    }
    h += '<div class="card"><div style="line-height:1.95">' + esc(D.intro) + '</div></div>';
    h += '<div class="section-title"><h2>الفئة العمرية</h2></div>';
    h += '<div class="chips">' + (D.ageBands || []).map(function (x) {
      return '<button class="chip' + (x.id === st.band ? ' on' : '') + '" onclick="MDM_LOADCALC.setBand(\'' + x.id + '\')">' + esc(x.ages) + '</button>';
    }).join('') + '</div>';
    h += bandCard(b);
    h += '<div class="section-title"><h2>' + esc(D.method.ar) + '</h2></div>';
    h += '<div class="card"><div class="muted" style="line-height:1.9">' + esc(D.method.formula) + '</div>' +
      '<div style="margin-top:12px;font-family:var(--fh)">دقايق الجلسة</div>' +
      '<input id="lcm" type="text" inputmode="numeric" dir="ltr" min="1" max="240" value="' + (st.minutes === '' ? '' : st.minutes) + '" oninput="MDM_LOADCALC.setMinutes(this.value)" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-family:var(--fh);font-size:18px;margin-top:6px">' +
      '<div style="margin-top:12px;font-family:var(--fh)">' + esc(D.uiTexts.ask) + '</div>' +
      /* شبكة ٤ أعمدة: الصف الأخير يبقى ٨ · ٩ · ١٠ من اليمين للشمال، والخانة الرابعة فاضية على الشمال */
      '<div class="chips" style="margin-top:6px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;justify-items:stretch">' + (D.rpeScale || []).filter(function (x) { return x.used; }).map(function (x) {
        /* الخانة رقم بس: الترتيب البصري يفضل تصاعدي ٠ ← ١٠ من غير ما وصف طويل يزحزح صف */
        return '<button class="chip' + (st.rpe === x.value ? ' on' : '') + '" style="width:100%;min-height:42px;font-size:calc(var(--base)*1.05)" onclick="MDM_LOADCALC.setRpe(' + x.value + ')">' + ar(x.value) + '</button>';
      }).join('') + '</div>' +
      '<div class="muted" style="margin-top:10px;line-height:1.95">' +
      (D.rpeScale || []).filter(function (x) { return x.used && x.ar; }).map(function (x) { return ar(x.value) + ' ' + esc(x.ar); }).join(' · ') +
      '</div>' +
      '<div class="muted" style="margin-top:6px;line-height:1.85">السلّم من صفر لـ١٠ كامل. الدرجات ٦ و٨ و٩ من غير وصف لفظي في المرجع المنشور، والرقم نفسه هو اللي بيتسجل.</div></div>';
    h += '<div id="lcres">' + result(b) + '</div>';
    if (D.weeklyExample) {
      h += '<div class="section-title"><h2>حمل الأسبوع</h2><span class="muted">مثال حسابي</span></div>';
      h += '<div class="card"><div style="line-height:1.95">' + esc(D.weeklyExample.text) + '</div>' +
        '<div class="muted" style="margin-top:8px;line-height:1.9">' + esc(D.weeklyExample.note) + '</div></div>';
    }
    if ((D.weeklyRules || []).length) {
      h += '<div class="section-title"><h2>قواعد الأسبوع</h2></div><div class="card">' + D.weeklyRules.map(function (r) {
        return '<div style="padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0)"><div style="line-height:1.9">' + esc(r.ar) + '</div>' +
          (r.value ? '<div class="muted">' + esc(r.value) + '</div>' : '') + (r.formula ? '<div class="muted">' + esc(r.formula) + '</div>' : '') + ref(r.source) + '</div>';
      }).join('') + '</div>';
    }
    if ((D.overtrainingSigns || []).length) {
      h += '<div class="section-title"><h2>علامات الإفراط في التدريب</h2></div><div class="card"><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
        D.overtrainingSigns.map(function (x) { return '<li>' + esc(x.ar) + '</li>'; }).join('') + '</ul>' +
        '<div class="muted" style="margin-top:10px;line-height:1.9">' + esc(D.overtrainingNote) + '</div></div>';
    }
    if (D.percent1RM) {
      h += '<div class="section-title"><h2>الشدة في تدريب المقاومة</h2></div><div class="card">' +
        '<div class="muted" style="line-height:1.9">' + esc(D.percent1RM.formula) + '</div>' +
        D.percent1RM.bands.map(function (x) {
          var pct = x.intensityPctMax != null ? ('حتى ' + ar(x.intensityPctMax) + '٪ من أقصى وزن') : (x.intensityPctMin != null ? ('من ' + ar(x.intensityPctMin) + '٪ من أقصى وزن وأعلى') : '');
          return '<div style="padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0)"><b>' + esc(x.stage) + '</b>' +
            '<div class="muted">' + esc(x.sets) + (pct ? ' · ' + pct : '') + (x.reps ? ' · ' + esc(x.reps) : '') + '</div>' +
            (x.note ? '<div class="muted">' + esc(x.note) + '</div>' : '') + ref(x.source) + '</div>';
        }).join('') +
        D.percent1RM.cautions.map(function (c) { return '<div class="muted" style="margin-top:10px;line-height:1.9">' + esc(c.ar) + '</div>'; }).join('') + '</div>';
    }
    var _src = D.sources || [];
    if (_src.length) {
      h += '<details class="srcd" style="margin-top:14px"><summary>' + (window.mi ? mi("book", 18) : '') +
        '<span>المراجع</span><span class="srcc">' + ar(_src.length) + '</span></summary><div class="srcb">' +
        _src.map(function (s) {
          return '<div class="srcrow"><div class="srct" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + esc(s.ar) + '</div>' +
            '<div class="srcl" style="font-size:14px;opacity:.75;word-break:normal;overflow-wrap:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + esc(s.en) + '</div></div>';
        }).join('') + '</div></details>';
    }
    return h;
  };
  function rerender() {
    var b = band(st.band);
    var box = document.getElementById('lcres');
    if (box && b) box.innerHTML = result(b);
  }
  CALC.setBand = function (id) { st.band = id; save(); if (window.MDM && MDM.render) MDM.render(); else rerender(); };
  CALC.setMinutes = function (v) { st.minutes = v; save(); rerender(); };
  /* بعد اختيار الجهد بنعيد رسم الشاشة كلها عشان الشريحة المختارة تبان محددة */
  CALC.setRpe = function (v) { st.rpe = v; save(); if (window.MDM && MDM.render) MDM.render(); else rerender();
    var cs = document.querySelectorAll('.chip'); for (var i = 0; i < cs.length; i++) {} };
  window.MDM_LOADCALC = CALC;
})();
