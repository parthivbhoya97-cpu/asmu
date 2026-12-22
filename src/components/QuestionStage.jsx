import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, SkipForward, Sparkles } from 'lucide-react';
import TeddyBear from './TeddyBear';
import {
  REASON_OPTIONS,
  BETTER_OPTIONS,
  NOTE_PROMPTS,
} from '../data/storyData';
import { playPop, playSoftClick } from '../utils/sound';

const TOTAL_STEPS = 3;

export default function QuestionStage({
  questionStep,
  reason,
  customReason,
  betterOption,
  additionalMessage,
  nickname,
  onSelectReason,
  onChangeCustomReason,
  onSelectBetter,
  onChangeMessage,
  onNextStep,
  onPrevStep,
  onSkipStep,
  onFinish,
}) {
  const teddyMoodByStep = [
    reason ? 'gentle' : 'confused',
    betterOption ? 'happy' : 'gentle',
    additionalMessage.trim() ? 'holding_heart' : 'gentle',
  ][questionStep] || 'gentle';

  return (
    <motion.section
      key="stage-questions"
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-3xl mx-auto flex flex-col items-center text-center"
    >
      {/* Cute mini step bar */}
      <div className="flex items-center gap-2 mb-3">
        {Array.from({ length: TOTAL_STEPS }, (_, idx) => (
          <span
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === questionStep
                ? 'w-9 bg-gradient-to-r from-pink-500 to-purple-500'
                : idx < questionStep
                ? 'w-5 bg-pink-400/80'
                : 'w-5 bg-pink-200/70 dark:bg-white/15'
            }`}
          />
        ))}
        <span className="ml-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          Question {questionStep + 1} of {TOTAL_STEPS}
        </span>
      </div>

      {/* Teddy listening intently */}
      <div className="my-1">
        <TeddyBear mood={teddyMoodByStep} size={156} onClick={playPop} />
      </div>

      <AnimatePresence mode="wait">
        {questionStep === 0 && (
          <motion.div
            key="q1"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="glass-card w-full rounded-[2rem] p-5 sm:p-8"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-2">
              What made you upset?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-6">
              Pick the one that feels closest, {nickname}. No blame—only listening.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 text-left">
              {REASON_OPTIONS.map((opt, idx) => {
                const selected = reason === opt.text;
                const isLastOdd = idx === REASON_OPTIONS.length - 1;
                return (
                  <motion.button
                    key={opt.text}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      playPop();
                      onSelectReason(opt.text);
                    }}
                    className={`rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3 ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    } ${
                      selected
                        ? 'bg-gradient-to-br from-pink-500/20 to-purple-400/20 border-pink-400 ring-2 ring-pink-400/45 shadow-lg'
                        : 'bg-white/60 dark:bg-white/5 border-[var(--surface-border)] hover:border-pink-300'
                    }`}
                  >
                    <span className="text-2xl leading-none mt-0.5">{opt.emoji}</span>
                    <div>
                      <p className="font-bold text-[15px] text-[var(--text-primary)]">
                        {opt.text}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        {opt.sub}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {reason === 'Something else.' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-4 text-left"
                >
                  <label
                    htmlFor="custom-reason-input"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5"
                  >
                    If you feel like telling me (optional)
                  </label>
                  <input
                    id="custom-reason-input"
                    type="text"
                    value={customReason}
                    onChange={(e) => onChangeCustomReason(e.target.value)}
                    maxLength={220}
                    placeholder="In your own words..."
                    className="w-full rounded-2xl px-4 py-3 text-sm bg-white/80 dark:bg-black/25 border border-[var(--surface-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  playSoftClick();
                  onPrevStep();
                }}
                className="btn-soft px-4 py-2.5 text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    onSkipStep();
                  }}
                  className="btn-soft px-4 py-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <SkipForward className="w-4 h-4" />
                  Skip
                </button>
                <button
                  type="button"
                  disabled={!reason}
                  onClick={() => {
                    playPop();
                    onNextStep();
                  }}
                  className="btn-romantic px-6 py-2.5 text-sm"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {questionStep === 1 && (
          <motion.div
            key="q2"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="glass-card w-full rounded-[2rem] p-5 sm:p-8"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-2">
              What would make you feel better?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-6">
              Tell me what your heart needs right now.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 text-left">
              {BETTER_OPTIONS.map((opt, idx) => {
                const selected = betterOption === opt.text;
                const isLastOdd = idx === BETTER_OPTIONS.length - 1;
                return (
                  <motion.button
                    key={opt.text}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      playPop();
                      onSelectBetter(opt.text);
                    }}
                    className={`rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3 ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    } ${
                      selected
                        ? 'bg-gradient-to-br from-pink-500/20 to-purple-400/20 border-pink-400 ring-2 ring-pink-400/45 shadow-lg'
                        : 'bg-white/60 dark:bg-white/5 border-[var(--surface-border)] hover:border-pink-300'
                    }`}
                  >
                    <span className="text-2xl leading-none mt-0.5">{opt.emoji}</span>
                    <div>
                      <p className="font-bold text-[15px] text-[var(--text-primary)]">
                        {opt.text}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        {opt.sub}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  playSoftClick();
                  onPrevStep();
                }}
                className="btn-soft px-4 py-2.5 text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    onSkipStep();
                  }}
                  className="btn-soft px-4 py-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <SkipForward className="w-4 h-4" />
                  Skip
                </button>
                <button
                  type="button"
                  disabled={!betterOption}
                  onClick={() => {
                    playPop();
                    onNextStep();
                  }}
                  className="btn-romantic px-6 py-2.5 text-sm"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {questionStep === 2 && (
          <motion.div
            key="q3"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="glass-card w-full rounded-[2rem] p-5 sm:p-8"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-2">
              Would you like to share anything else?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-5">
              This space is completely yours. Write a little, a lot, or skip right past it.
            </p>

            <div className="text-left">
              <textarea
                rows={4}
                maxLength={500}
                value={additionalMessage}
                onChange={(e) => onChangeMessage(e.target.value)}
                placeholder={`Tell Teddy anything on your heart, ${nickname}...`}
                className="w-full rounded-2xl p-4 text-[15px] leading-relaxed bg-white/75 dark:bg-black/25 border border-[var(--surface-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-pink-400 resize-none"
              />
              <div className="mt-2 flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>Saved only on this device</span>
                <span>{additionalMessage.length}/500</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {NOTE_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      playSoftClick();
                      onChangeMessage(
                        additionalMessage ? `${additionalMessage} ${prompt}` : prompt
                      );
                    }}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[var(--surface-border)] bg-white/45 dark:bg-white/5 hover:border-pink-400 transition cursor-pointer"
                  >
                    + {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  playSoftClick();
                  onPrevStep();
                }}
                className="btn-soft px-4 py-2.5 text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    onSkipStep();
                  }}
                  className="btn-soft px-4 py-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <SkipForward className="w-4 h-4" />
                  Skip &amp; Reveal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    onFinish();
                  }}
                  className="btn-romantic px-6 py-2.5 text-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  Craft My Letter 💝
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
