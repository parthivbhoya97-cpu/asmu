import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import { RotateCcw, ArrowLeft, Copy, Check, Mail } from 'lucide-react';
import TeddyBear from './TeddyBear';
import { FINAL_CHOICES } from '../data/storyData';
import { heartSparkleLottie } from '../data/lottieSparkles';
import { playHugHeartbeat, playMoodSelect, playSoftClick } from '../utils/sound';

export default function FinalStage({
  nickname,
  selectedMoodObj,
  replyText,
  finalChoice,
  onSelectChoice,
  onBackToLetter,
  onRestart,
}) {
  const [copied, setCopied] = useState(false);
  const [hugCount, setHugCount] = useState(0);

  const activeChoice = FINAL_CHOICES.find((c) => c.id === finalChoice) || null;

  const handleChoose = (choice) => {
    onSelectChoice(choice.id);
    if (choice.id === 'virtual_hug') {
      playHugHeartbeat();
      setHugCount((c) => c + 1);
    } else {
      playMoodSelect(choice.id === 'lets_talk' ? 'ready_to_talk' : 'sad');
    }
  };

  const handleCopySummary = async () => {
    const lines = [
      `Hey, I just read the apology teddy message for ${nickname}.`,
      selectedMoodObj ? `How I'm feeling: ${selectedMoodObj.emoji} ${selectedMoodObj.label}` : '',
      replyText ? `What I wanted to say: "${replyText}"` : '',
      activeChoice ? `What I'd like right now: ${activeChoice.emoji} ${activeChoice.title}` : '',
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      playSoftClick();
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <motion.section
      key="stage-final"
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-4xl mx-auto flex flex-col items-center text-center pb-6"
    >
      {/* Animated Teddy responding to her choice */}
      <div className="relative flex items-center justify-center mb-1">
        {activeChoice?.id === 'virtual_hug' && (
          <div
            key={`hug-lottie-${hugCount}`}
            className="pointer-events-none absolute w-72 h-72 -top-6 opacity-90"
            aria-hidden="true"
          >
            <Lottie animationData={heartSparkleLottie} loop={true} />
          </div>
        )}
        <TeddyBear
          mood={activeChoice ? activeChoice.teddyMood : 'holding_heart'}
          size={activeChoice?.id === 'virtual_hug' ? 235 : 195}
          showGlow={activeChoice?.id === 'virtual_hug' || activeChoice?.id === 'lets_talk'}
          onClick={() => {
            playHugHeartbeat();
            setHugCount((c) => c + 1);
          }}
        />
      </div>

      {/* Heading */}
      <h2 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)] mb-2">
        So, what would you like right now?
      </h2>
      <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mb-7">
        Every option here is completely okay, {nickname}. Your comfort comes first—always.
      </p>

      {/* Three interactive choice cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        {FINAL_CHOICES.map((choice, idx) => {
          const isSelected = finalChoice === choice.id;
          return (
            <motion.button
              key={choice.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleChoose(choice)}
              className={`glass-card relative rounded-[1.75rem] p-6 text-center cursor-pointer transition-all overflow-hidden ${
                isSelected
                  ? 'ring-2 ring-pink-400 shadow-[0_18px_46px_rgba(239,79,145,0.3)]'
                  : 'hover:border-pink-300'
              }`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${choice.accent} opacity-70 pointer-events-none`}
              />
              <div className="relative z-10 flex flex-col items-center">
                <motion.span
                  className="text-5xl mb-3 block"
                  animate={isSelected ? { scale: [1, 1.2, 1] } : undefined}
                  transition={{ duration: 0.8, repeat: isSelected ? 1 : 0 }}
                >
                  {choice.emoji}
                </motion.span>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {choice.title}
                </h3>
                <p className="text-xs font-semibold text-[var(--text-muted)] mt-2">
                  {isSelected ? 'Selected with love' : 'Tap to choose'}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Warm personalized response card */}
      <AnimatePresence mode="wait">
        {activeChoice && (
          <motion.div
            key={`${activeChoice.id}-${hugCount}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card w-full max-w-2xl rounded-[2rem] p-6 sm:p-8 mt-6"
          >
            <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
              &ldquo;{activeChoice.response}&rdquo;
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
              {activeChoice.note}
            </p>

            {activeChoice.id === 'virtual_hug' && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  playHugHeartbeat();
                  setHugCount((c) => c + 1);
                }}
                className="btn-romantic mt-5 px-6 py-2.5 text-sm"
              >
                Squeeze Again 🧸💗 {hugCount > 1 ? `(x${hugCount})` : ''}
              </motion.button>
            )}

            {replyText && (
              <div className="mt-5 rounded-2xl p-4 text-left bg-white/55 dark:bg-black/20 border border-[var(--surface-border)]">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-rose)] mb-1">
                  Your note saved here
                </p>
                <p className="text-sm text-[var(--text-primary)] italic">
                  &ldquo;{replyText}&rdquo;
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="btn-soft px-5 py-2.5 text-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    Copied to share!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[var(--accent-rose)]" />
                    Copy my response
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom navigation */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            playSoftClick();
            onBackToLetter();
          }}
          className="btn-soft px-5 py-2.5 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Letter
          <Mail className="w-3.5 h-3.5 ml-0.5" />
        </button>

        <button
          type="button"
          onClick={() => {
            playSoftClick();
            onRestart();
          }}
          className="btn-soft px-5 py-2.5 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Start Over
        </button>
      </div>
    </motion.section>
  );
}
