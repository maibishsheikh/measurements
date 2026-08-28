/**
 * src/utils/audio.js
 * ElevenLabs Audio Narration Engine adhering strictly to audio_generation_pipeline (5).md
 *
 * 1. Pre-generation cache check: checks audioMap[text]. Resolves relative asset URLs with BASE_URL.
 * 2. Dynamic generation: fetches from ElevenLabs TTS API if missing & VITE_ELEVENLABS_API_KEY exists.
 * 3. No browser Web Speech fallback: skips silently if missing and no API key.
 * 4. Preloading: eager preloads upcoming segment i+1 while segment i plays.
 */

import { audioMap } from './audioMap.js';

export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
export const MODEL_ID = 'eleven_multilingual_v2';

export const SPEECH_STYLES = {
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
};

// Internal in-memory cache for dynamically generated audio URLs
const elevenLabsCache = new Map();

// Bleed prevention & playback state
let _generationCounter    = 0;
let _currentAudio         = null;
let _resolveCurrentSpeak  = null;

/**
 * Resolves static relative asset paths against Vite's BASE_URL
 * Ensures 100% path reliability across root domains, GitHub Pages, and subpaths.
 */
export function resolveAssetUrl(rawPath) {
  if (!rawPath) return null;
  if (rawPath.startsWith('http://') || rawPath.startsWith('https://') || rawPath.startsWith('blob:')) {
    return rawPath;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = rawPath.startsWith('/') ? rawPath.slice(1) : rawPath;
  return `${cleanBase}${cleanPath}`;
}

/**
 * Returns audio URL for a given text and speech style.
 * 1. Checks static audioMap
 * 2. Checks in-memory dynamic cache
 * 3. Hits ElevenLabs TTS API if VITE_ELEVENLABS_API_KEY is available
 * 4. Returns null (silent skip) if unavailable
 */
export async function getAudioUrl(text, style = 'statement') {
  if (!text) return null;

  // 1. Static asset lookup
  if (audioMap && audioMap[text]) {
    return resolveAssetUrl(audioMap[text]);
  }

  // 2. Dynamic cache lookup
  const cacheKey = `${text}__${style}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }

  // 3. Dynamic ElevenLabs API request if key is present
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) return null;

  try {
    const voiceSettings = SPEECH_STYLES[style] || SPEECH_STYLES.statement;
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: voiceSettings,
      }),
    });

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.status}`);
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    elevenLabsCache.set(cacheKey, objectUrl);
    return objectUrl;
  } catch (err) {
    console.warn('[Audio Engine] ElevenLabs dynamic fetch skipped:', err.message);
    return null;
  }
}

/**
 * Stops all currently playing narration and cancels in-flight speak promises
 */
export function stopAllAudio() {
  _generationCounter++;

  if (_currentAudio) {
    _currentAudio.pause();
    try { _currentAudio.src = ''; } catch (_) {}
    _currentAudio = null;
  }

  if (_resolveCurrentSpeak) {
    const resolve = _resolveCurrentSpeak;
    _resolveCurrentSpeak = null;
    resolve();
  }
}

/**
 * Plays a single audio URL with generation check to prevent overlap/bleed
 */
function _speakUrl(url, expectedGen) {
  return new Promise((resolve) => {
    if (!url || _generationCounter !== expectedGen) {
      resolve();
      return;
    }

    if (_currentAudio) {
      _currentAudio.pause();
      try { _currentAudio.src = ''; } catch (_) {}
      _currentAudio = null;
    }

    const audio = new Audio(url);
    audio.volume = 0.95;
    _currentAudio = audio;
    _resolveCurrentSpeak = resolve;

    const done = () => {
      _resolveCurrentSpeak = null;
      _currentAudio = null;
      resolve();
    };

    audio.onended = done;
    audio.onerror = done;
    audio.play().catch(done);
  });
}

/**
 * Plays a single text segment with style
 */
