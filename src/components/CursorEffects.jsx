import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SYMBOLS = ['💗', '✨', '💕', '🩷', '⋆'];

export default function CursorEffects() {
  const [particles, setParticles] = useState([]);
  const lastTimeRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return;

    const addParticle = (x, y, burst = false) => {
      const count = burst ? 6 : 1;
      const batch = [];
      for (let i = 0; i < count; i++) {
        idRef.current += 1;
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
        const dist = burst ? 26 + Math.random() * 34 : 10 + Math.random() * 14;
        batch.push({
          id: idRef.current,
          x,
          y,
          dx: burst ? Math.cos(angle) * dist : (Math.random() - 0.5) * 18,
          dy: burst ? Math.sin(angle) * dist - 14 : -18 - Math.random() * 16,
          size: burst ? 14 + Math.random() * 10 : 10 + Math.random() * 7,
          symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          rotate: (Math.random() - 0.5) * 55,
        });
      }
      setParticles((prev) => [...prev.slice(-22), ...batch]);
      const ids = new Set(batch.map((p) => p.id));
      window.setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, burst ? 760 : 620);
    };

    const handleMove = (e) => {
      const now = performance.now();
      if (now - lastTimeRef.current < 85) return;
      lastTimeRef.current = now;
      addParticle(e.clientX, e.clientY, false);
    };

    const handleClick = (e) => {
      addParticle(e.clientX, e.clientY, true);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleClick, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleClick);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{
              x: p.x,
              y: p.y,
              opacity: 0.95,
              scale: 0.5,
              rotate: 0,
            }}
            animate={{
              x: p.x + p.dx,
              y: p.y + p.dy,
              opacity: 0,
              scale: 1.25,
              rotate: p.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="fixed left-0 top-0 select-none"
            style={{
              fontSize: `${p.size}px`,
              marginLeft: `-${p.size / 2}px`,
              marginTop: `-${p.size / 2}px`,
            }}
          >
            {p.symbol}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
