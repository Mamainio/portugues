/** Short feedback sounds, generated in the browser so there are no audio files to load. */
let ctx: AudioContext | null = null;

function tone(freq: number, at: number, length: number, type: OscillatorType, volume: number) {
  if (!ctx) return;
  const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime + at;
  osc.type = type; osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t); osc.stop(t + length);
}

export function playFeedback(correct: boolean) {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    if (correct) { tone(659, 0, 0.16, 'triangle', 0.16); tone(988, 0.09, 0.28, 'triangle', 0.16); }
    else tone(196, 0, 0.26, 'triangle', 0.18);
  } catch { /* sound is a bonus; the lesson continues without it */ }
}
