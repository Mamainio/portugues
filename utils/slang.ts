/** Short beach words from Rio, said and shown when moving between screens. */
import { create } from 'zustand';
import { SLANG, type Moment, type Word } from '@/data/slang';
import { useProgress } from '@/store/progress';
import { cancelAttempt } from './attempt';
import { stopPlayback } from './recorder';
import { speak } from './voice';

export const useSlang = create<{ word: Word | null; turn: number }>(() => ({ word: null, turn: 0 }));
const last: Partial<Record<Moment, string>> = {}; // the same tap never gives the same word twice running
let hide: ReturnType<typeof setTimeout> | undefined;

/** Call it from the tap itself: iPhones allow speech only there. */
export function shout(moment: Moment, silent = false) {
  const { slang, voice } = useProgress.getState();
  if (!slang) return;
  const options = SLANG[moment].filter(w => w[0] !== last[moment]);
  const word = options[Math.floor(Math.random() * options.length)];
  last[moment] = word[0];
  useSlang.setState(s => ({ word, turn: s.turn + 1 }));
  clearTimeout(hide);
  hide = setTimeout(() => useSlang.setState({ word: null }), 1700);
  if (silent) return;
  cancelAttempt(); stopPlayback();
  speak(word[0], { voice, keep: true });
}
