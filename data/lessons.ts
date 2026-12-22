import type { Lesson, Phrase, Unit } from '@/types';
import { unit1 } from './units/unit1';
import { unit2 } from './units/unit2';
import { unit3 } from './units/unit3';
import { unit4 } from './units/unit4';

/** To add a unit: create data/units/unitN.ts, then add it here and remove its name from upcomingUnits. */
export const units: Unit[] = [unit1, unit2, unit3, unit4];

export const upcomingUnits = ['לינה', 'חוף ופוטוולי', 'סמול טוק וסלנג', 'בעיות ובריאות'];

export const lessons: Lesson[] = units.flatMap(u => u.lessons);
export const phrases: Phrase[] = lessons.flatMap(l => l.phrases);

const lessonById = new Map(lessons.map(l => [l.id, l]));
const phraseById = new Map(phrases.map(p => [p.id, p]));
export const getLesson = (id: string) => lessonById.get(id);
export const getPhrase = (id: string) => phraseById.get(id);

/** Everything taught up to and including this lesson. Distractors come only from here. */
export function phrasesUpTo(lessonId: string): Phrase[] {
  return lessons.slice(0, lessons.findIndex(l => l.id === lessonId) + 1).flatMap(l => l.phrases);
}
