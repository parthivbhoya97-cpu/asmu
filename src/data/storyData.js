export const MEET_DIALOGUES = [
  'Hello beautiful! ❤️',
  "I'm here with a tiny mission.",
  'Someone really cares about you and wants to make things right.',
];

export const MOODS = [
  {
    id: 'angry',
    emoji: '😡',
    label: 'Angry',
    teddyMood: 'angry',
    accent: 'from-rose-400/30 to-orange-300/25',
    border: 'border-rose-300/80 dark:border-rose-400/40',
    response:
      "Okay, I understand. It's completely okay to be upset. I'm here to listen.",
    hint: 'Your anger is valid. I am staying right here and listening.',
  },
  {
    id: 'sad',
    emoji: '🥺',
    label: 'Sad',
    teddyMood: 'sad',
    accent: 'from-sky-300/30 to-pink-300/25',
    border: 'border-sky-300/80 dark:border-sky-400/40',
    response: 'Aww, sending you the biggest virtual hug. 🧸',
    hint: 'I wish I could wipe every tear away right now.',
  },
  {
    id: 'disappointed',
    emoji: '😔',
    label: 'Disappointed',
    teddyMood: 'disappointed',
    accent: 'from-purple-300/30 to-rose-300/25',
    border: 'border-purple-300/80 dark:border-purple-400/40',
    response: "Your feelings deserve to be heard. Let's take a moment.",
    hint: "I know letting you down hurts. I'm not making excuses.",
  },
  {
    id: 'confused',
    emoji: '😶',
    label: 'Confused',
    teddyMood: 'confused',
    accent: 'from-amber-200/35 to-violet-200/30',
    border: 'border-amber-300/80 dark:border-amber-400/40',
    response:
      "It's okay not to have all the words yet. We can untangle things gently, one step at a time.",
    hint: 'No pressure to explain everything—take it slow.',
  },
  {
    id: 'ready_to_talk',
    emoji: '❤️',
    label: 'Ready to Talk',
    teddyMood: 'happy',
    accent: 'from-pink-400/30 to-rose-300/25',
    border: 'border-pink-400/80 dark:border-pink-400/45',
    response:
      "That's lovely! Let's take a little step toward understanding each other.",
    hint: 'Thank you for opening your heart to this little moment.',
  },
];

export const REASON_OPTIONS = [
  {
    text: "I didn't give you enough time.",
    emoji: '🕰️',
    sub: 'When you needed presence and I was distracted',
  },
  {
    text: 'I said something hurtful.',
    emoji: '💔',
    sub: 'Words that landed heavily when they should have been gentle',
  },
  {
    text: 'I forgot something important.',
    emoji: '📅',
    sub: 'Something meaningful to you slipped past me',
  },
  {
    text: 'I misunderstood you.',
    emoji: '💭',
    sub: 'When I reacted instead of really listening',
  },
  {
    text: 'Something else.',
    emoji: '🌷',
    sub: 'Something personal in your own words',
  },
];

export const BETTER_OPTIONS = [
  {
    text: 'A heartfelt apology.',
    emoji: '💌',
    sub: 'Honest ownership with zero excuses',
  },
  {
    text: 'More attention and time.',
    emoji: '☕',
    sub: 'Unhurried, phone-down moments together',
  },
  {
    text: 'A little surprise.',
    emoji: '🎁',
    sub: 'A thoughtful gesture to make you smile',
  },
  {
    text: 'An honest conversation.',
    emoji: '🫶',
    sub: 'Sitting down to truly hear each other',
  },
  {
    text: 'Some personal space.',
    emoji: '🌙',
    sub: 'Quiet breathing room at your own pace',
  },
];

export const NOTE_PROMPTS = [
  'I just wish you knew how much that hurt...',
  'I miss how warm things feel when we talk.',
  'I need to feel truly heard right now.',
];

export const FINAL_CHOICES = [
  {
    id: 'need_time',
    title: 'I Need Some Time',
    emoji: '🥺',
    accent: 'from-violet-400/30 to-pink-300/25',
    response:
      'Of course, sweetheart. Take all the time you need. Your feelings matter.',
    teddyMood: 'gentle',
    note: 'No clock, no pressure—this little bear will be right here whenever you want to visit again.',
  },
  {
    id: 'lets_talk',
    title: "Let's Talk",
    emoji: '❤️',
    accent: 'from-rose-400/30 to-pink-300/30',
    response:
      "That would mean a lot. Let's listen to each other and understand what happened.",
    teddyMood: 'happy',
    note: "Whenever you're ready to send a text or call, my ears and heart are wide open.",
  },
  {
    id: 'virtual_hug',
    title: 'Send Me a Virtual Hug',
    emoji: '🧸',
    accent: 'from-amber-300/35 to-rose-300/30',
    response: "Coming right up! Here's the biggest teddy bear hug ever!",
    teddyMood: 'hugging',
    note: 'Squeeze tight! Soft paws, warm heart, zero rush.',
  },
];

export const PET_REACTIONS = [
  'Heehee, that tickles my ears! 🧸',
  'Sending you an extra squish! 💗',
  'Boop! You found my softest spot. ✨',
  'I promise to deliver every word with care. 💌',
];

export const STAGE_ORDER = [
  'welcome',
  'meet',
  'mood',
  'questions',
  'reveal',
  'final',
];

export const STAGE_LABELS = {
  welcome: 'Surprise',
  meet: 'Teddy',
  mood: 'Mood',
  questions: 'Listen',
  reveal: 'Letter',
  final: 'Choice',
};
