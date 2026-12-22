'use client';
import { motion } from 'framer-motion';
import { Mic, MicOff, Volume2, VolumeX, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getPhrase } from '@/data/lessons';
import { buildLesson, buildReview } from '@/lib/exercises';
import { currentStreak } from '@/lib/progress';
import { COMBO_FROM, COMBO_HOT, isFinished, sessionXp, type Session } from '@/lib/session';
import type { Judged } from '@/lib/pronounce';
import { dayKey } from '@/lib/srs';
import { useProgress } from '@/store/progress';
import { useSession, type Quiet } from '@/store/session';
import type { Lesson, Phrase } from '@/types';
import { buzz } from '@/utils/haptics';
import { shout } from '@/utils/slang';
import { playFanfare, playFeedback } from '@/utils/sound';
import Coach, { Ball } from './Coach';
import Confetti from './Confetti';
import Feedback from './Feedback';
import ExerciseView from './ExerciseView';
import SpeakPractice, { type SpeakStatus } from './SpeakPractice';
import { go, useMusic, useSpeech } from './hooks';
import { Button, Pt, Sheet, SpeakButton } from './ui';

export type Run =
  | { kind: 'lesson'; lesson: Lesson; due: Phrase[]; pool: Phrase[]; timesDone: number }
  | { kind: 'review'; due: Phrase[]; pool: Phrase[] };

// Brings the recording panel out from under the sticky button.
const reveal = (el: HTMLElement | null) => el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

/** After this many tries that were not understood, a sentence can be skipped. */
const TRIES = 2;
const PAD = 'px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]';

function Intro({ lesson, onStart }: { lesson: Lesson; onStart: () => void }) {
  const { say, playing } = useSpeech();
  const [active, setActive] = useState('');
  const [practice, setPractice] = useState('');
  return (
    <>
      <div className="flex-1 px-5 pb-6">
        <h1 className="font-poster text-6xl leading-[.9]">{lesson.title}</h1>
        <p className="mt-3 text-lg">{lesson.tip}</p>
        <ul className="mt-6 divide-y-2 divide-foam">
          {lesson.phrases.map(p => (
            <li key={p.id} className="py-4">
             <div dir="ltr" className="flex gap-4">
              <SpeakButton active={playing !== null && active === p.id} onClick={() => { setActive(p.id); say(p.pt); }} />
              <div className="min-w-0 flex-1">
                <Pt className="text-xl font-semibold">{p.pt}</Pt>
                <p dir="rtl" className="text-lg">{p.he}</p>
                {p.note && <p dir="rtl" className="mt-1 text-stone">{p.note}</p>}
              </div>
              <button type="button" aria-label={`תרגול בקול: ${p.he}`} aria-expanded={practice === p.id} onClick={() => setPractice(practice === p.id ? '' : p.id)}
                className={`grid size-12 shrink-0 place-items-center rounded-2xl ${practice === p.id ? 'bg-aqua' : 'bg-[#ddf4ff] text-[#0b5a7d]'}`}><Mic size={22} aria-hidden /></button>
             </div>
             {practice === p.id && <div ref={reveal} className="mt-2 min-h-56 scroll-mb-28"><SpeakPractice text={p.pt} /></div>}
            </li>
          ))}
        </ul>
      </div>
      <div className={`sticky bottom-0 bg-mist pt-3 ${PAD}`}><Button className="w-full" onClick={onStart}>לשאלות</Button></div>
    </>
  );
}

