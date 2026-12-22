import { toTiles } from './answers';

const plain = (w: string) => w.normalize('NFD').replace(/[\p{M}-]/gu, '').toLowerCase();
// Speech recognition often writes numbers as digits, even when words were spoken.
const NUMBERS: Record<string, string> = {
  0: 'zero', 1: 'um', 2: 'dois', 3: 'tres', 4: 'quatro', 5: 'cinco', 6: 'seis', 7: 'sete', 8: 'oito', 9: 'nove', 10: 'dez',
  20: 'vinte', 25: 'vinte e cinco', 30: 'trinta', 40: 'quarenta', 50: 'cinquenta', 100: 'cem', 200: 'duzentos', 1000: 'mil',
};
const spell = (heard: string, digitByDigit: boolean) =>
  heard.replace(/R\$\s*(\d+)(?:,00)?/g, '$1 reais').replace(/(\d)[.](\d{3})/g, '$1$2').replace(/(\d+)(?::00|h)\b/g, '$1 horas')
    .replace(/\d+/g, n => ` ${(!digitByDigit && NUMBERS[n]) || [...n].map(d => NUMBERS[d]).join(' ')} `);

// What Brazilians really say, and recognizers sometimes write.
const SPOKEN: Record<string, string> = { ta: 'esta', to: 'estou', pra: 'para', ce: 'voce' };

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

export interface HeardWord { word: string; heard: boolean }

/** Marks which words of the target were recognized, in order. This measures being understood, not accent. */
export function matchWords(target: string, heard: string, known: ReadonlySet<string> = new Set()): HeardWord[] {
  const words = toTiles(target);
  const t = words.map(plain);
  const taught = new Set([...known].map(plain));
  // One wrong letter (two in a long word) is a slip, unless it makes another word of the course, like obrigado and obrigada.
  const same = (want: string, got: string) => want === got || SPOKEN[got] === want
    || (want.length >= 4 && !taught.has(got) && distance(want, got) <= (want.length >= 8 ? 2 : 1));
  const attempt = (byDigit: boolean) => {
    const h = toTiles(spell(heard, byDigit)).map(plain);
    // Longest common subsequence, so one extra or missing word does not break the rest.
    const best = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0));
    for (let i = t.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--)
      best[i][j] = same(t[i], h[j]) ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);
    const hits = new Set<number>();
    for (let i = 0, j = 0; i < t.length && j < h.length;) {
      if (same(t[i], h[j]) && best[i][j] === best[i + 1][j + 1] + 1) { hits.add(i); i++; j++; }
      else if (best[i + 1][j] >= best[i][j + 1]) i++; else j++;
    }
    return hits;
  };
  const a = attempt(false), b = attempt(true), hits = a.size >= b.size ? a : b;
  return words.map((word, i) => ({ word, heard: hits.has(i) }));
}

export const PASS_SHARE = 0.75;
export interface Judged { words: HeardWord[]; /** What was heard, as the recognizer wrote it. */ text: string; passed: boolean }

/** Scores every version the recognizer offered and keeps the one closest to the sentence. */
export function judge(target: string, versions: string[], known: ReadonlySet<string>): Judged {
  const score = (words: HeardWord[]) => words.filter(w => w.heard).length;
  let text = versions[0] ?? '', words = matchWords(target, text, known);
  for (const v of versions.slice(1)) { const w = matchWords(target, v, known); if (score(w) > score(words)) { text = v; words = w; } }
  const passed = words.length > 0 && score(words) / words.length >= PASS_SHARE;
  // Shown the way the sentence is written, with its capital letters and punctuation.
  const written = target.split(/\s+/).filter(w => toTiles(w).length);
  return { words: words.map((w, i) => ({ ...w, word: written[i] })), text, passed };
}

/** Each piece of speech comes with several guesses. Builds whole sentences from them, best guess first. */
export function mergeHeard(pieces: string[][]): string[] {
  const count = Math.max(0, ...pieces.map(p => p.length));
  const versions = Array.from({ length: count }, (_, k) => pieces.reduce((all, piece) => {
    const next = (piece[k] ?? piece[0] ?? '').trim();
    // Some Android phones send the whole sentence again each time it grows.
    return `${next} `.toLowerCase().startsWith(`${all} `.trimStart().toLowerCase()) ? next : `${all} ${next}`.trim();
  }, ''));
  return [...new Set(versions.filter(Boolean))];
}
