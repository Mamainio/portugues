'use client';
import { motion } from 'framer-motion';
import { useId, useState } from 'react';
import { buzz } from '@/utils/haptics';

const TILE = 'min-h-12 rounded-xl border-2 px-4 py-2 text-lg';
const FACE = `${TILE} raised border-[#dccba0] bg-shell [--edge:#dccba0]`;
const SPRING = { type: 'spring', stiffness: 520, damping: 36 } as const;

/** Game-like word tiles. A picked tile flies to the sentence and leaves a grey slot, so the bank never shifts. */
export default function WordBank({ bank, locked, onChange }: { bank: string[]; locked: boolean; onChange: (a: string) => void }) {
  const group = useId();
  const [picked, setPicked] = useState<number[]>([]);
  const set = (next: number[]) => { buzz(); setPicked(next); onChange(next.map(i => bank[i]).join(' ')); };
  const tile = (i: number, onClick: () => void) => (
    <motion.button layoutId={`${group}-${i}`} transition={SPRING} key={i} type="button" disabled={locked} onClick={onClick} className={`${FACE} relative z-1`}>{bank[i]}</motion.button>
  );
  return (
    <div dir="ltr" lang="pt-BR" className="rounded-3xl border-2 border-[#dccba0] bg-shell p-4">
      <div aria-label="המשפט שלך" role="group"
        className="mb-7 flex min-h-33 flex-wrap content-start gap-x-2 gap-y-2.5 bg-[repeating-linear-gradient(transparent_0_60px,#dccba0_60px_62px,transparent_62px_66px)] pt-1">
        {picked.map(i => tile(i, () => set(picked.filter(x => x !== i))))}
      </div>
      <div aria-label="בנק מילים" role="group" className="flex flex-wrap justify-center gap-x-2 gap-y-2.5">
        {bank.map((w, i) => (picked.includes(i)
          ? <span key={i} aria-hidden className={`${TILE} mb-1 border-transparent bg-[#e6dabb] text-transparent`}>{w}</span>
          : tile(i, () => set([...picked, i]))))}
      </div>
    </div>
  );
}
