import fs from 'node:fs';
import path from 'node:path';

// Load .env cleanly without exposing anything to frontend bundles
let envLoaded = false;
export function loadEnvIfPresent() {
  if (envLoaded) return;
  envLoaded = true;
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let value = trimmed.slice(eqIdx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (key && !(key in process.env)) {
        process.env[key] = value;
      }
    }
  } catch {
    // Ignore unreadable .env
  }
}

const SYSTEM_PROMPT = `You are a warm, emotionally intelligent romantic apology assistant.

Your job is to help someone express genuine regret and affection.

Generate a heartfelt apology that:

Acknowledges her emotions.
Takes responsibility without making excuses.
Never blames her.
Never minimizes her feelings.
Avoids emotional manipulation.
Does not demand forgiveness.
Uses a sweet, natural, romantic tone.
Suggests a realistic action to make things better.

Keep the apology personalized, sincere and meaningful.

Do not make promises that cannot realistically be kept.

Format the apology as 4 to 6 short, poetic, natural paragraphs (each separated by a blank line) so it reads beautifully line by line inside a romantic letter. Do not add markdown headings, quotes around the entire response, or meta commentary. Sign off gently (for example: "Always yours, with love" or "Thinking of you gently").`;

const MOOD_LABELS = {
  angry: 'Angry',
  sad: 'Sad',
  disappointed: 'Disappointed',
  confused: 'Confused',
  ready_to_talk: 'Ready to Talk',
};

const MOOD_OPENINGS = {
  angry: [
    'I know you are upset with me right now, and I want you to know I completely understand why.',
    'You have every right to feel angry, and I am not here to rush you out of it or defend myself.',
    'I can feel how frustrated I made you, and I want to sit with that honestly instead of brushing past it.',
  ],
  sad: [
    'My heart hurts knowing I am the reason you feel sad right now.',
    'I hate that I made your day heavier instead of softer.',
    'Seeing you hurt makes me pause and wish I had shown up for you with so much more care.',
  ],
  disappointed: [
    'I know I let you down, and disappointment from someone you care about stings deeply.',
    'I heard your disappointment, and I take it seriously because your trust means so much to me.',
    'You deserved better from me, and I am truly sorry that I fell short of what you needed.',
  ],
  confused: [
    'I know things feel unclear right now, and I am sorry for leaving you sitting with that confusion.',
    'It is never fair to leave you guessing about where my heart is, and I regret creating that distance.',
    'I want to be gentle and clear with you, because you deserve honesty instead of mixed signals.',
  ],
  ready_to_talk: [
    'Thank you for being willing to hear me out—I do not take that grace for granted.',
    'It means a lot that you are open to a conversation, and I want to meet that openness with honesty.',
    'I really appreciate you giving us a quiet moment to understand each other again.',
  ],
};

const REASON_ACKNOWLEDGMENTS = {
  "I didn't give you enough time.": [
    'I did not give you enough of my time and presence, and that must have felt lonely. You deserve to feel prioritized, not squeezed into the leftovers of my day.',
    'I got caught up and neglected the time we should have shared. That is completely on me, and you deserve undivided attention when you need it.',
  ],
  'I said something hurtful.': [
    'What I said was careless and hurtful. Even for a moment, my words should never make you feel small or unheard, and I take full responsibility for them.',
    'I spoke without thinking about how my words would land on your heart. There is no excuse for that, and I am genuinely sorry for the pain I caused.',
  ],
  'I forgot something important.': [
    'I forgot something that mattered to you, and that understandably feels like I wasn’t paying attention. You and the moments that matter to you deserve to be remembered.',
    'Letting something important slip my mind was careless on my part. I know it is not just about the detail itself—it is about feeling remembered and valued.',
  ],
  'I misunderstood you.': [
    'I misunderstood where you were coming from instead of slowing down and truly listening. You deserve someone who seeks to understand your heart before reacting.',
    'I missed what you were really trying to tell me, and I know how exhausting it feels to explain yourself and still feel unheard. I am sorry for not listening better.',
  ],
  'Something else.': [
    'Whatever the moment looked like from my side, what matters is that my actions hurt you, and I own my part in that completely.',
    'I take responsibility for my part in what happened between us. I never want to be the reason your heart feels heavy.',
  ],
};

