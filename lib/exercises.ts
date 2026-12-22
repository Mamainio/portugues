import { toTiles } from './answers';
import type { Exercise, Phrase } from '@/types';

export type Random = () => number;
/** Questions before the speaking part. */
export const LESSON_LENGTH = 8;
export const SPEAKING_IN_LESSON = 2;
export const MAX_REVIEWS_IN_LESSON = 2;
type Kind = 'read' | 'listen' | 'produce' | 'speak';
const KINDS: Kind[] = ['read', 'listen', 'produce'];

export function shuffle<T>(list: readonly T[], random: Random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function distractors(phrase: Phrase, pool: Phrase[], count: number, random: Random): Phrase[] {
  const ok = pool.filter(p => p.id !== phrase.id && p.he !== phrase.he && !(p.group && p.group === phrase.group));
  const words = (p: Phrase) => toTiles(p.pt).length;
  // Options of similar length are harder to rule out at a glance.
  return shuffle(ok, random).sort((a, b) => Math.abs(words(a) - words(phrase)) - Math.abs(words(b) - words(phrase))).slice(0, count);
}

function wordBank(phrase: Phrase, pool: Phrase[], random: Random): string[] {
  const answer = toTiles(phrase.pt);
  // Words from alternative answers are left out, so the bank never offers half of a second solution.
  const taken = new Set([phrase.pt, ...(phrase.alts ?? [])].flatMap(toTiles));
  const extras = [...new Set(shuffle(pool, random).filter(p => p.id !== phrase.id && !(p.group && p.group === phrase.group)).flatMap(p => toTiles(p.pt)))]
    .filter(w => !taken.has(w));
  return shuffle([...answer, ...shuffle(extras, random).slice(0, answer.length <= 2 ? 4 : 3)], random);
}

export function makeExercise(phrase: Phrase, kind: Kind, pool: Phrase[], random: Random, id: string): Exercise {
  const length = toTiles(phrase.pt).length;
  const options = (side: 'pt' | 'he') => shuffle([phrase, ...distractors(phrase, pool, 3, random)].map(p => p[side]), random);
  if (kind === 'speak') return { id, phrase, type: 'speak' };
  if (kind === 'listen') {
    return length <= 2
      ? { id, phrase, type: 'listen', mode: 'choice', options: options('pt') }
      : { id, phrase, type: 'listen', mode: 'build', bank: wordBank(phrase, pool, random) };
  }
  if (kind === 'produce' && length >= 2) return { id, phrase, type: 'build', bank: wordBank(phrase, pool, random) };
  const direction = kind === 'read' ? 'pt-he' : 'he-pt';
  return { id, phrase, type: 'choice', direction, options: options(direction === 'pt-he' ? 'he' : 'pt') };
}

/** Eight questions (every phrase once, then harder repeats or due reviews), and then two phrases to say aloud. */
export function buildLesson(own: Phrase[], pool: Phrase[], due: Phrase[], timesDone: number, random: Random = Math.random): Exercise[] {
  const ownIds = new Set(own.map(p => p.id));
  const reviews = due.filter(p => !ownIds.has(p.id)).slice(0, MAX_REVIEWS_IN_LESSON);
  const plan = own.map((phrase, i) => ({ phrase, kind: KINDS[(i + timesDone) % 3] }));
  // Single words cannot be built, so make sure at least one longer phrase is.
  const canBuild = (p: Phrase) => toTiles(p.pt).length >= 2;
  if (!plan.some(x => x.kind === 'produce' && canBuild(x.phrase))) {
    const spot = plan.find(x => canBuild(x.phrase));
    if (spot) spot.kind = 'produce';
  }
  const repeats = shuffle(plan.filter(x => x.kind !== 'produce'), random).map(x => ({ phrase: x.phrase, kind: 'produce' as Kind }));
  const tail = [...repeats.slice(0, Math.max(0, LESSON_LENGTH - own.length - reviews.length)), ...reviews.map((phrase, i) => ({ phrase, kind: KINDS[(i + 1) % 3] }))];
  // Full sentences are the most useful to say, and repeating the lesson moves on to other ones.
  const sayable = [...own].sort((a, b) => Number(canBuild(b)) - Number(canBuild(a)));
  const speaking = Array.from({ length: SPEAKING_IN_LESSON }, (_, i) => ({ phrase: sayable[(timesDone * SPEAKING_IN_LESSON + i) % sayable.length], kind: 'speak' as Kind }));
  return [...[...plan, ...tail].slice(0, LESSON_LENGTH), ...speaking].map((x, i) => makeExercise(x.phrase, x.kind, pool, random, `q${i}`));
}

export function buildReview(due: Phrase[], pool: Phrase[], random: Random = Math.random): Exercise[] {
  const kinds: Kind[] = [...KINDS, 'speak'];
  return due.map((p, i) => makeExercise(p, kinds[Math.floor(random() * kinds.length)], pool, random, `r${i}`));
}

/** For a learner who cannot listen right now: the same phrase, without audio. */
export const withoutAudio = (e: Exercise, pool: Phrase[], random: Random = Math.random): Exercise =>
  e.type === 'listen' ? makeExercise(e.phrase, 'produce', pool, random, e.id) : e;

/** For a learner who cannot talk right now. */
export const withoutSpeaking = (e: Exercise, pool: Phrase[], random: Random = Math.random): Exercise =>
  e.type === 'speak' ? makeExercise(e.phrase, 'produce', pool, random, e.id) : e;
