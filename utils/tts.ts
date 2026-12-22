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

interface Options { slow?: boolean; voice?: string | null; onEnd?: () => void; onError?: () => void;
  /** A short word that is allowed to finish: later speech waits for it, and leaving a screen does not cut it. */
  keep?: boolean }

/** Chrome on Mac goes silent until reload if speech is cancelled before it really started.
 *  So an interruption waits for the start, and only the newest request survives the wait. */
const SETTLE = 60, START_LIMIT = 700, KEEP_LIMIT = 2500;
interface Playing { utterance: SpeechSynthesisUtterance; ready: boolean; keep: boolean }
let active: Playing | null = null; // the reference also stops early garbage collection
let waiting: (() => void) | null = null;

function interrupt(then: () => void) {
  if (active && (!active.ready || active.keep)) { waiting = then; return; }
  waiting = null;
  if (active || speechSynthesis.speaking) speechSynthesis.cancel();
  active = null;
  then();
}

function begin(text: string, opts: Options) {
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(getVoices(), opts.voice ?? null);
  u.lang = voice ? voice.lang.replace('_', '-') : 'pt-BR';
  if (voice) u.voice = voice;
  u.rate = opts.slow ? 0.6 : 0.95;
  const me: Playing = active = { utterance: u, ready: false, keep: !!opts.keep };
  const release = opts.keep ? setTimeout(() => { me.keep = false; if (active === me && me.ready && waiting) interrupt(waiting); }, KEEP_LIMIT) : undefined;
  const flush = () => {
    if (active !== me || me.ready) return;
    me.ready = true;
    if (waiting) interrupt(waiting);
  };
  const over = () => { clearTimeout(limit); clearTimeout(release); if (active === me) { active = null; const next = waiting; waiting = null; next?.(); } };
  const limit = setTimeout(flush, START_LIMIT); // some browsers never report the start
  u.onstart = () => setTimeout(flush, SETTLE);
  u.onend = () => { over(); opts.onEnd?.(); };
  u.onerror = e => { over(); if (e.error === 'canceled' || e.error === 'interrupted') opts.onEnd?.(); else opts.onError?.(); };
  speechSynthesis.speak(u);
}

export function speak(text: string, opts: Options = {}): void {
  if (!ttsSupported()) { opts.onError?.(); return; }
  // With nothing to interrupt this runs right away, inside the tap, as iPhones require.
  interrupt(() => begin(text, opts));
}

export const stopSpeaking = () => {
  if (!ttsSupported()) return;
  if (active?.keep) waiting = null; else interrupt(() => {});
};
