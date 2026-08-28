#!/usr/bin/env node
/**
 * Audio Pre-generation Script for Measurement: Length in cm & m
 * Adheres strictly to audio_generation_pipeline (5).md
 *
 * Usage: node scripts/generate_audio.js
 *
 * - Loads VITE_ELEVENLABS_API_KEY from .env.local or .env (zero dependencies needed)
 * - Calls ElevenLabs TTS API using voice ID Xb7hH8MSUJpSbSDYk0k2 and model eleven_multilingual_v2
 * - Saves .mp3 files to public/assets/audio/
 * - Writes src/utils/audioMap.js with exact 1:1 phrase mappings
 */

import fs    from 'fs';
import path  from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT      = path.resolve(__dirname, '..');

// ── Built-in zero-dependency .env.local loader ────────────────────────────────
function loadEnv() {
  const files = ['.env.local', '.env'];
  for (const filename of files) {
    const fullPath = path.join(ROOT, filename);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf-8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
          const eqIdx = trimmed.indexOf('=');
          if (eqIdx !== -1) {
            const key = trimmed.slice(0, eqIdx).trim();
            let val = trimmed.slice(eqIdx + 1).trim();
            if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
              val = val.slice(1, -1);
            }
            if (!process.env[key]) {
              process.env[key] = val;
            }
          }
        }
      }
    }
  }
}

loadEnv();

const API_KEY  = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';   // Alice (Clear, Engaging Educator)
const MODEL_ID = 'eleven_multilingual_v2';

if (!API_KEY) {
  console.error('❌  VITE_ELEVENLABS_API_KEY not found in .env.local or .env');
  console.error('    Please add: VITE_ELEVENLABS_API_KEY=your_key_here inside .env.local');
  process.exit(1);
}

console.log(`✅  API key loaded (${API_KEY.slice(0, 6)}...)`);
console.log(`🎙️  Voice: ${VOICE_ID} | Model: ${MODEL_ID}\n`);

// ── Voice settings per speech style strictly from audio_generation_pipeline (5).md
const SPEECH_STYLES = {
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
};

// ── Phrases to pre-generate (1:1 with narration.js and UI components) ─────────
const phrases = [
  // Intro Screen
  { text: "Welcome to Measurement Length in centimetres and metres!", style: 'statement' },
  { text: "Join Emma and Oliver to explore how we measure, compare, and solve real-world length problems!", style: 'statement' },

  // Wonder Phase
  { text: "Have you ever wondered how long your pencil really is, or how tall a classroom door stands?", style: 'thinking' },
  { text: "Centimetres help us measure small objects, while metres help us measure long distances.", style: 'statement' },
  { text: "Let's investigate how to measure accurately from zero!", style: 'question' },

  // Story Phase - Panel 0
  { text: "Emma found a shiny yellow ruler on her desk. What are all these little numbered marks for, she asked Roo the robot.", style: 'statement' },
  { text: "This ruler helps us measure length! Each mark from 0 is 1 centimetre, or cm for short.", style: 'emphasis' },

  // Story Phase - Panel 1
  { text: "Oliver placed his sharp orange pencil along the ruler. He lined up the eraser at 0, and the pencil tip reached all the way to 15!", style: 'statement' },
  { text: "Look at that! Because the tip touches 15, your pencil is exactly 15 centimetres long!", style: 'celebration' },

  // Story Phase - Panel 2
  { text: "How long is the classroom door? asked Emma. Our 30 cm ruler is way too short to measure the whole doorway!", style: 'statement' },
  { text: "For big and long distances, we use metres! It takes 100 centimetres joined together to make 1 metre.", style: 'emphasis' },

  // Story Phase - Panel 3
  { text: "Now Emma and Oliver can measure ribbons, pencils, desks, and entire corridors with centimetres and metres!", style: 'statement' },
  { text: "You are now ready to be a Measuring Champion! Let's test your skills in the simulation labs!", style: 'celebration' },

  // Simulate Stations
  { text: "Station A: Ruler Workbench! Place the item at 0 cm and tap the correct ending centimetre mark!", style: 'instruction' },
  { text: "Station B: Ribbon Sorter! Compare lengths and tap the ribbons from shortest to longest!", style: 'instruction' },
  { text: "Station C: Metre Builder! Place measuring rods into the track to build an exact 1-metre (100 cm) length!", style: 'instruction' },
  { text: "Station D: Length Bar Model Studio! Solve joining and cutting length word problems!", style: 'instruction' },
  { text: "Golden rule: Always align the start of the object with 0 cm on the ruler!", style: 'emphasis' },

  // Practice compliments and feedback
  { text: "Incredible streak! You are a true measuring prodigy!", style: 'celebration' },
  { text: "Fantastic work! Three in a row!", style: 'celebration' },
  { text: "Spot on! Great measuring!", style: 'statement' },
  { text: "Correct! Well done!", style: 'statement' },
  { text: "Excellent thinking!", style: 'statement' },
  { text: "Super job! That's right!", style: 'statement' },
  { text: "Not quite! Look closely at the numbers and try again.", style: 'encouragement' },
  { text: "Give it another shot! Remember to count carefully.", style: 'encouragement' },
  { text: "Keep going! Check the starting and ending marks.", style: 'encouragement' },
  { text: "Here is a helpful clue! Check the difference between the lengths.", style: 'thinking' },
  { text: "Key rule: 100 centimetres make 1 whole metre!", style: 'emphasis' },
  { text: "World Complete! You have unlocked the next measuring territory!", style: 'celebration' },

  // Boss Battle
  { text: "Boss Battle started! Answer all questions correctly with 3 lives to claim your reward!", style: 'emphasis' },
  { text: "Victory! You conquered the boss and earned the special Champion Badge!", style: 'celebration' },

  // Reflect Phase
  { text: "Time to reflect on your learning! Review your key takeaways and check your scorecard.", style: 'statement' },
  { text: "Congratulations! You are officially a Grand Measuring Master!", style: 'celebration' },
];

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 55);
}

