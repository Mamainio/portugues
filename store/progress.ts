import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { emptyProgress, finishSession } from '@/lib/progress';
import type { Session } from '@/lib/session';
import { dayKey } from '@/lib/srs';
import type { Progress } from '@/types';

interface ProgressStore {
  progress: Progress;
  voice: string | null;
  /** Stays on this device: never in the code and not in the backup file. */
  tripDate: string | null;
  /** Background music on the home and summary screens. Off until asked for. */
  music: boolean;
  /** Beach words when moving between screens. */
  slang: boolean;
  finish: (session: Session, lessonId: string | null) => void;
  restore: (progress: Progress) => void;
  setVoice: (voiceURI: string) => void;
  setTripDate: (day: string | null) => void;
  setMusic: (on: boolean) => void;
  setSlang: (on: boolean) => void;
}

/** Saved in localStorage. Hydration is manual, because the page is pre-rendered without it. */
export const useProgress = create<ProgressStore>()(persist(
  set => ({
    progress: emptyProgress(),
    voice: null,
    tripDate: null,
    music: false,
    slang: true,
    finish: (session, lessonId) => set(s => ({ progress: finishSession(s.progress, session, lessonId, dayKey()) })),
    restore: progress => set({ progress }),
    setVoice: voice => set({ voice }),
    setTripDate: tripDate => set({ tripDate }),
    setMusic: music => set({ music }),
    setSlang: slang => set({ slang }),
  }),
  { name: 'portugues', version: 1, skipHydration: true, partialize: s => ({ progress: s.progress, voice: s.voice, tripDate: s.tripDate, music: s.music, slang: s.slang }) },
));
