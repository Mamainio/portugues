/** The device's own speech recognition (pt-BR). It usually sends the audio to Google or Apple. */
import { mergeHeard } from '@/lib/pronounce';

interface Recognizer {
  lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  onstart: (() => void) | null; onend: (() => void) | null;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start(): void; stop(): void; abort(): void;
}
/** 'silent' means that it worked but heard nothing. The others mean that it cannot check. */
export type HearProblem = 'unsupported' | 'denied' | 'network' | 'silent';
export interface Heard { versions: string[]; problem: HearProblem | null }
export interface Listener {
  /** Settles when the recognizer stops by itself or after finish(). */
  done: Promise<Heard>;
  finish: () => void;
  cancel: () => void;
}

const engine = () => {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as { SpeechRecognition?: new () => Recognizer; webkitSpeechRecognition?: new () => Recognizer };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
export const canRecognize = () => !!engine();

/** Some phones never report the end, so the last words are waited for only this long. */
const LAST_WORDS = 2500;

export function listen(onText: (versions: string[]) => void): Listener {
  let settle: (h: Heard) => void = () => {};
  const done = new Promise<Heard>(ok => { settle = ok; });
  let versions: string[] = [], started = false, over = false, r: Recognizer | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const end = (problem: HearProblem) => {
    if (over) return;
    over = true; clearTimeout(timer);
    try { r?.abort(); } catch { /* already stopped */ }
    settle({ versions, problem: versions.length ? null : problem });
  };
  const Engine = engine();
  if (!Engine) end('unsupported');
  else {
    r = new Engine();
    // Continuous, so a pause to think in the middle of a sentence does not end it.
    Object.assign(r, { lang: 'pt-BR', interimResults: true, continuous: true, maxAlternatives: 4 });
    r.onstart = () => { started = true; };
    r.onresult = e => {
      if (over) return;
      started = true;
      versions = mergeHeard(Array.from(e.results, piece => Array.from(piece, x => x.transcript)));
      onText(versions);
    };
    r.onerror = e => end(e.error === 'not-allowed' || e.error === 'audio-capture' ? 'denied' : e.error === 'network' ? 'network' : e.error === 'no-speech' || e.error === 'aborted' ? 'silent' : 'unsupported');
    r.onend = () => end('silent');
    try { r.start(); } catch { end('unsupported'); }
  }
  return {
    done,
    finish: () => {
      if (over) return;
      try { r?.stop(); } catch { /* never started */ }
      // Some home-screen apps offer recognition but never start it.
      timer = setTimeout(() => end(started ? 'silent' : 'unsupported'), LAST_WORDS);
    },
    cancel: () => end('silent'),
  };
}
