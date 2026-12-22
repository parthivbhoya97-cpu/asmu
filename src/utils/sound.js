// Web Audio synthesizer for gentle romantic music-box lullaby & cute UI SFX
// Runs 100% locally with zero external audio files or broken links.

let audioCtx = null;
let musicTimer = null;
let masterMusicGain = null;
let sfxEnabled = true;
let musicPlaying = false;
let stepIndex = 0;

// Dreamy F-major / D-minor music-box lullaby notes (Hz)
const MELODY_SEQUENCE = [
  523.25, 659.25, 783.99, 659.25, 698.46, 523.25, 440.0, 0,
  587.33, 698.46, 880.0, 698.46, 659.25, 587.33, 523.25, 0,
  440.0, 523.25, 659.25, 523.25, 587.33, 440.0, 392.0, 0,
  523.25, 587.33, 659.25, 783.99, 698.46, 587.33, 523.25, 0,
];

const BASS_NOTES = {
  0: 174.61, // F3
  8: 146.83, // D3
  16: 220.0, // A3
  24: 196.0, // G3
};

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, { duration = 0.28, volume = 0.08, type = 'sine', delay = 0, target = null } = {}) {
  const ctx = getContext();
  if (!ctx || !freq) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(target || ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function startMusic() {
  const ctx = getContext();
  if (!ctx) return false;
  if (musicPlaying) return true;

  if (!masterMusicGain) {
    masterMusicGain = ctx.createGain();
    masterMusicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterMusicGain.connect(ctx.destination);
  }

  masterMusicGain.gain.cancelScheduledValues(ctx.currentTime);
  masterMusicGain.gain.setTargetAtTime(0.55, ctx.currentTime, 0.35);

  musicPlaying = true;
  const tick = () => {
    if (!musicPlaying || !audioCtx) return;
    const note = MELODY_SEQUENCE[stepIndex % MELODY_SEQUENCE.length];
    const bass = BASS_NOTES[stepIndex % MELODY_SEQUENCE.length];

    if (note) {
      // Soft music-box chime + gentle harmonic overtone
      playTone(note, {
        duration: 1.15,
        volume: 0.065,
        type: 'sine',
        target: masterMusicGain,
      });
      playTone(note * 2, {
        duration: 0.55,
        volume: 0.014,
        type: 'triangle',
        target: masterMusicGain,
      });
    }

    if (bass) {
      playTone(bass, {
        duration: 2.2,
        volume: 0.045,
        type: 'sine',
        target: masterMusicGain,
      });
    }

    stepIndex = (stepIndex + 1) % MELODY_SEQUENCE.length;
  };

  tick();
  musicTimer = window.setInterval(tick, 540);
  return true;
}

export function stopMusic() {
  musicPlaying = false;
  if (musicTimer) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
  if (audioCtx && masterMusicGain) {
    masterMusicGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterMusicGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
  }
}

export function playPop() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.085, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.14);
}

export function playSoftClick() {
  if (!sfxEnabled) return;
  playTone(620, { duration: 0.08, volume: 0.04, type: 'triangle' });
}

export function playChime() {
  if (!sfxEnabled) return;
  playTone(587.33, { duration: 0.35, volume: 0.055, delay: 0 });
  playTone(783.99, { duration: 0.42, volume: 0.055, delay: 0.09 });
  playTone(1046.5, { duration: 0.55, volume: 0.05, delay: 0.18 });
}

export function playWave() {
  if (!sfxEnabled) return;
  playTone(523.25, { duration: 0.22, volume: 0.05, delay: 0 });
  playTone(659.25, { duration: 0.24, volume: 0.05, delay: 0.08 });
  playTone(783.99, { duration: 0.3, volume: 0.055, delay: 0.16 });
  playTone(1046.5, { duration: 0.45, volume: 0.045, delay: 0.25 });
}

export function playMoodSelect(mood) {
  if (!sfxEnabled) return;
  const chords = {
    angry: [392.0, 466.16, 523.25],
    sad: [349.23, 440.0, 523.25],
    disappointed: [329.63, 440.0, 493.88],
    confused: [392.0, 493.88, 587.33],
    ready_to_talk: [523.25, 659.25, 783.99],
  };
  const notes = chords[mood] || chords.sad;
  notes.forEach((n, i) => {
    playTone(n, { duration: 0.45, volume: 0.05, delay: i * 0.07 });
  });
}

export function playEnvelopeOpen() {
  if (!sfxEnabled) return;
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
  notes.forEach((n, i) => {
    playTone(n, { duration: 0.65, volume: 0.045, delay: i * 0.075, type: 'sine' });
  });
}

export function playSparkle() {
  if (!sfxEnabled) return;
  playTone(1174.66, { duration: 0.22, volume: 0.03, delay: 0, type: 'sine' });
  playTone(1567.98, { duration: 0.32, volume: 0.025, delay: 0.06, type: 'sine' });
}

export function playHugHeartbeat() {
  if (!sfxEnabled) return;
  // Warm gentle double heartbeat + cuddle chord
  playTone(110, { duration: 0.18, volume: 0.12, delay: 0, type: 'sine' });
  playTone(92.5, { duration: 0.22, volume: 0.1, delay: 0.2, type: 'sine' });
  playTone(523.25, { duration: 0.9, volume: 0.04, delay: 0.15, type: 'sine' });
  playTone(659.25, { duration: 0.95, volume: 0.038, delay: 0.28, type: 'sine' });
  playTone(783.99, { duration: 1.05, volume: 0.036, delay: 0.42, type: 'sine' });
}
