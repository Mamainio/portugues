/** Portuguese speech from the browser itself (Web Speech API). No server, no key. */
type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'voiceURI'>;
export type AudioStatus = 'loading' | 'brazil' | 'portugal' | 'none';

const langOf = (v: VoiceLike) => v.lang.replace('_', '-').toLowerCase();
export const isBrazilian = (v: VoiceLike) => langOf(v) === 'pt-br';
// Apple ships these novelty voices next to the natural ones.
const NOVELTY = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
const BETTER = /luciana|google|natural|premium|enhanced|francisca|thalita/i;
const score = (v: VoiceLike) => (isBrazilian(v) ? 10 : 0) + (BETTER.test(v.name) ? 2 : 0) - (NOVELTY.test(v.name) ? 4 : 0);

export const portugueseVoices = <T extends VoiceLike>(all: T[]): T[] =>
  all.filter(v => langOf(v).startsWith('pt')).sort((a, b) => score(b) - score(a));

export function pickVoice<T extends VoiceLike>(all: T[], preferred: string | null): T | undefined {
  const list = portugueseVoices(all);
  return list.find(v => v.voiceURI === preferred) ?? list[0];
}

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export const getVoices = () => (ttsSupported() ? speechSynthesis.getVoices() : []);

/** Browsers load voices late, and some never announce it, so we listen and also poll for a few seconds. */
export function watchVoices(onChange: (voices: SpeechSynthesisVoice[], settled: boolean) => void): () => void {
  if (!ttsSupported()) { onChange([], true); return () => {}; }
  const update = () => { const v = getVoices(); onChange(v, v.length > 0); };
  update();
  speechSynthesis.addEventListener?.('voiceschanged', update);
  let tries = 0;
  const timer = setInterval(() => {
    const v = getVoices();
    if (v.length || ++tries >= 12) { clearInterval(timer); onChange(v, true); }
  }, 250);
  return () => { clearInterval(timer); speechSynthesis.removeEventListener?.('voiceschanged', update); };
}

export function audioStatus(all: VoiceLike[], settled: boolean, preferred: string | null): AudioStatus {
  const v = pickVoice(all, preferred);
  if (!v) return settled ? 'none' : 'loading';
  return isBrazilian(v) ? 'brazil' : 'portugal';
}

let current: SpeechSynthesisUtterance | null = null; // kept so the browser does not garbage-collect it mid-sentence

export function speak(text: string, opts: { slow?: boolean; voice?: string | null; onEnd?: () => void; onError?: () => void } = {}): void {
  if (!ttsSupported()) { opts.onError?.(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(getVoices(), opts.voice ?? null);
  u.lang = voice ? voice.lang.replace('_', '-') : 'pt-BR';
  if (voice) u.voice = voice;
  u.rate = opts.slow ? 0.6 : 0.95;
  u.onend = () => opts.onEnd?.();
  u.onerror = e => (e.error === 'canceled' || e.error === 'interrupted' ? opts.onEnd?.() : opts.onError?.());
  current = u;
  speechSynthesis.speak(current);
}

export const stopSpeaking = () => { if (ttsSupported()) speechSynthesis.cancel(); };
