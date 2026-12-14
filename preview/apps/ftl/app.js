/* Football Tactics Lab - phase 1 app */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

/* ---------- storage ---------- */
const KEY = 'ftl_v1';
function loadStore() { try { return Object.assign({ plans: [], studied: [] }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return { plans: [], studied: [] }; } }
let S = loadStore();
const saveStore = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- ui helpers ---------- */
let toastT;
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), 2400); }
function modal(html, mount) {
 const m = $('#modal'), b = $('#mbox');
 b.innerHTML = html; m.hidden = false;
 m.onclick = e => { if (e.target === m) closeModal(); };
 if (mount) mount(b);
}
function closeModal() { $('#modal').hidden = true; $('#mbox').innerHTML = ''; }
function ask(title, def = '', label = '') {
 return new Promise(res => {
 modal(`<h3>${esc(title)}</h3>${label ? `<label>${esc(label)}</label>` : ''}<input type="text" id="askin" value="${esc(def)}"><div class="row" style="margin-top:12px"><button class="pr" id="askok">تم</button><button id="askno">إلغاء</button></div>`, b => {
 const i = $('#askin', b); i.focus(); i.select();
 $('#askok', b).onclick = () => { const v = i.value; closeModal(); res(v); };
 $('#askno', b).onclick = () => { closeModal(); res(null); };
 i.onkeydown = e => { if (e.key === 'Enter') $('#askok', b).click(); };
 });
 });
}
function confirmBox(title) {
 return new Promise(res => modal(`<h3>${esc(title)}</h3><div class="row"><button class="dg" id="cy">نعم</button><button id="cn">لا</button></div>`, b => {
 $('#cy', b).onclick = () => { closeModal(); res(true); };
 $('#cn', b).onclick = () => { closeModal(); res(false); };
 }));
}
function saveFile(name, mime, b64) {
 if (window.MidmarNative && MidmarNative.saveFile) { MidmarNative.saveFile(name, mime, b64); return; }
 if (window.Android && Android.saveFile) { Android.saveFile(name, mime, b64); return; }
 const a = document.createElement('a'); a.href = `data:${mime};base64,${b64}`; a.download = name; document.body.appendChild(a); a.click(); a.remove();
 toast('تم تنزيل الملف');
}
const b64utf8 = s => btoa(unescape(encodeURIComponent(s)));

/* ---------- pitch geometry ---------- */
const PITCHES = {
 p11: { name: 'ملعب 11 ضد 11', kind: 'full', W: 680, H: 1050, n: 11 },
 full: { name: 'ملعب كامل', kind: 'full', W: 680, H: 1050, n: 11 },
 half: { name: 'نصف ملعب', kind: 'half', W: 680, H: 545, n: 11, homeOnly: true },
 third: { name: 'ثلث ملعب', kind: 'third', W: 680, H: 380, n: 11, homeOnly: true },
 p9: { name: 'ملعب 9 ضد 9', kind: 'small', W: 600, H: 900, n: 9 },
 p7: { name: 'ملعب 7 ضد 7', kind: 'small', W: 520, H: 780, n: 7 },
 p5: { name: 'ملعب 5 ضد 5', kind: 'small', W: 440, H: 680, n: 5 },
 mini: { name: 'ملعب تدريبي مصغر', kind: 'small', W: 520, H: 640, n: 7 }
};
function grass(W, H) {
 let s = `<rect width="${W}" height="${H}" fill="#16282c"/>`;
 const bands = 12, bh = H / bands;
 for (let i = 0; i < bands; i += 2) s += `<rect y="${i * bh}" width="${W}" height="${bh}" fill="#0d1b1e"/>`;
 return s;
}
const L = 'fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3"';
function fullLines() {
 let s = `<rect x="20" y="20" width="640" height="1010" ${L}/><line x1="20" y1="525" x2="660" y2="525" ${L}/><circle cx="340" cy="525" r="86" ${L}/><circle cx="340" cy="525" r="4" fill="#fff"/>`;
 const half = `<rect x="150.5" y="20" width="379" height="155" ${L}/><rect x="254" y="20" width="172" height="52" ${L}/><circle cx="340" cy="123" r="4" fill="#fff"/><path d="M271.5 175 A86 86 0 0 0 408.5 175" ${L}/><rect x="305.5" y="2" width="69" height="18" ${L}/>`;
 s += half + `<g transform="translate(680,1050) rotate(180)">${half}</g>`;
 return s;
}
function smallLines(W, H) {
 const m = 20, bw = W * 0.5, bd = H * 0.13, gw = W * 0.2;
 let s = `<rect x="${m}" y="${m}" width="${W - 2 * m}" height="${H - 2 * m}" ${L}/><line x1="${m}" y1="${H / 2}" x2="${W - m}" y2="${H / 2}" ${L}/><circle cx="${W / 2}" cy="${H / 2}" r="${W * 0.11}" ${L}/>`;
 const half = `<rect x="${(W - bw) / 2}" y="${m}" width="${bw}" height="${bd}" ${L}/><rect x="${(W - gw) / 2}" y="${m - 16}" width="${gw}" height="16" ${L}/><circle cx="${W / 2}" cy="${m + bd * 0.7}" r="3.5" fill="#fff"/>`;
 s += half + `<g transform="translate(${W},${H}) rotate(180)">${half}</g>`;
 return s;
}
function pitchInner(key) {
 const p = PITCHES[key];
 return grass(p.W, p.H) + (p.kind === 'small' ? smallLines(p.W, p.H) : fullLines());
}
/* دالة تحويل موضع تشكيل (x,y في 0..1 y=0 هجوم) إلى إحداثيات الملعب */
function mapPos(key, team, x, y) {
 const p = PITCHES[key];
 let X, Y;
 if (p.kind === 'full') { X = 20 + x * 640; Y = 555 + y * 430; }
 else if (p.kind === 'half') { X = 20 + x * 640; Y = 50 + y * 450; }
 else if (p.kind === 'third') { X = 20 + x * 640; Y = 30 + y * 330; }
 else { X = 20 + x * (p.W - 40); Y = p.H / 2 + 12 + y * (p.H / 2 - 50); }
 if (team === 'a') { X = p.W - X; Y = p.H - Y; }
 return [Math.round(X), Math.round(Y)];
}

