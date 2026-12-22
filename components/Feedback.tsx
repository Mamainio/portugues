'use client';
import { motion } from 'framer-motion';
import { Check, RotateCcw, X } from 'lucide-react';
import type { Verdict } from '@/lib/answers';
import { COMBO_FROM } from '@/lib/session';
import type { Judged } from '@/lib/pronounce';
import type { Exercise } from '@/types';
import { HeardText, HeardWords } from './HeardWords';
import Coach from './Coach';
import { Button, Pt } from './ui';

const CHEERS = ['בול!', 'מעולה!', 'Isso aí!', 'איזה יופי!', 'Mandou bem!', 'מדויק!', 'Perfeito!', 'כל הכבוד!', 'Boa!', 'יפה מאוד!'];

// Enter continues to the next question. Plain autofocus would scroll the page while the sheet slides in.
const focusQuietly = (el: HTMLButtonElement | null) => el?.focus({ preventScroll: true });

export default function Feedback({ exercise: e, verdict, combo, turn, spoken, onNext }: { spoken: Judged | null; exercise: Exercise; verdict: Verdict; combo: number; turn: number; onNext: () => void }) {
  const wrong = verdict === 'wrong', retry = wrong && e.type === 'speak';
  const Icon = retry ? RotateCcw : wrong ? X : Check;
  const title = retry ? 'ננסה שוב בסוף השיעור' : wrong ? 'התשובה הנכונה' : verdict === 'accents' ? 'נכון, רק שימו לב לסימנים' : CHEERS[turn % CHEERS.length];
  const look = retry ? 'bg-[#d9f0fb] [--ink:#0b5a7d] [--badge:var(--color-aqua)]' : wrong ? 'bg-[#ffe1e1] [--ink:#a3262e] [--badge:#ff8a8a]' : 'bg-[#dcf7c2] [--ink:#2c6500] [--badge:var(--color-lime)]';
  return (
    <motion.section role="status" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 34 }} className={look}>
      <div className="mx-auto max-w-lg px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="flex items-end gap-3">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2 self-center">
          <div className="flex items-center gap-2.5">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 480, damping: 16, delay: 0.08 }} className="grid size-10 shrink-0 place-items-center rounded-full bg-(--badge) text-basalt">
            <Icon size={24} strokeWidth={3.5} aria-hidden />
          </motion.span>
          <h2 className="text-[1.35rem] leading-tight font-bold text-(--ink)"><bdi>{title}</bdi></h2>
          </div>
          {!wrong && combo >= COMBO_FROM && (
            <motion.p initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 13, delay: 0.12 }}
              className="shrink-0 rounded-full bg-gold px-3.5 py-1.5 font-bold">🔥 {combo} ברצף!</motion.p>
          )}
          {wrong && <p className="w-full font-medium"><Pt className="font-bold">Calma!</Pt> {retry ? 'עוד ניסיון, וזה יושב.' : 'הכדור חוזר אליך בסוף השיעור.'}</p>}
          </div>
          <Coach bust pose={retry ? 'point' : wrong ? 'oops' : 'cheer'} className="size-28 shrink-0" />
        </div>
        <div className="rounded-2xl bg-white/70 px-4 py-3">
          {spoken ? <><HeardWords words={spoken.words} /><p>{e.phrase.he}</p><HeardText judged={spoken} /></>
            : <><p dir="ltr" className="text-left"><Pt className="text-xl font-semibold">{e.phrase.pt}</Pt></p><p>{e.phrase.he}</p></>}
        </div>
        {e.phrase.note && <p className="mt-3">{e.phrase.note}</p>}
        <Button ref={focusQuietly} tone={retry ? 'blue' : wrong ? 'soft' : 'main'} className="mt-4 w-full" onClick={onNext}>המשך</Button>
      </div>
    </motion.section>
  );
}
