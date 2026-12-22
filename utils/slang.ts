/** Short beach words from Rio, said and shown when moving between screens. */
import { create } from 'zustand';
import { useProgress } from '@/store/progress';
import { stopActiveRecording, stopPlayback } from './recorder';
import { speak } from './tts';

export type Moment = 'go' | 'done' | 'leave';
type Word = readonly [pt: string, he: string];

export const SLANG: Record<Moment, readonly Word[]> = {
  go: [['Bora!', 'יאללה!'], ['Partiu!', 'יצאנו לדרך!'], ['Já é!', 'סגור!'], ['Demorou!', 'ברור, קדימה!'], ['Vamo que vamo!', 'קדימה, בכל הכוח!'], ['Tamo junto!', 'אנחנו ביחד!']],
  done: [['Isso!', 'זהו, בדיוק ככה!'], ['Mandou bem!', 'עשית את זה מעולה!'], ['Show de bola!', 'פצצה!'], ['Boa!', 'יפה!'], ['Caraca!', 'וואו!']],
  leave: [['Tranquilo!', 'הכול רגוע!'], ['Beleza!', 'סבבה!'], ['Valeu!', 'תודה!'], ['Falou!', 'יאללה ביי!']],
};

export const useSlang = create<{ word: Word | null; turn: number }>(() => ({ word: null, turn: 0 }));
let hide: ReturnType<typeof setTimeout> | undefined;

/** Call it from the tap itself: iPhones allow speech only there. */
export function shout(moment: Moment, silent = false) {
  const { slang, voice } = useProgress.getState();
  if (!slang) return;
  const last = useSlang.getState().word;
  const options = SLANG[moment].filter(w => w[0] !== last?.[0]);
  const word = options[Math.floor(Math.random() * options.length)];
  useSlang.setState(s => ({ word, turn: s.turn + 1 }));
  clearTimeout(hide);
  hide = setTimeout(() => useSlang.setState({ word: null }), 1700);
  if (silent) return;
  stopActiveRecording(); stopPlayback();
  speak(word[0], { voice, keep: true });
}
