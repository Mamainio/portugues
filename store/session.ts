import { create } from 'zustand';
import { withoutAudio, withoutSpeaking } from '@/lib/exercises';
import { advance, skip, startSession, submit, type Session } from '@/lib/session';
import type { Exercise, Phrase } from '@/types';

export type Quiet = 'audio' | 'speaking';

interface SessionStore {
  session: Session | null;
  quiet: Record<Quiet, boolean>;
  /** The questions as first built, so switching a quiet mode off brings them back. */
  originals: Map<string, Exercise>;
  start: (exercises: Exercise[]) => void;
  submit: (answer: string) => void;
  advance: () => void;
  skip: () => void;
  /** Swaps every remaining listening or speaking question for a quiet one, or back. */
  toggleQuiet: (what: Quiet, pool: Phrase[]) => void;
  clear: () => void;
}

const loud = { audio: false, speaking: false };

export const useSession = create<SessionStore>()(set => ({
  session: null,
  quiet: loud,
  originals: new Map(),
  start: exercises => set({ session: startSession(exercises), quiet: loud, originals: new Map(exercises.map(e => [e.id, e])) }),
  submit: answer => set(s => ({ session: s.session && submit(s.session, answer) })),
  advance: () => set(s => ({ session: s.session && advance(s.session) })),
  skip: () => set(s => ({ session: s.session && skip(s.session) })),
  toggleQuiet: (what, pool) => set(s => {
    if (!s.session || s.session.verdict) return s; // the answered question must not change under its feedback
    const on = !s.quiet[what], type = what === 'audio' ? 'listen' : 'speak';
    const queue = s.session.queue.map(e => {
      const original = s.originals.get(e.id) ?? e;
      if (original.type !== type) return e;
      return on ? (what === 'audio' ? withoutAudio : withoutSpeaking)(original, pool) : original;
    });
    return { quiet: { ...s.quiet, [what]: on }, session: { ...s.session, queue } };
  }),
  clear: () => set({ session: null, quiet: loud, originals: new Map() }),
}));
