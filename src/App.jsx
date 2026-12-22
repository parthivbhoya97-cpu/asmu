import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Sparkles,
  MailOpen,
  RefreshCw,
  MessageCircleHeart,
  ArrowRight,
  ArrowLeft,
  Send,
  CheckCircle2,
} from 'lucide-react';
import AmbientBackground from './components/AmbientBackground';
import CursorEffects from './components/CursorEffects';
import TopBar from './components/TopBar';
import TeddyBear from './components/TeddyBear';
import TypewriterText from './components/TypewriterText';
import NicknameModal from './components/NicknameModal';
import QuestionStage from './components/QuestionStage';
import FinalStage from './components/FinalStage';
import RomanticEnvelope from './components/RomanticEnvelope';
import {
  MEET_DIALOGUES,
  MOODS,
  PET_REACTIONS,
  STAGE_ORDER,
} from './data/storyData';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadPrefs,
  loadProgress,
  savePrefs,
  saveProgress,
} from './utils/storage';
import {
  playChime,
  playMoodSelect,
  playPop,
  playSoftClick,
  playWave,
  setSfxEnabled,
  startMusic,
  stopMusic,
} from './utils/sound';

const LOADING_WHISPERS = [
  'Dipping a tiny quill in warm ink...',
  'Listening carefully to every feeling you shared...',
  'Folding this letter with zero excuses and all my heart...',
  'Sealing the envelope with a glowing heart...',
];

