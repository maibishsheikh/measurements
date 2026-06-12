/**
 * ElevenLabs Audio Engine — module-level singleton.
 *
 * Cross-phase audio bleed fix: uses a generation counter instead of a
 * boolean flag. Every new narrate() call increments the counter. Old
 * async loops detect their generation is stale and stop immediately,
 * even if they were mid-fetch when the phase switched.
 *
 * No Web Speech API. No browser TTS. Silent skip on failure.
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
let _gen          = 0;          // generation counter — increments on every stopAll()
let currentAudio  = null;
const elCache     = new Map();  // `${style}::${text}` → blob URL

// ─── Segment helpers ──────────────────────────────────────────────────────────
export const say       = (t) => ({ text: t, style: 'statement'     });
export const ask       = (t) => ({ text: t, style: 'question'      });
export const cheer     = (t) => ({ text: t, style: 'encouragement' });
export const emphasize = (t) => ({ text: t, style: 'emphasis'      });
export const think     = (t) => ({ text: t, style: 'thinking'      });
export const celebrate = (t) => ({ text: t, style: 'celebration'   });
export const instruct  = (t) => ({ text: t, style: 'instruction'   });

// ─── Stop — increments generation so ALL pending loops abort ─────────────────
export function stopAll() {
  _gen++;                          // invalidates every in-flight narrate() loop
  if (currentAudio) {
    currentAudio.pause();
    try { currentAudio.src = ''; } catch (_) {}
    currentAudio = null;
  }
}

// ─── Resolve URL for one segment ─────────────────────────────────────────────
export async function getAudioUrl(text, style = 'statement') {
  if (!text) return null;

  // 1. Pre-generated static asset
  if (audioMap[text]) return audioMap[text];

  // 2. In-memory cache
  const key = `${style}::${text}`;
  if (elCache.has(key)) return elCache.get(key);

  const vs = SPEECH_STYLES[style] || SPEECH_STYLES.statement;

  try {
    // Dev: API key exposed in browser via .env.local → call ElevenLabs directly
    // Prod: no client key → go through /api/elevenlabs Vercel serverless proxy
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
        body: JSON.stringify({ text, model_id: MODEL_ID, voice_settings: vs }),
      });
    } else {
      res = await fetch('/api/elevenlabs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text, voice_id: VOICE_ID, model_id: MODEL_ID, voice_settings: vs,
        }),
      });
    }

    if (!res.ok) return null;

    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);

    // LRU eviction at 200 entries
    if (elCache.size >= 200) {
      const first = elCache.keys().next().value;
      URL.revokeObjectURL(elCache.get(first));
      elCache.delete(first);
    }
    elCache.set(key, url);
    return url;
  } catch (_) {
    return null;   // always silent-skip, never fall back to browser TTS
  }
}

// ─── Play one URL (respects generation) ──────────────────────────────────────
function _speak(url, myGen) {
  return new Promise((resolve) => {
    if (!url || _gen !== myGen) { resolve(); return; }

    if (currentAudio) {
      currentAudio.pause();
      try { currentAudio.src = ''; } catch (_) {}
    }

    const audio  = new Audio(url);
    audio.volume = 0.95;
    currentAudio = audio;

    audio.onended = () => { currentAudio = null; resolve(); };
    audio.onerror = () => { currentAudio = null; resolve(); };

    audio.play().catch(() => { currentAudio = null; resolve(); });
  });
}

// ─── Sequential narration — generation-safe ───────────────────────────────────
export function narrate(segments, audioEnabled = true) {
  // Stop whatever was playing and claim a new generation slot
  stopAll();
  const myGen = _gen;

  if (!audioEnabled || !segments?.length) {
    return { cancel: () => {}, promise: Promise.resolve() };
  }

  const promise = (async () => {
    for (let i = 0; i < segments.length; i++) {
      if (_gen !== myGen) break;                    // phase switched — abort

      const { text, style } = segments[i];

      // Eagerly preload the next segment while this one plays
      if (i + 1 < segments.length) {
        getAudioUrl(segments[i + 1].text, segments[i + 1].style);
      }

      const url = await getAudioUrl(text, style);

      if (_gen !== myGen) break;                    // check again after async fetch
      await _speak(url, myGen);
    }
  })();

  return {
    cancel:  () => stopAll(),   // stopAll() increments _gen, aborting this loop
    promise,
  };
}

// ─── Eager preload without playback ──────────────────────────────────────────
export function preloadNarration(segments) {
  segments?.forEach(({ text, style }) => getAudioUrl(text, style));
}

// ─── UI sound effects — only fire when audioEnabled ──────────────────────────
// These use the Web Audio API for SFX tones (not browser TTS).
// They are gated by the audioEnabled parameter passed from each component.
function _tone(freq, dur, type = 'sine', gain = 0.26) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const g   = ctx.createGain();
    osc.connect(g); g.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + dur);
    setTimeout(() => ctx.close().catch(() => {}), dur * 1000 + 200);
  } catch (_) {}
}

// Each sound function accepts an optional `enabled` param so callers can gate them
export const sounds = {
  correct: (enabled = true) => {
    if (!enabled) return;
    _tone(523, 0.09);
    setTimeout(() => _tone(659, 0.13), 90);
    setTimeout(() => _tone(784, 0.16), 190);
  },
  wrong:  (enabled = true) => enabled && _tone(220, 0.18, 'sawtooth', 0.20),
  click:  (enabled = true) => enabled && _tone(880, 0.05, 'sine',     0.13),
  badge:  (enabled = true) => {
    if (!enabled) return;
    [523, 659, 784, 1047].forEach((f, i) =>
      setTimeout(() => _tone(f, 0.14), i * 110)
    );
  },
};
