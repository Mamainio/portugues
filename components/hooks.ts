'use client';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useProgress } from '@/store/progress';
import { audioStatus, speak, stopSpeaking, watchVoices } from '@/utils/tts';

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
    const mine = ++turn.current;
    const done = () => { if (mine === turn.current) setPlaying(null); };
    setFailed(false); setPlaying(slow ? 'slow' : 'normal');
    speak(text, { slow, voice, onEnd: done, onError: () => { done(); setFailed(true); } });
  }, [voice]);
  useEffect(() => stopSpeaking, []);
  return { say, playing, failed };
}
