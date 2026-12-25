/* مِضمار · إدارة الأكاديمية — الإحصاءات والتجميعات (كل رقم محسوب من السجلات، مفيش أرقام ثابتة) */
import { db, currentUser } from './repo.js';
import { listPlayers, listGroups, listCoaches, listSessions, listAttendance, listAssessments } from './repo2.js';
import { addDays, todayISO, sum } from './util.js';

const PRESENT = new Set(['present', 'late']);

export function attendanceRate(rows) {
  const counted = rows.filter(r => r.status !== 'excused');
  if (!counted.length) return null;
  return counted.filter(r => PRESENT.has(r.status)).length / counted.length;
}

export async function adminOverview({ days = 30 } = {}) {
  const [players, groups, coaches, sessions, attendance, assessments] = await Promise.all([
    listPlayers(), listGroups(), listCoaches(), listSessions({}), listAttendance({}), listAssessments({})
  ]);
  const from = addDays(todayISO(), -days);
  const recentSessions = sessions.filter(s => s.date >= from);
  const recentAttendance = attendance.filter(a => a.date >= from);
  const recentAssess = assessments.filter(a => a.date >= from);
  const noSessions = groups.filter(g => !recentSessions.some(s => s.groupId === g.id));
  const playersNoGroup = players.filter(p => !p.groupId);
  const groupsNoCoach = groups.filter(g => !g.coachId);
  return {
    players: players.length, groups: groups.length, coaches: coaches.length,
    sessions: sessions.length, sessionsRecent: recentSessions.length,
    attendanceRows: attendance.length, attendanceRowsRecent: recentAttendance.length, attendanceRate: attendanceRate(recentAttendance),
    assessments: assessments.length, assessmentsRecent: recentAssess.length,
    noSessionsGroups: noSessions, playersNoGroup, groupsNoCoach,
    attendanceByGroup: groups.map(g => ({
      id: g.id, name: g.name, coachId: g.coachId,
      rate: attendanceRate(recentAttendance.filter(a => a.groupId === g.id)),
      rows: recentAttendance.filter(a => a.groupId === g.id).length
    }))
  };
}

export async function coachOverview(coachId, { days = 30 } = {}) {
  const [players, groups, sessions, attendance, assessments] = await Promise.all([
    listPlayers(), listGroups(), listSessions({ coachId }), listAttendance({}), listAssessments({})
  ]);
  const from = addDays(todayISO(), -days);
  const mine = new Set(players.map(p => p.id));
  const myGroups = groups.filter(g => g.coachId === coachId);
  const recentSessions = sessions.filter(s => s.date >= from);
  const recentAttendance = attendance.filter(a => a.date >= from && (mine.has(a.playerId) || myGroups.some(g => g.id === a.groupId)));
  const recentAssess = assessments.filter(a => a.date >= from && mine.has(a.playerId));
  return {
    players: players.length, groups: myGroups.length,
    sessionsRecent: recentSessions.length, attendanceRate: attendanceRate(recentAttendance),
    assessmentsRecent: recentAssess.length,
    playersNoGroup: players.filter(p => !p.groupId).length,
    myGroups, recentSessions
  };
}

export async function playerSummary(playerId, { days = 90 } = {}) {
  const from = addDays(todayISO(), -days);
  const [attendance, assessments, sessions] = await Promise.all([
    listAttendance({ playerId }), listAssessments({ playerId }), listSessions({})
  ]);
  const att = attendance.filter(a => a.date >= from);
  const ass = assessments.filter(a => a.date >= from);
  const byMonth = new Map();
  for (const a of att) {
    const k = a.date.slice(0, 7);
    const cur = byMonth.get(k) || { month: k, present: 0, total: 0 };
    cur.total++;
    if (PRESENT.has(a.status)) cur.present++;
    byMonth.set(k, cur);
  }
  const itemSeries = new Map();
  for (const a of assessments.slice().sort((x, y) => (x.date < y.date ? -1 : 1))) {
    for (const it of a.items || []) {
      if (!itemSeries.has(it.label)) itemSeries.set(it.label, []);
      itemSeries.get(it.label).push({ date: a.date, value: it.value, unit: it.unit });
    }
  }
  return {
    attendanceRows: attendance, recentAttendance: att,
    attendanceRate: attendanceRate(att), assessments: assessments.slice().sort((a, b) => (a.date < b.date ? 1 : -1)),
    assessmentsRecent: ass, monthlyAttendance: Array.from(byMonth.values()).sort((a, b) => (a.month < b.month ? -1 : 1)),
    itemSeries: Array.from(itemSeries.entries()).map(([label, points]) => ({ label, points })),
    sessionsCount: sessions.length, days
  };
}

export async function groupStats(groupId, { days = 30 } = {}) {
  const from = addDays(todayISO(), -days);
  const [players, attendance, sessions, assessments] = await Promise.all([
    listPlayers({ groupId }), listAttendance({ groupId }), listSessions({ groupId }), listAssessments({})
  ]);
  const att = attendance.filter(a => a.date >= from);
  const perPlayer = players.map(p => {
    const rows = att.filter(a => a.playerId === p.id);
    return { player: p, rate: attendanceRate(rows), present: rows.filter(r => PRESENT.has(r.status)).length, total: rows.length, assessments: assessments.filter(x => x.playerId === p.id).length };
  });
  return {
    players: perPlayer, attendanceRate: attendanceRate(att), sessions: sessions.filter(s => s.date >= from),
    sessionsAll: sessions, attendanceRows: att.length
  };
}

export async function coachActivity(coachId, { days = 30 } = {}) {
  const from = addDays(todayISO(), -days);
  const [sessions, attendance, assessments] = await Promise.all([listSessions({ coachId }), listAttendance({}), listAssessments({})]);
  const s = sessions.filter(x => x.date >= from);
  const ids = new Set(s.map(x => x.id));
  return {
    sessions: s,
    attendanceEntries: attendance.filter(a => a.date >= from && ids.has(a.sessionId)).length,
    assessments: assessments.filter(a => a.date >= from && a.coachId === coachId).length
  };
}
