# I'm Sorry, My Love 🧸❤️

> *Sometimes a little teddy bear says what the heart struggles to express.*

An interactive, AI-powered romantic apology mini-game built with React, Tailwind CSS, Framer Motion, Lottie, Lucide React, and a secure Node backend proxy for OpenAI apology generation.

## Features

1. **Welcome Screen – A Little Surprise** 🥺
   Pastel pink & lavender animated aurora gradient, floating hearts, sparkling stars, animated 3D-style teddy bear holding a glowing heart, nickname personalization, and cute entrance animations.
2. **Meet Your Teddy Bear** 🧸
   Blinking eyes, wavy arm greeting, smiling/empathetic/sad/confused/hugging expressions, typewriter dialogue, and interactive boop/pet reactions.
3. **Mood Detection** 💭
   Five interactive mood cards (`Angry`, `Sad`, `Disappointed`, `Confused`, `Ready to Talk`) that change Teddy's expression, animation, and empathetic response.
4. **Understand What Happened** 💌
   Three gentle questions with a **Skip** button on every single question, plus optional custom input.
5. **AI Apology Generator** 🤖❤️
   Secure server-side `/api/apology` endpoint using OpenAI API (`OPENAI_API_KEY` stays strictly in `.env`, never bundled into frontend code). When no key is configured, the backend smoothly uses a deeply personalized, multi-variation built-in heartfelt apology engine so everything works right out of the box.
6. **The Magical Apology Reveal** 💝
   Teddy cradles a glowing heart above a wax-sealed envelope-opening animation that unveils a stationery love letter line by line, with Lottie sparkle bursts and `Read Again`, `Send Me Another Message`, and `I Want to Say Something` reply controls.
7. **Interactive Final Screen – Her Choice** 💗
   Three non-pressuring cards (`I Need Some Time`, `Let's Talk`, and `Send Me a Virtual Hug`) with a big sweeping virtual teddy hug animation, heartbeat sound effect, and optional summary copy button.
8. **Extra Touches**
   - Light / Dark romantic theme toggle
   - Synthesized cozy Web Audio music-box lullaby toggle
   - Sound effects toggle
   - Cute heart & sparkle cursor trail
   - Full mobile responsiveness
   - LocalStorage persistence for preferences & story progress
   - Restart button anytime

## Quick Start

```bash
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

## Optional: Enable Live OpenAI Apology Generation

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Add your API key (server-side only — **never** use a `VITE_` prefix):
   ```env
   OPENAI_API_KEY=sk-your-key-here
   OPENAI_MODEL=gpt-4o-mini
   ```
3. Restart `npm run dev` (or run `npm run build && npm start` for production).

## Production Build & Server

```bash
npm run build
npm start
```

The production server serves the built frontend from `dist/` and handles `/api/health` and `/api/apology` on `http://127.0.0.1:3001`.

## Deploying on Vercel

This repo includes Vercel serverless API routes (`api/apology.js` and `api/health.js`) plus `vercel.json`, so letter generation works automatically when deployed to Vercel:

1. Import this GitHub repository into Vercel (Vite framework is preconfigured).
2. *(Optional)* In **Project Settings → Environment Variables**, add `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`, default `gpt-4o-mini`) to enable live OpenAI apology generation. Without a key, the built-in heartfelt apology engine is used automatically.
3. Deploy — pushing to `main` automatically redeploys your site.