export default function App() {
  const [prefs, setPrefs] = useState(() => loadPrefs());
  const [progress, setProgress] = useState(() => loadProgress());
  const [nicknameModalOpen, setNicknameModalOpen] = useState(false);
  const [meetStep, setMeetStep] = useState(0);
  const [petToast, setPetToast] = useState('');
  const [welcomeWaving, setWelcomeWaving] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [loadingLineIdx, setLoadingLineIdx] = useState(0);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [apiError, setApiError] = useState('');
  const [maxReachedIndex, setMaxReachedIndex] = useState(() => {
    const idx = STAGE_ORDER.indexOf(
      loadProgress().stage === 'generating' ? 'questions' : loadProgress().stage
    );
    return Math.max(0, idx);
  });

  // Persist preferences & sync theme / audio
  useEffect(() => {
    savePrefs(prefs);
    const root = document.documentElement;
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    setSfxEnabled(prefs.sfxEnabled);
  }, [prefs]);

  // Persist story progress in LocalStorage
  useEffect(() => {
    saveProgress(progress);
    const mapped = progress.stage === 'generating' ? 'questions' : progress.stage;
    const idx = STAGE_ORDER.indexOf(mapped);
    if (idx !== -1) {
      setMaxReachedIndex((prev) => Math.max(prev, idx));
    }
  }, [progress]);

  // Clean up music on unmount
  useEffect(() => {
    return () => stopMusic();
  }, []);

  // Rotate gentle whispers while crafting apology
  useEffect(() => {
    if (progress.stage !== 'generating') return;
    setLoadingLineIdx(0);
    const id = window.setInterval(() => {
      setLoadingLineIdx((i) => (i + 1) % LOADING_WHISPERS.length);
    }, 1400);
    return () => window.clearInterval(id);
  }, [progress.stage]);

  const selectedMoodObj = useMemo(
    () => MOODS.find((m) => m.id === progress.mood) || null,
    [progress.mood]
  );

  const showPetReaction = useCallback(() => {
    playPop();
    const msg = PET_REACTIONS[Math.floor(Math.random() * PET_REACTIONS.length)];
    setPetToast(msg);
    window.setTimeout(() => {
      setPetToast((cur) => (cur === msg ? '' : cur));
    }, 2200);
  }, []);

  const updateProgress = useCallback((patch) => {
    setProgress((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleToggleTheme = () => {
    playSoftClick();
    setPrefs((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
  };

  const handleToggleMusic = () => {
    setPrefs((p) => {
      const next = !p.musicEnabled;
      if (next) {
        startMusic();
      } else {
        stopMusic();
      }
      return { ...p, musicEnabled: next };
    });
  };

  const handleToggleSfx = () => {
    setPrefs((p) => {
      const next = !p.sfxEnabled;
      setSfxEnabled(next);
      if (next) playSoftClick();
      return { ...p, sfxEnabled: next };
    });
  };

  const handleSaveNickname = (nickname) => {
    playChime();
    setPrefs((p) => ({ ...p, nickname }));
  };

  const handleRestart = () => {
    playSoftClick();
    clearProgress();
    setProgress(DEFAULT_PROGRESS);
    setMeetStep(0);
    setShowReplyBox(false);
    setWelcomeWaving(false);
    setApiError('');
    setMaxReachedIndex(0);
  };

  const handleStartJourney = () => {
    setWelcomeWaving(true);
    playWave();
    // Auto-start gentle music on first intentional user gesture if user hasn't explicitly turned it off? Keep it opt-in!
    window.setTimeout(() => {
      setMeetStep(0);
      updateProgress({ stage: 'meet' });
      setWelcomeWaving(false);
    }, 700);
  };

  const requestApology = useCallback(
    async ({ isAnother = false } = {}) => {
      setApiError('');
      const nextVariation = isAnother ? progress.apologyVariation + 1 : 0;

      if (isAnother) {
        setIsRegenerating(true);
      } else {
        updateProgress({ stage: 'generating' });
      }

      const startedAt = Date.now();
      try {
        const res = await fetch('/api/apology', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nickname: prefs.nickname,
            mood: progress.mood || 'sad',
            reason: progress.reason || '',
            customReason: progress.customReason || '',
            betterOption: progress.betterOption || '',
            additionalMessage: progress.additionalMessage || '',
            variation: nextVariation,
            previousMessage: isAnother ? progress.apology : '',
          }),
        });

        const contentType = res.headers.get('content-type') || '';
        if (!res.ok) {
          throw new Error('Could not reach the apology messenger. Please try again.');
        }
        if (!contentType.includes('application/json')) {
          throw new Error('The apology service returned an unexpected response.');
        }

        const data = await res.json();
        if (!data || typeof data.apology !== 'string' || !data.apology.trim()) {
          throw new Error('The apology letter came back empty. Please try again.');
        }
        const elapsed = Date.now() - startedAt;
        // Keep a cozy minimum pause so the writing animation feels magical
        const minWait = isAnother ? 450 : 1750;
        if (elapsed < minWait) {
          await new Promise((r) => window.setTimeout(r, minWait - elapsed));
        }

        const apologyText = data.apology || '';
        const apologyLines =
          Array.isArray(data.lines) && data.lines.length > 0
            ? data.lines
            : apologyText
                .split(/\n+/)
                .map((l) => l.trim())
                .filter(Boolean);

        setProgress((prev) => ({
          ...prev,
          stage: 'reveal',
          apology: apologyText,
          apologyLines,
          apologySource: data.source || 'personalized-fallback',
          apologyModel: data.model || '',
          apologyNotice: data.notice || '',
          apologyVariation: nextVariation,
          replySubmitted: isAnother ? false : prev.replySubmitted,
        }));
        setReplayKey((k) => k + 1);
      } catch (err) {
        setApiError(err.message || 'Something gentle got interrupted. Please try again.');
        if (!isAnother) {
          updateProgress({ stage: 'questions', questionStep: 2 });
        }
      } finally {
        setIsRegenerating(false);
      }
    },
    [prefs.nickname, progress]
  );

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!progress.replyText.trim()) return;
    playChime();
    updateProgress({ replySubmitted: true });
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AmbientBackground
        intensity={progress.stage === 'reveal' || progress.stage === 'final' ? 'high' : 'normal'}
      />
      <CursorEffects />

      <TopBar
        stage={progress.stage}
        prefs={prefs}
        onToggleTheme={handleToggleTheme}
        onToggleMusic={handleToggleMusic}
        onToggleSfx={handleToggleSfx}
        onOpenNickname={() => setNicknameModalOpen(true)}
        onRestart={handleRestart}
        onJumpToStage={(target) => {
          playSoftClick();
          updateProgress({ stage: target });
        }}
        maxReachedIndex={maxReachedIndex}
      />

      {/* Pet reaction toast */}
      <AnimatePresence>
        {petToast && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.92 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-40 glass-pill rounded-full px-4 py-2 text-xs sm:text-sm font-bold shadow-lg pointer-events-none"
          >
            {petToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main storybook viewport */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {/* ==================== 1. WELCOME SCREEN ==================== */}
          {progress.stage === 'welcome' && (
            <motion.section
              key="stage-welcome"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl mx-auto flex flex-col items-center text-center"
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="glass-pill rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.16em] uppercase text-[var(--accent-rose)] mb-4"
              >
                A Little Surprise For You ✨
              </motion.span>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.18, type: 'spring', stiffness: 180, damping: 18 }}
                className="my-1"
              >
                <TeddyBear
                  mood={welcomeWaving ? 'waving' : 'glowing_heart'}
                  size={255}
                  showGlow
                  onClick={showPetReaction}
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 }}
                className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.06] text-gradient-love mt-2"
              >
                Hey {prefs.nickname}! 🥺❤️
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38 }}
                className="text-lg sm:text-xl font-semibold text-[var(--text-secondary)] mt-4 max-w-lg"
              >
                Someone sent a little teddy bear to make you smile...
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-script text-2xl sm:text-3xl text-[var(--accent-lavender)] mt-2"
              >
                Sometimes a little teddy bear says what the heart struggles to express.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.56 }}
                className="mt-8 flex flex-col items-center gap-3"
              >
                <button
                  type="button"
                  onClick={handleStartJourney}
                  className="btn-romantic px-8 py-4 text-base sm:text-lg shadow-xl"
                >
                  Meet Your Apology Teddy 🧸
                </button>
                <button
                  type="button"
                  onClick={() => setNicknameModalOpen(true)}
                  className="text-xs font-bold text-[var(--text-muted)] hover:text-[var(--accent-rose)] transition cursor-pointer"
                >
                  Not &ldquo;{prefs.nickname}&rdquo;? Change nickname
                </button>
              </motion.div>
            </motion.section>
          )}

          {/* ==================== 2. MEET YOUR TEDDY BEAR ==================== */}
          {progress.stage === 'meet' && (
            <motion.section
              key="stage-meet"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl mx-auto flex flex-col items-center text-center"
            >
              {/* Animated speech bubble */}
              <motion.div
                key={`dialogue-${meetStep}`}
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.38 }}
                className="speech-bubble rounded-[1.8rem] px-7 py-5 sm:px-9 sm:py-6 max-w-lg w-full mb-6"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-rose)] mb-2">
                  Apology Teddy says
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug min-h-[2.6em] flex items-center justify-center">
                  <TypewriterText text={MEET_DIALOGUES[meetStep]} speed={24} />
                </p>

                {/* Cute dialogue stepper dots */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  {MEET_DIALOGUES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        playSoftClick();
                        setMeetStep(i);
                      }}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === meetStep
                          ? 'w-7 bg-[var(--accent-pink)]'
                          : 'w-2 bg-pink-300/60 dark:bg-white/20'
                      }`}
                      aria-label={`Dialogue line ${i + 1}`}
                    />
                  ))}
                </div>
              </motion.div>

              <TeddyBear
                mood={meetStep === 0 ? 'waving' : meetStep === 1 ? 'happy' : 'holding_heart'}
                size={250}
                showGlow={meetStep === 2}
                onClick={showPetReaction}
              />

              <p className="text-xs font-semibold text-[var(--text-muted)] mt-1 mb-6">
                Tap Teddy anytime to give a little boop 🧸
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {meetStep < MEET_DIALOGUES.length - 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        playPop();
                        setMeetStep((s) => s + 1);
                      }}
                      className="btn-romantic px-7 py-3.5 text-base"
                    >
                      Keep Listening 💗
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playPop();
                        updateProgress({ stage: 'mood' });
                      }}
                      className="btn-soft px-5 py-3 text-sm"
                    >
                      Okay, Tell Me More 💗
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      playChime();
                      updateProgress({ stage: 'mood' });
                    }}
                    className="btn-romantic px-8 py-4 text-base sm:text-lg"
                  >
                    Okay, Tell Me More 💗
                  </button>
                )}
              </div>
            </motion.section>
          )}

          {/* ==================== 3. MOOD DETECTION ==================== */}
          {progress.stage === 'mood' && (
            <motion.section
              key="stage-mood"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-4xl mx-auto flex flex-col items-center text-center"
            >
              <TeddyBear
                mood={selectedMoodObj ? selectedMoodObj.teddyMood : 'gentle'}
                size={195}
                showGlow={selectedMoodObj?.id === 'ready_to_talk'}
                onClick={showPetReaction}
              />

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)] mt-1 mb-2">
                First, tell me how you&apos;re feeling right now...
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-7 max-w-lg">
                There&apos;s no wrong answer here, {prefs.nickname}. Pick the mood that fits this moment best.
              </p>

              {/* 5 Interactive Mood Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 w-full">
                {MOODS.map((m, idx) => {
                  const selected = progress.mood === m.id;
                  return (
                    <motion.button
                      key={m.id}
                      type="button"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06 }}
                      whileHover={{ y: -5, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        playMoodSelect(m.id);
                        updateProgress({ mood: m.id });
                      }}
                      className={`glass-card relative rounded-[1.6rem] p-4 sm:p-5 flex flex-col items-center justify-center gap-2 cursor-pointer overflow-hidden transition-all ${
                        idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                      } ${
                        selected
                          ? 'ring-2 ring-pink-400 shadow-[0_14px_34px_rgba(239,79,145,0.3)] scale-[1.03]'
                          : 'hover:border-pink-300'
                      }`}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${m.accent} opacity-75 pointer-events-none`}
                      />
                      <motion.span
                        className="relative z-10 text-4xl sm:text-5xl"
                        animate={selected ? { scale: [1, 1.24, 1], rotate: [0, -8, 8, 0] } : undefined}
                        transition={{ duration: 0.55 }}
                      >
                        {m.emoji}
                      </motion.span>
                      <span className="relative z-10 text-sm sm:text-[15px] font-extrabold text-[var(--text-primary)]">
                        {m.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Personalized Teddy response card */}
              <AnimatePresence mode="wait">
                {selectedMoodObj && (
                  <motion.div
                    key={selectedMoodObj.id}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="glass-card rounded-3xl px-6 py-5 mt-6 max-w-xl w-full"
                  >
                    <p className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      &ldquo;{selectedMoodObj.response}&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1.5">
                      {selectedMoodObj.hint}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    updateProgress({ stage: 'meet' });
                  }}
                  className="btn-soft px-5 py-3 text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  type="button"
                  disabled={!selectedMoodObj}
                  onClick={() => {
                    playPop();
                    updateProgress({ stage: 'questions', questionStep: 0 });
                  }}
                  className="btn-romantic px-7 py-3 text-sm sm:text-base"
                >
                  Continue Gently
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.section>
          )}

          {/* ==================== 4. UNDERSTAND WHAT HAPPENED ==================== */}
          {progress.stage === 'questions' && (
            <div className="w-full">
              {apiError && (
                <div className="max-w-xl mx-auto mb-4 rounded-2xl px-4 py-3 text-sm font-semibold text-rose-800 dark:text-rose-200 bg-rose-100/80 dark:bg-rose-900/35 border border-rose-300/70 text-center">
                  {apiError}
                </div>
              )}
              <QuestionStage
                questionStep={progress.questionStep}
                reason={progress.reason}
                customReason={progress.customReason}
                betterOption={progress.betterOption}
                additionalMessage={progress.additionalMessage}
                nickname={prefs.nickname}
                onSelectReason={(val) => updateProgress({ reason: val })}
                onChangeCustomReason={(val) => updateProgress({ customReason: val })}
                onSelectBetter={(val) => updateProgress({ betterOption: val })}
                onChangeMessage={(val) => updateProgress({ additionalMessage: val })}
                onPrevStep={() => {
                  if (progress.questionStep === 0) {
                    updateProgress({ stage: 'mood' });
                  } else {
                    updateProgress({ questionStep: progress.questionStep - 1 });
                  }
                }}
                onNextStep={() => {
                  updateProgress({ questionStep: Math.min(2, progress.questionStep + 1) });
                }}
                onSkipStep={() => {
                  if (progress.questionStep === 0) {
                    updateProgress({ reason: '', customReason: '', questionStep: 1 });
                  } else if (progress.questionStep === 1) {
                    updateProgress({ betterOption: '', questionStep: 2 });
                  } else {
                    updateProgress({ additionalMessage: '' });
                    requestApology({ isAnother: false });
                  }
                }}
                onFinish={() => requestApology({ isAnother: false })}
              />
            </div>
          )}

          {/* ==================== 5. AI APOLOGY GENERATOR (Loading) ==================== */}
          {progress.stage === 'generating' && (
            <motion.section
              key="stage-generating"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl mx-auto flex flex-col items-center text-center py-8"
            >
              <TeddyBear mood="writing" size={230} showGlow interactive={false} />
              <div className="glass-card rounded-[2rem] px-8 py-6 mt-3 w-full">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-rose)] mb-2">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  Writing something sincere
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                  Crafting a letter for {prefs.nickname}...
                </h2>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={loadingLineIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="text-sm sm:text-base text-[var(--text-secondary)] mt-2"
                  >
                    {LOADING_WHISPERS[loadingLineIdx]}
                  </motion.p>
                </AnimatePresence>

                <div className="mt-5 h-1.5 w-48 mx-auto rounded-full overflow-hidden bg-pink-200/60 dark:bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-500 to-purple-500"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            </motion.section>
          )}

          {/* ==================== 6. THE MAGICAL APOLOGY REVEAL ==================== */}
          {progress.stage === 'reveal' && (
            <motion.section
              key="stage-reveal"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-3xl mx-auto flex flex-col items-center text-center pb-6"
            >
              {/* Teddy holding a glowing heart */}
              <div className="-mb-4 relative z-10">
                <TeddyBear
                  mood="glowing_heart"
                  size={176}
                  showGlow
                  onClick={showPetReaction}
                />
              </div>

              <RomanticEnvelope
                lines={
                  progress.apologyLines?.length
                    ? progress.apologyLines
                    : progress.apology
                        .split(/\n+/)
                        .map((s) => s.trim())
                        .filter(Boolean)
                }
                nickname={prefs.nickname}
                source={progress.apologySource}
                replayKey={replayKey}
              />

              {/* Action buttons requested */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    setReplayKey((k) => k + 1);
                  }}
                  className="btn-soft px-5 py-3 text-sm"
                >
                  <MailOpen className="w-4 h-4 text-[var(--accent-rose)]" />
                  Read Again 💌
                </button>

                <button
                  type="button"
                  disabled={isRegenerating}
                  onClick={() => {
                    playPop();
                    requestApology({ isAnother: true });
                  }}
                  className="btn-soft px-5 py-3 text-sm"
                >
                  <RefreshCw
                    className={`w-4 h-4 text-[var(--accent-lavender)] ${
                      isRegenerating ? 'animate-spin' : ''
                    }`}
                  />
                  {isRegenerating ? 'Writing...' : 'Send Me Another Message 🥺'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    setShowReplyBox((v) => !v);
                  }}
                  className="btn-romantic px-6 py-3 text-sm"
                >
                  <MessageCircleHeart className="w-4 h-4" />
                  I Want to Say Something ❤️
                </button>
              </div>

              {/* Expandable Reply Area */}
              <AnimatePresence>
                {showReplyBox && (
                  <motion.form
                    onSubmit={handleReplySubmit}
                    initial={{ opacity: 0, height: 0, y: 12 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="w-full max-w-xl overflow-hidden mt-5"
                  >
                    <div className="glass-card rounded-3xl p-5 sm:p-6 text-left">
                      <label
                        htmlFor="reply-textarea"
                        className="block font-display text-2xl font-bold text-[var(--text-primary)] mb-1"
                      >
                        Teddy is listening, {prefs.nickname} 💗
                      </label>
                      <p className="text-xs text-[var(--text-muted)] mb-3">
                        Write whatever is on your heart right now. It stays safely in your browser.
                      </p>
                      <textarea
                        id="reply-textarea"
                        rows={4}
                        maxLength={600}
                        value={progress.replyText}
                        onChange={(e) =>
                          updateProgress({
                            replyText: e.target.value,
                            replySubmitted: false,
                          })
                        }
                        placeholder="Say anything you want me to know..."
                        className="w-full rounded-2xl p-4 text-sm sm:text-[15px] bg-white/75 dark:bg-black/25 border border-[var(--surface-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-pink-400 resize-none"
                      />
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        {progress.replySubmitted ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                            <CheckCircle2 className="w-4 h-4" />
                            Saved with love — thank you for sharing.
                          </span>
                        ) : (
                          <span className="text-xs text-[var(--text-muted)]">
                            {progress.replyText.length}/600
                          </span>
                        )}
                        <button
                          type="submit"
                          disabled={!progress.replyText.trim()}
                          className="btn-romantic px-5 py-2 text-sm"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Save My Words
                        </button>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Soft transition to final screen */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    playChime();
                    updateProgress({ stage: 'final' });
                  }}
                  className="btn-romantic px-8 py-3.5 text-base"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  What Would You Like Right Now? 💗
                </button>
              </div>
            </motion.section>
          )}

          {/* ==================== 7. FINAL SCREEN – HER CHOICE ==================== */}
          {progress.stage === 'final' && (
            <FinalStage
              nickname={prefs.nickname}
              selectedMoodObj={selectedMoodObj}
              replyText={progress.replyText}
              finalChoice={progress.finalChoice}
              onSelectChoice={(choiceId) => updateProgress({ finalChoice: choiceId })}
              onBackToLetter={() => updateProgress({ stage: 'reveal' })}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Whisper-quiet romantic footer */}
      <footer className="relative z-10 w-full text-center px-4 pb-5 pt-2">
        <p className="text-xs font-semibold text-[var(--text-muted)]">
          Sometimes a little teddy bear says what the heart struggles to express. 🧸💗
        </p>
      </footer>

      <NicknameModal
        open={nicknameModalOpen}
        currentNickname={prefs.nickname}
        onSave={handleSaveNickname}
        onClose={() => setNicknameModalOpen(false)}
      />
    </div>
  );
}
