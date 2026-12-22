/** One phrase to learn. Exercises are generated from phrases, so adding content never needs new code. */
export interface Phrase {
  id: string;
  pt: string;
  he: string;
  /** Other Portuguese answers that are also correct. */
  alts?: string[];
  /** Short Hebrew note about pronunciation or usage. */
  note?: string;
  /** Phrases sharing a group mean nearly the same thing, so they never appear as each other's distractors. */
  group?: string;
}

export interface Lesson { id: string; title: string; tip: string; phrases: Phrase[] }
export type UnitColor = 'sea' | 'guava' | 'acai' | 'dusk';
export interface Unit { id: string; title: string; titlePt: string; color: UnitColor; lessons: Lesson[] }

interface ExerciseBase { id: string; phrase: Phrase }
export interface ChoiceExercise extends ExerciseBase { type: 'choice'; direction: 'pt-he' | 'he-pt'; options: string[] }
export interface BuildExercise extends ExerciseBase { type: 'build'; bank: string[] }
/** Answered by tapping only: the app never asks for typed Portuguese. */
export type ListenExercise = ExerciseBase & { type: 'listen' } & ({ mode: 'choice'; options: string[] } | { mode: 'build'; bank: string[] });
/** Said aloud and rated by the learner: 'good' or 'again'. */
export interface SpeakExercise extends ExerciseBase { type: 'speak' }
export type Exercise = SpeakExercise | ChoiceExercise | BuildExercise | ListenExercise;

/** SM-2 memory state of one phrase. Dates are local YYYY-MM-DD strings. */
export interface ReviewState { ease: number; interval: number; reps: number; due: string }

/** Personal choices that travel in the backup file together with the progress. */
export interface Settings { tripDate: string | null; music: boolean; slang: boolean }

export interface Progress {
  xp: number;
  streak: number;
  lastDay: string | null;
  /** How many times each lesson was finished. */
  completed: Record<string, number>;
  reviews: Record<string, ReviewState>;
}