function Summary({ session, xp }: { session: Session; xp: number }) {
  const progress = useProgress(s => s.progress);
  const streak = currentStreak(progress, dayKey());
  const silent = useSession(s => s.quiet.audio);
  useMusic(!silent, 1300); // after the fanfare
  const missed = session.missed.map(getPhrase).filter(p => p !== undefined);
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className={`flex min-h-dvh flex-col pt-8 ${PAD}`}>
      <Confetti />
      <div className="flex-1">
        <Coach pose="party" className="mx-auto h-64" />
        <h1 lang="pt-BR" dir="ltr" className="mt-2 text-right font-poster text-7xl leading-[.85] text-[#2f7a00]">Muito bem!</h1>
        <p className="mt-4 text-xl">קיבלת <bdi dir="ltr">{xp} XP</bdi>. {streak === 1 ? 'זה יום ראשון ברצף.' : `הרצף שלך: ${streak} ימים.`}</p>
        {session.bestCombo >= COMBO_FROM && <p className="mt-2 text-xl">🔥 השיא שלך בשיעור: {session.bestCombo} תשובות ברצף.</p>}
        {missed.length ? (
          <>
            <h2 className="mt-8 text-lg font-semibold">יחזרו אליך מחר בחזרה היומית</h2>
            <ul className="mt-2 divide-y-2 divide-foam">
              {missed.map(p => <li key={p.id} className="flex flex-wrap justify-between gap-x-4 py-3 text-lg"><span>{p.he}</span><Pt className="font-medium">{p.pt}</Pt></li>)}
            </ul>
          </>
        ) : <p className="mt-2 text-xl">ענית נכון על הכול בפעם הראשונה.</p>}
      </div>
      <Button className="w-full" onClick={() => { shout('done', silent); go(''); }}>חזרה למסלול</Button>
    </motion.div>
  );
}

