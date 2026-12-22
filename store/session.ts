import { create } from 'zustand';
import { withoutAudio } from '@/lib/exercises';
import { advance, startSession, submit, type Session } from '@/lib/session';
import type { Exercise, Phrase } from '@/types';

interface SessionStore {
  session: Session | null;
  start: (exercises: Exercise[]) => void;
  submit: (answer: string) => void;
  advance: () => void;
  skipAudio: (pool: Phrase[]) => void;
  clear: () => void;
}

export const useSession = create<SessionStore>()(set => ({
  session: null,
  start: exercises => set({ session: startSession(exercises) }),
  submit: answer => set(s => ({ session: s.session && submit(s.session, answer) })),
  advance: () => set(s => ({ session: s.session && advance(s.session) })),
  skipAudio: pool => set(s => ({ session: s.session && { ...s.session, queue: s.session.queue.map(e => withoutAudio(e, pool)) } })),
  clear: () => set({ session: null }),
}));