function callElevenLabs(text, style) {
  return new Promise((resolve, reject) => {
    const voiceSettings = SPEECH_STYLES[style] || SPEECH_STYLES.statement;
    const body = JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: voiceSettings,
    });

    const options = {
      hostname: 'api.elevenlabs.io',
      path:     `/v1/text-to-speech/${VOICE_ID}`,
      method:   'POST',
      headers:  {
        'xi-api-key':    API_KEY,
        'Content-Type':  'application/json',
        'Accept':        'audio/mpeg',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    const req = https.request(options, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        if (res.statusCode !== 200) {
          const msg = Buffer.concat(chunks).toString('utf-8');
          reject(new Error(`ElevenLabs ${res.statusCode}: ${msg.slice(0, 200)}`));
        } else {
          resolve(Buffer.concat(chunks));
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
  const outDir  = path.join(ROOT, 'public', 'assets', 'audio');
  const mapPath = path.join(ROOT, 'src', 'utils', 'audioMap.js');

  fs.mkdirSync(outDir, { recursive: true });

  const map        = {};
  let   generated  = 0;
  let   skipped    = 0;
  let   failed     = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const slug     = slugify(text);
    const filename = `audio_${slug}_${i}.mp3`;
    const filepath = path.join(outDir, filename);
    const assetUrl = `/assets/audio/${filename}`;

    // Skip if already generated and non-empty
    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 0) {
      process.stdout.write(`⏩  [${String(i+1).padStart(2)}/${phrases.length}] Skip: ${filename}\n`);
      map[text] = assetUrl;
      skipped++;
      continue;
    }

    process.stdout.write(`🎙️  [${String(i+1).padStart(2)}/${phrases.length}] "${text.slice(0, 50)}..." `);

    try {
      const buffer = await callElevenLabs(text, style);
      fs.writeFileSync(filepath, buffer);
      map[text] = assetUrl;
      generated++;
      process.stdout.write('✅\n');
    } catch (err) {
      failed++;
      process.stdout.write(`❌  ${err.message}\n`);
    }

    await sleep(600);
  }

  const entries = Object.entries(map)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join('\n');

  const mapContent =
`/**
 * Auto-generated by scripts/generate_audio.js — DO NOT edit manually.
 * Run \`node scripts/generate_audio.js\` to regenerate.
 */
export const audioMap = {
${entries}
};
`;

  fs.writeFileSync(mapPath, mapContent, 'utf-8');

  console.log(`\n─────────────────────────────────────────`);
  console.log(`✅  Generated : ${generated}`);
  console.log(`⏩  Skipped   : ${skipped}`);
  if (failed > 0)
    console.log(`❌  Failed    : ${failed}  (re-run to retry)`);
  console.log(`📄  audioMap.js written with ${Object.keys(map).length} entries`);
  console.log(`🎵  Audio files → public/assets/audio/`);
}

main().catch(e => { console.error('\n❌ Fatal:', e.message); process.exit(1); });
