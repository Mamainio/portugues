'use client';
import { CalendarDays, MessageCircle, ChevronLeft, Download, Save, Upload, Volume2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { exportBackup, parseBackup } from '@/lib/progress';
import { dayKey } from '@/lib/srs';
import { useProgress } from '@/store/progress';
import type { Progress } from '@/types';
import { isBrazilian, pickVoice, portugueseVoices, type AudioStatus } from '@/utils/tts';
import { useSpeech, useVoices } from './hooks';
import { Button, Pt, Sheet, SpeakButton } from './ui';

const SAMPLE = 'Oi, tudo bem? Eu quero um pão de queijo.';
const STATUS: Record<AudioStatus, string> = {
  loading: 'בודק אילו קולות יש במכשיר.',
  brazil: 'נמצא קול ברזילאי. לחצו להשמעה ובדקו שהוא ברור.',
  portugal: 'נמצא רק קול של פורטוגל. ההגייה שונה מברזיל, אז כדאי להוריד קול ברזילאי.',
  none: 'אין במכשיר קול בפורטוגזית. בלי קול, שאלות ההאזנה לא יעבדו.',
};

export function AudioSheet({ onClose }: { onClose: () => void }) {
  const { voices, status } = useVoices();
  const { voice, setVoice } = useProgress();
  const { say, playing, failed } = useSpeech();
  const list = portugueseVoices(voices);
  return (
    <Sheet title="בדיקת שמע" onClose={onClose}>
      <p role="status">{STATUS[status]}</p>
      <div dir="ltr" className="my-5 flex items-center gap-3">
        <SpeakButton active={playing === 'normal'} onClick={() => say(SAMPLE)} />
        <SpeakButton slow active={playing === 'slow'} onClick={() => say(SAMPLE, true)} />
        <Pt className="text-lg">{SAMPLE}</Pt>
      </div>
      {failed && <p role="alert" className="mb-4 font-medium text-guava">ההשמעה נכשלה. בדקו את עוצמת הקול ונסו קול אחר.</p>}
      {list.length > 1 && (
        <label className="mb-5 block">
          <span className="mb-1 block font-medium">קול</span>
          <select dir="ltr" value={pickVoice(voices, voice)?.voiceURI} onChange={e => setVoice(e.target.value)} className="h-12 w-full rounded-xl bg-foam px-3">
            {list.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name}{isBrazilian(v) ? '' : ' (Portugal)'}</option>)}
          </select>
        </label>
      )}
      <details open={status === 'none' || status === 'portugal'} className="text-stone">
        <summary className="cursor-pointer font-medium text-basalt">איך מורידים קול ברזילאי</summary>
        <ul className="mt-2 list-disc space-y-2 ps-5">
          <li>אייפון ואייפד: הגדרות, נגישות, תוכן מוקרא, קולות, פורטוגזית (ברזיל).</li>
          <li>אנדרואיד: הגדרות, חיפוש "המרת טקסט לדיבור", התקנת נתוני קול, פורטוגזית (ברזיל).</li>
          <li>מק: הגדרות המערכת, נגישות, תוכן מוקרא, קול המערכת, ניהול קולות.</li>
        </ul>
        <p className="mt-2">שמות התפריטים משתנים קצת בין גרסאות. אם אין צליל באייפון, בדקו שמתג ההשתקה כבוי.</p>
      </details>
    </Sheet>
  );
}

export function SettingsSheet({ onClose, onOpen, audioOk }: { onClose: () => void; onOpen: (s: 'audio' | 'backup' | 'trip') => void; audioOk: boolean }) {
  const rows = [
    { id: 'audio', Icon: Volume2, title: 'בדיקת שמע', text: audioOk ? 'השמעה ובחירת קול' : 'חסר קול ברזילאי במכשיר' },
    { id: 'trip', Icon: CalendarDays, title: 'תאריך ההגעה לריו', text: 'המונה שבראש המסך' },
    { id: 'backup', Icon: Save, title: 'גיבוי ושחזור', text: 'שמירת ההתקדמות לקובץ' },
  ] as const;
  const { slang, setSlang } = useProgress();
  return (
    <Sheet title="הגדרות" onClose={onClose}>
      <ul className="divide-y-2 divide-foam">
        {rows.map(({ id, Icon, title, text }) => (
          <li key={id}>
            <button type="button" onClick={() => onOpen(id)} className="flex min-h-16 w-full items-center gap-4 py-3 text-start">
              <Icon size={24} aria-hidden />
              <span className="flex-1"><span className="block text-lg font-semibold">{title}</span><span className={id === 'audio' && !audioOk ? 'text-guava' : 'text-stone'}>{text}</span></span>
              <ChevronLeft size={22} className="text-stone" aria-hidden />
            </button>
          </li>
        ))}
        <li>
          <button type="button" role="switch" aria-checked={slang} onClick={() => setSlang(!slang)} className="flex min-h-16 w-full items-center gap-4 py-3 text-start">
            <MessageCircle size={24} aria-hidden />
            <span className="flex-1"><span className="block text-lg font-semibold">מילות חוף</span><span className="text-stone">מילת סלנג בכל מעבר בין מסכים</span></span>
            <span aria-hidden className={`flex h-7 w-12 items-center rounded-full p-1 ${slang ? 'justify-end bg-lime' : 'justify-start bg-[#cfbf97]'}`}><span className="size-5 rounded-full bg-white" /></span>
          </button>
        </li>
      </ul>
    </Sheet>
  );
}

