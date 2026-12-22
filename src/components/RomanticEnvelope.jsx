import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import { heartSparkleLottie } from '../data/lottieSparkles';
import { playEnvelopeOpen, playSparkle } from '../utils/sound';

export default function RomanticEnvelope({
  lines = [],
  nickname = 'Princess',
  heading = 'A Little Message From Someone Who Cares About You ❤️',
  replayKey = 0,
  source = 'personalized-fallback',
  onOpened,
}) {
  const [opened, setOpened] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  const linesSignature = lines.join('||');

  // Reset cleanly whenever replayKey or letter text changes
  useEffect(() => {
    setOpened(false);
    setVisibleLines(0);
    const autoOpen = window.setTimeout(() => {
      setOpened(true);
      playEnvelopeOpen();
      onOpened?.();
    }, 850);
    return () => window.clearTimeout(autoOpen);
  }, [replayKey, linesSignature]);

  // Animate letter lines appearing gracefully one by one
  useEffect(() => {
    if (!opened || lines.length === 0) return;
    if (visibleLines >= lines.length) return;

    const delay = visibleLines === 0 ? 550 : 680;
    const timer = window.setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
      if (visibleLines === 0 || visibleLines === lines.length - 1) {
        playSparkle();
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [opened, visibleLines, lines.length]);

  const handleManualOpen = () => {
    if (!opened) {
      setOpened(true);
      playEnvelopeOpen();
      onOpened?.();
    } else if (visibleLines < lines.length) {
      setVisibleLines(lines.length);
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Subtle Lottie sparkle burst behind the letter */}
      {opened && (
        <div
          className="pointer-events-none absolute -top-12 -right-8 w-36 h-36 opacity-80 z-20"
          aria-hidden="true"
        >
          <Lottie animationData={heartSparkleLottie} loop={true} />
        </div>
      )}

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key={`closed-${replayKey}`}
            type="button"
            onClick={handleManualOpen}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -24 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto block w-full max-w-md cursor-pointer focus:outline-none group"
            aria-label="Open your apology letter envelope"
          >
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-pink-200/80"
              style={{
                aspectRatio: '16 / 10.5',
                background: 'var(--envelope-body)',
                boxShadow: '0 24px 60px var(--envelope-shadow)',
              }}
            >
              {/* Back fold */}
              <svg viewBox="0 0 400 260" className="absolute inset-0 w-full h-full">
                {/* Side flaps */}
                <polygon points="0,0 200,145 0,260" fill="rgba(255,255,255,0.2)" />
                <polygon points="400,0 200,145 400,260" fill="rgba(255,255,255,0.14)" />
                {/* Bottom flap */}
                <polygon points="0,260 200,128 400,260" fill="rgba(255,255,255,0.3)" />
                {/* Top triangular flap */}
                <motion.polygon
                  points="0,0 400,0 200,148"
                  fill="var(--envelope-flap)"
                  style={{ originX: '200px', originY: '0px' }}
                  animate={{ rotateX: [0, 12, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </svg>

              {/* Glowing wax heart seal */}
              <motion.div
                className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #ff6fa8, #d92d74)',
                  boxShadow: '0 0 28px rgba(255, 95, 158, 0.65)',
                }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                <span className="text-3xl drop-shadow">💌</span>
              </motion.div>

              <p className="absolute bottom-4 inset-x-0 text-center text-sm font-bold tracking-wide text-rose-900/80 dark:text-pink-100/90">
                Opening a letter for {nickname}...
              </p>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key={`letter-${replayKey}`}
            initial={{ opacity: 0, y: 50, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => visibleLines < lines.length && setVisibleLines(lines.length)}
            className="love-letter-paper relative rounded-[2rem] px-6 py-8 sm:px-11 sm:py-11 overflow-hidden cursor-pointer"
          >
            {/* Delicate corner ribbon accent */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-rose)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent-pink)] animate-pulse" />
                Sealed with sincerity
              </span>
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full border border-[var(--surface-border)] text-[var(--text-muted)] bg-white/40 dark:bg-black/20"
                title={
                  source === 'openai'
                    ? 'Generated with OpenAI via secure backend'
                    : 'Generated with the built-in heartfelt apology engine'
                }
              >
                {source === 'openai' ? 'AI Crafted ✨' : 'Heart Crafted 🧸'}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-center text-[var(--text-primary)] leading-snug mb-6">
              {heading}
            </h2>

            <div className="space-y-4 sm:space-y-5 text-[15.5px] sm:text-[17px] leading-[1.85] text-[var(--text-primary)]">
              {lines.map((line, index) => {
                const isFirst = index === 0;
                const isLast = index === lines.length - 1;
                const shown = index < visibleLines;
                return (
                  <motion.p
                    key={`${replayKey}-line-${index}`}
                    initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                    animate={
                      shown
                        ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                        : { opacity: 0, y: 12, filter: 'blur(3px)' }
                    }
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                    className={
                      isFirst
                        ? 'font-script text-3xl sm:text-[2.15rem] text-[var(--accent-rose)] leading-tight'
                        : isLast
                        ? 'font-script text-2xl sm:text-3xl text-right text-[var(--accent-rose)] pt-2'
                        : 'font-medium text-[var(--text-secondary)]'
                    }
                    style={{ minHeight: shown ? undefined : '1.4em' }}
                  >
                    {line}
                  </motion.p>
                );
              })}
            </div>

            {/* Subtle tap hint while lines are revealing */}
            {visibleLines < lines.length && (
              <p className="mt-5 text-center text-xs font-semibold text-[var(--text-muted)] animate-pulse">
                Revealing line by line... (tap letter to show all)
              </p>
            )}

            {/* Little heart wax mark at bottom left */}
            <div className="mt-6 pt-4 border-t border-[var(--letter-border)] flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="font-script text-lg text-[var(--accent-pink)]">
                Delivered by Apology Teddy 🧸
              </span>
              <span>For {nickname}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
