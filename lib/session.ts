import { acceptedAnswers, checkPortuguese, type Verdict } from './answers';
import type { Exercise } from '@/types';

export interface Session {
  /** The first item is the current question. */
  queue: Exercise[];
  total: number;
  passed: number;
  /** Phrase ids answered wrong at least once. */
  missed: string[];
  practiced: string[];
  verdict: Verdict | null;
  /** Correct answers in a row, now and at best. */
  combo: number;
  bestCombo: number;
}

export const startSession = (exercises: Exercise[]): Session => ({
  queue: exercises, total: exercises.length, passed: 0, missed: [], practiced: [...new Set(exercises.map(e => e.phrase.id))], verdict: null, combo: 0, bestCombo: 0,
});

export function grade(e: Exercise, answer: string): Verdict {
  if (e.type === 'speak') return answer === 'good' ? 'correct' : 'wrong';
  if (e.type === 'choice') return answer === (e.direction === 'pt-he' ? e.phrase.he : e.phrase.pt) ? 'correct' : 'wrong';
  if (e.type === 'listen' && e.mode === 'choice') return answer === e.phrase.pt ? 'correct' : 'wrong';
  // In a listening exercise only what was actually said counts.
  return checkPortuguese(answer, e.type === 'listen' ? [e.phrase.pt] : acceptedAnswers(e.phrase));
}

export function submit(s: Session, answer: string): Session {
  const current = s.queue[0];
  if (!current || s.verdict) return s; // ignores a double tap
  const verdict = grade(current, answer);
  const id = current.phrase.id;
  // Asking for another try at speaking is honest, not a mistake, so it keeps the streak.
  const combo = verdict !== 'wrong' ? s.combo + 1 : current.type === 'speak' ? s.combo : 0;
  return { ...s, verdict, combo, bestCombo: Math.max(s.bestCombo, combo), missed: verdict === 'wrong' && !s.missed.includes(id) ? [...s.missed, id] : s.missed };
}

/** A wrong question goes to the back of the queue, so the lesson ends only when everything was answered. */
export function advance(s: Session): Session {
  if (!s.verdict) return s;
  const [current, ...rest] = s.queue;
  return s.verdict === 'wrong'
    ? { ...s, queue: [...rest, current], verdict: null }
    : { ...s, queue: rest, passed: s.passed + 1, verdict: null };
}

/** Moves on without an answer, after speaking was not understood twice. The phrase returns in tomorrow's review. */
export function skip(s: Session): Session {
  const [current, ...rest] = s.queue;
  if (!current || s.verdict) return s;
  const id = current.phrase.id;
  return { ...s, queue: rest, passed: s.passed + 1, missed: s.missed.includes(id) ? s.missed : [...s.missed, id] };
}

export const COMBO_FROM = 3;
export const COMBO_HOT = 6;
export const isFinished = (s: Session) => s.queue.length === 0;
export const sessionXp = (s: Session) => 10 + s.practiced.filter(id => !s.missed.includes(id)).length;
