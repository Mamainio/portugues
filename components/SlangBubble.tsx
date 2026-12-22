'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useSlang } from '@/utils/slang';
import { Pt } from './ui';

/** Lives above all screens, so the word stays while the screen behind it changes.
 *  It sits inside the top bar: the question and its speaker stay in view. */
export default function SlangBubble() {
  const { word, turn } = useSlang();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[max(.375rem,env(safe-area-inset-top))] z-50 grid justify-items-center" aria-hidden>
      <AnimatePresence mode="popLayout">
        {word && (
          <motion.p key={turn} initial={{ opacity: 0, scale: 0.6, y: 14, rotate: -4 }} animate={{ opacity: 1, scale: 1, y: 0, rotate: -2 }} exit={{ opacity: 0, y: -14 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }} className="rounded-2xl border-b-3 border-[#131f5a] bg-navy px-4 py-1 text-center text-white">
            <Pt className="text-xl leading-tight font-bold">{word[0]}</Pt>
            <span className="block text-sm leading-tight">{word[1]}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
