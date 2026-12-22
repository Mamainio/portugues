import { toTiles } from './answers';

const plain = (w: string) => w.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
// Speech recognition often writes numbers as digits, even when words were spoken.
const NUMBERS: Record<string, string> = {
  0: 'zero', 1: 'um', 2: 'dois', 3: 'tres', 4: 'quatro', 5: 'cinco', 6: 'seis', 7: 'sete', 8: 'oito', 9: 'nove', 10: 'dez',
  20: 'vinte', 25: 'vinte e cinco', 30: 'trinta', 40: 'quarenta', 50: 'cinquenta', 100: 'cem', 200: 'duzentos', 1000: 'mil',
};
const spell = (heard: string, digitByDigit: boolean) =>
  heard.replace(/R\$\s*(\d+)(?:,00)?/g, '$1 reais').replace(/(\d)[.](\d{3})/g, '$1$2').replace(/(\d+)(?::00|h)\b/g, '$1 horas')
    .replace(/\d+/g, n => ` ${(!digitByDigit && NUMBERS[n]) || [...n].map(d => NUMBERS[d]).join(' ')} `);

export interface HeardWord { word: string; heard: boolean }

/** Marks which words of the target were recognized, in order. This measures being understood, not accent. */
export function matchWords(target: string, heard: string): HeardWord[] {
  const words = toTiles(target);
  const t = words.map(plain);
  const attempt = (byDigit: boolean) => {
    const h = toTiles(spell(heard, byDigit)).map(plain);
    // Longest common subsequence, so one extra or missing word does not break the rest.
    const best = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0));
    for (let i = t.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--)
      best[i][j] = t[i] === h[j] ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);
    const hits = new Set<number>();
    for (let i = 0, j = 0; i < t.length && j < h.length;) {
      if (t[i] === h[j]) { hits.add(i); i++; j++; }
      else if (best[i + 1][j] >= best[i][j + 1]) i++; else j++;
    }
    return hits;
  };
  const a = attempt(false), b = attempt(true), hits = a.size >= b.size ? a : b;
  return words.map((word, i) => ({ word, heard: hits.has(i) }));
}
