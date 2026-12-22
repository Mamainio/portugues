'use client';
import { motion } from 'framer-motion';
import { Check, Flame, Gem, Lock, RotateCcw, Settings, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { lessons, units, upcomingUnits } from '@/data/lessons';
import { currentStreak, isUnlocked } from '@/lib/progress';
import { dayKey, daysBetween, dueIds, REVIEW_SIZE } from '@/lib/srs';
import { useProgress } from '@/store/progress';
import type { Unit } from '@/types';
import { buzz } from '@/utils/haptics';
import { AudioSheet, BackupSheet, SettingsSheet, TripSheet } from './Sheets';
import { go, useVoices } from './hooks';
import { Pt } from './ui';

const STEP = 124, TOP = 34, WIDTH = 360, SWING = 60;
const xAt = (y: number) => WIDTH / 2 + SWING * Math.cos((Math.PI * (y - TOP - STEP / 2)) / STEP);

/** The Copacabana promenade, kept pale so the lessons stand out from it. */
function Promenade({ height }: { height: number }) {
  const ys = Array.from({ length: Math.ceil(height / 4) + 1 }, (_, i) => i * 4);
  // Bands are cut horizontally, like the paving stones, so the stripes stay apart on the diagonals.
  const band = (left: number, right: number) =>
    `M${[...ys.map(y => `${(xAt(y) + left).toFixed(1)} ${y}`), ...[...ys].reverse().map(y => `${(xAt(y) + right).toFixed(1)} ${y}`)].join('L')}Z`;
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} width={WIDTH} height={height} className="absolute inset-0" aria-hidden>
      <path d={band(-54, 54)} fill="#fff" />
      {[-44, -22, 0, 22, 44].map(s => <path key={s} d={band(s - 6, s + 6)} fill="#dfe8e9" />)}
    </svg>
  );
}

