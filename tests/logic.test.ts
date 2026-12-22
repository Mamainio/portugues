import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { lessons, phrases, phrasesUpTo } from '@/data/lessons';
import { acceptedAnswers, checkPortuguese, toTiles } from '@/lib/answers';
import { buildLesson, buildReview, withoutAudio, withoutSpeaking } from '@/lib/exercises';
import { judge, matchWords, mergeHeard } from '@/lib/pronounce';
import { currentStreak, emptyProgress, exportBackup, finishSession, isUnlocked, parseBackup } from '@/lib/progress';
import { advance, grade, isFinished, skip, startSession, submit } from '@/lib/session';
import { addDays, daysBetween, dueIds, review } from '@/lib/srs';
import { SAMPLE, SLANG } from '@/data/slang';
import { pickVoice } from '@/utils/tts';
import { clipUrl } from '@/utils/voice';
import type { Exercise } from '@/types';

const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const right = (e: Exercise) => (e.type === 'speak' ? 'good' : e.type === 'choice' && e.direction === 'pt-he' ? e.phrase.he : e.phrase.pt);

describe('content', () => {
  it('has unique ids and translations', () => {
    expect(new Set(phrases.map(p => p.id)).size).toBe(phrases.length);
    expect(new Set(phrases.map(p => p.he)).size).toBe(phrases.length);
    expect(new Set(phrases.map(p => p.pt)).size).toBe(phrases.length);
  });
});

