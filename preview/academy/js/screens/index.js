/* تسجيل كل الشاشات (٧٠ شاشة) */
import { authRoutes } from './auth.js';
import { dashRoutes } from './dash.js';
import { academyRoutes } from './academy.js';
import { coachRoutes } from './coaches.js';
import { playerRoutes } from './players.js';
import { groupRoutes } from './groups.js';
import { libraryRoutes } from './library.js';
import { planRoutes } from './plans.js';
import { sessionRoutes } from './sessions.js';
import { assessRoutes } from './assess.js';
import { developRoutes } from './develop.js';
import { reportRoutes } from './reports.js';
import { settingsRoutes } from './settings.js';
import { devRoutes } from './dev.js';

export const ALL_ROUTES = [
  ...authRoutes, ...dashRoutes, ...academyRoutes, ...coachRoutes, ...playerRoutes, ...groupRoutes,
  ...libraryRoutes, ...planRoutes, ...sessionRoutes, ...assessRoutes, ...developRoutes, ...reportRoutes, ...settingsRoutes
];
export const DEV = [...devRoutes];
export function registerScreens() { return ALL_ROUTES; }
