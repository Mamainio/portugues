'use client';
import { useEffect, useState } from 'react';
import { buzz } from '@/utils/haptics';
import type { Exercise } from '@/types';
import { useSpeech } from './hooks';
import type { Judged } from '@/lib/pronounce';
import SpeakPractice, { type SpeakStatus } from './SpeakPractice';
import WordBank from './WordBank';
import { Pt, SpeakButton } from './ui';

interface Props { exercise: Exercise; locked: boolean; silent: boolean; onChange: (answer: string) => void; onSkip: (what: 'audio' | 'speaking') => void; onSpoken: (judged: Judged) => void; onSpeakStatus: (status: SpeakStatus) => void }

const SKIP = 'mx-auto mt-6 block min-h-11 px-3 text-stone underline underline-offset-4';
const TITLES = { read: 'מה זה אומר?', write: 'איך אומרים את זה בפורטוגזית?', listen: 'מה שמעת?', speak: 'עכשיו בקול' };

function Choices({ options, portuguese, locked, onChange }: { options: string[]; portuguese: boolean; locked: boolean; onChange: (a: string) => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div role="radiogroup" aria-label="תשובות" className="grid gap-3">
      {options.map(o => (
        <button key={o} type="button" role="radio" aria-checked={picked === o} disabled={locked} onClick={() => { buzz(); setPicked(o); onChange(o); }}
          className={`raised min-h-15 rounded-2xl border-2 px-5 py-3 text-lg ${portuguese ? 'text-left' : 'text-start'} ${picked === o ? 'border-aqua bg-[#ddf4ff] font-semibold [--edge:#84cdf0]' : 'border-[#dccba0] bg-shell [--edge:#dccba0]'}`}>
          {portuguese ? <Pt>{o}</Pt> : o}
        </button>
      ))}
    </div>
  );
}

export default function ExerciseView({ exercise: e, locked, silent, onChange, onSkip, onSpoken, onSpeakStatus }: Props) {
  const { say, playing, failed } = useSpeech();
  const { pt, he } = e.phrase;
  const listening = e.type === 'listen';
  const speaking = e.type === 'speak';
  const reading = e.type === 'choice' && e.direction === 'pt-he';
  // Portuguese is read aloud when it is the question, never when it is the answer.
  useEffect(() => { if (!silent && (listening || reading || speaking)) say(pt); }, [silent, listening, reading, speaking, pt, say]);
  return (
    <div>
      <h1 className="font-poster text-5xl leading-none">{speaking ? TITLES.speak : listening ? TITLES.listen : reading ? TITLES.read : TITLES.write}</h1>
      <div className="my-6">
        {listening ? (
          <div dir="ltr" className="flex items-end justify-center gap-4">
            <SpeakButton large active={playing === 'normal'} onClick={() => say(pt)} />
            <SpeakButton slow active={playing === 'slow'} onClick={() => say(pt, true)} />
          </div>
        ) : reading || speaking ? (
          <div dir="ltr" className="flex items-center gap-3 rounded-3xl border-2 border-[#dccba0] bg-shell p-4">
            <SpeakButton active={playing === 'normal'} onClick={() => say(pt)} />
            <SpeakButton slow active={playing === 'slow'} onClick={() => say(pt, true)} />
            <div><Pt className="text-2xl font-medium">{pt}</Pt></div>
          </div>
        ) : <p className="text-2xl font-medium">{he}</p>}
        {speaking && <p className="mt-3 text-lg">{he}</p>}
        {failed && <p role="alert" className="mt-3 text-center font-medium text-guava">ההשמעה נכשלה. נסו שוב, או בדקו את השמע במסך הראשי.</p>}
      </div>
      {(e.type === 'choice' || (e.type === 'listen' && e.mode === 'choice')) && <Choices options={e.options} portuguese={!reading} locked={locked} onChange={onChange} />}
      {(e.type === 'build' || (e.type === 'listen' && e.mode === 'build')) && <WordBank bank={e.bank} locked={locked} onChange={onChange} />}
      {speaking && <SpeakPractice text={pt} locked={locked} silent={silent} onPass={onSpoken} onStatus={onSpeakStatus} />}
      {speaking && !locked && <button type="button" onClick={() => onSkip('speaking')} className={SKIP}>לא יכול לדבר עכשיו</button>}
      {listening && !locked && <button type="button" onClick={() => onSkip('audio')} className={SKIP}>אי אפשר להאזין עכשיו</button>}
    </div>
  );
}
