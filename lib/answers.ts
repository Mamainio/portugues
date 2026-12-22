import type { Phrase } from '@/types';

export type Verdict = 'correct' | 'accents' | 'wrong';

const clean = (s: string) => s.normalize('NFC').toLowerCase().replace(/-/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const stripAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '');

/** Punctuation and capitals never matter. Missing accents pass, but we tell the learner. */
export function checkPortuguese(answer: string, accepted: string[]): Verdict {
  const given = clean(answer);
  if (!given) return 'wrong';
  const targets = accepted.map(clean);
  if (targets.includes(given)) return 'correct';
  return targets.some(t => stripAccents(t) === stripAccents(given)) ? 'accents' : 'wrong';
}

export const acceptedAnswers = (p: Phrase) => [p.pt, ...(p.alts ?? [])];

const KEEP_CAPITAL = new Set(['Israel', 'Dani', 'Ipanema', 'Copacabana', 'Uber', 'Rio', 'WhatsApp', 'Wi-Fi']);
/** Splits a sentence into word tiles, without punctuation or a capital that gives away the first word. */
export function toTiles(sentence: string): string[] {
  return sentence.replace(/[^\p{L}\p{N}\s-]/gu, '').split(/\s+/).filter(Boolean).map(w => (KEEP_CAPITAL.has(w) ? w : w.toLowerCase()));
}