export function TripSheet({ onClose }: { onClose: () => void }) {
  const { tripDate, setTripDate } = useProgress();
  const [value, setValue] = useState(tripDate ?? '');
  return (
    <Sheet title="מתי מגיעים לריו?" onClose={onClose}>
      <label className="block">
        <span className="mb-2 block">התאריך נשמר רק במכשיר הזה.</span>
        <input type="date" value={value} onChange={e => setValue(e.target.value)} className="h-14 w-full rounded-xl bg-foam px-4 text-lg" />
      </label>
      <div className="mt-5 grid gap-3">
        <Button disabled={!value} onClick={() => { setTripDate(value); onClose(); }}>שמירת התאריך</Button>
        {tripDate && <Button tone="quiet" onClick={() => { setTripDate(null); onClose(); }}>הסרת המונה</Button>}
      </div>
    </Sheet>
  );
}

export function BackupSheet({ onClose }: { onClose: () => void }) {
  const { progress, restore } = useProgress();
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Progress | null>(null);
  const [message, setMessage] = useState('');
  const summary = (p: Progress) => `שיעורים שהושלמו: ${Object.keys(p.completed).length}, נקודות: ${p.xp}`;

  async function save() {
    const file = new File([exportBackup(progress)], `portugues-${dayKey()}.json`, { type: 'application/json' });
    // On a phone the share sheet is the reliable way to get a file out of a home-screen app.
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; }
      catch (e) { if (e instanceof DOMException && e.name === 'AbortError') return; }
    }
    const url = URL.createObjectURL(file);
    Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    setMessage('קובץ הגיבוי נשמר בהורדות.');
  }
  async function load(file?: File) {
    if (!file) return;
    const p = parseBackup(await file.text());
    setPending(p);
    setMessage(p ? '' : 'זה לא קובץ גיבוי של האפליקציה. בחרו קובץ ששמו מתחיל ב-portugues.');
  }
  return (
    <Sheet title="גיבוי ושחזור" onClose={onClose}>
      <p>ההתקדמות נשמרת רק במכשיר הזה: {summary(progress)}. כדי להעביר אותה למכשיר אחר, שומרים קובץ כאן וטוענים אותו שם.</p>
      {pending ? (
        <div className="mt-5 rounded-2xl bg-mist p-4">
          <p className="mb-4">בקובץ יש {summary(pending)}. הטעינה תחליף את ההתקדמות שבמכשיר הזה.</p>
          <div className="flex gap-3">
            <Button tone="bad" className="flex-1" onClick={() => { restore(pending); setPending(null); setMessage('ההתקדמות נטענה.'); }}>החלפה</Button>
            <Button tone="quiet" className="flex-1" onClick={() => setPending(null)}>ביטול</Button>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-3">
          <Button className="flex items-center justify-center gap-2" onClick={save}><Download size={20} aria-hidden />שמירת קובץ גיבוי</Button>
          <Button tone="quiet" className="flex items-center justify-center gap-2" onClick={() => input.current?.click()}><Upload size={20} aria-hidden />טעינת קובץ גיבוי</Button>
        </div>
      )}
      <input ref={input} type="file" accept=".json,application/json" className="hidden" aria-label="קובץ גיבוי" onChange={e => { void load(e.target.files?.[0]); e.target.value = ''; }} />
      <p role="status" className="mt-4 min-h-6 font-medium">{message}</p>
    </Sheet>
  );
}
