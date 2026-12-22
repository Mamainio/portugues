/** Quiet background loop: 8 bars of bossa nova at 125 BPM, mixed in Ableton.
 *  The file has half a second of the loop's own audio before and after it, so whatever silence
 *  the encoder adds at the edges is never inside the part that repeats. */
const LOOP = 15.36, PAD = 0.5, VOLUME = 0.32;
let ctx: AudioContext | null = null;
let level: GainNode | null = null;
let buffer: Promise<AudioBuffer> | null = null;
let wanted = false, running = false;
let sleep: ReturnType<typeof setTimeout> | undefined;

const wake = () => { if (wanted && !document.hidden) void ctx?.resume(); };
const onVisibility = () => { if (document.hidden) void ctx?.suspend(); else wake(); };

function setup() {
  if (ctx) return;
  ctx = new AudioContext();
  level = ctx.createGain();
  level.gain.value = 0;
  level.connect(ctx.destination);
  // Browsers allow sound only after a touch, so a remembered "on" starts with the first one.
  document.addEventListener('click', wake);
  document.addEventListener('visibilitychange', onVisibility);
}

function fade(to: number, seconds: number) {
  if (!ctx || !level) return;
  const now = ctx.currentTime;
  level.gain.cancelScheduledValues(now);
  level.gain.setValueAtTime(level.gain.value, now);
  // Down: a curve that eases into silence, the way a DJ lowers a fader. Up: a straight rise.
  if (to) level.gain.linearRampToValueAtTime(to, now + seconds);
  else level.gain.setTargetAtTime(0, now, seconds / 4.5);
}

export async function startMusic() {
  wanted = true;
  clearTimeout(sleep);
  try {
    setup();
    wake();
    const c = ctx!;
    buffer ??= fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/bossa.m4a`).then(r => { if (!r.ok) throw new Error('music'); return r.arrayBuffer(); }).then(b => c.decodeAudioData(b));
    const audio = await buffer;
    if (!wanted) return;
    if (!running) {
      running = true;
      const source = c.createBufferSource();
      source.buffer = audio; source.loop = true;
      source.loopStart = PAD / 2; source.loopEnd = PAD / 2 + LOOP;
      source.connect(level!);
      source.start(0, PAD);
    }
    fade(VOLUME, 1.5);
  } catch { buffer = null; /* music is a bonus; the next start tries again */ }
}

/** Fades out and pauses, so coming back continues from the same place. */
export function stopMusic(seconds: number) {
  wanted = false;
  clearTimeout(sleep);
  fade(0, seconds);
  sleep = setTimeout(() => { if (!wanted) void ctx?.suspend(); }, seconds * 1000 + 100);
}
