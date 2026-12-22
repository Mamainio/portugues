'use client';
import { Check, Mic, Repeat, RotateCcw, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { phrases } from '@/data/lessons';
import { toTiles } from '@/lib/answers';
import { judge, matchWords, type HeardWord, type Judged } from '@/lib/pronounce';
import { canCheck, startAttempt, type Attempt, type Outcome } from '@/utils/attempt';
import { buzz } from '@/utils/haptics';
import { canRecord, playRecording, primePlayback, stopPlayback } from '@/utils/recorder';
import { playFeedback } from '@/utils/sound';
import { stopSpeaking } from '@/utils/voice';
import { HeardText, HeardWords } from './HeardWords';
import { useSpeech } from './hooks';
import { Button } from './ui';

type Mode = 'idle' | 'asking' | 'recording' | 'thinking' | 'mine' | 'brazil' | 'compare';
export interface SpeakStatus { /** The device cannot check, so the learner decides. */ manual: boolean; /** Tries that were not understood. */ failed: number }
interface Props {
  text: string;
  locked?: boolean;
  /** No feedback sounds. */
  silent?: boolean;
  /** In a lesson: called when the sentence was understood. Without it the success is shown right here. */
  onPass?: (judged: Judged) => void;
  onStatus?: (status: SpeakStatus) => void;
}

const KNOWN = new Set(phrases.flatMap(p => toTiles(p.pt)));
/** After the last word is recognized, a little more is recorded so it is not cut. */
const TAIL = 600;

/** Say a sentence and get an answer: it is recorded and checked together. The recording lives in memory until this closes. */
export default function SpeakPractice({ text, locked = false, silent = false, onPass, onStatus }: Props) {
  const { sayAsync } = useSpeech();
  const [mode, setMode] = useState<Mode>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [live, setLive] = useState<HeardWord[] | null>(null);
  const [judged, setJudged] = useState<Judged | null>(null);
  const [status, setStatus] = useState<SpeakStatus>(() => ({ manual: !canCheck(), failed: 0 }));
  // The phone recorded only silence while checking, so a recording for comparing is made on its own.
  const [separate, setSeparate] = useState(false);
  const attempt = useRef<Attempt | null>(null);
  const run = useRef(0); // a newer action, or closing, cancels whatever was still playing
  const tail = useRef<ReturnType<typeof setTimeout>>(undefined);
  const report = useRef(onStatus);

  useEffect(() => { report.current = onStatus; }, [onStatus]);
  useEffect(() => report.current?.(status), [status]);
  useEffect(() => () => { run.current++; clearTimeout(tail.current); attempt.current?.cancel(); stopPlayback(); stopSpeaking(); }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const begin = (next: Mode) => {
    buzz(); clearTimeout(tail.current); attempt.current?.cancel(); attempt.current = null; stopPlayback(); stopSpeaking(); setMessage(''); setLive(null); setMode(next);
    return ++run.current;
  };
  const keep = (blob: Blob | null) => setUrl(blob && URL.createObjectURL(blob));

  function settle(o: Outcome) {
    if (o.kind === 'cancelled') return;
    if (o.kind === 'quiet') { setMessage('לא שמעתי אותך. אפשר לנסות שוב, קצת יותר קרוב למיקרופון.'); return; }
    if (o.kind === 'recorded') { keep(o.blob); return; }
    if (o.kind === 'failed') { setMessage(o.reason); return; }
    keep(o.blob);
    if (o.kind === 'manual') { setMessage(o.reason); setStatus(s => ({ ...s, manual: true })); return; }
    const result = judge(text, o.kind === 'heard' ? o.versions : [], KNOWN);
    setSeparate(!o.blob && canRecord());
    if (result.passed && onPass) { onPass(result); return; }
    setJudged(result);
    if (!silent) playFeedback(result.passed);
    if (!result.passed) { buzz([40, 50, 40]); setStatus(s => ({ ...s, failed: s.failed + 1 })); }
  }

  async function record(check: boolean) {
    if (mode === 'recording') { buzz(); clearTimeout(tail.current); setMode('thinking'); attempt.current?.stop(); return; }
    if (mode === 'asking') { begin('idle'); return; } // the permission question may never be answered
    const mine = begin('asking');
    if (check) setJudged(null);
    let complete = false;
    const a = attempt.current = startAttempt({
      check,
      onStart: () => { if (mine === run.current) setMode('recording'); },
      onText: versions => {
        if (mine !== run.current) return;
        const words = judge(text, versions, KNOWN).words;
        setLive(words);
        // Every word was heard: no need to press stop.
        if (!complete && words.every(w => w.heard)) { complete = true; tail.current = setTimeout(() => { if (mine === run.current) { setMode('thinking'); a.stop(); } }, TAIL); }
      },
    });
    const outcome = await a.done;
    if (mine !== run.current) return;
    clearTimeout(tail.current); attempt.current = null; setLive(null); setMode('idle');
    settle(outcome);
  }

  async function play(compare: boolean) {
    if (!url) return;
    const mine = begin(compare ? 'compare' : 'mine');
    try {
      if (compare) {
        const primed = primePlayback(url);
        await Promise.all([sayAsync(text), primed]);
        if (mine !== run.current) return;
      }
      await playRecording(url);
    } catch { if (mine === run.current) setMessage('ההקלטה לא התנגנה. אפשר ללחוץ על "ההקלטה שלי".'); }
    if (mine === run.current) setMode('idle');
  }

  async function brazilian() {
    const mine = begin('brazil');
    await sayAsync(text);
    if (mine === run.current) setMode('idle');
  }

  const checking = canCheck();
  if (!canRecord() && !checking) return <p className="rounded-2xl bg-foam p-4">הדפדפן הזה לא תומך בהקלטה. אפשר להאזין, לומר בקול ולסמן לבד.</p>;
  const recording = mode === 'recording', busy = recording || mode === 'asking' || mode === 'thinking';
  const hint = recording ? 'מקשיב לך. לחיצה לסיום' : mode === 'asking' ? 'מחכה לאישור המיקרופון. לחיצה לביטול' : mode === 'thinking' ? 'בודק מה שמעתי' : judged || url ? 'לחיצה להקלטה חדשה' : 'לחיצה, ואז אומרים בקול';
  return (
    <div dir="rtl" className="grid gap-4">
      <div role="status" className="empty:hidden">
        {live ? <div className="rounded-2xl bg-shell px-4 py-3"><HeardWords words={live} listening /></div> : judged && !locked && (
          <div className={`rounded-2xl px-4 py-3 ${judged.passed ? 'bg-[#dcf7c2]' : 'bg-[#ffe1e1]'}`}>
            <p className={`mb-2 flex items-center gap-2 text-lg font-bold ${judged.passed ? 'text-[#2c6500]' : 'text-[#a3262e]'}`}>
              {judged.passed ? <Check size={22} strokeWidth={3.5} aria-hidden /> : <RotateCcw size={22} strokeWidth={3} aria-hidden />}
              {judged.passed ? 'מצוין, הבנתי אותך!' : 'לא הצלחתי להבין עד הסוף, נסה שוב'}
            </p>
            <HeardWords words={judged.words} />
            <HeardText judged={judged} />
          </div>
        )}
        {message && <p className="font-medium text-guava">{message}</p>}
      </div>
      <div className="grid justify-items-center gap-4 pt-3">
        <div className="relative size-28">
          {recording && [0, 0.6, 1.2].map(d => <span key={d} aria-hidden className="spread absolute inset-0 rounded-full bg-aqua" style={{ animationDelay: `${d}s` }} />)}
          <button type="button" disabled={locked || mode === 'thinking'} onClick={() => record(checking)} aria-label={hint}
            className="raised-lg relative grid size-28 place-items-center rounded-full bg-aqua text-basalt [--edge:#1288bd] disabled:bg-[#ebe0c6] disabled:text-stone disabled:[--edge:#cfbf97]">
            {recording ? <Square size={38} className="fill-current" aria-hidden /> : <Mic size={48} strokeWidth={2.25} aria-hidden />}
          </button>
        </div>
        <p aria-hidden className="mt-1 text-lg font-semibold">{hint}</p>
      </div>
      {!recording && (url || judged) && (
        <div className="rounded-3xl border-2 border-[#dccba0] bg-shell p-3">
          <div className="grid grid-cols-2 gap-3">
            <Button tone="quiet" disabled={locked || busy} aria-pressed={mode === 'brazil'} onClick={brazilian} className="px-2! text-base!">הקול הברזילאי 🇧🇷</Button>
            {url ? <Button tone="quiet" disabled={locked || busy} aria-pressed={mode === 'mine'} onClick={() => play(false)} className="px-2! text-base!">ההקלטה שלי 🎙️</Button>
              : separate && <Button tone="quiet" disabled={locked || busy} onClick={() => record(false)} className="px-2! text-base!">הקלטה להשוואה 🎙️</Button>}
          </div>
          {url && <Button tone="blue" disabled={locked || busy} onClick={() => play(true)} className="mt-3 flex w-full items-center justify-center gap-2"><Repeat size={21} strokeWidth={2.5} aria-hidden />{mode === 'compare' ? 'קודם ברזיל, ואז אתה' : 'השווה ברצף'}</Button>}
        </div>
      )}
      {checking && !locked && <p className="text-center text-sm text-stone">לבדיקה, הקול נשלח בדרך כלל לגוגל או לאפל.</p>}
    </div>
  );
}