const BETTER_ACTIONS = {
  'A heartfelt apology.': [
    'I do not want this to just be pretty words on a screen—I want my tone, my patience, and the way I treat you tomorrow to reflect how sorry I am.',
    'So here is my honest apology, with zero excuses and zero pressure. I care about you deeply, and I am listening.',
  ],
  'More attention and time.': [
    'Starting today, I want to set aside real, distraction-free time for you—phone down, fully present, listening closely to whatever you want to share.',
    'I would love to carve out unhurried time just for us soon, where you have my full attention and we can simply enjoy being close again.',
  ],
  'A little surprise.': [
    'I would love to plan a small, thoughtful surprise for you—nothing grand or performative, just something warm that reminds you I pay attention to what makes you smile.',
    'Once you are ready, let me bring a little warmth back into your day with a sweet surprise made just with you in mind.',
  ],
  'An honest conversation.': [
    'Whenever you feel ready, I would really like to sit down for a calm, honest talk where I listen more than I speak and understand things from your side.',
    'No rushing and no defending—just an open conversation where your feelings lead the way and we figure things out gently together.',
  ],
  'Some personal space.': [
    'I respect your need for breathing room completely. Take all the quiet time you need, with zero pressure from me—I will be right here when you feel ready.',
    'I want to honor the space you asked for. Your peace matters more than my impatience, so I am giving you room to feel everything at your own pace.',
  ],
};

const CLOSINGS = [
  'You never have to rush to forgive me. Whenever you are ready—whether that is soon or later—I care about you gently and truly.',
  'There is no clock on your feelings and no expectation attached to this letter. I just wanted you to know you are deeply loved and deeply heard.',
  'Even on our imperfect days, you matter so much to me. Take your breath, sweetheart—my heart is right here beside yours.',
];

const SIGN_OFFS = [
  'With all my sincerity and warmth, always yours',
  'Sending this quietly from my heart to yours',
  'Holding space for you, with love',
];

