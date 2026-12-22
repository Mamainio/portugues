import type { ReviewState } from '@/types';

export const REVIEW_SIZE = 12;

export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

/** Whole days from one date to another. UTC avoids errors around clock changes. */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** SM-2 with two grades: a miss (2) comes back tomorrow, a clean answer (4) moves further away. */
export function review(prev: ReviewState | undefined, clean: boolean, today: string): ReviewState {
  const { ease, interval, reps } = prev ?? { ease: 2.5, interval: 0, reps: 0 };
  const q = clean ? 4 : 2;
  const nextEase = Math.max(1.3, ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (!clean) return { ease: nextEase, interval: 1, reps: 0, due: addDays(today, 1) };
  // Practising again before the due date must not push the phrase away.
  if (prev && prev.due > today) return prev;
  const next = reps === 0 ? 1 : reps === 1 ? 6 : Math.round(interval * nextEase);
  return { ease: nextEase, interval: next, reps: reps + 1, due: addDays(today, next) };
}

/** Phrase ids to review today, hardest and most overdue first. */
export function dueIds(reviews: Record<string, ReviewState>, today: string): string[] {
  return Object.entries(reviews).filter(([, r]) => r.due <= today)
    .sort(([, a], [, b]) => a.due.localeCompare(b.due) || a.ease - b.ease).map(([id]) => id);
}
