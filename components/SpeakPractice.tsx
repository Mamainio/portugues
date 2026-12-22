'use client';
import { AudioLines, Mic, Repeat, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { matchWords, type HeardWord } from '@/lib/pronounce';
import { buzz } from '@/utils/haptics';
import { canRecognize, HEAR_MESSAGE, recognize } from '@/utils/recognize';
import { canRecord, micMessage, playRecording, primePlayback, startRecording, stopPlayback, type Recording } from '@/utils/recorder';
import { stopSpeaking } from '@/utils/voice';
import { useSpeech } from './hooks';
import { Button } from './ui';

type Mode = 'idle' | 'asking' | 'recording' | 'mine' | 'brazil' | 'compare' | 'checking';

/** Record, then compare with the Brazilian voice. The recording lives in memory until this closes. */
export default function SpeakPractice({ text, locked = false }: { text: string; locked?: boolean }) {
  const { sayAsync } = useSpeech();
  const [mode, setMode] = useState<Mode>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [words, setWords] = useState<HeardWord[] | null>(null);
  const recording = useRef<Recording | null>(null);
  const stopHearing = useRef<(() => void) | null>(null);
  const run = useRef(0); // a newer action, or closing, cancels whatever was still playing

  useEffect(() => () => { run.current++; recording.current?.cancel(); stopHearing.current?.(); stopPlayback(); stopSpeaking(); }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const begin = (next: Mode) => {
    buzz(); stopHearing.current?.(); stopPlayback(); stopSpeaking(); setMessage(''); setMode(next);
    return ++run.current;
  };

  async function record() {
    if (mode === 'recording') { buzz(); recording.current?.stop(); return; }
    if (mode === 'asking') { recording.current?.cancel(); begin('idle'); return; } // the permission question may never be answered
    const mine = begin('asking');
    setWords(null);
    const r = recording.current = startRecording(() => { if (mine === run.current) setMode('recording'); });
    try {
      const blob = await r.done;
      if (mine !== run.current) return;
      if (blob) setUrl(URL.createObjectURL(blob));
    } catch (e) { if (mine === run.current) setMessage(micMessage(e)); }
    if (mine === run.current) setMode('idle');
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

  function check() {
    const mine = begin('checking');
    setWords(null);
    stopHearing.current = recognize((heard, problem) => {
      if (mine !== run.current) return;
      setMode('idle');
      if (problem) setMessage(HEAR_MESSAGE[problem]); else setWords(matchWords(text, heard));
    });
  }

  async function brazilian() {
    const mine = begin('brazil');
    await sayAsync(text);
    if (mine === run.current) setMode('idle');
  }

  const live = mode === 'recording';
  const busy = live || mode === 'asking' || mode === 'checking';
  if (!canRecord()) return <p className="rounded-2xl bg-foam p-4">הדפדפן הזה לא תומך בהקלטה. אפשר להאזין, לומר בקול ולסמן לבד.</p>;
  const hint = live ? 'מקשיב לך. לחיצה לסיום' : mode === 'asking' ? 'מחכה לאישור המיקרופון. לחיצה לביטול' : url ? 'לחיצה להקלטה חדשה' : 'לחיצה, ואז אומרים בקול';
  return (
    <div dir="rtl" className="grid gap-4">
      <div className="grid justify-items-center gap-4 pt-5">
        <div className="relative size-28">
          {live && [0, 0.6, 1.2].map(d => <span key={d} aria-hidden className="spread absolute inset-0 rounded-full bg-aqua" style={{ animationDelay: `${d}s` }} />)}
          <button type="button" disabled={locked || mode === 'checking'} onClick={record} aria-label={hint}
            className="raised-lg relative grid size-28 place-items-center rounded-full bg-aqua text-basalt [--edge:#1288bd] disabled:bg-[#ebe0c6] disabled:text-stone disabled:[--edge:#cfbf97]">
            {live ? <Square size={38} className="fill-current" aria-hidden /> : <Mic size={48} strokeWidth={2.25} aria-hidden />}
          </button>
        </div>
        <p aria-hidden className="mt-1 text-lg font-semibold">{hint}</p>
      </div>
      {url && !live && (
        <div className="rounded-3xl border-2 border-[#dccba0] bg-shell p-3">
          <div className="grid grid-cols-2 gap-3">
            <Button tone="quiet" disabled={locked || busy} aria-pressed={mode === 'brazil'} onClick={brazilian} className="px-2! text-base!">הקול הברזילאי 🇧🇷</Button>
            <Button tone="quiet" disabled={locked || busy} aria-pressed={mode === 'mine'} onClick={() => play(false)} className="px-2! text-base!">ההקלטה שלי 🎙️</Button>
          </div>
          <Button tone="blue" disabled={locked || busy} onClick={() => play(true)} className="mt-3 flex w-full items-center justify-center gap-2"><Repeat size={21} strokeWidth={2.5} aria-hidden />{mode === 'compare' ? 'קודם ברזיל, ואז אתה' : 'השווה ברצף'}</Button>
        </div>
      )}
      {canRecognize() && !live && !locked && (
        <div>
          <button type="button" disabled={mode === 'asking'} onClick={mode === 'checking' ? () => { begin('idle'); } : check} className="flex min-h-11 items-center gap-2 font-medium underline underline-offset-4">
            <AudioLines size={20} aria-hidden />{mode === 'checking' ? 'מקשיב, אפשר לדבר. לחיצה לביטול' : 'לבדוק אם מבינים אותי'}
          </button>
          <p className="text-sm text-stone">אומרים את המשפט שוב. הקול עשוי להישלח לגוגל או לאפל לצורך הזיהוי.</p>
        </div>
      )}
      <div role="status">
        {message && <p className="font-medium text-guava">{message}</p>}
        {words && (
          <>
            <p dir="ltr" lang="pt-BR" className="flex flex-wrap gap-2 text-lg">
              {words.map((w, i) => <span key={i} className={w.heard ? 'font-semibold text-coconut' : 'text-guava line-through decoration-2'}>{w.word}<span className="sr-only">{w.heard ? ' (זוהתה)' : ' (לא זוהתה)'}</span></span>)}
            </p>
            <p className="mt-1">{words.every(w => w.heard) ? 'כל המילים זוהו.' : 'המילים המחוקות לא זוהו. כדאי להשוות ולנסות שוב.'}</p>
          </>
        )}
      </div>
    </div>
  );
}
