import React from 'react';
import {
  Moon,
  Sun,
  Music,
  Volume2,
  VolumeX,
  RotateCcw,
  Heart,
  Pencil,
} from 'lucide-react';
import { STAGE_ORDER, STAGE_LABELS } from '../data/storyData';

export default function TopBar({
  stage,
  prefs,
  onToggleTheme,
  onToggleMusic,
  onToggleSfx,
  onOpenNickname,
  onRestart,
  onJumpToStage,
  maxReachedIndex = 0,
}) {
  const activeStageKey = stage === 'generating' ? 'questions' : stage;
  const currentIdx = STAGE_ORDER.indexOf(activeStageKey);

  return (
    <header className="relative z-30 w-full max-w-5xl mx-auto px-4 pt-4 sm:pt-5 flex flex-wrap items-center justify-between gap-3">
      {/* Brand mark */}
      <button
        type="button"
        onClick={() => onJumpToStage('welcome')}
        className="glass-pill rounded-full px-3.5 py-2 flex items-center gap-2 text-left cursor-pointer"
        title="Back to Welcome"
      >
        <span className="text-xl leading-none" role="img" aria-hidden="true">
          🧸
        </span>
        <div className="leading-tight">
          <p className="text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
            I&apos;m Sorry, My Love
          </p>
          <p className="hidden sm:block text-[10.5px] font-semibold text-[var(--text-muted)]">
            For {prefs.nickname}
          </p>
        </div>
      </button>

      {/* Cute heart progress dots (desktop) */}
      <nav
        aria-label="Story progress"
        className="hidden md:flex glass-pill rounded-full px-3 py-1.5 items-center gap-1.5"
      >
        {STAGE_ORDER.map((key, idx) => {
          const isCurrent = idx === currentIdx;
          const isPast = idx < currentIdx;
          const canClick = idx <= maxReachedIndex;
          return (
            <button
              key={key}
              type="button"
              disabled={!canClick}
              onClick={() => canClick && onJumpToStage(key)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all ${
                isCurrent
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm'
                  : isPast
                  ? 'text-[var(--accent-rose)] hover:bg-pink-200/40 dark:hover:bg-pink-500/20 cursor-pointer'
                  : 'text-[var(--text-muted)] opacity-60 cursor-default'
              }`}
              title={STAGE_LABELS[key]}
            >
              {isCurrent || isPast ? (
                <Heart className="w-2.5 h-2.5 fill-current" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
              )}
              <span>{STAGE_LABELS[key]}</span>
            </button>
          );
        })}
      </nav>

      {/* Action controls */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onOpenNickname}
          className="glass-pill rounded-full px-3 py-2 flex items-center gap-1.5 text-xs font-bold cursor-pointer"
          title="Personalize nickname"
          aria-label="Personalize nickname"
        >
          <Pencil className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span className="hidden sm:inline">{prefs.nickname}</span>
        </button>

        <button
          type="button"
          onClick={onToggleMusic}
          className={`glass-pill rounded-full p-2.5 cursor-pointer relative ${
            prefs.musicEnabled ? 'ring-2 ring-pink-400/60' : ''
          }`}
          title={prefs.musicEnabled ? 'Pause soft music' : 'Play soft music box'}
          aria-label={prefs.musicEnabled ? 'Pause background music' : 'Play background music'}
          aria-pressed={prefs.musicEnabled}
        >
          <Music
            className={`w-4 h-4 ${
              prefs.musicEnabled ? 'text-[var(--accent-rose)] animate-pulse' : ''
            }`}
          />
        </button>

        <button
          type="button"
          onClick={onToggleSfx}
          className="glass-pill rounded-full p-2.5 cursor-pointer"
          title={prefs.sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          aria-label={prefs.sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          aria-pressed={prefs.sfxEnabled}
        >
          {prefs.sfxEnabled ? (
            <Volume2 className="w-4 h-4 text-[var(--accent-lavender)]" />
          ) : (
            <VolumeX className="w-4 h-4 opacity-60" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="glass-pill rounded-full p-2.5 cursor-pointer"
          title={prefs.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={prefs.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {prefs.theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-300" />
          ) : (
            <Moon className="w-4 h-4 text-purple-600" />
          )}
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="glass-pill rounded-full p-2.5 cursor-pointer"
          title="Restart experience"
          aria-label="Restart experience"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
