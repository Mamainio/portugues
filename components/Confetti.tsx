'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

const COLORS = ['--color-mango', '--color-guava', '--color-coconut', '--color-sea', '--color-basalt'];

/** One burst when a lesson ends. Skipped for people who asked their device for less motion. */
export default function Confetti() {
  const still = useReducedMotion();
  const [pieces] = useState(() => Array.from({ length: 48 }, (_, i) => ({
    left: Math.random() * 100, drift: (Math.random() - 0.5) * 30, turn: (Math.random() - 0.5) * 900,
    delay: Math.random() * 0.35, time: 1.8 + Math.random() * 1.2, color: COLORS[i % COLORS.length], round: i % 3 === 0,
  })));
  if (still) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {pieces.map((p, i) => (
        <motion.span key={i} className={`absolute -top-5 h-4 w-2.5 ${p.round ? 'rounded-full' : ''}`} style={{ left: `${p.left}%`, background: `var(${p.color})` }}
          initial={{ y: 0, opacity: 1 }} animate={{ y: '105vh', x: `${p.drift}vw`, rotate: p.turn, opacity: [1, 1, 0] }} transition={{ duration: p.time, delay: p.delay, ease: [0.2, 0.4, 0.7, 1] }} />
      ))}
    </div>
  );
}
