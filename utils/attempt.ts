/** One try at saying a sentence: records it and checks it at the same time.
 *
 *  Some phones give the microphone to only one of the two. Recognition starts first, so the check wins,
 *  and what each try returns shows what this phone can do:
 *  - words but a silent recording: the check works, and the recording for comparing is made separately;
 *  - a good recording but no words: the next try only checks. */
import { canRecognize, listen, type Heard, type Listener } from './recognize';
import { canRecord, loudness, MAX_SECONDS, micMessage, startRecording, type Recording } from './recorder';

export type Outcome =
  | { kind: 'heard'; versions: string[]; blob: Blob | null }
  /** Someone spoke, and no words came back. */
  | { kind: 'unheard'; blob: Blob | null }
  /** Nobody spoke. */
  | { kind: 'quiet' }
  /** This device cannot check right now, so the learner decides. */
  | { kind: 'manual'; reason: string; blob: Blob | null }
  | { kind: 'recorded'; blob: Blob }
  /** A recording for comparing did not work. */
  | { kind: 'failed'; reason: string }
  | { kind: 'cancelled' };
export interface Attempt { stop: () => void; cancel: () => void; done: Promise<Outcome> }

const REASON = {
  unsupported: 'הבדיקה האוטומטית לא זמינה במכשיר הזה.',
  denied: 'אין הרשאה לזיהוי דיבור. אפשר לאשר אותה בהגדרות המכשיר.',
  network: 'הבדיקה האוטומטית צריכה אינטרנט.',
  deaf: 'הבדיקה האוטומטית לא שומעת אותך במכשיר הזה.',
};

/** Quieter than USABLE is a blocked microphone. A quiet but real recording is kept, and SPOKE is about where speech begins. */
const USABLE = 0.0015, SPOKE = 0.006;

// What was learned about this device since the app was opened.
let failures = 0, denied = false, offline = false, worked = false, alone = false, aloneSilent = 0;
export const canCheck = () => canRecognize() && !denied && failures < 2 && !(offline && !navigator.onLine);

let cancelCurrent: (() => void) | null = null;
export const cancelAttempt = () => cancelCurrent?.();

/** Call it from the tap itself: iPhones open the microphone only there. */
export function startAttempt({ check, onStart, onText }: { check: boolean; onStart: () => void; onText: (versions: string[]) => void }): Attempt {
  cancelAttempt();
  let cancelled = false, live = false, over = false;
  let end: () => void = () => {};
  const ended = new Promise<void>(ok => { end = () => { over = true; ok(); }; });
  const begin = () => { if (!live) { live = true; onStart(); } };

  let listener: Listener | null = null, recording: Recording | null = null;
  const hear = (): Listener => {
    const mine = listener = listen(onText);
    void mine.done.then(h => {
      if (mine !== listener) return;
      // Stopping by itself after speech, or after a long silence, ends the try. A failed check does not cut the recording.
      if (h.versions.length || (h.problem === 'silent' && live)) end();
      else if (!recording) end();
    });
    return mine;
  };
  const first = check ? hear() : null;
  const solo = check && (alone || !canRecord());
  let limit: ReturnType<typeof setTimeout> | undefined;
  let recorded: Promise<{ blob: Blob | null; error?: unknown }> = Promise.resolve({ blob: null });
  if (solo) { limit = setTimeout(() => end(), MAX_SECONDS * 1000); queueMicrotask(begin); }
  else {
    let heardOver = false;
    void first?.done.then(h => { heardOver = h.problem === 'silent'; });
    recording = startRecording(() => {
      // The recognizer may have given up while the permission question was open.
      if (heardOver && !cancelled) hear();
      begin();
    });
    recorded = recording.done.then(blob => { end(); return { blob }; }, (error: unknown) => {
      // The recognizer holds the microphone, or left the recorder with nothing: go on with the check alone.
      const forbidden = error instanceof DOMException && (error.name === 'NotAllowedError' || error.name === 'NotFoundError');
      if (check && !forbidden) {
        recording = null;
        if (!over && !cancelled) { limit = setTimeout(end, MAX_SECONDS * 1000); begin(); }
        return { blob: null };
      }
      end();
      return { blob: null, error };
    });
  }

  const cancel = () => { cancelled = true; recording?.cancel(); listener?.cancel(); end(); };
  cancelCurrent = cancel;

  const run = async (): Promise<Outcome> => {
    await ended;
    clearTimeout(limit);
    recording?.stop();
    listener?.finish();
    const { blob, error } = await recorded;
    if (cancelled) return { kind: 'cancelled' };
    if (error && !check) return { kind: 'failed', reason: micMessage(error) };
    if (error) { listener?.cancel(); return { kind: 'manual', reason: micMessage(error), blob: null }; }
    if (!check) return blob ? { kind: 'recorded', blob } : { kind: 'cancelled' };
    const heard: Heard = await listener!.done;
    const level = blob ? await loudness(blob) : 0;
    if (cancelled) return { kind: 'cancelled' };
    const good = level > USABLE ? blob : null;

    if (heard.versions.length) {
      failures = 0; offline = false; aloneSilent = 0;
      if (blob) worked = true;
      return { kind: 'heard', versions: heard.versions, blob: good };
    }
    if (heard.problem && heard.problem !== 'silent') {
      if (heard.problem === 'network') offline = true; else if (heard.problem === 'denied') denied = true; else failures++;
      return { kind: 'manual', reason: REASON[heard.problem], blob: good };
    }
    if (level > SPOKE) { if (!worked) alone = true; return { kind: 'unheard', blob }; }
    // Without a recording there is no way to tell a silent learner from a deaf recognizer, so the second time the learner decides.
    if (!blob && ++aloneSilent >= 2) { alone = false; failures++; aloneSilent = 0; return { kind: 'manual', reason: REASON.deaf, blob: null }; }
    return { kind: 'quiet' };
  };
  const done = run().finally(() => { if (cancelCurrent === cancel) cancelCurrent = null; });
  return { stop: () => end(), cancel, done };
}
