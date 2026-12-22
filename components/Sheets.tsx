'use client';
import { CalendarDays, CloudDownload, CircleCheck, MessageCircle, ChevronLeft, Download, Save, Upload, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SAMPLE } from '@/data/slang';
import { exportBackup, parseBackup, type Backup } from '@/lib/progress';
import { dayKey } from '@/lib/srs';
import { useProgress } from '@/store/progress';
import type { Progress } from '@/types';
import { offlineState, type OfflineState } from '@/utils/offline';
import { isBrazilian, pickVoice, portugueseVoices } from '@/utils/tts';
import { useSpeech, useVoices } from './hooks';
import { Button, Pt, Sheet, SpeakButton } from './ui';

export function AudioSheet({ onClose }: { onClose: () => void }) {
  const { voices, status } = useVoices();
  const { voice, setVoice } = useProgress();
  const { say, playing, failed } = useSpeech();
  const list = portugueseVoices(voices);
  return (
    <Sheet title="בדיקת שמע" onClose={onClose}>
      <p>כל המשפטים מוקלטים בקול ברזילאי טבעי, ונשמרים במכשיר לשימוש בלי אינטרנט.</p>
      <div dir="ltr" className="my-5 flex items-center gap-3">
        <SpeakButton active={playing === 'normal'} onClick={() => say(SAMPLE)} />
        <SpeakButton slow active={playing === 'slow'} onClick={() => say(SAMPLE, true)} />
        <Pt className="text-lg">{SAMPLE}</Pt>
      </div>
      {failed && <p role="alert" className="mb-4 font-medium text-guava">ההשמעה נכשלה. בדקו את עוצמת הקול ונסו שוב.</p>}
      <h3 className="text-lg font-semibold">קול גיבוי</h3>
      <p className="mb-3 text-stone">{status === 'brazil' || status === 'loading' ? 'אם הקלטה לא נטענת, קול המכשיר מקריא במקומה.' : 'אם הקלטה לא נטענת, אין במכשיר קול ברזילאי שיחליף אותה. לא חובה להוריד.'}</p>
      {list.length > 1 && (
        <label className="mb-5 block">
          <span className="sr-only">קול גיבוי</span>
          <select dir="ltr" value={pickVoice(voices, voice)?.voiceURI} onChange={e => setVoice(e.target.value)} className="h-12 w-full rounded-xl bg-foam px-3">
            {list.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name}{isBrazilian(v) ? '' : ' (Portugal)'}</option>)}
          </select>
        </label>
      )}
      <details className="text-stone">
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

/** Tells the learner whether the app is ready for a flight. Checks again while voices are still arriving. */
function OfflineStatus() {
  const [state, setState] = useState<OfflineState | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined, closed = false;
    const look = async () => {
      const s = await offlineState();
      if (closed) return;
      setState(s);
      if (s.kind === 'saving') timer = setTimeout(look, 1000);
    };
    void look();
    return () => { closed = true; clearTimeout(timer); };
  }, []);
  const ready = state?.kind === 'ready';
  const Icon = ready ? CircleCheck : CloudDownload;
  const text = !state ? 'בודק מה שמור במכשיר' : state.kind === 'ready' ? 'הכול שמור במכשיר, כולל הקולות.' : state.kind === 'unsupported' ? 'הדפדפן הזה לא שומר את האפליקציה במכשיר.'
    : `נשמרו ${state.saved} מתוך ${state.total} קולות. צריך אינטרנט, והאפליקציה פתוחה.`;
  return (
    <p role="status" className={`mb-2 flex items-center gap-4 rounded-2xl px-4 py-3 ${ready ? 'bg-[#dcf7c2]' : 'bg-foam'}`}>
      <Icon size={24} className="shrink-0" aria-hidden />
      <span><span className="block text-lg font-semibold">{ready ? 'מוכן לטיסה' : 'עוד לא מוכן לטיסה'}</span>{text}</span>
    </p>
  );
}

export function SettingsSheet({ onClose, onOpen }: { onClose: () => void; onOpen: (s: 'audio' | 'backup' | 'trip') => void }) {
  const rows = [
    { id: 'audio', Icon: Volume2, title: 'בדיקת שמע', text: 'השמעה וקול גיבוי' },
    { id: 'trip', Icon: CalendarDays, title: 'תאריך ההגעה לריו', text: 'המונה שבראש המסך' },
    { id: 'backup', Icon: Save, title: 'גיבוי ושחזור', text: 'שמירת ההתקדמות לקובץ' },
  ] as const;
  const { slang, setSlang } = useProgress();
  return (
    <Sheet title="הגדרות" onClose={onClose}>
      <OfflineStatus />
      <ul className="divide-y-2 divide-foam">
        {rows.map(({ id, Icon, title, text }) => (
          <li key={id}>
            <button type="button" onClick={() => onOpen(id)} className="flex min-h-16 w-full items-center gap-4 py-3 text-start">
              <Icon size={24} aria-hidden />
              <span className="flex-1"><span className="block text-lg font-semibold">{title}</span><span className="text-stone">{text}</span></span>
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
        <span className="mb-2 block">התאריך נשמר במכשיר הזה ובקובץ הגיבוי שלך.</span>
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
  const { progress, tripDate, music, slang, restore } = useProgress();
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Backup | null>(null);
  const [message, setMessage] = useState('');
  const summary = (p: Progress) => `שיעורים שהושלמו: ${Object.keys(p.completed).length}, נקודות: ${p.xp}`;

  async function save() {
    const file = new File([exportBackup(progress, { tripDate, music, slang })], `portugues-${dayKey()}.json`, { type: 'application/json' });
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
          <p className="mb-4">בקובץ יש {summary(pending.progress)}{pending.settings.tripDate && ', וגם תאריך ההגעה לריו'}. הטעינה תחליף את ההתקדמות שבמכשיר הזה.</p>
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
