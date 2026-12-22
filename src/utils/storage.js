const PREFS_KEY = 'im_sorry_my_love_prefs_v1';
const PROGRESS_KEY = 'im_sorry_my_love_progress_v1';

export const DEFAULT_PREFS = {
  theme: 'light',
  musicEnabled: false,
  sfxEnabled: true,
  nickname: 'Princess',
};

export const DEFAULT_PROGRESS = {
  stage: 'welcome', // welcome | meet | mood | questions | generating | reveal | final
  questionStep: 0,
  mood: null,
  reason: null,
  customReason: '',
  betterOption: null,
  additionalMessage: '',
  apology: '',
  apologyLines: [],
  apologySource: null,
  apologyModel: null,
  apologyNotice: '',
  apologyVariation: 0,
  replyText: '',
  replySubmitted: false,
  finalChoice: null,
};

export function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota / privacy errors
  }
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    // Avoid restoring straight into transient loading stage
    if (parsed.stage === 'generating') {
      parsed.stage = parsed.apology ? 'reveal' : 'questions';
    }
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota / privacy errors
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // Ignore errors
  }
}
