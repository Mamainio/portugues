import type { HeardWord, Judged } from '@/lib/pronounce';

/** The sentence, word by word: green was understood, orange was missed. While still listening, the rest is only pale. */
export function HeardWords({ words, listening = false }: { words: HeardWord[]; listening?: boolean }) {
  return (
    <p dir="ltr" lang="pt-BR" className="flex flex-wrap gap-x-2 gap-y-1 text-2xl font-bold">
      {words.map((w, i) => (
        <span key={i} className={w.heard ? 'text-[#2c6500]' : listening ? 'text-stone/60' : 'text-[#b8400a] underline decoration-wavy decoration-2 underline-offset-4'}>
          {w.word}{!listening && <span className="sr-only">{w.heard ? ' (נשמעה)' : ' (לא נשמעה)'}</span>}
        </span>
      ))}
    </p>
  );
}

export const HeardText = ({ judged }: { judged: Judged }) => (
  <p className="mt-1.5 text-base">מה ששמעתי: {judged.text ? <bdi lang="pt-BR" dir="ltr">{judged.text}</bdi> : 'לא זיהיתי מילים'}</p>
);
