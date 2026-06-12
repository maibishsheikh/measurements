/**
 * ElevenLabs Audio Engine
 * Module-level singleton — avoids overlap bugs from multiple hook instances.
 *
 * Priority chain for getAudioUrl():
 *   1. Static pre-generated asset (audioMap)
 *   2. In-memory cache (blob URLs from prior dynamic fetches)
 *   3a. DEV:  VITE_ELEVENLABS_API_KEY present → call ElevenLabs API directly
 *   3b. PROD: No client key → call /api/elevenlabs Vercel serverless proxy
 *   4. Silent skip (return null) if everything fails
 */

import { audioMap } from './audioMap.js';

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';   // Alice
const MODEL_ID = 'eleven_multilingual_v2';
const EL_TTS   = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;

const SPEECH_STYLES = {
  statement:    { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  question:     { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  encouragement:{ stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  emphasis:     { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:     { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  celebration:  { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  instruction:  { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

// ─── Module-level singletons ──────────────────────────────────────────────────
let currentAudio      = null;
let cancelFlag        = false;
const elevenLabsCache = new Map();   // `${style}::${text}` → blob URL

// ─── Segment helper constructors ─────────────────────────────────────────────
export const say       = (text) => ({ text, style: 'statement'    });
export const ask       = (text) => ({ text, style: 'question'     });
export const cheer     = (text) => ({ text, style: 'encouragement'});
export const emphasize = (text) => ({ text, style: 'emphasis'     });
export const think     = (text) => ({ text, style: 'thinking'     });
export const celebrate = (text) => ({ text, style: 'celebration'  });
export const instruct  = (text) => ({ text, style: 'instruction'  });

// ─── Stop all playback ────────────────────────────────────────────────────────
export function stopAll() {
  cancelFlag = true;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.src = '';
    currentAudio = null;
  }
}

// ─── Resolve audio URL for one segment ───────────────────────────────────────
export async function getAudioUrl(text, style = 'statement') {
  if (!text) return null;

  // 1. Static pre-generated asset — fastest, zero latency
  if (audioMap[text]) return audioMap[text];

  // 2. In-memory blob cache
  const cacheKey = `${style}::${text}`;
  if (elevenLabsCache.has(cacheKey)) return elevenLabsCache.get(cacheKey);

  const voiceSettings = SPEECH_STYLES[style] || SPEECH_STYLES.statement;

  try {
    // 3a. Dev mode — VITE_ELEVENLABS_API_KEY is exposed to the browser via .env.local
    //     Call ElevenLabs directly (no proxy needed, no server required)
    const clientKey = import.meta.env?.VITE_ELEVENLABS_API_KEY;

    let res;
    if (clientKey) {
      res = await fetch(EL_TTS, {
        method: 'POST',
        headers: {
          'xi-api-key':   clientKey,
          'Content-Type': 'application/json',
          'Accept':       'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id:       MODEL_ID,
          voice_settings: voiceSettings,
        }),
      });
    } else {
      // 3b. Production (Vercel) — API key is server-side only, use the proxy
      res = await fetch('/api/elevenlabs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voice_id:       VOICE_ID,
          model_id:       MODEL_ID,
          voice_settings: voiceSettings,
        }),
      });
    }

    if (!res.ok) return null;

    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);

    // LRU eviction — keep cache ≤ 200 entries
    if (elevenLabsCache.size >= 200) {
      const firstKey = elevenLabsCache.keys().next().value;
      URL.revokeObjectURL(elevenLabsCache.get(firstKey));
      elevenLabsCache.delete(firstKey);
    }

    elevenLabsCache.set(cacheKey, url);
    return url;
  } catch (_) {
    return null;   // 4. Silent skip — never block UI
  }
}

// ─── Play a single resolved URL ───────────────────────────────────────────────
export function speak(url) {
  return new Promise((resolve) => {
    if (!url) { resolve(); return; }
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.src = '';
    }
    const audio  = new Audio(url);
    audio.volume = 0.95;
    currentAudio = audio;
    audio.onended = () => { currentAudio = null; resolve(); };
    audio.onerror = () => { currentAudio = null; resolve(); };
    audio.play().catch(() => { currentAudio = null; resolve(); });
  });
}

// ─── Sequential narration with eager preloading ───────────────────────────────
export function narrate(segments, audioEnabled = true) {
  cancelFlag = false;
  if (!audioEnabled || !segments?.length) {
    return { cancel: () => {}, promise: Promise.resolve() };
  }

  const promise = (async () => {
    for (let i = 0; i < segments.length; i++) {
      if (cancelFlag) break;
      const { text, style } = segments[i];

      // Eagerly preload next segment while current one plays
      if (i + 1 < segments.length) {
        getAudioUrl(segments[i + 1].text, segments[i + 1].style); // fire-and-forget
      }

      const url = await getAudioUrl(text, style);
      if (cancelFlag) break;
      await speak(url);
    }
  })();

  return { cancel: () => { cancelFlag = true; stopAll(); }, promise };
}

// ─── Eager preload (no playback) ──────────────────────────────────────────────
export function preloadNarration(segments) {
  segments?.forEach(({ text, style }) => getAudioUrl(text, style));
}

// ─── UI sound effects via Web Audio API ──────────────────────────────────────
function tone(freq, dur, type = 'sine', gain = 0.28) {
  try {
    const ctx      = new (window.AudioContext || window.webkitAudioContext)();
    const osc      = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gainNode.gain.setValueAtTime(gain, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + dur);
    setTimeout(() => ctx.close().catch(() => {}), dur * 1000 + 200);
  } catch (_) {}
}

export const sounds = {
  correct: () => {
    tone(523, 0.09);
    setTimeout(() => tone(659, 0.13), 90);
    setTimeout(() => tone(784, 0.16), 190);
  },
  wrong:  () => tone(220, 0.18, 'sawtooth', 0.22),
  click:  () => tone(880, 0.05, 'sine',     0.14),
  badge:  () => {
    [523, 659, 784, 1047].forEach((f, i) =>
      setTimeout(() => tone(f, 0.14), i * 110)
    );
  },
};
