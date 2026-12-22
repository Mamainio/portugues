'use client';
import { Check, Flame, Lock, Play, RotateCcw, Save, Volume2, VolumeX, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { lessons, units, upcomingUnits } from '@/data/lessons';
import { currentStreak, isUnlocked } from '@/lib/progress';
import { dayKey, dueIds, REVIEW_SIZE } from '@/lib/srs';
import { useProgress } from '@/store/progress';
import type { Unit } from '@/types';
import { AudioSheet, BackupSheet } from './Sheets';
import { go, useVoices } from './hooks';
import { Pt } from './ui';

const STEP = 116, WIDTH = 360, SWING = 62;
const xAt = (y: number) => WIDTH / 2 + SWING * Math.cos((Math.PI * (y - STEP / 2)) / STEP);

/** The Copacabana promenade: parallel black and white waves, with a lesson at every bend. */
function Promenade({ count }: { count: number }) {
  const height = count * STEP;
  const ys = Array.from({ length: height / 4 + 1 }, (_, i) => i * 4);
  // Bands are cut horizontally, like the paving stones, so the stripes stay apart on the diagonals.
  const band = (left: number, right: number) =>
    `M${[...ys.map(y => `${(xAt(y) + left).toFixed(1)} ${y}`), ...[...ys].reverse().map(y => `${(xAt(y) + right).toFixed(1)} ${y}`)].join('L')}Z`;
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} width={WIDTH} height={height} className="absolute inset-0" aria-hidden>
      <path d={band(-54, 54)} fill="#fff" />
      {[-44, -22, 0, 22, 44].map(s => <path key={s} d={band(s - 6, s + 6)} fill="var(--color-basalt)" />)}
    </svg>
  );
}

const BG = { sea: 'bg-sea', guava: 'bg-guava' };

function UnitBlock({ unit, nextId, hasReview }: { unit: Unit; nextId?: string; hasReview: boolean }) {
  const progress = useProgress(s => s.progress);
  const nextRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // Jump to the next lesson only when it is off screen, and never past a waiting daily review.
    const el = nextRef.current;
    if (el && !hasReview && el.getBoundingClientRect().bottom > window.innerHeight) el.scrollIntoView({ block: 'center' });
  }, [nextId, hasReview]);
  return (
    <section aria-label={unit.title}>
      <header className={`${BG[unit.color]} px-6 pt-5 pb-6 text-white`}>
        <h2 className="font-poster text-6xl leading-[.85]">{unit.title}</h2>
        <Pt className="mt-2 text-lg">{unit.titlePt}</Pt>
      </header>
      <ol dir="ltr" className="relative mx-auto" style={{ width: WIDTH, height: unit.lessons.length * STEP }}>
        <Promenade count={unit.lessons.length} />
        {unit.lessons.map((l, i) => {
          const y = STEP / 2 + i * STEP, x = xAt(y), onRight = x > WIDTH / 2;
          const done = !!progress.completed[l.id], open = isUnlocked(lessons, l.id, progress), next = l.id === nextId;
          const Icon = done ? Check : open ? Play : Lock;
          return (
            <li key={l.id}>
              <button ref={next ? nextRef : undefined} type="button" disabled={!open} onClick={() => go(`lesson/${l.id}`)}
                aria-label={`${l.title}, ${done ? 'הושלם, אפשר לחזור עליו' : open ? 'השיעור הבא' : 'נעול'}`}
                className={`absolute grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[6px] border-white transition-transform enabled:active:scale-95 ${next ? 'bg-mango text-basalt' : done ? 'bg-coconut text-white' : 'bg-foam text-stone'}`}
                style={{ left: x, top: y }}>
                <Icon size={30} strokeWidth={2.75} aria-hidden />
              </button>
              <p dir="rtl" aria-hidden className={`absolute w-32 -translate-y-1/2 text-lg leading-tight ${next ? 'font-semibold' : ''} ${open ? 'text-basalt' : 'text-stone'} ${onRight ? 'text-left' : 'text-right'}`}
                style={{ top: y, ...(onRight ? { left: 4 } : { right: 4 }) }}>{l.title}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function LearningPath() {
  const progress = useProgress(s => s.progress);
  const [sheet, setSheet] = useState<'audio' | 'backup' | null>(null);
  const { status } = useVoices();
  const today = dayKey();
  const streak = currentStreak(progress, today);
  const due = dueIds(progress.reviews, today).length;
  const nextId = lessons.find(l => !progress.completed[l.id])?.id;
  const audioOk = status === 'brazil' || status === 'loading';
  const tool = 'relative grid size-12 place-items-center rounded-full bg-foam text-basalt';
  return (
    <main className="mx-auto min-h-dvh max-w-lg bg-mist pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="sticky top-0 z-10 flex items-center gap-5 bg-mist px-5 pb-3 pt-[max(.75rem,env(safe-area-inset-top))]">
        <h1 className="sr-only">פורטוגזית לריו</h1>
        <p className="flex items-center gap-1.5 text-lg font-semibold"><Flame size={24} className={streak ? 'fill-mango text-guava' : 'text-stone'} aria-hidden />{streak}<span className="font-normal">{streak === 1 ? 'יום' : 'ימים'}</span></p>
        <p className="flex items-center gap-1.5 text-lg font-semibold"><Zap size={22} className="fill-sea text-sea" aria-hidden />{progress.xp}<span className="font-normal">XP</span></p>
        <div className="ms-auto flex gap-2">
          <button type="button" className={tool} onClick={() => setSheet('audio')} aria-label="בדיקת שמע">
            {audioOk ? <Volume2 size={22} aria-hidden /> : <VolumeX size={22} aria-hidden />}
            {!audioOk && <span className="absolute end-0 top-0 size-3.5 rounded-full border-2 border-mist bg-guava" />}
          </button>
          <button type="button" className={tool} onClick={() => setSheet('backup')} aria-label="גיבוי ושחזור"><Save size={21} aria-hidden /></button>
        </div>
      </div>
      {due > 0 && (
        <button type="button" onClick={() => go('review')} className="flex w-full items-center gap-4 bg-mango px-6 py-4 text-start">
          <RotateCcw size={26} aria-hidden />
          <span><span className="block text-lg font-semibold">חזרה יומית</span>{due === 1 ? 'ביטוי אחד מחכה' : `${due} ביטויים מחכים`}{due > REVIEW_SIZE && `, נתחיל עם ${REVIEW_SIZE}`}</span>
        </button>
      )}
      {units.map(u => <UnitBlock key={u.id} unit={u} nextId={nextId} hasReview={due > 0} />)}
      <section className="px-6 pt-8">
        <h2 className="font-poster text-4xl">{nextId ? 'היחידות הבאות' : 'סיימת את כל השיעורים שיש כרגע'}</h2>
        <p className="mt-1 text-stone">עדיין בהכנה: {upcomingUnits.join(', ')}.</p>
      </section>
      {sheet === 'audio' && <AudioSheet onClose={() => setSheet(null)} />}
      {sheet === 'backup' && <BackupSheet onClose={() => setSheet(null)} />}
    </main>
  );
}
