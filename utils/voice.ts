/** Says Portuguese text. Every sentence in the app has a recorded natural voice; the browser's own voice is the backup. */
import table from '@/data/audio.json';
import { speakWithBrowser, stopBrowserVoice } from './tts';

const CLIPS = table as unknown as Record<string, [normal: string, slow: string]>;
const START_LIMIT = 3000, KEEP_LIMIT = 2500;
export const clipUrl = (text: string, slow = false) => {
  const pair = CLIPS[text];
  return pair && `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/audio/${pair[slow ? 1 : 0]}.mp3`;
};

interface Options {
  slow?: boolean;
  /** The device voice to use if the recording is missing. */
  voice?: string | null;
  /** A short word that is allowed to finish: later speech waits for it, and leaving a screen does not cut it. */
  keep?: boolean;
  onEnd?: () => void;
  onError?: () => void;
}
interface Playing { keep: boolean; stop: () => void }
let now: Playing | null = null;
let queued: (() => void) | null = null;
let player: HTMLAudioElement | null = null;

// iPhones let an audio element play by itself only after it was started once by a touch.
const SILENCE = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
if (typeof document !== 'undefined') {
  document.addEventListener('click', () => {
    if (player) return;
    player = new Audio(SILENCE);
    player.play().catch(() => undefined);
  }, { capture: true, once: true });
}

function begin(text: string, { slow = false, voice = null, keep = false, onEnd, onError }: Options) {
  let over = false;
  let timer: ReturnType<typeof setTimeout> | undefined, release: ReturnType<typeof setTimeout> | undefined;
  const finish = (report?: () => void) => {
    if (over) return;
    over = true;
    clearTimeout(timer); clearTimeout(release);
    if (now === me) now = null;
    report?.();
    if (!now) { const next = queued; queued = null; next?.(); }
  };
  let silence = () => {};
  const me: Playing = { keep, stop: () => { silence(); finish(onEnd); } };
  now = me;
  if (keep) release = setTimeout(() => { me.keep = false; if (queued) me.stop(); }, KEEP_LIMIT);

  let backup = false; // a broken file is reported twice, by the element and by play()
  const useBrowser = () => {
    if (over || backup) return;
    backup = true;
    clearTimeout(timer);
    silence();
    silence = stopBrowserVoice;
    speakWithBrowser(text, { slow, voice, onEnd: () => finish(onEnd), onError: () => finish(onError) });
  };
  const url = clipUrl(text, slow);
  if (!url) { useBrowser(); return; }

  const p = player ??= new Audio();
  silence = () => { p.onended = p.onerror = p.onplaying = null; p.pause(); };
  p.onended = () => finish(onEnd);
  p.onerror = useBrowser;
  p.onplaying = () => clearTimeout(timer);
  timer = setTimeout(useBrowser, START_LIMIT);
  p.src = url;
  p.play().catch((e: unknown) => { if (!(e instanceof DOMException && e.name === 'AbortError')) useBrowser(); });
}

export function speak(text: string, options: Options = {}): void {
  if (now?.keep) { queued = () => begin(text, options); return; }
  queued = null;
  now?.stop();
  begin(text, options);
}

export function stopSpeaking(): void {
  queued = null;
  if (now && !now.keep) now.stop();
}
