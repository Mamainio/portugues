'use client';
import { startMusic, stopMusic } from '@/utils/music';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useProgress } from '@/store/progress';
import { cancelAttempt } from '@/utils/attempt';
import { stopPlayback } from '@/utils/recorder';
import { audioStatus, watchVoices } from '@/utils/tts';
import { speak, stopSpeaking } from '@/utils/voice';

/** The screen lives in the URL hash, so the phone's back button works and one HTML file covers everything offline. */
export function useHash(): string {
  return useSyncExternalStore(
    cb => { window.addEventListener('hashchange', cb); window.addEventListener('popstate', cb); return () => { window.removeEventListener('hashchange', cb); window.removeEventListener('popstate', cb); }; },
    () => window.location.hash.replace(/^#\/?/, ''),
    () => '',
  );
}
export const go = (path: string) => { window.location.hash = `/${path}`; };

export function useVoices() {
  const preferred = useProgress(s => s.voice);
  const [state, setState] = useState<{ voices: SpeechSynthesisVoice[]; settled: boolean }>({ voices: [], settled: false });
  useEffect(() => watchVoices((voices, settled) => setState({ voices, settled })), []);
  return { voices: state.voices, status: audioStatus(state.voices, state.settled, preferred) };
}

export function useSpeech() {
  const voice = useProgress(s => s.voice);
  const [playing, setPlaying] = useState<'normal' | 'slow' | null>(null);
  const [failed, setFailed] = useState(false);
  const turn = useRef(0);
  const say = useCallback((text: string, slow = false) => {
    cancelAttempt(); stopPlayback();
    const mine = ++turn.current;
    const done = () => { if (mine === turn.current) setPlaying(null); };
    setFailed(false); setPlaying(slow ? 'slow' : 'normal');
    speak(text, { slow, voice, onEnd: done, onError: () => { done(); setFailed(true); } });
  }, [voice]);
  /** Resolves when the sentence ends. Some browsers forget to report that, so there is also a time limit. */
  const sayAsync = useCallback((text: string) => new Promise<void>(ok => {
    const limit = setTimeout(() => { stopSpeaking(); ok(); }, 5000 + text.length * 120);
    const done = () => { clearTimeout(limit); ok(); };
    speak(text, { voice, onEnd: done, onError: done });
  }), [voice]);
  useEffect(() => stopSpeaking, []);
  return { say, sayAsync, playing, failed };
}

/** Plays the background loop while this screen is open, if the learner turned it on. */
export function useMusic(allowed = true, delay = 0) {
  const on = useProgress(s => s.music) && allowed;
  useEffect(() => {
    if (!on) return;
    const timer = setTimeout(() => void startMusic(), delay);
    return () => { clearTimeout(timer); stopMusic(useProgress.getState().music ? 3.5 : 0.8); }; // slow when moving on, quick when switched off
  }, [on, delay]);
}
