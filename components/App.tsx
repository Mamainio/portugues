'use client';
import { MotionConfig } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { getLesson, getPhrase, lessons, phrases, phrasesUpTo } from '@/data/lessons';
import { isUnlocked } from '@/lib/progress';
import { dayKey, dueIds, REVIEW_SIZE } from '@/lib/srs';
import { useProgress } from '@/store/progress';
import { go, useHash } from './hooks';
import LearningPath from './LearningPath';
import SlangBubble from './SlangBubble';
import LessonRunner, { type Run } from './LessonRunner';

function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void Promise.resolve(useProgress.persist.rehydrate()).then(() => setReady(true));
    // Asks the browser not to clear saved progress when storage runs low.
    void navigator.storage?.persist?.().catch(() => false);
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
      void navigator.serviceWorker.register(`${base}/sw.js`, { updateViaCache: 'none' }).catch(() => undefined);
      // The voice files are fetched after the app is ready, so they never delay it.
      void navigator.serviceWorker.ready.then(r => r.active?.postMessage('audio'));
    }
  }, []);
  return ready;
}

/** Reads progress once, when the screen opens, so finishing a lesson does not rebuild it. */
function makeRun(hash: string): Run | null {
  const { progress } = useProgress.getState();
  const due = dueIds(progress.reviews, dayKey()).map(getPhrase).filter(p => p !== undefined);
  if (hash === 'review') return due.length ? { kind: 'review', due: due.slice(0, REVIEW_SIZE), pool: phrases } : null;
  const lesson = getLesson(hash.replace(/^lesson\//, ''));
  if (!lesson || !isUnlocked(lessons, lesson.id, progress)) return null;
  const pool = [...new Set([...phrasesUpTo(lesson.id), ...due])];
  return { kind: 'lesson', lesson, due, pool, timesDone: progress.completed[lesson.id] ?? 0 };
}

export default function App() {
  const ready = useReady();
  const hash = useHash();
  const run = useMemo(() => (ready && hash ? makeRun(hash) : null), [ready, hash]);
  useEffect(() => { if (ready && hash && !run) go(''); }, [ready, hash, run]);
  if (!ready) return <main className="grid min-h-dvh place-items-center text-stone" aria-busy="true">טוען</main>;
  return <MotionConfig reducedMotion="user">{run ? <LessonRunner key={hash} run={run} /> : <LearningPath />}<SlangBubble /></MotionConfig>;
}
