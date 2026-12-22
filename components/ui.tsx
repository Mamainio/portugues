'use client';
import { Turtle, Volume2, X } from 'lucide-react';
import { buzz } from '@/utils/haptics';
import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react';

const OFF = 'disabled:bg-[#ebe0c6] disabled:text-stone disabled:[--edge:#cfbf97]';
const TONES = {
  main: `bg-lime text-basalt [--edge:#429a02] ${OFF}`,
  blue: `bg-aqua text-basalt [--edge:#1288bd] ${OFF}`,
  bad: 'bg-guava text-white [--edge:#8c1c38]',
  soft: 'bg-[#ff8a8a] text-basalt [--edge:#d96464]',
  quiet: `border-2 border-[#dccba0] bg-shell text-basalt [--edge:#dccba0] ${OFF} aria-pressed:border-aqua aria-pressed:bg-[#ddf4ff] aria-pressed:[--edge:#84cdf0]`,
};
export function Button({ tone = 'main', className = '', onClick, ...rest }: ComponentProps<'button'> & { tone?: keyof typeof TONES }) {
  return <button type="button" onClick={e => { buzz(); onClick?.(e); }} className={`raised min-h-13 rounded-2xl px-6 py-3 text-lg font-bold ${TONES[tone]} ${className}`} {...rest} />;
}

/** Portuguese text always runs left to right and is announced with Brazilian pronunciation. */
export const Pt = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span lang="pt-BR" dir="ltr" className={`inline-block ${className}`}>{children}</span>
);

export function SpeakButton({ slow, active, onClick, large }: { slow?: boolean; active: boolean; onClick: () => void; large?: boolean }) {
  const Icon = slow ? Turtle : Volume2;
  return (
    <button type="button" onClick={onClick} aria-label={slow ? 'השמעה איטית' : 'השמעה'}
      className={`raised grid shrink-0 place-items-center ${large ? 'size-26 rounded-[2rem]' : 'size-12 rounded-2xl'} ${active ? 'bg-gold text-basalt [--edge:#d19f00]' : slow ? 'bg-[#ddf4ff] text-[#0b5a7d] [--edge:#a9dcf3]' : 'bg-aqua text-basalt [--edge:#1288bd]'}`}>
      <Icon size={large ? 40 : 22} aria-hidden />
    </button>
  );
}

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; d?.showModal(); return () => d?.close(); }, []);
  return (
    <dialog ref={ref} aria-label={title} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === ref.current) onClose(); }}
      className="mx-auto mt-auto mb-0 max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-shell p-0 text-basalt backdrop:bg-basalt/50 sm:mb-auto sm:rounded-3xl">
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
