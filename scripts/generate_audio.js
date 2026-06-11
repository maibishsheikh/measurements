/**
 * Audio Pre-generation Script
 * Usage: node scripts/generate_audio.js
 *
 * Reads VITE_ELEVENLABS_API_KEY from .env.local, generates .mp3 files into
 * public/assets/audio/, and writes src/utils/audioMap.js.
 */

import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT      = path.resolve(__dirname, '..');

// ── Load .env.local ───────────────────────────────────────────────────────────
function loadEnv() {
  const envPath = path.join(ROOT, '.env.local');
  if (!fs.existsSync(envPath)) {
    console.error('❌  .env.local not found. Create it with VITE_ELEVENLABS_API_KEY=...');
    process.exit(1);
  }
  const raw = fs.readFileSync(envPath, 'utf-8');
  for (const line of raw.split('\n')) {
    const [key, ...rest] = line.trim().split('=');
    if (key && rest.length) process.env[key.trim()] = rest.join('=').trim();
  }
}

loadEnv();

const API_KEY  = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

if (!API_KEY) {
  console.error('❌  VITE_ELEVENLABS_API_KEY is empty.');
  process.exit(1);
}

const SPEECH_STYLES = {
  statement:    { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  question:     { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  encouragement:{ stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  emphasis:     { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:     { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  celebration:  { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  instruction:  { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

// ── All phrases to pre-generate ────────────────────────────────────────────────
const phrases = [
  // Intro
  { text: "Welcome to Measurement: Length in Centimetres and Metres!", style: 'celebration' },
  { text: "Today we'll learn how to measure, compare, and work with lengths.", style: 'statement' },
  { text: "Are you ready to become a Measuring Champion? Let's start!", style: 'encouragement' },

  // Story slide 0
  { text: "Emma found a ruler on her desk. What is this for? she asked Roo.", style: 'statement' },
  { text: "This ruler helps us measure length! Each small mark is 1 centimetre.", style: 'statement' },
  { text: "Each mark on a ruler equals 1 centimetre!", style: 'emphasis' },
  { text: "A ruler is our measuring superpower!", style: 'encouragement' },

  // Story slide 1
  { text: "Oliver placed his pencil on the ruler. It reaches all the way to 15!", style: 'statement' },
  { text: "That means your pencil is 15 centimetres long — or 15 cm! said Roo.", style: 'statement' },
  { text: "Always start from zero! Read the number at the end — that is the length!", style: 'emphasis' },

  // Story slide 2
  { text: "Roo, how long is the classroom door? asked Emma.", style: 'question' },
  { text: "It is too long for centimetres! We use metres for long things.", style: 'statement' },
  { text: "100 centimetres make 1 metre — and we write it as 1 m!", style: 'emphasis' },
  { text: "Big things need big units!", style: 'encouragement' },

  // Story slide 3
  { text: "Now we can measure anything with centimetres and metres!", style: 'statement' },
  { text: "You are now Measuring Champions! Let us practise!", style: 'celebration' },

  // Simulate
  { text: "This object starts at zero. Where does it end? Tap the number on the ruler!", style: 'instruction' },
  { text: "Which is the shortest? Tap the bars from shortest to longest!", style: 'question' },
  { text: "Fill in the blank! Use the number pad.", style: 'instruction' },
  { text: "You ordered them from shortest to longest! Well done!", style: 'encouragement' },
  { text: "Correct! You completed the length sentence!", style: 'celebration' },

  // Play
  { text: "Correct! Great work!", style: 'encouragement' },
  { text: "Not quite — let's look at the explanation.", style: 'statement' },

  // Reflect
  { text: "What did you learn about measurement today?", style: 'question' },
  { text: "How confident do you feel about measuring with centimetres and metres?", style: 'question' },
  { text: "Amazing work! You are a Measuring Champion!", style: 'celebration' },
  { text: "You have learned to measure with centimetres and metres.", style: 'statement' },
];

// ── Helpers ────────────────────────────────────────────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .slice(0, 60);
}

async function generate(text, style, outputPath) {
  const voiceSettings = SPEECH_STYLES[style] || SPEECH_STYLES.statement;
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'xi-api-key':   API_KEY,
      'Content-Type': 'application/json',
      'Accept':       'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: voiceSettings,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`ElevenLabs error ${res.status}: ${err}`);
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outputPath, buffer);
}

// ── Main ───────────────────────────────────────────────────────────────────────
async function main() {
  const outDir = path.join(ROOT, 'public', 'assets', 'audio');
  fs.mkdirSync(outDir, { recursive: true });

  const map = {};
  let count = 0;

  for (const { text, style } of phrases) {
    const slug     = slugify(text);
    const filename = `audio_${slug}_${count}.mp3`;
    const filepath = path.join(outDir, filename);
    const assetUrl = `/assets/audio/${filename}`;

    if (fs.existsSync(filepath)) {
      console.log(`⏩ Skipping (exists): ${filename}`);
      map[text] = assetUrl;
      count++;
      continue;
    }

    try {
      process.stdout.write(`🎙️  Generating: "${text.slice(0, 50)}..." `);
      await generate(text, style, filepath);
      map[text] = assetUrl;
      console.log('✅');
    } catch (e) {
      console.log(`❌ ${e.message}`);
    }

    count++;
    // Brief pause to stay within rate limit
    await new Promise(r => setTimeout(r, 500));
  }

  // Write audioMap.js
  const mapPath = path.join(ROOT, 'src', 'utils', 'audioMap.js');
  const entries = Object.entries(map)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join('\n');

  const mapContent = `/**
 * Auto-generated by scripts/generate_audio.js
 * Do NOT edit manually.
 */
export const audioMap = {
${entries}
};
`;

  fs.writeFileSync(mapPath, mapContent, 'utf-8');
  console.log(`\n✅  audioMap.js written with ${Object.keys(map).length} entries.`);
  console.log(`🎵  Audio files saved to: public/assets/audio/`);
}

main().catch(e => { console.error(e); process.exit(1); });
