/** Background scenery for the home screen. Purely decorative, always behind the content. */
const LEAVES = ['M0 0C28-26 66-30 104-8C70-12 34-6 0 0Z', 'M0 0C36-8 70 6 92 40C62 18 32 8 0 0Z', 'M0 0C26 16 42 46 40 86C28 52 14 26 0 0Z', 'M0 0C8 28 0 60-20 88C-14 56-10 28 0 0Z', 'M0 0C18-34 48-54 86-52C54-40 26-22 0 0Z'];

const Palm = ({ className }: { className: string }) => (
  <svg viewBox="-24 -60 134 152" className={className}><g fill="#4d9a4a">{LEAVES.map(d => <path key={d} d={d} />)}</g></svg>
);

/** Soft sky at the top, warm sand from the middle down, and palm leaves reaching in from the corners. */
export default function Beach() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-linear-to-b from-sky via-mist via-45% to-[#faf0d7]">
      <div className="grain absolute inset-0" />
      <Palm className="absolute top-14 -left-7 w-36 opacity-20" />
      <Palm className="absolute -right-9 bottom-0 w-44 -scale-x-100 opacity-15" />
    </div>
  );
}

/** A footvolley net standing in the sand, between one unit's court and the next. */
export function Net() {
  const xs = Array.from({ length: 27 }, (_, i) => 30 + i * 11.5), ys = [22, 31, 40, 49];
  return (
    <svg aria-hidden viewBox="0 0 360 88" className="mx-auto block w-full max-w-[360px] opacity-45">
      <ellipse cx="22" cy="81" rx="15" ry="3" fill="#c9b27c" /><ellipse cx="338" cy="81" rx="15" ry="3" fill="#c9b27c" />
      <path d={`${xs.map(x => `M${x} 14V56`).join('')}${ys.map(y => `M24 ${y}H336`).join('')}`} stroke="#a58d57" strokeWidth="1" />
      <path d="M22 12H338M22 57H338" stroke="var(--color-navy)" strokeWidth="5" />
      <path d="M22 6V81M338 6V81" stroke="#8a7443" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
