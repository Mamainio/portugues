/** Records the learner in memory only. Nothing is saved or uploaded. */
export const MAX_SECONDS = 15;
const TYPES = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'];

export const canRecord = () => typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && 'MediaRecorder' in window;

export interface Recording { stop: () => void; cancel: () => void; done: Promise<Blob | null> }
let active: Recording | null = null;

/** Resolves to null when cancelled. Rejects when the microphone is unavailable or nothing was captured. */
export function startRecording(onStart: () => void): Recording {
  active?.cancel();
  let recorder: MediaRecorder | null = null;
  let stopped = false, cancelled = false;
  const stop = () => { stopped = true; if (recorder && recorder.state !== 'inactive') recorder.stop(); };
  const run = async (): Promise<Blob | null> => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const free = () => stream.getTracks().forEach(t => t.stop());
    // The screen may have been left while the permission question was open.
    if (stopped) { free(); return null; }
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const type = TYPES.find(t => MediaRecorder.isTypeSupported(t));
      const r = recorder = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
      const chunks: Blob[] = [];
      const ended = new Promise<void>((ok, no) => { r.onstop = () => ok(); r.onerror = () => no(new Error('recorder')); });
      r.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      r.start();
      timer = setTimeout(stop, MAX_SECONDS * 1000);
      onStart();
      await ended;
      if (cancelled) return null;
      const blob = new Blob(chunks, { type: r.mimeType || 'audio/mp4' });
      if (!blob.size) throw new Error('empty');
      return blob;
    } finally { clearTimeout(timer); free(); }
  };
  const me: Recording = { stop, cancel: () => { cancelled = true; stop(); }, done: Promise.resolve(null) };
  me.done = run().finally(() => { if (active === me) active = null; });
  active = me;
  return me;
}

export function micMessage(e: unknown): string {
  const name = e instanceof DOMException ? e.name : '';
  if (name === 'NotAllowedError') return 'אין הרשאה למיקרופון. אפשר לאשר אותה בהגדרות האתר בדפדפן ולנסות שוב.';
  if (name === 'NotFoundError') return 'לא נמצא מיקרופון במכשיר.';
  if (name === 'NotReadableError') return 'המיקרופון תפוס באפליקציה אחרת.';
  return 'ההקלטה לא הצליחה. אפשר לנסות שוב.';
}

/* ---------- playing the recording ---------- */
let player: HTMLAudioElement | null = null;
let finishPlaying: (() => void) | null = null;

export function stopPlayback() { player?.pause(); finishPlaying?.(); }

/** iPhones only play audio started by a tap. Starting it muted during the tap allows real playback moments later. */
export async function primePlayback(url: string) {
  stopPlayback();
  player ??= new Audio();
  player.src = url; player.muted = true;
  try { await player.play(); player.pause(); player.currentTime = 0; } catch { /* the real play reports the problem */ }
}

export async function playRecording(url: string): Promise<void> {
  stopPlayback();
  const p = player ??= new Audio();
  if (p.src !== url) p.src = url;
  p.muted = false; p.currentTime = 0;
  const ended = new Promise<void>(ok => { finishPlaying = () => { finishPlaying = null; ok(); }; p.onended = p.onerror = () => finishPlaying?.(); });
  await p.play();
  await ended;
}

/** The loudest moment of a recording (0 to 1). Exactly silent recordings happen when speech recognition holds the microphone. */
export async function loudness(blob: Blob): Promise<number> {
  try {
    const audio = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await blob.arrayBuffer());
    const x = audio.getChannelData(0), size = 2048;
    let most = 0;
    for (let i = 0; i + size <= x.length; i += size) {
      let sum = 0;
      for (let k = i; k < i + size; k++) sum += x[k] * x[k];
      most = Math.max(most, Math.sqrt(sum / size));
    }
    return most;
  } catch { return 1; } // cannot tell, so trust it
}
