import { describe, expect, it } from 'vitest';
import { lessons, phrases, phrasesUpTo } from '@/data/lessons';
import { acceptedAnswers, checkPortuguese, toTiles } from '@/lib/answers';
import { buildLesson, buildReview, withoutAudio } from '@/lib/exercises';
import { currentStreak, emptyProgress, exportBackup, finishSession, isUnlocked, parseBackup } from '@/lib/progress';
import { advance, grade, isFinished, startSession, submit } from '@/lib/session';
import { addDays, dueIds, review } from '@/lib/srs';
import { pickVoice } from '@/utils/tts';
import type { Exercise } from '@/types';

const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const right = (e: Exercise) => (e.type === 'choice' && e.direction === 'pt-he' ? e.phrase.he : e.phrase.pt);

describe('content', () => {
  it('has unique ids and translations', () => {
    expect(new Set(phrases.map(p => p.id)).size).toBe(phrases.length);
    expect(new Set(phrases.map(p => p.he)).size).toBe(phrases.length);
    expect(new Set(phrases.map(p => p.pt)).size).toBe(phrases.length);
  });
});

describe('exercises', () => {
  it('builds a solvable 8-question lesson with all three types, on every repeat', () => {
    for (const l of lessons) for (let times = 0; times < 6; times++) {
      const pool = phrasesUpTo(l.id);
      const qs = buildLesson(l.phrases, pool, phrases.slice(0, 5), times, seeded(times + 7));
      expect(qs).toHaveLength(8);
      expect(new Set(qs.map(q => q.type)), `${l.id} #${times}`).toEqual(new Set(['choice', 'build', 'listen']));
      for (const q of [...qs, ...qs.map(x => withoutAudio(x, pool, seeded(3)))]) {
        expect(grade(q, right(q))).toBe('correct');
        if (q.type === 'choice') { expect(new Set(q.options).size).toBe(4); expect(q.options).toContain(right(q)); }
        else if (q.type === 'build' || q.mode === 'build') {
          const bank = [...q.bank];
          for (const w of toTiles(q.phrase.pt)) { const i = bank.indexOf(w); expect(i).toBeGreaterThanOrEqual(0); bank.splice(i, 1); }
          expect(bank.length).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });
  it('never offers a phrase with the same meaning as a distractor', () => {
    for (const p of phrases.filter(x => x.group)) for (let s = 1; s < 30; s++) for (const q of buildReview([p], phrases, seeded(s))) {
      if (q.type !== 'choice') continue;
      const same = phrases.filter(x => x.group === p.group && x.id !== p.id).flatMap(x => [x.he, x.pt]);
      expect(q.options.some(o => same.includes(o))).toBe(false);
    }
  });
});

describe('answers', () => {
  it('ignores punctuation and capitals, forgives accents, keeps real mistakes', () => {
    expect(checkPortuguese(' tudo   bem ', ['Tudo bem?'])).toBe('correct');
    expect(checkPortuguese('voce fala ingles', ['Você fala inglês?'])).toBe('accents');
    expect(checkPortuguese('obrigada', ['Obrigado'])).toBe('wrong');
    expect(checkPortuguese('  ', ['Oi'])).toBe('wrong');
  });
  it('accepts alternatives only when translating, not when listening', () => {
    const phrase = phrases.find(p => p.id === 'sou-israel')!;
    expect(acceptedAnswers(phrase)).toContain('Sou de Israel');
    expect(grade({ id: 'x', phrase, type: 'build', bank: [] }, 'sou de Israel')).toBe('correct');
    expect(grade({ id: 'x', phrase, type: 'listen', mode: 'build', bank: [] }, 'sou de Israel')).toBe('wrong');
  });
});

describe('session', () => {
  const qs = buildLesson(lessons[0].phrases, phrasesUpTo(lessons[0].id), [], 0, seeded(5));
  it('returns a missed question at the end until it is right', () => {
    let s = startSession(qs);
    const first = s.queue[0];
    s = submit(s, 'nope');
    expect(submit(s, right(first))).toBe(s); // double tap changes nothing
    s = advance(s);
    expect(s.queue.at(-1)).toBe(first);
    expect(s.passed).toBe(0);
    let steps = 0;
    while (!isFinished(s)) { s = advance(submit(s, right(s.queue[0]))); steps++; }
    expect(steps).toBe(8);
    expect(s.passed).toBe(8);
    expect(s.missed).toEqual([first.phrase.id]);
  });
});

describe('reviews and progress', () => {
  const day = '2026-12-31';
  it('crosses a year and spaces clean answers 1, 6, then further', () => {
    expect(addDays(day, 1)).toBe('2027-01-01');
    const a = review(undefined, true, day), b = review(a, true, a.due), c = review(b, true, b.due);
    expect([a.interval, b.interval]).toEqual([1, 6]);
    expect(c.interval).toBeGreaterThan(6);
    expect(review(c, false, c.due)).toMatchObject({ interval: 1, reps: 0 });
    expect(review(b, true, a.due)).toBe(b); // early practice
    expect(dueIds({ a, b }, a.due)).toEqual(['a']);
  });
  it('counts one streak day per day and resets after a gap', () => {
    const s = startSession([]);
    let p = finishSession(emptyProgress(), s, 'u1l1', day);
    p = finishSession(p, s, 'u1l1', day);
    expect(p.streak).toBe(1);
    p = finishSession(p, s, null, '2027-01-01');
    expect(p.streak).toBe(2);
    expect(currentStreak(p, '2027-01-02')).toBe(2);
    expect(currentStreak(p, '2027-01-03')).toBe(0);
    expect(finishSession(p, s, null, '2027-01-03').streak).toBe(1);
    expect(isUnlocked(lessons, 'u1l2', p)).toBe(true);
    expect(isUnlocked(lessons, 'u1l3', p)).toBe(false);
  });
  it('restores its own backup and rejects anything else', () => {
    const p = { ...emptyProgress(), xp: 30, reviews: { oi: review(undefined, true, day) } };
    expect(parseBackup(exportBackup(p))).toEqual(p);
    for (const bad of ['', '{}', 'null', '[]', JSON.stringify({ app: 'portugues-backup', version: 1, progress: { ...p, xp: 'x' } }), JSON.stringify({ app: 'portugues-backup', version: 1, progress: { ...p, reviews: { oi: null } } })]) expect(parseBackup(bad)).toBeNull();
  });
});

describe('voice choice', () => {
  const v = (name: string, lang: string) => ({ name, lang, voiceURI: name });
  it('prefers a natural Brazilian voice and flags European Portuguese', () => {
    const list = [v('Joana', 'pt-PT'), v('Eddy (Portuguese (Brazil))', 'pt_BR'), v('Luciana', 'pt-BR')];
    expect(pickVoice(list, null)?.name).toBe('Luciana');
    expect(pickVoice(list, 'Joana')?.name).toBe('Joana');
    expect(pickVoice([list[0]], null)?.name).toBe('Joana');
    expect(pickVoice([v('Carmit', 'he-IL')], null)).toBeUndefined();
  });
});