describe('exercises', () => {
  it('builds a solvable lesson of 8 questions and 2 speaking ones, on every repeat', () => {
    for (const l of lessons) for (let times = 0; times < 6; times++) {
      const pool = phrasesUpTo(l.id);
      const qs = buildLesson(l.phrases, pool, phrases.slice(0, 5), times, seeded(times + 7));
      expect(qs).toHaveLength(10);
      expect(qs.slice(8).map(q => q.type)).toEqual(['speak', 'speak']);
      expect(qs[8].phrase.id).not.toBe(qs[9].phrase.id);
      expect(qs.map(x => withoutSpeaking(x, pool, seeded(4))).some(q => q.type === 'speak')).toBe(false);
      expect(new Set(qs.map(q => q.type)), `${l.id} #${times}`).toEqual(new Set(['choice', 'build', 'listen', 'speak']));
      for (const q of [...qs, ...qs.map(x => withoutAudio(withoutSpeaking(x, pool, seeded(4)), pool, seeded(3)))]) {
        expect(grade(q, right(q))).toBe('correct');
        if (q.type === 'choice' || (q.type === 'listen' && q.mode === 'choice')) { expect(new Set(q.options).size).toBe(4); expect(q.options).toContain(right(q)); }
        else if (q.type === 'speak') continue;
        else if (q.type === 'build' || q.type === 'listen') {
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

describe('no typing, ever', () => {
  it('has no text field in any screen', () => {
    for (const dir of ['components', 'app']) for (const f of readdirSync(dir).filter(x => x.endsWith('.tsx'))) {
      const code = readFileSync(`${dir}/${f}`, 'utf8');
      expect(code, f).not.toMatch(/<textarea|contentEditable|role="textbox"/i);
      for (const tag of code.match(/<input\b[^>]*/g) ?? []) expect(tag, f).toMatch(/type="(date|file)"/);
    }
  });
  it('answers every listening question by tapping', () => {
    for (const q of buildReview([...phrases, ...phrases, ...phrases], phrases, seeded(11))) {
      if (q.type === 'listen') expect(q.mode === 'choice' ? q.options.length : q.bank.length).toBeGreaterThanOrEqual(4);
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
    expect(steps).toBe(10);
    expect(s.passed).toBe(10);
    expect(s.missed).toEqual([first.phrase.id]);
  });
});

describe('speaking', () => {
  const speak = (id: string): Exercise => ({ id, phrase: phrases[0], type: 'speak' });
  it('returns "again" to the end and to tomorrow, without breaking the combo', () => {
    let s = advance(submit(startSession([speak('a'), speak('b')]), 'good'));
    s = advance(submit(s, 'again'));
    expect([s.combo, s.passed, s.queue.length, s.missed]).toEqual([1, 1, 1, ['oi']]);
    expect(isFinished(advance(submit(s, 'good')))).toBe(true);
  });
  const heard = (t: string, h: string) => matchWords(t, h).filter(w => w.heard).map(w => w.word).join(' ');
  it('marks recognized words, including numbers written as digits', () => {
    expect(heard('Eu quero um café, por favor', 'eu quero cafe por favor')).toBe('eu quero café por favor');
    expect(heard('Tudo bem?', '')).toBe('');
    expect(heard('Vinte e cinco', '25')).toBe('vinte e cinco');
    expect(heard('Um, dois, três', '123')).toBe('um dois três');
    expect(heard('São trinta reais', 'são R$ 30')).toBe('são trinta reais');
    expect(heard('São três horas', 'são 3h')).toBe('são três horas');
    expect(heard('Mil', '1.000')).toBe('mil');
  });
});

describe('automatic speaking check', () => {
  const known = new Set(phrases.flatMap(p => toTiles(p.pt)));
  const passed = (t: string, ...h: string[]) => judge(t, h, known).passed;
  it('passes at 75% of the words and not below', () => {
    expect(passed('Um, dois, três', 'um dois três')).toBe(true);
    expect(passed('Eu vou descer aqui', 'eu vou descer')).toBe(true); // 3 of 4
    expect(passed('Quanto tempo demora?', 'quanto tempo')).toBe(false); // 2 of 3
    expect(passed('Oi', 'tchau')).toBe(false);
    expect(passed('Oi', '')).toBe(false);
  });
  it('forgives a small slip but not another word that the app teaches', () => {
    expect(passed('Beleza!', 'belesa')).toBe(true);
    expect(passed('Está apimentado', 'tá apimentada')).toBe(true);
    expect(passed('Obrigado', 'obrigada')).toBe(false);
    expect(passed('Estou perdido', 'estou perdida')).toBe(false);
    expect(passed('Um', 'uma')).toBe(false); // too short to guess
  });
  it('takes the best of what the recognizer offered and says which', () => {
    const r = judge('É perto', ['é um porco', 'é perto'], known);
    expect([r.passed, r.text]).toEqual([true, 'é perto']);
    expect(judge('É longe?', ['é um lanche'], known).words).toEqual([{ word: 'É', heard: true }, { word: 'longe?', heard: false }]);
  });
  it('is passable for every phrase, exactly as written', () => {
    for (const p of phrases) {
      expect(passed(p.pt, p.pt), p.pt).toBe(true);
      expect(judge(p.pt, [], known).words.map(w => w.word).join(' ')).toBe(p.pt);
    }
  });
  it('joins pieces, including phones that repeat the sentence as it grows', () => {
    expect(mergeHeard([['eu quero'], ['um café', 'um cafe']])).toEqual(['eu quero um café', 'eu quero um cafe']);
    expect(mergeHeard([['bom'], ['Bom dia']])).toEqual(['Bom dia']);
    expect(mergeHeard([['um'], ['uma água']])).toEqual(['um uma água']);
    expect(mergeHeard([])).toEqual([]);
    expect(mergeHeard([[' ']])).toEqual([]);
  });
  it('skipping moves on and brings the phrase back tomorrow', () => {
    const [a, b] = [phrases[0], phrases[1]].map(phrase => ({ id: phrase.id, phrase, type: 'speak' as const }));
    const s = skip(startSession([a, b]));
    expect([s.queue, s.passed, s.missed]).toEqual([[b], 1, [a.phrase.id]]);
    const p = finishSession(emptyProgress(), advance(submit(s, 'good')), 'u1l1', '2026-12-31');
    expect([p.reviews[a.phrase.id].due, p.reviews[a.phrase.id].reps]).toEqual(['2027-01-01', 0]);
  });
});

describe('combo and countdown', () => {
  it('counts answers in a row, resets on a miss and keeps the best', () => {
    let s = startSession(buildLesson(lessons[0].phrases, phrasesUpTo(lessons[0].id), [], 0, seeded(9)));
    for (let i = 0; i < 3; i++) s = advance(submit(s, right(s.queue[0])));
    expect(s.combo).toBe(3);
    s = advance(submit(s, 'nope'));
    s = advance(submit(s, right(s.queue[0])));
    expect([s.combo, s.bestCombo]).toEqual([1, 3]);
  });
  it('counts days across a year, a leap day and a clock change', () => {
    expect(daysBetween('2027-12-30', '2028-01-02')).toBe(3);
    expect(daysBetween('2028-02-28', '2028-03-01')).toBe(2);
    expect(daysBetween('2027-03-20', '2027-04-01')).toBe(12);
    expect(daysBetween('2027-01-02', '2027-01-01')).toBe(-1);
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
    const settings = { tripDate: '2030-01-02', music: true, slang: false };
    expect(parseBackup(exportBackup(p, settings))).toEqual({ progress: p, settings });
    // "No date" is a choice too: it must clear an old date on the other device.
    expect(parseBackup(exportBackup(p, { ...settings, tripDate: null }))?.settings).toEqual({ ...settings, tripDate: null });
    // A file from before settings were saved, and one with damaged settings, still bring the progress back.
    for (const s of [undefined, 'x', { tripDate: 'soon', music: 1 }]) expect(parseBackup(JSON.stringify({ app: 'portugues-backup', version: 1, progress: p, settings: s }))).toEqual({ progress: p, settings: {} });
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

describe('recorded voice', () => {
  it('has a normal and a slow file for everything the app says', () => {
    const texts = [...phrases.map(p => p.pt), ...Object.values(SLANG).flat().map(w => w[0]), SAMPLE];
    const missing = texts.flatMap(t => [clipUrl(t), clipUrl(t, true)].filter(u => !u || !existsSync(`public${u}`)).map(() => t));
    expect(missing, 'run scripts/make-audio.py').toEqual([]);
  });
});
