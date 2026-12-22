'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Exercise } from '@/types';
import { useSpeech } from './hooks';
import { Pt, SpeakButton } from './ui';

interface Props { exercise: Exercise; locked: boolean; onChange: (answer: string) => void; onEnter: () => void; onSkipAudio: () => void }

const TITLES = { read: 'מה זה אומר?', write: 'איך אומרים את זה בפורטוגזית?', listen: 'מה שמעת?' };

function Choices({ options, portuguese, locked, onChange }: { options: string[]; portuguese: boolean; locked: boolean; onChange: (a: string) => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div role="radiogroup" aria-label="תשובות" className="grid gap-3">
      {options.map(o => (
        <button key={o} type="button" role="radio" aria-checked={picked === o} disabled={locked} onClick={() => { setPicked(o); onChange(o); }}
          className={`min-h-15 rounded-2xl border-2 px-5 py-3 text-lg transition-colors ${portuguese ? 'text-left' : 'text-start'} ${picked === o ? 'border-sea bg-sea text-white' : 'border-foam bg-white'}`}>
          {portuguese ? <Pt>{o}</Pt> : o}
        </button>
      ))}
    </div>
  );
}

function WordBank({ bank, locked, onChange }: { bank: string[]; locked: boolean; onChange: (a: string) => void }) {
  const [picked, setPicked] = useState<number[]>([]);
  const set = (next: number[]) => { setPicked(next); onChange(next.map(i => bank[i]).join(' ')); };
  const tile = 'min-h-12 rounded-xl px-4 py-2 text-lg';
  return (
    <div dir="ltr" lang="pt-BR">
      <div aria-label="המשפט שלך" role="group" className="mb-6 flex min-h-32 flex-wrap content-start gap-2 rounded-2xl bg-foam p-3">
        {picked.map(i => (
          <motion.button layoutId={`tile-${i}`} key={i} type="button" disabled={locked} onClick={() => set(picked.filter(x => x !== i))} className={`${tile} bg-sea text-white`}>{bank[i]}</motion.button>
        ))}
      </div>
      <div aria-label="בנק מילים" role="group" className="flex flex-wrap justify-center gap-2">
        {bank.map((w, i) => (picked.includes(i)
          ? <span key={i} aria-hidden className={`${tile} border-2 border-dashed border-foam text-transparent`}>{w}</span>
          : <motion.button layoutId={`tile-${i}`} key={i} type="button" disabled={locked} onClick={() => set([...picked, i])} className={`${tile} border-2 border-foam bg-white`}>{w}</motion.button>
        ))}
      </div>
    </div>
  );
}

export default function ExerciseView({ exercise: e, locked, onChange, onEnter, onSkipAudio }: Props) {
  const { say, playing, failed } = useSpeech();
  const { pt, he } = e.phrase;
  const listening = e.type === 'listen';
  const reading = e.type === 'choice' && e.direction === 'pt-he';
  // Portuguese is read aloud when it is the question, never when it is the answer.
  useEffect(() => { if (listening || reading) say(pt); }, [listening, reading, pt, say]);
  return (
    <div>
      <h1 className="font-poster text-5xl leading-none">{listening ? TITLES.listen : reading ? TITLES.read : TITLES.write}</h1>
      <div className="my-7">
        {listening ? (
          <div dir="ltr" className="flex items-end justify-center gap-4">
            <SpeakButton large active={playing === 'normal'} onClick={() => say(pt)} />
            <SpeakButton slow active={playing === 'slow'} onClick={() => say(pt, true)} />
          </div>
        ) : reading ? (
          <div dir="ltr" className="flex items-center gap-3">
            <SpeakButton active={playing === 'normal'} onClick={() => say(pt)} />
            <SpeakButton slow active={playing === 'slow'} onClick={() => say(pt, true)} />
            <Pt className="text-2xl font-medium">{pt}</Pt>
          </div>
        ) : <p className="text-2xl font-medium">{he}</p>}
        {failed && <p role="alert" className="mt-3 text-center font-medium text-guava">ההשמעה נכשלה. נסו שוב, או בדקו את השמע במסך הראשי.</p>}
      </div>
      {e.type === 'choice' && <Choices options={e.options} portuguese={!reading} locked={locked} onChange={onChange} />}
      {(e.type === 'build' || (listening && e.mode === 'build')) && <WordBank bank={e.bank} locked={locked} onChange={onChange} />}
      {listening && e.mode === 'type' && (
        <input dir="ltr" lang="pt-BR" type="text" readOnly={locked} aria-label="מה שמעת, בפורטוגזית" placeholder="Escreva aqui" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          onChange={ev => onChange(ev.target.value)} onKeyDown={ev => { if (ev.key === 'Enter' && !ev.nativeEvent.isComposing) { ev.preventDefault(); ev.stopPropagation(); onEnter(); } }}
          className="h-16 w-full rounded-2xl border-2 border-foam bg-white px-5 text-xl" />
      )}
      {listening && !locked && <button type="button" onClick={onSkipAudio} className="mx-auto mt-6 block min-h-11 px-3 text-stone underline underline-offset-4">אי אפשר להאזין עכשיו</button>}
    </div>
  );
}
