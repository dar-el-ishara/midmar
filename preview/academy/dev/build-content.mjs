/* يبني data/plan-drills.js من specs/drill-specs-all-clean.json (مواصفات تمارين خطة ٢٠١٥)
   و data/boards-index.js من app/drill-boards-data.js (فهرس الرسومات، بدون نسخ الـSVG) */
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '..');
const src = path.resolve(root, '../../specs/drill-specs-all-clean.json');
const boardsFile = path.resolve(root, '../app/drill-boards-data.js');

const raw = JSON.parse(fs.readFileSync(src, 'utf8'));
const drills = (raw.drills || []).map(d => ({
  id: d.id, name: d.name, topic: d.topic, minutes: d.duration_min,
  area: d.area ? { shape: d.area.shape, l: d.area.length_m, w: d.area.width_m, label: d.area.label } : null,
  players: d.players ? { a: d.players.team_a, b: d.players.team_b, total: d.players.total } : null,
  cones: d.cones || null, goals: d.goals || null,
  goalText: d.goal_text || '', coaching: d.coaching_points || [], steps: d.steps || [],
  legend: d.legend || null, warnings: d.warnings || []
}));

const out = `/* مولّد آليًا من dev/build-content.mjs — المصدر: specs/drill-specs-all-clean.json (${drills.length} تمرين). */\nwindow.MDM_PLAN_DRILLS=${JSON.stringify({ source: 'specs/drill-specs-all-clean.json', count: drills.length, letters: raw.letters || '', coords: raw.coords || '', drills })};\n`;
fs.writeFileSync(path.join(root, 'data/plan-drills.js'), out, 'utf8');

let boardsIndex = { count: 0, ids: [] };
if (fs.existsSync(boardsFile)) {
  const txt = fs.readFileSync(boardsFile, 'utf8');
  const re = /"([0-9A-Za-z]{2}-d[0-9]{3})":\{"svg"/g; let m;
  const ids = [];
  while ((m = re.exec(txt))) ids.push(m[1]);
  boardsIndex = { count: ids.length, ids: [...new Set(ids)].sort() };
}
fs.writeFileSync(path.join(root, 'data/boards-index.js'), `/* مولّد آليًا — فهرس رسومات التمارين المتاحة في app/drill-boards-data.js */\nwindow.MDM_BOARDS_INDEX=${JSON.stringify(boardsIndex)};\n`, 'utf8');

console.log(JSON.stringify({ drills: drills.length, planDrillsBytes: fs.statSync(path.join(root, 'data/plan-drills.js')).size, boards: boardsIndex.count }));