export async function speak(text, style = 'statement') {
  stopAllAudio();
  const currentGen = _generationCounter;
  const url = await getAudioUrl(text, style);
  if (_generationCounter !== currentGen) return;
  await _speakUrl(url, currentGen);
}

/**
 * Eagerly preloads an array of segments
 */
export function preloadNarration(segments) {
  if (!segments || !Array.isArray(segments)) return;
  segments.forEach((seg) => {
    if (seg?.text) {
      getAudioUrl(seg.text, seg.style || 'statement').catch(() => {});
    }
  });
}

/**
 * Sequential narration of an array of segments with eager preloading of upcoming segments
 */
export function narrate(segments, audioEnabled = true) {
  stopAllAudio();
  const currentGen = _generationCounter;

  if (!audioEnabled || !segments || !segments.length) {
    return {
      cancel: () => stopAllAudio(),
      promise: Promise.resolve(),
    };
  }

  const promise = (async () => {
    for (let i = 0; i < segments.length; i++) {
      if (_generationCounter !== currentGen) break;

      const currentSeg = segments[i];

      // Preload next segment while preparing/playing current segment
      if (i + 1 < segments.length) {
        const nextSeg = segments[i + 1];
        getAudioUrl(nextSeg.text, nextSeg.style || 'statement').catch(() => {});
      }

      const url = await getAudioUrl(currentSeg.text, currentSeg.style || 'statement');
      if (_generationCounter !== currentGen) break;

      if (url) {
        await _speakUrl(url, currentGen);
      }

      if (_generationCounter !== currentGen) break;
      await new Promise((r) => setTimeout(r, 160));
    }
  })();

  return {
    cancel: () => stopAllAudio(),
    promise,
  };
}

// ─── Semantic Narration Helpers ───────────────────────────────────────────────
export const say       = (text) => ({ text, style: 'statement'     });
export const ask       = (text) => ({ text, style: 'question'      });
export const cheer     = (text) => ({ text, style: 'celebration'   });
export const emphasize = (text) => ({ text, style: 'emphasis'      });
export const think     = (text) => ({ text, style: 'thinking'      });
export const celebrate = (text) => ({ text, style: 'celebration'   });
export const instruct  = (text) => ({ text, style: 'instruction'   });
export const encourage = (text) => ({ text, style: 'encouragement' });

// ─── Instant Zero-Latency Sound Effects Synthesizer ───────────────────────────
function _synthesizeTone(frequencies, durations, type = 'sine', gainVal = 0.22) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    let offset = 0;

    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + offset);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime + offset);
      const durationSec = (durations[i] || 150) / 1000;
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + durationSec);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + durationSec);
      offset += durationSec;
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, (offset + 0.3) * 1000);
  } catch (_) {
    // Ignore WebAudio errors in non-interactive contexts
  }
}

export const sounds = {
  click:   (enabled = true) => { if (enabled) _synthesizeTone([440], [50], 'sine', 0.12); },
  correct: (enabled = true) => { if (enabled) _synthesizeTone([523, 659, 784], [80, 80, 160], 'sine', 0.22); },
  wrong:   (enabled = true) => { if (enabled) _synthesizeTone([220, 180], [140, 180], 'sawtooth', 0.18); },
  badge:   (enabled = true) => { if (enabled) _synthesizeTone([523, 659, 784, 1047], [90, 90, 90, 240], 'sine', 0.25); },
  streak:  (enabled = true) => { if (enabled) _synthesizeTone([440, 880, 1100], [60, 60, 160], 'sine', 0.2); },
  levelUp: (enabled = true) => { if (enabled) _synthesizeTone([523, 659, 784, 1047, 1319], [60, 60, 60, 60, 250], 'sine', 0.25); },
  defeat:  (enabled = true) => { if (enabled) _synthesizeTone([300, 240, 180], [120, 120, 250], 'sawtooth', 0.2); },
};