function sanitizeText(value, maxLen = 400) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function splitIntoLines(text) {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function pickBySeed(arr, seed) {
  return arr[Math.abs(seed) % arr.length];
}

function generateFallbackApology(payload) {
  const {
    nickname,
    mood,
    reason,
    customReason,
    betterOption,
    additionalMessage,
    variation,
  } = payload;

  const seed = Number.isFinite(variation) ? variation : 0;
  const salutation = `My dearest ${nickname},`;

  const opening = pickBySeed(
    MOOD_OPENINGS[mood] || MOOD_OPENINGS.sad,
    seed
  );

  const reasonKey =
    reason && REASON_ACKNOWLEDGMENTS[reason] ? reason : 'Something else.';
  let ack = pickBySeed(REASON_ACKNOWLEDGMENTS[reasonKey], seed + 1);

  if (customReason) {
    ack = `I heard what hurt you—"${customReason}"—and I take full responsibility for my part in it. You should never be left carrying that feeling on your own.`;
  }

  let personalLine = '';
  if (additionalMessage) {
    const trimmed =
      additionalMessage.length > 160
        ? `${additionalMessage.slice(0, 157)}...`
        : additionalMessage;
    const reflectiveIntros = [
      `Thank you for trusting me with what you wrote: "${trimmed}" I read every word slowly, and I am not brushing a single piece of it aside.`,
      `Reading "${trimmed}" stopped me in my tracks. Thank you for being honest with me—it helps me understand your heart so much better.`,
    ];
    personalLine = pickBySeed(reflectiveIntros, seed + 2);
  }

  const action =
    betterOption && BETTER_ACTIONS[betterOption]
      ? pickBySeed(BETTER_ACTIONS[betterOption], seed + 3)
      : 'Going forward, I want to slow down, listen with a softer heart, and show up for you with steady care—one honest moment at a time.';

  const closing = pickBySeed(CLOSINGS, seed + 4);
  const signOff = pickBySeed(SIGN_OFFS, seed + 5);

  const paragraphs = [
    salutation,
    opening,
    ack,
    personalLine,
    action,
    closing,
    `${signOff} ❤️`,
  ].filter(Boolean);

  return paragraphs.join('\n\n');
}

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function readJsonBody(req, maxBytes = 16 * 1024) {
  // Vercel Node.js serverless functions may pre-parse req.body before calling the handler
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      const trimmed = req.body.trim();
      if (Buffer.byteLength(trimmed, 'utf8') > maxBytes) {
        return Promise.reject(new Error('PAYLOAD_TOO_LARGE'));
      }
      if (!trimmed) return Promise.resolve({});
      try {
        return Promise.resolve(JSON.parse(trimmed));
      } catch {
        return Promise.reject(new Error('INVALID_JSON'));
      }
    }
    if (Buffer.isBuffer(req.body)) {
      if (req.body.length > maxBytes) {
        return Promise.reject(new Error('PAYLOAD_TOO_LARGE'));
      }
      const text = req.body.toString('utf8').trim();
      if (!text) return Promise.resolve({});
      try {
        return Promise.resolve(JSON.parse(text));
      } catch {
        return Promise.reject(new Error('INVALID_JSON'));
      }
    }
    if (typeof req.body === 'object') {
      return Promise.resolve(req.body);
    }
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

export function handleHealthRequest(_req, res) {
  loadEnvIfPresent();
  const hasApiKey = Boolean(process.env.OPENAI_API_KEY?.trim());
  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';
  sendJson(res, 200, {
    ok: true,
    aiConfigured: hasApiKey,
    provider: hasApiKey ? 'openai' : 'personalized-fallback',
    model: hasApiKey ? model : 'local-heartfelt-engine',
  });
}

export async function handleApologyRequest(req, res) {
  loadEnvIfPresent();

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err.message === 'PAYLOAD_TOO_LARGE') {
      return sendJson(res, 413, { error: 'Request payload is too large.' });
    }
    return sendJson(res, 400, { error: 'Invalid JSON request body.' });
  }

  const nickname = sanitizeText(body.nickname, 40) || 'Princess';
  const mood = sanitizeText(body.mood, 30) || 'sad';
  const reason = sanitizeText(body.reason, 120);
  const customReason = sanitizeText(body.customReason, 280);
  const betterOption = sanitizeText(body.betterOption, 120);
  const additionalMessage = sanitizeText(body.additionalMessage, 600);
  const variation = Number.isFinite(Number(body.variation))
    ? Math.floor(Number(body.variation))
    : 0;
  const previousMessage = sanitizeText(body.previousMessage, 800);

  const payload = {
    nickname,
    mood,
    reason,
    customReason,
    betterOption,
    additionalMessage,
    variation,
  };

  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const baseUrl = (
    process.env.OPENAI_BASE_URL?.trim() || 'https://api.openai.com/v1'
  ).replace(/\/+$/, '');
  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

  if (!apiKey) {
    const apology = generateFallbackApology(payload);
    return sendJson(res, 200, {
      apology,
      lines: splitIntoLines(apology),
      source: 'personalized-fallback',
      model: 'local-heartfelt-engine',
      notice:
        'Using the built-in heartfelt apology engine. Add OPENAI_API_KEY to .env to enable live OpenAI generation.',
    });
  }

  const userDetails = [
    `Her preferred nickname: ${nickname}`,
    `Her current mood: ${MOOD_LABELS[mood] || mood}`,
    reason
      ? `What made her upset: ${reason}${customReason ? ` (${customReason})` : ''}`
      : 'What made her upset: (She chose to skip this question.)',
    betterOption
      ? `What would make her feel better: ${betterOption}`
      : 'What would make her feel better: (She chose to skip this question.)',
    additionalMessage
      ? `Additional note she shared: "${additionalMessage}"`
      : 'Additional note she shared: (None)',
    variation > 0
      ? `Please write a fresh, meaningfully different variation (#${variation + 1}) with new phrasing and rhythm.`
      : '',
    previousMessage
      ? `Avoid repeating the exact phrasing from this earlier message: "${previousMessage.slice(0, 350)}"`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 18000);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: variation > 0 ? 0.92 : 0.82,
        max_tokens: 450,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userDetails },
        ],
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`OpenAI API returned ${response.status}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content?.trim();
    if (!content) {
      throw new Error('Empty response from OpenAI API');
    }

    return sendJson(res, 200, {
      apology: content,
      lines: splitIntoLines(content),
      source: 'openai',
      model,
    });
  } catch (err) {
    const apology = generateFallbackApology(payload);
    return sendJson(res, 200, {
      apology,
      lines: splitIntoLines(apology),
      source: 'personalized-fallback',
      model: 'local-heartfelt-engine',
      notice: `OpenAI API could not be reached (${err.message}); delivered a personalized backup apology instead.`,
    });
  }
}