/* ---------- arrows & drawing styles ---------- */
const TOOLS = [
 { id: 'move', ar: ' تحريك' },
 { id: 'pass', ar: ' تمريرة', c: '#ffffff', w: 4 },
 { id: 'carry', ar: ' جري بالكرة', c: '#ff8a1f', w: 6 },
 { id: 'run', ar: ' جري بدون كرة', c: '#ffffff', w: 4, dash: '12 9' },
 { id: 'press', ar: ' ضغط', c: '#ff4d4d', w: 7 },
 { id: 'cover', ar: ' تغطية', c: '#4cc9f0', w: 5, dash: '2 9', cap: 'round' },
 { id: 'overlap', ar: '↪ تحرك متداخل', c: '#ffd166', w: 5, dash: '12 9', curve: true },
 { id: 'zone', ar: ' مساحة' },
 { id: 'poss', ar: ' منطقة استحواذ' },
 { id: 'defline', ar: ' خط دفاع' },
 { id: 'text', ar: ' نص' },
 { id: 'erase', ar: ' ممحاة' }
];
const ARROWS = ['pass', 'carry', 'run', 'press', 'cover', 'overlap'];
const toolDef = id => TOOLS.find(t => t.id === id);
function markerDefs() {
 let s = '<defs>';
 ['#ffffff', '#ff8a1f', '#ff4d4d', '#4cc9f0', '#ffd166'].forEach(c => {
 s += `<marker id="m${c.slice(1)}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
 });
 return s + '</defs>';
}
function drawItem(d, i, opt) {
 const t = toolDef(d.t); const id = opt.live ? `data-did="${i}"` : '';
 const [a, b] = d.pts;
 if (ARROWS.includes(d.t)) {
 const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
 const ex = b[0] - (b[0] - a[0]) / len * 6, ey = b[1] - (b[1] - a[1]) / len * 6;
 let path;
 if (t.curve) { const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.28, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.28; path = `M${a[0]} ${a[1]} Q${mx} ${my} ${ex} ${ey}`; }
 else path = `M${a[0]} ${a[1]} L${ex} ${ey}`;
 return `<g ${id}><path d="${path}" stroke="transparent" stroke-width="30" fill="none"/><path d="${path}" fill="none" stroke="${t.c}" stroke-width="${t.w}" ${t.dash ? `stroke-dasharray="${t.dash}"` : ''} stroke-linecap="${t.cap || 'butt'}" marker-end="url(#m${t.c.slice(1)})"/></g>`;
 }
 if (d.t === 'zone') { const x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]); return `<rect ${id} x="${x}" y="${y}" width="${Math.abs(b[0] - a[0])}" height="${Math.abs(b[1] - a[1])}" fill="rgba(255,209,102,.28)" stroke="#ffd166" stroke-width="3" stroke-dasharray="10 6"/>`; }
 if (d.t === 'poss') return `<ellipse ${id} cx="${(a[0] + b[0]) / 2}" cy="${(a[1] + b[1]) / 2}" rx="${Math.abs(b[0] - a[0]) / 2}" ry="${Math.abs(b[1] - a[1]) / 2}" fill="rgba(76,201,240,.25)" stroke="#4cc9f0" stroke-width="3"/>`;
 if (d.t === 'defline') return `<g ${id}><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="transparent" stroke-width="30"/><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#ff4d4d" stroke-width="4" stroke-dasharray="16 8"/></g>`;
 if (d.t === 'text') return `<text ${id} x="${a[0]}" y="${a[1]}" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" stroke="#F4F1EA" stroke-width="5" paint-order="stroke" font-family="Cairo,sans-serif">${esc(d.text || '')}</text>`;
 return '';
}
function playerSVG(p, pos, colors, opt) {
 const c = colors[p.team];
 const sel = opt.live && opt.sel === p.id;
 return `<g data-pid="${p.id}" transform="translate(${pos[0]},${pos[1]})">
 ${sel ? `<circle r="31" fill="none" stroke="#FF8C3A" stroke-width="4"/>` : ''}
 <circle r="23" fill="${c}" stroke="#fff" stroke-width="3"/>
 <text y="8" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" stroke="#00000066" stroke-width="2" paint-order="stroke" font-family="Cairo,sans-serif">${esc(p.num)}</text>
 ${opt.roles && p.label ? `<text y="46" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" stroke="#F4F1EA" stroke-width="4" paint-order="stroke" font-family="Cairo,sans-serif">${esc(p.label)}</text>` : ''}
 </g>`;
}
function ballSVG(b) { return `<g data-ball="1" transform="translate(${b[0]},${b[1]})"><circle r="14" fill="#fff" stroke="#111" stroke-width="2.5"/><path d="M0 -6 L6 -2 L4 5 L-4 5 L-6 -2z" fill="#222"/></g>`; }
function sceneSVG(key, players, pos, ball, draws, colors, opt) {
 const p = PITCHES[key];
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.W} ${p.H}" width="${p.W}" height="${p.H}">${markerDefs()}${pitchInner(key)}<g id="gd">${draws.map((d, i) => drawItem(d, i, opt)).join('')}</g><g id="gp">${players.map(pl => pos[pl.id] ? playerSVG(pl, pos[pl.id], colors, opt) : '').join('')}</g>${ballSVG(ball)}<g id="gprev"></g></svg>`;
}

/* ---------- board state ---------- */
let B = null, playRAF = 0;
function formFor(id) { return FORMATIONS.find(f => f.id === id); }
/* خطوط النظام (بدون الحارس): صفوف أفقية بلاعبيها وأسمائهم ومواضعهم الرأسية */
function formLines(f) {
 const rest = f.pos.slice(1).map(q => ({ lab: q[0], y: q[2] }));
 const sorted = rest.slice().sort((a, b) => a.y - b.y);
 const rows = [];
 sorted.forEach(q => {
 const row = rows[rows.length - 1];
 if (row && q.y - row.maxY <= 0.11) { row.items.push(q); row.maxY = q.y; }
 else rows.push({ items: [q], maxY: q.y });
 });
 return rows.map(r => ({ labels: r.items.map(q => q.lab), ys: r.items.map(q => q.y) }));
}
/* نفس شكل النظام على ملعب صغير: نفس صفوف النظام، عدد اللاعبين المتاح بيتوزع على
 الصفوف بنسبة عدد لاعبي كل صف، والمسافات بتتمدد على مساحة الملعب الصغير نفسه
 (مش ضغط لـ11 لاعب في مساحة صغيرة) */
function smallPositions(f, n) {
 const rows = formLines(f);
 const out = Math.max(1, n - 1);
 const total = rows.reduce((a, r) => a + r.labels.length, 0) || 1;
 const alloc = rows.map(r => Math.floor(out * r.labels.length / total));
 const rem = out - alloc.reduce((a, b) => a + b, 0);
 const order = rows.map((r, i) => [i, out * r.labels.length / total - alloc[i]]).sort((a, b) => b[1] - a[1]);
 for (let i = 0; i < rem; i++) alloc[order[i % order.length][0]]++;
 const pos = [['GK', 0.5, 0.9]];
 const ys = rows.map(r => r.ys.reduce((a, b) => a + b, 0) / r.ys.length);
 const yMin = Math.min.apply(null, ys), yMax = Math.max.apply(null, ys);
 rows.forEach((r, i) => {
 const k = alloc[i]; if (!k) return;
 const y = (yMax - yMin) < 0.02 ? 0.5 : 0.12 + (ys[i] - yMin) / (yMax - yMin) * 0.74;
 for (let j = 0; j < k; j++) {
 const li = k === 1 ? Math.floor((r.labels.length - 1) / 2)
 : Math.round(j * (r.labels.length - 1) / (k - 1));
 const lab = r.labels[li] || r.labels[0];
 const x = k === 1 ? 0.5 : 0.18 + 0.64 * j / (k - 1);
 pos.push([lab, x, y]);
 }
 });
 return pos;
}
function buildTeams(key, fh, fa) {
 const p = PITCHES[key]; const players = []; const pos = {};
 const add = (team, pts, labels) => pts.forEach((q, i) => {
 const id = team + i; players.push({ id, team, num: i + 1, label: labels[i] || '' });
 pos[id] = mapPos(key, team, q[0], q[1]);
 });
 const pack = (form) => {
 const f = formFor(form) || FORMATIONS[0];
 if (p.kind === 'small') { const sp = smallPositions(f, p.n); return { pts: sp.map(q => [q[1], q[2]]), lab: sp.map(q => q[0]) }; }
 return { pts: f.pos.map(q => [q[1], q[2]]), lab: f.pos.map(q => q[0]) };
 };
 const h = pack(fh); add('h', h.pts, h.lab);
 if (!p.homeOnly) { const a = pack(fa); add('a', a.pts, a.lab); }
 return { players, pos };
}
function newBoard(key = 'p11', fh = '433', fa = '442') {
 const t = buildTeams(key, fh, fa);
 B = { id: null, name: '', pitch: key, colors: { h: '#e2483c', a: '#2d7ff9' }, players: t.players, roles: true,
 frames: [{ pos: t.pos, ball: [PITCHES[key].W / 2, PITCHES[key].H / 2], draw: [], note: '' }], cur: 0, tool: 'move', sel: null, playing: false, t: 0, speed: 1, forms: { h: fh, a: fa } };
}
const F = () => B.frames[B.cur];

function dispState() {
 if (B.playing || B.t > 0) {
 const i = Math.min(B.cur, B.frames.length - 1), a = B.frames[i], b = B.frames[i + 1];
 if (b) {
 const e = B.t < .5 ? 2 * B.t * B.t : 1 - Math.pow(-2 * B.t + 2, 2) / 2;
 const pos = {};
 for (const id in a.pos) { const q = b.pos[id] || a.pos[id]; pos[id] = [a.pos[id][0] + (q[0] - a.pos[id][0]) * e, a.pos[id][1] + (q[1] - a.pos[id][1]) * e]; }
 const ball = [a.ball[0] + (b.ball[0] - a.ball[0]) * e, a.ball[1] + (b.ball[1] - a.ball[1]) * e];
 return { pos, ball, draw: B.t < .5 ? a.draw : b.draw, note: B.t < .5 ? a.note : b.note };
 }
 }
 const f = F(); return { pos: f.pos, ball: f.ball, draw: f.draw, note: f.note };
}
function renderBoard() {
 const wrap = $('#bsvg'); if (!wrap) return;
 const s = dispState();
 wrap.innerHTML = sceneSVG(B.pitch, B.players, s.pos, s.ball, s.draw, B.colors, { live: true, sel: B.sel, roles: B.roles });
 const note = $('#fnote'); if (note) note.textContent = s.note || 'اكتب شرح هذه المرحلة من زر "ملاحظة".';
 const fc = $('#fchips'); if (fc) fc.innerHTML = B.frames.map((_, i) => `<div class="chip ${i === B.cur ? 'on' : ''}" data-f="${i}">${i + 1}</div>`).join('');
 const sl = $('#fslider'); if (sl) { sl.max = (B.frames.length - 1) * 1000; sl.value = B.cur * 1000 + B.t * 1000; }
 const pb = $('#bplay'); if (pb) pb.textContent = B.playing ? '⏸' : '▶';
 document.querySelectorAll('.tools button').forEach(b => b.classList.toggle('on', b.dataset.tool === B.tool));
}
function svgPoint(svg, e) {
 const r = svg.getBoundingClientRect(); const p = PITCHES[B.pitch];
 return [Math.max(0, Math.min(p.W, (e.clientX - r.left) / r.width * p.W)), Math.max(0, Math.min(p.H, (e.clientY - r.top) / r.height * p.H))];
}
function boardView(planId) {
 if (planId) { const pl = S.plans.find(x => x.id === planId); if (pl) { B = JSON.parse(JSON.stringify(pl)); B.tool = 'move'; B.sel = null; B.playing = false; B.t = 0; B.cur = 0; } else newBoard(); }
 else if (!B || window.__ftlNew) { newBoard(...(window.__ftlNew || [])); window.__ftlNew = null; }
 stopPlay();
 view.innerHTML = `
 <div class="row" style="justify-content:space-between"><b id="btitle">${esc(B.name || 'لوحة جديدة')}</b>
 <div class="row"><button id="bpitch"> الملعب</button><button id="bform"> النظام</button></div></div>
 <div class="tools" id="btools">${TOOLS.map(t => `<button data-tool="${t.id}">${t.ar}</button>`).join('')}</div>
 <div class="pitchwrap"><div id="bsvg"></div></div>
 <div class="fnote" id="fnote"></div>
 <div class="tl">
 <button id="bfirst">⏮</button><button id="bprev">◀</button><button class="pr" id="bplay">▶</button><button id="bnext">▶|</button><button id="bspeed">×${B.speed}</button>
 </div>
 <input type="range" id="fslider" min="0" max="0" value="0" step="1">
 <div class="row" style="justify-content:space-between"><div class="chips" id="fchips" style="flex:1"></div><button id="faddf" class="gd"> مرحلة</button></div>
 <div class="grid" style="margin-top:8px">
 <button id="bnote"> ملاحظة المرحلة</button><button id="bdelf"> حذف المرحلة</button>
 <button id="baddh"> لاعب فريقي</button><button id="badda"> لاعب منافس</button>
 <button id="bundo">↩ تراجع عن الرسم</button><button id="bclear"> مسح رسم المرحلة</button>
 <button id="bcolors"> ألوان الفرق</button><button id="broles"> إظهار المراكز</button>
 <button class="pr" id="bsave"> حفظ الخطة</button><button id="bpng"> تصدير صورة</button>
 <button id="breport" class="gd" style="grid-column:1/-1"> تصدير تقرير (كل المراحل)</button>
 </div>
 <div class="card" id="bsel" hidden></div>
 <p class="sub">اسحب اللاعب أو الكرة بأداة "تحريك". اختر أداة رسم ثم اسحب على الملعب. اضغط على لاعب لتعديل رقمه ومركزه.</p>`;
 bindBoard(); renderBoard();
}
function stopPlay() { B && (B.playing = false); cancelAnimationFrame(playRAF); }
function bindBoard() {
 const host = $('#bsvg');
 $('#btools').onclick = e => { const b = e.target.closest('button'); if (!b) return; B.tool = b.dataset.tool; renderBoard(); };
 let drag = null, draw = null, moved = false;
 host.onpointerdown = e => {
 const svg = host.querySelector('svg'); if (!svg || B.playing) return;
 const pt = svg.getBoundingClientRect(); host.setPointerCapture(e.pointerId);
 const p = svgPoint(svg, e); moved = false;
 const pid = e.target.closest('[data-pid]'), ball = e.target.closest('[data-ball]'), did = e.target.closest('[data-did]');
 if (B.tool === 'erase') { if (did) { F().draw.splice(+did.dataset.did, 1); renderBoard(); } return; }
 if (B.tool === 'move') {
 if (pid) drag = { k: 'p', id: pid.dataset.pid, start: p }; else if (ball) drag = { k: 'b' };
 return;
 }
 if (B.tool === 'text') { ask('اكتب النص', '', 'النص على الملعب').then(v => { if (v) { F().draw.push({ t: 'text', pts: [p, p], text: v }); renderBoard(); } }); return; }
 draw = { t: B.tool, a: p, b: p };
 };
 host.onpointermove = e => {
 const svg = host.querySelector('svg'); if (!svg) return; const p = svgPoint(svg, e);
 if (drag) {
 moved = true;
 if (drag.k === 'p') F().pos[drag.id] = [Math.round(p[0]), Math.round(p[1])]; else F().ball = [Math.round(p[0]), Math.round(p[1])];
 renderBoard();
 } else if (draw) {
 draw.b = p; moved = true;
 const g = svg.querySelector('#gprev'); g.innerHTML = drawItem({ t: draw.t, pts: [draw.a, draw.b] }, 0, { live: false });
 }
 };
 host.onpointerup = e => {
 if (drag) {
 if (!moved && drag.k === 'p') { B.sel = drag.id; renderBoard(); showSel(); }
 drag = null;
 }
 if (draw) {
 const len = Math.hypot(draw.b[0] - draw.a[0], draw.b[1] - draw.a[1]);
 if (len > 18) { F().draw.push({ t: draw.t, pts: [draw.a.map(Math.round), draw.b.map(Math.round)] }); }
 draw = null; renderBoard();
 }
 };
 host.onpointercancel = () => { drag = null; draw = null; renderBoard(); };
 $('#fchips').onclick = e => { const c = e.target.closest('[data-f]'); if (c) { stopPlay(); B.t = 0; B.cur = +c.dataset.f; renderBoard(); } };
 $('#fslider').oninput = e => { stopPlay(); const v = +e.target.value; B.cur = Math.min(Math.floor(v / 1000), B.frames.length - 1); B.t = (v - B.cur * 1000) / 1000; if (B.cur >= B.frames.length - 1) { B.cur = B.frames.length - 1; B.t = 0; } renderBoard(); };
 $('#bfirst').onclick = () => { stopPlay(); B.cur = 0; B.t = 0; renderBoard(); };
 $('#bprev').onclick = () => { stopPlay(); B.t = 0; B.cur = Math.max(0, B.cur - 1); renderBoard(); };
 $('#bnext').onclick = () => { stopPlay(); B.t = 0; B.cur = Math.min(B.frames.length - 1, B.cur + 1); renderBoard(); };
 $('#bspeed').onclick = () => { B.speed = B.speed === 1 ? 2 : B.speed === 2 ? 0.5 : 1; $('#bspeed').textContent = '×' + B.speed; };
 $('#bplay').onclick = () => { if (B.playing) { stopPlay(); renderBoard(); } else play(); };
 $('#faddf').onclick = () => {
 stopPlay(); B.t = 0; const f = F();
 B.frames.splice(B.cur + 1, 0, { pos: JSON.parse(JSON.stringify(f.pos)), ball: f.ball.slice(), draw: [], note: '' });
 B.cur++; renderBoard(); toast('أُضيفت مرحلة جديدة: حرّك اللاعبين فيها');
 };
 $('#bdelf').onclick = async () => { if (B.frames.length < 2) return toast('لا يمكن حذف المرحلة الوحيدة'); if (await confirmBox('حذف المرحلة ' + (B.cur + 1) + '؟')) { B.frames.splice(B.cur, 1); B.cur = Math.max(0, B.cur - 1); renderBoard(); } };
 $('#bnote').onclick = async () => { const v = await ask('شرح المرحلة ' + (B.cur + 1), F().note || '', 'مثال: الارتكاز ينزل لتكوين ثلاثي خلفي'); if (v !== null) { F().note = v; renderBoard(); } };
 $('#bundo').onclick = () => { F().draw.pop(); renderBoard(); };
 $('#bclear').onclick = async () => { if (await confirmBox('مسح كل رسومات هذه المرحلة؟')) { F().draw = []; renderBoard(); } };
 $('#baddh').onclick = () => addPlayer('h'); $('#badda').onclick = () => addPlayer('a');
 $('#broles').onclick = () => { B.roles = !B.roles; renderBoard(); };
 $('#bcolors').onclick = () => modal(`<h3>ألوان الفرق</h3><div class="row"><label>فريقي</label><input type="color" id="ch" value="${B.colors.h}"><label>المنافس</label><input type="color" id="ca" value="${B.colors.a}"></div><div style="margin-top:12px"><button class="pr" id="cok">تم</button></div>`, b => {
 $('#cok', b).onclick = () => { B.colors.h = $('#ch', b).value; B.colors.a = $('#ca', b).value; closeModal(); renderBoard(); };
 });
 $('#bpitch').onclick = pitchSheet; $('#bform').onclick = formSheet;
 $('#bsave').onclick = savePlan; $('#bpng').onclick = () => exportPNG(F());
 $('#breport').onclick = exportReport;
}
function addPlayer(team) {
 const n = B.players.filter(p => p.team === team).length + 1; const id = team + 'x' + uid();
 B.players.push({ id, team, num: n, label: '' });
 const p = PITCHES[B.pitch]; B.frames.forEach(f => f.pos[id] = [p.W / 2 + (team === 'h' ? 40 : -40), p.H / 2]);
 B.sel = id; renderBoard(); showSel(); toast('أُضيف لاعب في وسط الملعب');
}
function showSel() {
 const box = $('#bsel'); const pl = B.players.find(p => p.id === B.sel); if (!pl) { box.hidden = true; return; }
 box.hidden = false;
 box.innerHTML = `<b>لاعب ${pl.team === 'h' ? 'فريقي' : 'المنافس'}</b>
 <div class="grid"><div><label>الرقم</label><input type="number" id="pn" value="${esc(pl.num)}"></div><div><label>المركز (اختياري)</label><input type="text" id="pl" value="${esc(pl.label)}" maxlength="6"></div></div>
 <div class="row" style="margin-top:8px"><button class="pr" id="pok">حفظ</button><button class="dg" id="pdel">حذف اللاعب</button><button id="pcl">إغلاق</button></div>`;
 $('#pok').onclick = () => { pl.num = $('#pn').value || pl.num; pl.label = $('#pl').value; B.sel = null; box.hidden = true; renderBoard(); };
 $('#pdel').onclick = () => { B.players = B.players.filter(p => p !== pl); B.frames.forEach(f => delete f.pos[pl.id]); B.sel = null; box.hidden = true; renderBoard(); };
 $('#pcl').onclick = () => { B.sel = null; box.hidden = true; renderBoard(); };
 box.scrollIntoView({ block: 'nearest' });
}
function play() {
 if (B.frames.length < 2) { toast('أضف مرحلة ثانية أولًا بزر مرحلة'); return; }
 if (B.cur >= B.frames.length - 1) { B.cur = 0; B.t = 0; }
 B.playing = true; let last = performance.now();
 const step = now => {
 if (!B.playing) return;
 const dt = (now - last) / 1000; last = now;
 B.t += dt * B.speed / 1.8;
 if (B.t >= 1) { B.t = 0; B.cur++; if (B.cur >= B.frames.length - 1) { B.playing = false; B.cur = B.frames.length - 1; renderBoard(); return; } }
 renderBoard(); playRAF = requestAnimationFrame(step);
 };
 playRAF = requestAnimationFrame(step);
}
function pitchSheet() {
 modal(`<h3>نوع الملعب</h3><p class="sub">تغيير الملعب يعيد ترتيب اللاعبين ويحذف المراحل الحالية.</p><div class="grid">${Object.keys(PITCHES).map(k => `<button data-k="${k}" ${k === B.pitch ? 'class="gd"' : ''}>${PITCHES[k].name}</button>`).join('')}</div>`, b => {
 b.onclick = e => { const x = e.target.closest('[data-k]'); if (!x) return; const keep = { name: B.name, colors: B.colors, id: B.id }; newBoard(x.dataset.k, B.forms.h, B.forms.a); Object.assign(B, keep); closeModal(); boardView(); };
 });
}
function formSheet() {
 const small = PITCHES[B.pitch].kind === 'small';
 const teams = PITCHES[B.pitch].homeOnly ? ['h'] : ['h', 'a'];
 const sub = small
 ? 'على ملعب ' + PITCHES[B.pitch].name + ': النظام بيتوزع على ' + PITCHES[B.pitch].n + ' لاعب — نفس خطوط النظام، وعدد اللاعبين في كل خط بيتوزّع على مساحة الملعب.'
 : 'يطبق النظام على المرحلة الحالية. لتغيير النظام أثناء المباراة: أضف مرحلة جديدة ثم غيّر النظام فيها وشغّل الحركة.';
 modal(`<h3>تغيير النظام</h3><p class="sub">${sub}</p>
 ${teams.map(t => `<label>${t === 'h' ? 'فريقي' : 'المنافس'}</label><select data-t="${t}">${FORMATIONS.map(f => `<option value="${f.id}" ${B.forms[t] === f.id ? 'selected' : ''}>${f.name}</option>`).join('')}</select>`).join('')}
 <div style="margin-top:12px"><button class="pr" id="fok">تطبيق</button></div>`, b => {
 $('#fok', b).onclick = () => {
 b.querySelectorAll('select').forEach(s => {
 const t = s.dataset.t, f = formFor(s.value); if (!f) return;
 B.forms[t] = f.id;
 const sp = small ? smallPositions(f, PITCHES[B.pitch].n) : f.pos;
 B.players.filter(p => p.team === t).slice(0, sp.length).forEach((p, i) => {
 F().pos[p.id] = mapPos(B.pitch, t, sp[i][1], sp[i][2]); p.label = sp[i][0];
 });
 });
 closeModal(); renderBoard();
 };
 });
}
function savePlan() {
 ask('اسم الخطة', B.name || '', 'اسم يساعدك على إيجادها لاحقًا').then(v => {
 if (!v) return; B.name = v;
 const copy = JSON.parse(JSON.stringify(B)); delete copy.playing; delete copy.t; delete copy.sel;
 copy.updated = Date.now(); if (!B.id) { B.id = copy.id = uid(); copy.created = Date.now(); }
 const i = S.plans.findIndex(p => p.id === B.id); if (i >= 0) S.plans[i] = copy; else S.plans.unshift(copy);
 saveStore(); $('#btitle').textContent = v; toast('تم حفظ الخطة');
 });
}
/* ---------- export ---------- */
function frameToPNG(f, scale = 1) {
 return new Promise((res, rej) => {
 const svg = sceneSVG(B.pitch, B.players, f.pos, f.ball, f.draw, B.colors, { live: false, roles: B.roles }).replace(/font-family="Cairo,sans-serif"/g, 'font-family="sans-serif"');
 const p = PITCHES[B.pitch]; const img = new Image();
 img.onload = () => { const c = document.createElement('canvas'); c.width = p.W * scale; c.height = p.H * scale; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/png')); };
 img.onerror = rej; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
 });
}
async function exportPNG(f) {
 try { const u = await frameToPNG(f, 1.5); saveFile(`FTL-${(B.name || 'board').replace(/\s+/g, '_')}-${B.cur + 1}.png`, 'image/png', u.split(',')[1]); } catch (e) { toast('تعذر تصدير الصورة'); }
}
async function exportReport() {
 try {
 toast('جاري تجهيز التقرير...');
 const imgs = []; for (const f of B.frames) imgs.push(await frameToPNG(f, 1));
 const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(B.name || 'تقرير تكتيكي')}</title><style>body{font-family:sans-serif;background:#14171B;color:#F4F1EA;max-width:720px;margin:auto;padding:16px;line-height:1.8}img{width:100%;max-width:520px;border-radius:10px;display:block;margin:8px auto}h1{color:#F07827}.f{border:1px solid #30343A;border-radius:14px;padding:12px;margin:14px 0;background:#1B1F24}small{color:#9db0cc}</style></head><body><h1>${esc(B.name || 'تقرير تكتيكي')}</h1><small>Football Tactics Lab · ${PITCHES[B.pitch].name} · ${new Date().toLocaleDateString('ar-EG')}</small>${B.frames.map((f, i) => `<div class="f"><h3>المرحلة ${i + 1}</h3><img src="${imgs[i]}"><p>${esc(f.note || 'بدون ملاحظة')}</p></div>`).join('')}</body></html>`;
 saveFile(`FTL-report-${(B.name || 'plan').replace(/\s+/g, '_')}.html`, 'text/html', b64utf8(html));
 } catch (e) { toast('تعذر إنشاء التقرير'); }
}

/* ---------- formation views ---------- */
function formSVG(f, small) {
 const key = 'p11'; const p = PITCHES[key];
 let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.W} ${p.H}">${pitchInner(key)}`;
 f.pos.forEach((q, i) => {
 const X = 20 + q[1] * 640, Y = 40 + q[2] * 960 * 1.0;
 s += `<g transform="translate(${X},${Y})"><circle r="${small ? 34 : 28}" fill="#e2483c" stroke="#fff" stroke-width="4"/>${small ? '' : `<text y="8" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" font-family="Cairo,sans-serif">${i + 1}</text><text y="66" text-anchor="middle" font-size="21" font-weight="700" fill="#fff" stroke="#0a1628" stroke-width="5" paint-order="stroke" font-family="Cairo,sans-serif">${q[0]}</text>`}</g>`;
 });
 return s + '</svg>';
}
function listHTML(a) { return '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>'; }
function formationsView() {
 view.innerHTML = `<h1>ماستر الأنظمة</h1><p class="sub">${n2w(FORMATIONS.length)} أنظمة بالشرح الكامل. اضغط على نظام لعرض كل التفاصيل.</p>
 
 <a class="btn pr" href="#/transitions" style="display:block;text-align:center;text-decoration:none;margin:8px 0">شاهد تحول النظام أثناء المباراة <span dir="ltr" style="display:block;margin-top:6px;font-weight:700">4-3-3 → 3-2-5 → 4-1-4-1</span></a>
 <div class="grid">${FORMATIONS.map(f => `<a class="fcard" href="#/formation/${f.id}">${formSVG(f, true)}<b>${esc(f.name)}</b>${S.studied.includes(f.id) ? '<span class="tag ok">تمت دراسته</span>' : ''}</a>`).join('')}</div>`;
}
function formationDetail(id) {
 const f = formFor(id); if (!f) { location.hash = '#/formations'; return; }
 if (!S.studied.includes(id)) { S.studied.push(id); saveStore(); }
 const sec = (t, body, open) => `<details class="acc" ${open ? 'open' : ''}><summary>${t}</summary><div>${body}</div></details>`;
 view.innerHTML = `<h1 style="direction:ltr;text-align:right">${esc(f.name)}</h1>
 <div class="pitchwrap">${formSVG(f, false)}</div>
 <button class="pr" id="fopen" style="width:100%;margin:10px 0">افتح هذا النظام في لوحة التكتيك</button>
 ${sec('التوزيع الأساسي', `<p>${esc(f.structure)}</p><div class="sub">${f.pos.map((q, i) => `${i + 1}: ${ROLE_AR[q[0]]}`).join(' · ')}</div>`, true)}
 ${sec('دور كل مركز والعلاقات بين اللاعبين', f.roles.map(r => `<p><b>${esc(r[0])}:</b> ${esc(r[1])}</p>`).join(''))}
 ${sec('نقاط القوة', listHTML(f.strengths))}
 ${sec('نقاط الضعف', listHTML(f.weaknesses))}
 ${sec('المساحات المتاحة', `<p>${esc(f.space)}</p>`)}
 ${sec('بناء اللعب', `<p>${esc(f.buildup)}</p>`)}
 ${sec('التقدم بالكرة', `<p>${esc(f.progression)}</p>`)}
 ${sec('خلق الفرص', `<p>${esc(f.chances)}</p>`)}
 ${sec('التنظيم الدفاعي', `<p>${esc(f.defense)}</p>`)}
 ${sec('التحولات الهجومية والدفاعية', `<p>${esc(f.transitions)}</p>`)}
 ${sec('كيف نواجه الأنظمة التانية', f.vs.map(v => `<p><b>ضد ${esc(v[0])}:</b> ${esc(v[1])}</p>`).join(''))}
`;
 $('#fopen').onclick = () => { window.__ftlNew = ['p11', id, '442']; B = null; location.hash = '#/board'; };
}
let tAnim = 0;
function transitionsView() {
 cancelAnimationFrame(tAnim);
 view.innerHTML = `<h1>تحول النظام أثناء المباراة</h1><p class="sub">نفس اللاعبين الأحد عشر يغيرون شكلهم حسب مرحلة اللعب.</p>
 <div class="pitchwrap" id="tsvg"></div>
 <div class="card"><b id="ttitle"></b><p id="ttext"></p></div>
 <div class="row"><button id="t0">1 · 4-3-3</button><button id="t1">2 · 3-2-5</button><button id="t2">3 · 4-1-4-1</button><button class="pr" id="tauto">تشغيل متتابع</button></div>
 `;
 let cur = SHAPES.s433.pts.map(p => p.slice());
 const draw = () => {
 const p = PITCHES.p11; let s = `<svg viewBox="0 0 ${p.W} ${p.H}">${pitchInner('p11')}`;
 cur.forEach((q, i) => { s += `<g transform="translate(${20 + q[0] * 640},${40 + q[1] * 960})"><circle r="28" fill="#e2483c" stroke="#fff" stroke-width="4"/><text y="8" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" font-family="Cairo,sans-serif">${i + 1}</text></g>`; });
 $('#tsvg').innerHTML = s + '</svg>';
 };
 const goto = (k, ms = 1400) => new Promise(res => {
 const to = SHAPES[TRANSITION_DEMO[k].shape].pts, from = cur.map(p => p.slice()), t0 = performance.now();
 $('#ttitle').textContent = TRANSITION_DEMO[k].title; $('#ttext').textContent = TRANSITION_DEMO[k].text;
 const st = now => { let t = Math.min(1, (now - t0) / ms); const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; cur = from.map((q, i) => [q[0] + (to[i][0] - q[0]) * e, q[1] + (to[i][1] - q[1]) * e]); draw(); if (t < 1) tAnim = requestAnimationFrame(st); else res(); };
 cancelAnimationFrame(tAnim); tAnim = requestAnimationFrame(st);
 });
 draw(); $('#ttitle').textContent = TRANSITION_DEMO[0].title; $('#ttext').textContent = TRANSITION_DEMO[0].text;
 [0, 1, 2].forEach(k => $('#t' + k).onclick = () => goto(k));
 $('#tauto').onclick = async () => { for (const k of [0, 1, 2]) { await goto(k); await new Promise(r => setTimeout(r, 1800)); } };
}

/* ---------- other views ---------- */
function n2w(n){return String(n).replace(/[0-9]/g,d=>'0123456789'[d]);}
function zw(n){return n2w(n);}
const ICO={
 board:'<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M12 4v16"/><circle cx="12" cy="12" r="3.2"/></svg>',
 plans:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/></svg>',
 forms:'<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="1.9"/><circle cx="12" cy="6" r="1.9"/><circle cx="18" cy="6" r="1.9"/><circle cx="6" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18" cy="12" r="1.9"/><circle cx="6" cy="18" r="1.9"/><circle cx="12" cy="18" r="1.9"/><circle cx="18" cy="18" r="1.9"/></svg>'
};
function homeView() {
 const plans = S.plans.slice(0, 4);
 view.innerHTML = `<h1>مركز القيادة التكتيكية</h1>
 <p class="sub">لوحة تكتيك واحدة: ترسم الخطة على الملعب، تحفظها، وترجع لها وقت ما تحتاج. كل حاجة بتتحفظ على جهازك.</p>
 <div class="grid3">
 <div class="stat"><b>${n2w(S.plans.length)}</b><span>خطة محفوظة</span></div>
 <div class="stat"><b>${zw(S.studied.length)} من ${zw(FORMATIONS.length)}</b><span>نظام اتدربت عليه</span></div>
 <div class="stat"><b>${zw(FORMATIONS.length)}</b><span>نظام جاهز للدراسة</span></div>
 </div>
 <h2>اختصارات</h2>
 <div class="grid">
 <button class="short" data-go="#/board"><i>${ICO.board}</i>فتح لوحة التكتيك<small>جاهز</small></button>
 <button class="short" data-go="board-new"><i>${ICO.plans}</i>إنشاء خطة<small>جاهز</small></button>
 <button class="short" data-go="#/formations" style="grid-column:1/-1"><i>${ICO.forms}</i>بناء أسلوب لعب / الأنظمة<small>الأنظمة جاهزة، أسلوب اللعب في المرحلة الرابعة</small></button>
 </div>
 ${plans.length ? '<h2>خططي التكتيكية المحفوظة</h2>' : `<div class="card"><b>مفيش خطط محفوظة بعد</b><div class="sub">اضغط «إنشاء خطة» وارسم أول خطة على الملعب، وهتلاقيها هنا في المرة الجاية.</div><button class="short" data-go="board-new"><i>${ICO.plans}</i>إنشاء أول خطة<small>يفتح لوحة التكتيك</small></button></div>`}
 ${plans.length ? plans.map(p => `<a class="card plan" href="#/board/${p.id}" style="text-decoration:none;color:inherit"><div><b>${esc(p.name)}</b><br><small>${PITCHES[p.pitch].name} · ${p.frames.length} مراحل</small></div><span>◀</span></a>`).join('') : ''}
 ${S.studied.length ? '<h2>التقدم التعليمي</h2>' : ''}
 ${S.studied.length ? `<div class="card"><div class="row" style="justify-content:space-between"><span>الأنظمة التي درستها</span><b>${zw(S.studied.length)} من ${zw(FORMATIONS.length)}</b></div><div class="bar"><div style="width:${S.studied.length / FORMATIONS.length * 100}%"></div></div><p class="sub">يزيد عند فتح صفحة كل نظام. باقي المنهج (سبعة مستويات) في المرحلة الخامسة.</p></div>` : ''}
 `;
 view.onclick = e => {
 const b = e.target.closest('button.short'); if (!b) return;
 if (b.dataset.go === 'board-new') { window.__ftlNew = []; B = null; location.hash = '#/board'; }
 else if (b.dataset.go) location.hash = b.dataset.go;
 else if (b.dataset.soon) { }
 };
}
function plansView() {
 view.innerHTML = `<h1>خططي المحفوظة</h1>${S.plans.length ? S.plans.map(p => `<div class="card plan"><a href="#/board/${p.id}" style="text-decoration:none;color:inherit;flex:1"><b>${esc(p.name)}</b><br><small>${PITCHES[p.pitch].name} · ${p.frames.length} مراحل · ${new Date(p.updated || p.created).toLocaleDateString('ar-EG')}</small></a><button class="dg" data-del="${p.id}">حذف</button></div>`).join('') : ''}
 <p class="sub">الخطط محفوظة على جهازك فقط (لا مزامنة سحابية في هذه النسخة).</p>`;
 view.onclick = async e => { const d = e.target.closest('[data-del]'); if (d && await confirmBox('حذف هذه الخطة نهائيًا؟')) { S.plans = S.plans.filter(p => p.id !== d.dataset.del); saveStore(); plansView(); } };
}
function sectionsView() {
 const lbl = { done: ['مبني', 'ok'], next: ['لم يُبنَ بعد', 'nx'] };
 view.innerHTML = `<h1>الأقسام</h1>
 ${SECTIONS.map(s => `<a class="card" ${s.route ? `href="${s.route}"` : ''} style="display:block;text-decoration:none;color:inherit"><div class="row"><b>${s.n}. ${esc(s.ar)}</b><span class="tag ${lbl[s.st][1]}">${lbl[s.st][0]}</span></div><small class="sub" style="direction:ltr;display:block;text-align:right">${esc(s.en)}</small><div class="sub">${esc(s.note)}</div></a>`).join('')}
 `;
}


/* ---------- مبادئ اللعب والتمارين ---------- */
function _tt(){ return window.FTL_TACTICS || {principles:[],drills:[],formations:[]}; }
function _es(s){ return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]}); }
function _blk(t,b){ return '<div style="margin:0 0 14px"><div style="font-weight:800;color:#8f1d24;margin:0 0 4px">'+_es(t)+'</div><div style="line-height:1.9;color:#2b2622">'+_es(b)+'</div></div>'; }
function _go(e){ var c=e.target.closest('[data-go]'); if(c) location.hash=c.dataset.go; }
function principlesView(){
 var P=_tt().principles;
 var h='<div class="card"><h2 style="margin:0 0 6px">مبادئ اللعب</h2><p style="margin:0;color:#6b5f52">'+P.length+' مبدأ، كل مبدأ بشرح كامل: إيه هو، إمتى تستخدمه، إمتى يضرّك، أخطاء شائعة، ومؤشرات تقيسه.</p></div>';
 P.forEach(function(x){
 h+='<div class="card" data-go="#/principle/'+x.id+'"><div style="font-weight:800;font-size:17px;margin:0 0 4px">'+_es(x.title)+'</div><div style="color:#6b5f52;font-size:13px;line-height:1.7">'+_es((x.what||'').slice(0,110))+'…</div></div>';
 });
 h+='<div class="card" data-go="#/fcards"><div style="font-weight:800;font-size:17px">بطاقات الأنظمة</div><div style="color:#6b5f52;font-size:13px">'+_tt().formations.length+' نظام: قوة وضعف ومتى تختاره</div></div>';
 h+='<div class="card" data-go="#/drills"><div style="font-weight:800;font-size:17px">التمارين</div><div style="color:#6b5f52;font-size:13px">'+_tt().drills.length+' تمرين تدريبي، واحد لكل مبدأ</div></div>';
 view.innerHTML=h; view.onclick=_go;
}
function principleDetail(id){
 var x=_tt().principles.filter(function(p){return p.id===id})[0];
 if(!x){ view.innerHTML='<div class="card">المبدأ مش موجود. <a href="#/principles">ارجع للقائمة</a></div>'; return; }
 var d=_tt().drills.filter(function(q){return q.principle===id})[0];
 var h='<div class="card"><div style="font-size:13px;color:#8f1d24;font-weight:800;margin:0 0 6px">مبدأ لعب</div><h2 style="margin:0 0 10px">'+_es(x.title)+'</h2>'
 +_blk('إيه هو', x.what)+_blk('إمتى تستخدمه', x.when)+_blk('إمتى يضرّك', x.risk)+_blk('أخطاء شائعة', x.mistakes)+_blk('مؤشرات تقيسه', x.metrics);
 if(x.source) h+='<p style="color:#7a6a55;font-size:12px;margin:8px 2px 0">المصدر: '+_es(x.source)+'</p>';
 if(d) h+='<div class="card" data-go="#/drill/'+d.id+'"><div style="font-weight:800">التمرين المرتبط: '+_es(d.title)+'</div><div style="color:#6b5f52;font-size:13px">اضغط لشرح التمرين كامل</div></div>';
 h+='</div>'; view.innerHTML=h; view.onclick=_go;
}
function drillsView(){
 var D=_tt().drills, P=_tt().principles;
 var h='<div class="card"><h2 style="margin:0 0 6px">التمارين</h2><p style="margin:0;color:#6b5f52">'+D.length+' تمرين، كل تمرين فيه الهدف وعدد اللاعبين والمساحة والأدوات والخطوات والتصحيح.</p></div>';
 D.forEach(function(x){
 var pr=P.filter(function(p){return p.id===x.principle})[0];
 h+='<div class="card" data-go="#/drill/'+x.id+'"><div style="font-weight:800;font-size:16px">'+_es(x.title)+'</div><div style="color:#6b5f52;font-size:13px">'+_es(pr?pr.title:'')+' · '+_es(x.players)+'</div></div>';
 });
 view.innerHTML=h; view.onclick=_go;
}
function drillDetail(id){
 var x=_tt().drills.filter(function(q){return q.id===id})[0];
 if(!x){ view.innerHTML='<div class="card">التمرين مش موجود. <a href="#/drills">ارجع للقائمة</a></div>'; return; }
 var nums='123456789';
 var sl=(x.steps||[]).map(function(s,i){var n=nums[i]||String(i+1);return '<div style="margin:0 0 6px;line-height:1.9">'+n+') '+_es(s)+'</div>';}).join('');
 var cl=(x.corrections||[]).map(function(s){return '<div style="margin:0 0 6px;line-height:1.9">• '+_es(s)+'</div>';}).join('');
 var pr=_tt().principles.filter(function(p){return p.id===x.principle})[0];
 var h='<div class="card"><div style="font-size:13px;color:#8f1d24;font-weight:800;margin:0 0 6px">تمرين تدريبي</div><h2 style="margin:0 0 10px">'+_es(x.title)+'</h2>'
 +_blk('الهدف', x.goal)+_blk('عدد اللاعبين', x.players)+_blk('المساحة', x.space)+_blk('الأدوات', x.equipment)
 +'<div style="margin:0 0 14px"><div style="font-weight:800;color:#8f1d24;margin:0 0 6px">الخطوات</div>'+sl+'</div>'
 +'<div style="margin:0 0 14px"><div style="font-weight:800;color:#8f1d24;margin:0 0 6px">التصحيح</div>'+cl+'</div>';
 if(x.plan) h+=_blk('مربوط بأنظمة', x.plan);
 h+='<p style="color:#7a6a55;font-size:12px;margin:8px 2px 0">المصدر: صياغة داخل مِضمار لمبدأ '+_es(pr?pr.title:'')+'</p></div>';
 view.innerHTML=h;
}
function fcardsView(){
 var F=_tt().formations;
 var h='<div class="card"><h2 style="margin:0 0 6px">بطاقات الأنظمة</h2><p style="margin:0;color:#6b5f52">'+F.length+' نظام: قوته، ضعفه، ضد مين ينفع، ومين اللاعبين اللي بيحتاجهم.</p></div>';
 F.forEach(function(x,i){
 h+='<div class="card" data-go="#/fcard/'+i+'"><div style="font-weight:800;font-size:16px">'+_es(x.name)+'</div><div style="color:#6b5f52;font-size:13px;line-height:1.7">'+_es((x.strengths||'').slice(0,90))+'…</div></div>';
 });
 view.innerHTML=h; view.onclick=_go;
}
function fcardDetail(i){
 var x=(_tt().formations||[])[parseInt(i,10)];
 if(!x){ view.innerHTML='<div class="card">البطاقة مش موجودة. <a href="#/fcards">ارجع للقائمة</a></div>'; return; }
 var h='<div class="card"><div style="font-size:13px;color:#8f1d24;font-weight:800;margin:0 0 6px">بطاقة نظام</div><h2 style="margin:0 0 10px">'+_es(x.name)+'</h2>'
 +_blk('نقاط القوة', x.strengths)+_blk('نقاط الضعف', x.weaknesses)+_blk('ضد أي نوع خصم', x.vs)+_blk('اللاعبين اللي بيحتاجهم', x.players)
 +'<p style="color:#7a6a55;font-size:12px;margin:8px 2px 0">المصدر: صياغة داخل مِضمار لمبادئ بناء الأنظمة الشائعة في كرة القدم.</p></div>';
 view.innerHTML=h;
}

/* ---------- router ---------- */
function route() {
 cancelAnimationFrame(tAnim); if (B) stopPlay();
 view.onclick = null;
 const h = location.hash || '#/'; const [, a, b] = h.split('/');
 document.querySelectorAll('#tabs a').forEach(x => x.classList.toggle('on', x.dataset.r === ({ '': 'home', board: 'board', formations: 'formations', formation: 'formations', transitions: 'formations', plans: 'plans', sections: 'sections' }[a || ''])));
 view.scrollTop = 0;
 if (a === 'board') boardView(b);
 else if (a === 'formations') formationsView();
 else if (a === 'formation') formationDetail(b);
 else if (a === 'transitions') transitionsView();
 else if (a === 'plans') plansView();
 else if (a === 'sections') sectionsView();
 else if (a === 'principles') principlesView();
 else if (a === 'principle') principleDetail(b);
 else if (a === 'drills') drillsView();
 else if (a === 'drill') drillDetail(b);
 else if (a === 'fcards') fcardsView();
 else if (a === 'fcard') fcardDetail(b);
 else homeView();
}
window.addEventListener('hashchange', route);
route();
