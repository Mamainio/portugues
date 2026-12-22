import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { emptyProgress, finishSession } from '@/lib/progress';
import type { Session } from '@/lib/session';
import { dayKey } from '@/lib/srs';
import type { Progress } from '@/types';

interface ProgressStore {
  progress: Progress;
  voice: string | null;
  finish: (session: Session, lessonId: string | null) => void;
  restore: (progress: Progress) => void;
  setVoice: (voiceURI: string) => void;
}

/** Saved in localStorage. Hydration is manual, because the page is pre-rendered without it. */
export const useProgress = create<ProgressStore>()(persist(
  set => ({
    progress: emptyProgress(),
    voice: null,
    finish: (session, lessonId) => set(s => ({ progress: finishSession(s.progress, session, lessonId, dayKey()) })),
    restore: progress => set({ progress }),
    setVoice: voice => set({ voice }),
  }),
  { name: 'portugues', version: 1, skipHydration: true, partialize: s => ({ progress: s.progress, voice: s.voice }) },
));
