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

/** Rising notes and a held chord for finishing a lesson. */
export function playFanfare() {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    [523, 659, 784].forEach((f, i) => tone(f, i * 0.12, 0.2, 'triangle', 0.15));
    [523, 659, 784, 1047].forEach(f => tone(f, 0.38, 0.8, 'triangle', 0.09));
  } catch { /* optional */ }
}

export function playFeedback(correct: boolean) {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    if (correct) { [523, 659, 784].forEach((f, i) => tone(f, i * 0.07, 0.34 - i * 0.04, 'triangle', 0.13)); }
    else tone(196, 0, 0.26, 'triangle', 0.18);
  } catch { /* sound is a bonus; the lesson continues without it */ }
}
