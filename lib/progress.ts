import { addDays, review } from './srs';
import { sessionXp, type Session } from './session';
import type { Lesson, Progress, ReviewState, Settings } from '@/types';

export const emptyProgress = (): Progress => ({ xp: 0, streak: 0, lastDay: null, completed: {}, reviews: {} });

/** Applies a finished session. lessonId is null for a daily review. */
export function finishSession(p: Progress, s: Session, lessonId: string | null, today: string): Progress {
  const reviews = { ...p.reviews };
  for (const id of s.practiced) reviews[id] = review(reviews[id], !s.missed.includes(id), today);
  return {
    xp: p.xp + sessionXp(s),
    streak: p.lastDay === today ? p.streak : p.lastDay === addDays(today, -1) ? p.streak + 1 : 1,
    lastDay: today,
    completed: lessonId ? { ...p.completed, [lessonId]: (p.completed[lessonId] ?? 0) + 1 } : p.completed,
    reviews,
  };
}

/** The stored streak is stale once a whole day was skipped. */
export const currentStreak = (p: Progress, today: string) => (p.lastDay && p.lastDay >= addDays(today, -1) ? p.streak : 0);

export const isUnlocked = (all: Lesson[], id: string, p: Progress) => {
  const i = all.findIndex(l => l.id === id);
  return i === 0 || (i > 0 && (!!p.completed[id] || !!p.completed[all[i - 1].id]));
};

const APP = 'portugues-backup';
export const exportBackup = (progress: Progress, settings: Settings) => JSON.stringify({ app: APP, version: 1, progress, settings }, null, 2);

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const isCount = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const isDay = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x);

/** Older files have no settings, and a damaged setting must not block the progress, so only good ones are taken. */
function parseSettings(x: unknown): Partial<Settings> {
  if (!isObject(x)) return {};
  return { ...((x.tripDate === null || isDay(x.tripDate)) && { tripDate: x.tripDate }), ...(typeof x.music === 'boolean' && { music: x.music }), ...(typeof x.slang === 'boolean' && { slang: x.slang }) };
}

export interface Backup { progress: Progress; settings: Partial<Settings> }
/** Returns null for anything that is not a complete backup of this app. */
export function parseBackup(text: string): Backup | null {
  let data: unknown;
  try { data = JSON.parse(text); } catch { return null; }
  if (!isObject(data) || data.app !== APP || data.version !== 1 || !isObject(data.progress)) return null;
  const { xp, streak, lastDay, completed, reviews } = data.progress;
  if (!isCount(xp) || !isCount(streak) || !(lastDay === null || isDay(lastDay)) || !isObject(completed) || !isObject(reviews)) return null;
  if (!Object.values(completed).every(isCount)) return null;
  if (!Object.values(reviews).every(r => isObject(r) && isCount(r.ease) && isCount(r.interval) && isCount(r.reps) && isDay(r.due))) return null;
  return { progress: { xp, streak, lastDay, completed: completed as Record<string, number>, reviews: reviews as unknown as Record<string, ReviewState> }, settings: parseSettings(data.settings) };
}
