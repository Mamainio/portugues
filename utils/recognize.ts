/** Optional check by the device's own speech recognition. It may send audio to Google or Apple, so it only runs on request. */
interface Recognizer {
  lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  onstart: (() => void) | null; onend: (() => void) | null;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start(): void; stop(): void; abort(): void;
}
export type HearProblem = 'unsupported' | 'denied' | 'network' | 'silent';

const engine = () => {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as { SpeechRecognition?: new () => Recognizer; webkitSpeechRecognition?: new () => Recognizer };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
let broken = false;
export const canRecognize = () => !broken && !!engine();

export const HEAR_MESSAGE: Record<HearProblem, string> = {
  unsupported: 'הבדיקה לא זמינה במכשיר הזה. ההשוואה לקול הברזילאי עובדת כרגיל.',
  denied: 'אין הרשאה למיקרופון או לזיהוי דיבור.',
  network: 'הבדיקה צריכה אינטרנט.',
  silent: 'לא נשמע דיבור. אפשר לנסות שוב, קרוב יותר לטלפון.',
};

export function recognize(onDone: (heard: string, problem: HearProblem | null) => void): () => void {
  const Engine = engine();
  if (!Engine) { onDone('', 'unsupported'); return () => {}; }
  const r = new Engine();
  Object.assign(r, { lang: 'pt-BR', interimResults: true, continuous: false, maxAlternatives: 1 });
  let text = '', over = false;
  const finish = (problem: HearProblem | null, silent = false) => {
    if (over) return;
    over = true; clearTimeout(noStart); clearTimeout(tooLong);
    try { r.abort(); } catch { /* already stopped */ }
    if (problem === 'unsupported') broken = true;
    if (!silent) onDone(text, text ? null : problem);
  };
  // Some home-screen apps expose recognition but never start it.
  const noStart = setTimeout(() => finish('unsupported'), 6000);
  const tooLong = setTimeout(() => finish('silent'), 20000);
  r.onstart = () => clearTimeout(noStart);
  r.onresult = e => { clearTimeout(noStart); text = Array.from(e.results, x => x[0].transcript).join(' ').trim(); };
  r.onerror = e => finish(e.error === 'not-allowed' || e.error === 'audio-capture' ? 'denied' : e.error === 'network' ? 'network' : e.error === 'no-speech' ? 'silent' : 'unsupported');
  r.onend = () => finish('silent');
  try { r.start(); } catch { finish('unsupported'); }
  return () => finish(null, true);
}