export default function LessonRunner({ run }: { run: Run }) {
  const { session, quiet, start, submit, advance, skip, toggleQuiet, clear } = useSession();
  const finish = useProgress(s => s.finish);
  const { say } = useSpeech();
  const [intro, setIntro] = useState(run.kind === 'lesson');
  const [answer, setAnswer] = useState('');
  const [turn, setTurn] = useState(0); // remounts the exercise, so a repeated question starts empty
  const [leaving, setLeaving] = useState(false);
  const [spoken, setSpoken] = useState<Judged | null>(null);
  const [speaking, setSpeaking] = useState<SpeakStatus>({ manual: false, failed: 0 });
  const saved = useRef(false);
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    start(run.kind === 'lesson' ? buildLesson(run.lesson.phrases, run.pool, run.due, run.timesDone) : buildReview(run.due, run.pool));
    window.scrollTo(0, 0);
    return () => { clearTimeout(later.current); clear(); };
  }, [run, start, clear]);

  const done = !!session && session.total > 0 && isFinished(session);
  useEffect(() => {
    if (!done || saved.current) return;
    saved.current = true;
    if (!useSession.getState().quiet.audio) playFanfare();
    buzz([30, 60, 30, 60, 80]);
    finish(session, run.kind === 'lesson' ? run.lesson.id : null);
  }, [done, session, finish, run]);

  const verdict = session?.verdict ?? null;
  const current = session?.queue[0];

  const check = useCallback((value: string) => {
    if (!value.trim()) return;
    submit(value);
    const after = useSession.getState().session;
    if (value === 'again' && after?.queue[0].type === 'speak') return; // no "wrong" sound for wanting another try
    const { audio: silent } = useSession.getState().quiet;
    if (!silent) playFeedback(after?.verdict !== 'wrong');
    if (after?.verdict === 'wrong') buzz([40, 50, 40]);
    const e = after?.queue[0];
    // Hearing the right answer after producing it ties the spelling to the sound.
    if (!silent && e && e.type !== 'speak' && !(e.type === 'choice' && e.direction === 'pt-he')) later.current = setTimeout(() => say(e.phrase.pt), 350);
  }, [submit, say]);
  const move = useCallback((how: () => void) => { clearTimeout(later.current); setAnswer(''); setSpoken(null); setSpeaking({ manual: false, failed: 0 }); setTurn(t => t + 1); how(); window.scrollTo(0, 0); }, []);
  const next = useCallback(() => move(advance), [move, advance]);
  const understood = useCallback((j: Judged) => { setSpoken(j); check('good'); }, [check]);

  if (!session) return null;
  const COLUMN = 'mx-auto w-full max-w-lg';
  if (done) return <main className="grain min-h-dvh bg-mist"><div className={COLUMN}><Summary session={session} xp={sessionXp(session)} /></div></main>;

  const exit = () => { shout('leave', quiet.audio); go(''); };
  const leave = () => (intro || (session.passed === 0 && !session.missed.length) ? exit() : setLeaving(true));
  const flip = (what: Quiet) => { buzz(); setAnswer(''); toggleQuiet(what, run.pool); };
  const part = session.passed / session.total;
  const heat = session.combo >= COMBO_HOT ? 'bg-grape' : session.combo >= COMBO_FROM ? 'bg-aqua' : 'bg-lime';
  const shake = verdict === 'wrong' && current?.type !== 'speak';
  const mode = (what: Quiet, label: string, On: typeof Mic, Off: typeof Mic) => {
    const Icon = quiet[what] ? Off : On;
    return (
      <button type="button" aria-pressed={quiet[what]} aria-label={label} title={label} disabled={!!verdict} onClick={() => flip(what)}
        className={`grid size-11 shrink-0 place-items-center rounded-2xl ${quiet[what] ? 'bg-basalt text-white' : 'text-stone'}`}><Icon size={23} aria-hidden /></button>
    );
  };
  return (
    <main className="grain flex min-h-dvh flex-col bg-mist">
      <div className="sticky top-0 z-10 bg-mist">
        <div className={`${COLUMN} flex items-center gap-1 px-3 pb-3 pt-[max(.625rem,env(safe-area-inset-top))]`}>
          <button type="button" onClick={leave} aria-label="יציאה מהשיעור" className="grid size-11 shrink-0 place-items-center rounded-full text-stone"><X size={28} strokeWidth={2.5} aria-hidden /></button>
          {!intro && (
            <>
              <div role="progressbar" aria-label="התקדמות בשיעור" aria-valuemin={0} aria-valuemax={session.total} aria-valuenow={session.passed} className="me-1 h-5 flex-1 rounded-full bg-[#ebe0c6]">
                {/* The ball rolls along at the end of the filled part. 14px is half its width, so it never leaves the bar. */}
                <div className={`relative h-full rounded-full transition-[width,background-color] duration-500 ease-out motion-reduce:transition-none ${heat}`} style={{ width: `calc(${part * 100}% + ${14 - 28 * part}px)` }}>
                  <svg viewBox="0 0 32 32" aria-hidden className="absolute -end-3.5 top-1/2 -mt-3.5 size-7 transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `rotate(${part * -720}deg)` }}><Ball x={16} y={16} r={14.5} /></svg>
                </div>
              </div>
              {mode('audio', 'בלי שמע', Volume2, VolumeX)}
              {mode('speaking', 'בלי דיבור', Mic, MicOff)}
            </>
          )}
        </div>
      </div>
      {intro && run.kind === 'lesson' ? <div className={`${COLUMN} flex flex-1 flex-col`}><Intro lesson={run.lesson} onStart={() => { shout('go'); setIntro(false); window.scrollTo(0, 0); }} /></div> : current && (
        <>
          <div className={`${COLUMN} flex-1 px-5 pb-6`}>
            <motion.div key={`${turn}-${current.type}`} initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: shake ? [0, -9, 9, -6, 6, -2, 0] : 0 }} transition={{ duration: shake ? 0.4 : 0.22 }}>
              <ExerciseView exercise={current} locked={!!verdict} silent={quiet.audio} onChange={setAnswer} onSkip={flip} onSpoken={understood} onSpeakStatus={setSpeaking} />
            </motion.div>
          </div>
          <div className="sticky bottom-0 z-10 overflow-hidden">
            {verdict ? <Feedback exercise={current} verdict={verdict} combo={session.combo} turn={turn} spoken={spoken} onNext={next} /> : (current.type !== 'speak' || speaking.manual || speaking.failed >= TRIES) && (
              <div className="border-t-2 border-foam bg-mist">
                <div className={`${COLUMN} flex gap-3 pt-3 ${PAD}`}>
                  {current.type !== 'speak' ? <Button className="w-full" disabled={!answer.trim()} onClick={() => check(answer)}>בדיקה</Button>
                    : speaking.manual ? (
                      <>
                        <Button tone="quiet" className="flex-1" onClick={() => check('again')}>עוד פעם</Button>
                        <Button className="flex-1" onClick={() => check('good')}>יצא טוב</Button>
                      </>
                    ) : <Button tone="quiet" className="w-full" onClick={() => move(skip)}>לדלג, ולחזור לזה מחר</Button>}
                </div>
              </div>
            )}
          </div>
        </>
      )}
      {leaving && (
        <Sheet title="לצאת מהשיעור?" onClose={() => setLeaving(false)}>
          <p className="mb-5 text-lg">ההתקדמות בשיעור הזה לא תישמר.</p>
          <div className="grid gap-3">
            <Button onClick={() => setLeaving(false)}>להמשיך ללמוד</Button>
            <Button tone="quiet" onClick={exit}>לצאת</Button>
          </div>
        </Sheet>
      )}
    </main>
  );
}
