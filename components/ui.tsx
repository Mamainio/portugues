'use client';
import { Turtle, Volume2, X } from 'lucide-react';
import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

const TONES = {
  main: 'bg-basalt text-white disabled:bg-foam disabled:text-stone',
  good: 'bg-coconut text-white',
  bad: 'bg-guava text-white',
  quiet: 'bg-foam text-basalt',
};
export function Button({ tone = 'main', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof TONES }) {
  return <button type="button" className={`min-h-13 rounded-2xl px-6 py-3 text-lg font-medium transition-transform active:scale-[.98] disabled:active:scale-100 ${TONES[tone]} ${className}`} {...rest} />;
}

/** Portuguese text always runs left to right and is announced with Brazilian pronunciation. */
export const Pt = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span lang="pt-BR" dir="ltr" className={`inline-block ${className}`}>{children}</span>
);

export function SpeakButton({ slow, active, onClick, large }: { slow?: boolean; active: boolean; onClick: () => void; large?: boolean }) {
  const Icon = slow ? Turtle : Volume2;
  return (
    <button type="button" onClick={onClick} aria-label={slow ? 'השמעה איטית' : 'השמעה'}
      className={`grid shrink-0 place-items-center rounded-full transition-colors ${large ? 'size-24' : 'size-12'} ${active ? 'bg-mango text-basalt' : slow ? 'bg-foam text-basalt' : 'bg-sea text-white'}`}>
      <Icon size={large ? 40 : 22} aria-hidden />
    </button>
  );
}

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; d?.showModal(); return () => d?.close(); }, []);
  return (
    <dialog ref={ref} aria-label={title} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === ref.current) onClose(); }}
      className="mx-auto mt-auto mb-0 max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-0 text-basalt backdrop:bg-basalt/50 sm:mb-auto sm:rounded-3xl">
      <div className="p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-poster text-4xl leading-none">{title}</h2>
          <button type="button" onClick={onClose} aria-label="סגירה" className="grid size-11 place-items-center rounded-full bg-foam"><X size={20} aria-hidden /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