const R = 50, ROUND = 2 * Math.PI * R;
/** How much of the unit is finished, drawn around the current lesson. */
const UnitRing = ({ part }: { part: number }) => (
  <svg viewBox="0 0 108 108" className="absolute -inset-3.5 size-[108px] -rotate-90" aria-hidden>
    <circle cx="54" cy="54" r={R} fill="none" stroke="#cfdcdd" strokeWidth="8" />
    {part > 0 && <circle cx="54" cy="54" r={R} fill="none" stroke="var(--color-lime)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${part * ROUND} ${ROUND}`} />}
  </svg>
);

const BG = { sea: 'bg-sea', guava: 'bg-guava', acai: 'bg-acai', dusk: 'bg-dusk' };

function countdown(days: number): string {
  if (days > 1) return `עוד ${days} ימים בריו`;
  return days === 1 ? 'מחר בריו' : days === 0 ? 'היום בריו' : 'זמן ריו';
}

function UnitBlock({ unit, nextId, hasReview }: { unit: Unit; nextId?: string; hasReview: boolean }) {
  const progress = useProgress(s => s.progress);
  const nextRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // Jump to the next lesson only when it is off screen, and never past a waiting daily review.
    const el = nextRef.current;
    if (el && !hasReview && el.getBoundingClientRect().bottom > window.innerHeight) el.scrollIntoView({ block: 'center' });
  }, [nextId, hasReview]);
  const finished = unit.lessons.filter(l => progress.completed[l.id]).length;
  const height = TOP + unit.lessons.length * STEP + 12;
  return (
    <section aria-label={unit.title}>
      <header className={`${BG[unit.color]} mx-4 flex items-end justify-between gap-4 rounded-3xl px-5 pt-5 pb-4 text-white`}>
        <div>
          <h2 className="font-poster text-5xl leading-[.85]">{unit.title}</h2>
          <Pt className="mt-2">{unit.titlePt}</Pt>
        </div>
        <p className="shrink-0 font-semibold"><span className="sr-only">שיעורים שהושלמו: </span><bdi dir="ltr">{finished}/{unit.lessons.length}</bdi></p>
      </header>
      <ol dir="ltr" className="relative mx-auto max-[359px]:[zoom:.86]" style={{ width: WIDTH, height }}>
        <Promenade height={height} />
        {unit.lessons.map((l, i) => {
          const y = TOP + STEP / 2 + i * STEP, x = xAt(y), onRight = x > WIDTH / 2;
          const done = !!progress.completed[l.id], open = isUnlocked(lessons, l.id, progress), next = l.id === nextId;
          const Icon = done ? Check : open ? Star : Lock;
          return (
            <li key={l.id}>
              <div className="absolute size-20 -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
                {next && <UnitRing part={finished / unit.lessons.length} />}
                <button ref={next ? nextRef : undefined} type="button" disabled={!open} onClick={() => { buzz(); go(`lesson/${l.id}`); }}
                  aria-label={`${l.title}, ${done ? 'הושלם, אפשר לחזור עליו' : open ? 'השיעור הבא' : 'נעול'}`}
                  className={`raised-lg relative grid h-[74px] w-20 place-items-center rounded-full ${next ? 'bg-aqua text-basalt [--edge:#1288bd]' : done ? 'bg-lime text-basalt [--edge:#429a02]' : 'bg-[#dbe4e5] text-stone [--edge:#bccacb]'}`}>
                  <Icon size={32} strokeWidth={done ? 4 : 2.5} className={next ? 'fill-current' : ''} aria-hidden />
                </button>
                {next && (
                  <motion.p aria-hidden dir="rtl" animate={{ y: [0, -6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -top-14 left-1/2 z-2 -ml-14 w-28 rounded-xl border-2 border-[#c9d5d6] bg-white py-1.5 text-center text-lg font-bold text-[#0b6a93] after:absolute after:-bottom-[8px] after:left-1/2 after:-ml-[7px] after:size-3.5 after:rotate-45 after:border-r-2 after:border-b-2 after:border-[#c9d5d6] after:bg-white">
                    {i === 0 && !finished ? 'מתחילים!' : 'קדימה!'}
                  </motion.p>
                )}
              </div>
              <p dir="rtl" aria-hidden className={`absolute w-30 -translate-y-1/2 text-lg leading-tight ${next ? 'font-bold' : 'font-medium'} ${open ? 'text-basalt' : 'text-stone'} ${onRight ? 'text-left' : 'text-right'}`}
                style={{ top: y, ...(onRight ? { left: 6 } : { right: 6 }) }}>{l.title}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function LearningPath() {
  const progress = useProgress(s => s.progress);
  const tripDate = useProgress(s => s.tripDate);
  const [sheet, setSheet] = useState<'settings' | 'audio' | 'backup' | 'trip' | null>(null);
  const { status } = useVoices();
  const today = dayKey();
  const streak = currentStreak(progress, today);
  const due = dueIds(progress.reviews, today).length;
  const nextId = lessons.find(l => !progress.completed[l.id])?.id;
  const audioOk = status === 'brazil' || status === 'loading';
  const close = () => setSheet(null);
  return (
    <main className="mx-auto min-h-dvh max-w-lg bg-mist pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="sticky top-0 z-10 flex items-center gap-3 max-[359px]:[zoom:.8] border-b-2 border-foam bg-mist px-4 pb-2.5 pt-[max(.625rem,env(safe-area-inset-top))]">
        <h1 className="sr-only">פורטוגזית לריו</h1>
        <p className="flex items-center gap-1 text-lg font-bold" title="ימים ברצף"><Flame size={26} className={streak ? 'fill-flame text-flame' : 'fill-[#cfdcdd] text-[#cfdcdd]'} aria-hidden /><span className="sr-only">ימים ברצף: </span>{streak}</p>
        <p className="flex items-center gap-1 text-lg font-bold" title="נקודות"><Gem size={23} className="fill-gold text-[#b98900]" aria-hidden /><span className="sr-only">נקודות: </span>{progress.xp}</p>
        <button type="button" onClick={() => setSheet('trip')} className="ms-auto min-h-11 whitespace-nowrap rounded-full border-2 border-gold bg-[#fff3c4] px-3.5 text-[.95rem] font-bold">
          {tripDate ? countdown(daysBetween(today, tripDate)) : 'מתי ריו?'} 🇧🇷
        </button>
        <button type="button" className="relative grid size-11 shrink-0 place-items-center rounded-full text-stone" onClick={() => setSheet('settings')} aria-label={audioOk ? 'הגדרות' : 'הגדרות, יש בעיה בקול'}>
          <Settings size={25} aria-hidden />
          {!audioOk && <span className="absolute end-1 top-1 size-3.5 rounded-full border-2 border-mist bg-guava" />}
        </button>
      </div>
      {due > 0 && (
        <button type="button" onClick={() => { buzz(); go('review'); }} className="raised mx-4 mt-4 flex w-[calc(100%-2rem)] items-center gap-4 rounded-3xl bg-gold px-5 py-3.5 text-start [--edge:#d19f00]">
          <RotateCcw size={28} strokeWidth={2.5} aria-hidden />
          <span><span className="block text-lg font-bold">חזרה יומית</span>{due === 1 ? 'ביטוי אחד מחכה' : `${due} ביטויים מחכים`}{due > REVIEW_SIZE && `, נתחיל עם ${REVIEW_SIZE}`}</span>
        </button>
      )}
      <div className="pt-4">{units.map(u => <UnitBlock key={u.id} unit={u} nextId={nextId} hasReview={due > 0} />)}</div>
      <section className="px-6 pt-6">
        <h2 className="font-poster text-4xl">{nextId ? 'היחידות הבאות' : 'סיימת את כל השיעורים שיש כרגע'}</h2>
        <p className="mt-1 text-stone">עדיין בהכנה: {upcomingUnits.join(', ')}.</p>
      </section>
      {sheet === 'settings' && <SettingsSheet onClose={close} onOpen={setSheet} audioOk={audioOk} />}
      {sheet === 'audio' && <AudioSheet onClose={close} />}
      {sheet === 'trip' && <TripSheet onClose={close} />}
      {sheet === 'backup' && <BackupSheet onClose={close} />}
    </main>
  );
}
