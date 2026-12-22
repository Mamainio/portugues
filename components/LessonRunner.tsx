'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getPhrase } from '@/data/lessons';
import { buildLesson, buildReview } from '@/lib/exercises';
import { currentStreak } from '@/lib/progress';
import { isFinished, sessionXp, type Session } from '@/lib/session';
import { dayKey } from '@/lib/srs';
import { useProgress } from '@/store/progress';
import { useSession } from '@/store/session';
import type { Lesson, Phrase } from '@/types';
import { playFeedback } from '@/utils/sound';
import ExerciseView from './ExerciseView';
import { go, useSpeech } from './hooks';
import { Button, Pt, Sheet, SpeakButton } from './ui';

export type Run =
  | { kind: 'lesson'; lesson: Lesson; due: Phrase[]; pool: Phrase[]; timesDone: number }
  | { kind: 'review'; due: Phrase[]; pool: Phrase[] };

const PAD = 'px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]';

function Intro({ lesson, onStart }: { lesson: Lesson; onStart: () => void }) {
  const { say, playing } = useSpeech();
  const [active, setActive] = useState('');
  return (
    <>
      <div className="flex-1 px-5 pb-6">
        <h1 className="font-poster text-6xl leading-[.9]">{lesson.title}</h1>
        <p className="mt-3 text-lg">{lesson.tip}</p>
        <ul className="mt-6 divide-y-2 divide-foam">
          {lesson.phrases.map(p => (
            <li key={p.id} dir="ltr" className="flex gap-4 py-4">
              <SpeakButton active={playing !== null && active === p.id} onClick={() => { setActive(p.id); say(p.pt); }} />
              <div className="min-w-0 flex-1">
                <Pt className="text-xl font-semibold">{p.pt}</Pt>
                <p dir="rtl" className="text-lg">{p.he}</p>
                {p.note && <p dir="rtl" className="mt-1 text-stone">{p.note}</p>}
              </div>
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
  const missed = session.missed.map(getPhrase).filter(p => p !== undefined);
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className={`flex min-h-dvh flex-col pt-16 ${PAD}`}>
      <div className="flex-1">
        <h1 lang="pt-BR" dir="ltr" className="text-right font-poster text-8xl leading-[.85] text-coconut">Muito bem!</h1>
        <p className="mt-4 text-xl">קיבלת <bdi dir="ltr">{xp} XP</bdi>. {streak === 1 ? 'זה יום ראשון ברצף.' : `הרצף שלך: ${streak} ימים.`}</p>
        {missed.length ? (
          <>
            <h2 className="mt-8 text-lg font-semibold">יחזרו אליך מחר בחזרה היומית</h2>
            <ul className="mt-2 divide-y-2 divide-foam">
              {missed.map(p => <li key={p.id} className="flex flex-wrap justify-between gap-x-4 py-3 text-lg"><span>{p.he}</span><Pt className="font-medium">{p.pt}</Pt></li>)}
            </ul>
          </>
        ) : <p className="mt-2 text-xl">ענית נכון על הכול בפעם הראשונה.</p>}
      </div>
      <Button className="w-full" onClick={() => go('')}>חזרה למסלול</Button>
    </motion.div>
  );
}

export default function LessonRunner({ run }: { run: Run }) {
  const { session, start, submit, advance, skipAudio, clear } = useSession();
  const finish = useProgress(s => s.finish);
  const { say } = useSpeech();
  const [intro, setIntro] = useState(run.kind === 'lesson');
  const [answer, setAnswer] = useState('');
  const [turn, setTurn] = useState(0); // remounts the exercise, so a repeated question starts empty
  const [leaving, setLeaving] = useState(false);
  const saved = useRef(false);

  useEffect(() => {
    start(run.kind === 'lesson' ? buildLesson(run.lesson.phrases, run.pool, run.due, run.timesDone) : buildReview(run.due, run.pool));
    window.scrollTo(0, 0);
    return clear;
  }, [run, start, clear]);

  const done = !!session && session.total > 0 && isFinished(session);
  useEffect(() => {
    if (!done || saved.current) return;
    saved.current = true;
    finish(session, run.kind === 'lesson' ? run.lesson.id : null);
  }, [done, session, finish, run]);

  const verdict = session?.verdict ?? null;
  const current = session?.queue[0];

  const check = useCallback(() => {
    if (!answer.trim()) return;
    submit(answer);
    const after = useSession.getState().session;
    playFeedback(after?.verdict !== 'wrong');
    const e = after?.queue[0];
    // Hearing the right answer after producing it ties the spelling to the sound.
    if (e && !(e.type === 'choice' && e.direction === 'pt-he')) setTimeout(() => say(e.phrase.pt), 350);
  }, [answer, submit, say]);
  const next = useCallback(() => { setAnswer(''); setTurn(t => t + 1); advance(); window.scrollTo(0, 0); }, [advance]);

  if (!session) return null;
  const shell = 'mx-auto flex min-h-dvh max-w-lg flex-col bg-mist';
  if (done) return <main className={shell}><Summary session={session} xp={sessionXp(session)} /></main>;

  const leave = () => (intro || (session.passed === 0 && !session.missed.length) ? go('') : setLeaving(true));
  const wrong = verdict === 'wrong';
  return (
    <main className={shell}>
      <div className="sticky top-0 z-10 flex items-center gap-3 bg-mist px-4 pb-4 pt-[max(.75rem,env(safe-area-inset-top))]">
        <button type="button" onClick={leave} aria-label="יציאה מהשיעור" className="grid size-11 place-items-center rounded-full"><X size={26} aria-hidden /></button>
        {!intro && (
          <div role="progressbar" aria-label="התקדמות בשיעור" aria-valuemin={0} aria-valuemax={session.total} aria-valuenow={session.passed} className="h-4 flex-1 overflow-hidden rounded-full bg-foam">
            <motion.div className="h-full rounded-full bg-coconut" initial={false} animate={{ width: `${(session.passed / session.total) * 100}%` }} />
          </div>
        )}
      </div>
      {intro && run.kind === 'lesson' ? <Intro lesson={run.lesson} onStart={() => { setIntro(false); window.scrollTo(0, 0); }} /> : current && (
        <>
          <div className="flex-1 px-5 pb-6">
            <motion.div key={`${turn}-${current.type}`} initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }}>
              <ExerciseView exercise={current} locked={!!verdict} onChange={setAnswer} onEnter={check} onSkipAudio={() => { setAnswer(''); skipAudio(run.pool); }} />
            </motion.div>
          </div>
          <div className="sticky bottom-0">
            <AnimatePresence mode="wait" initial={false}>
              {verdict ? (
                <motion.section key="feedback" role="status" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  className={`rounded-t-3xl pt-5 ${PAD} ${wrong ? 'bg-[#fbdfe5]' : 'bg-[#d3efdf]'}`}>
                  <h2 className={`flex items-center gap-2 text-2xl font-bold ${wrong ? 'text-[#9d1f3f]' : 'text-[#0f5c37]'}`}>
                    {wrong ? <X size={28} strokeWidth={3} aria-hidden /> : <Check size={28} strokeWidth={3} aria-hidden />}
                    {wrong ? 'עוד לא. השאלה תחזור בסוף' : verdict === 'accents' ? 'נכון, רק שימו לב לסימנים' : 'נכון!'}
                  </h2>
                  <p dir="ltr" className="mt-3 text-left"><Pt className="text-xl font-semibold">{current.phrase.pt}</Pt></p>
                  <p>{current.phrase.he}</p>
                  {current.phrase.note && <p className="mt-2">{current.phrase.note}</p>}
                  <Button autoFocus tone={wrong ? 'bad' : 'good'} className="mt-4 w-full" onClick={next}>המשך</Button>
                </motion.section>
              ) : (
                <div key="check" className={`bg-mist pt-3 ${PAD}`}><Button className="w-full" disabled={!answer.trim()} onClick={check}>בדיקה</Button></div>
              )}
            </AnimatePresence>
          </div>
        </>
      )}
      {leaving && (
        <Sheet title="לצאת מהשיעור?" onClose={() => setLeaving(false)}>
          <p className="mb-5 text-lg">ההתקדמות בשיעור הזה לא תישמר.</p>
          <div className="grid gap-3">
            <Button onClick={() => setLeaving(false)}>להמשיך ללמוד</Button>
            <Button tone="quiet" onClick={() => go('')}>לצאת</Button>
          </div>
        </Sheet>
      )}
    </main>
  );
}
