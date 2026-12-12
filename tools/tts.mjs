// Per-line narration for a film. ElevenLabs (voice from .env) when a valid key exists, else macOS "Amira" as a draft.
// Usage: node tools/tts.mjs <film>   e.g. node tools/tts.mjs haze
// Reads studio/src/films/<film>/script.json, writes studio/public/<film>/vo/<id>.mp3 and studio/src/films/<film>/timing.json
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {fill} from './msnum.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const film = process.argv[2];
if (!film) throw new Error('usage: node tools/tts.mjs <film>');

const env = Object.fromEntries(
  (existsSync(path.join(ROOT, '.env')) ? readFileSync(path.join(ROOT, '.env'), 'utf8') : '')
    .split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
);
const KEY = env.ELEVENLABS_API_KEY ?? '';
const VOICE = env.ELEVENLABS_VOICE_ID ?? '4tIOhnhjaEJdOZjaiV4G';
const MODEL = env.ELEVENLABS_MODEL ?? 'eleven_multilingual_v2';
const SPEED = Number(env.ELEVENLABS_SPEED ?? 1.08);
const V3 = MODEL === 'eleven_v3';
const TAGS = env.ELEVENLABS_TAGS ? `${env.ELEVENLABS_TAGS} ` : ''; // v3 delivery cues, acted not spoken
// Narration voices pause long at commas; cap pauses at 0.3s and trim the edges.
const TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-45dB:stop_silence=0.3,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';
const provider = KEY.startsWith('sk_') && process.env.TTS_DRAFT !== '1' ? 'elevenlabs' : 'say';

const scriptPath = path.join(ROOT, 'studio/src/films', film, 'script.json');
const rawLines = JSON.parse(readFileSync(scriptPath, 'utf8')).lines;
// Template films keep numbers in data.json ({{KEY}} placeholders, filled from the newest year block).
const dataPath = path.join(ROOT, 'studio/src/films', film, 'data.json');
const values = existsSync(dataPath) ? Object.values(JSON.parse(readFileSync(dataPath, 'utf8'))).filter((v) => typeof v === 'object').at(-1) : {};
// Optional lexicon.json from the script writer: whole-word replacements applied to speech only.
const lexPath = path.join(ROOT, 'studio/src/films', film, 'lexicon.json');
const lexicon = existsSync(lexPath) ? JSON.parse(readFileSync(lexPath, 'utf8')) : [];
const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const applyLexicon = (t) => lexicon.reduce((acc, e) => acc.replace(new RegExp(`(?<![\\p{L}\\d])${escape(e.term)}(?![\\p{L}\\d])`, 'gu'), e.say), t);
const missing = [];
const lines = rawLines.map((l) => {
  try {
    return {...l, text: fill(l.text, values), speak: applyLexicon(fill(l.speak ?? l.text, values, {words: true}))};
  } catch (e) {
    missing.push(`${l.id}: ${e.message}`);
    return l;
  }
});
if (missing.length) {
  console.error(`Not voicing: ${missing.length} line(s) still have empty numbers in data.json\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
const voDir = path.join(ROOT, 'studio/public', film, 'vo');
mkdirSync(voDir, {recursive: true});
const manifestPath = path.join(voDir, 'manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};

const spoken = (l) => l.speak ?? l.text;
const duration = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

const eleven = async (i) => {
  // v3 takes delivery tags and a language code; v2 takes context and speed instead
  const body = V3
    ? {text: TAGS + spoken(lines[i]), model_id: MODEL, language_code: 'ms', voice_settings: {stability: 0.5}}
    : {
        text: spoken(lines[i]),
        model_id: MODEL,
        previous_text: i > 0 ? spoken(lines[i - 1]) : undefined,
        next_text: i < lines.length - 1 ? spoken(lines[i + 1]) : undefined,
        voice_settings: {stability: 0.65, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: SPEED},
      };
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: {'xi-api-key': KEY, 'content-type': 'application/json'},
      body: JSON.stringify(body),
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    const err = await res.text();
    if (res.status < 500 && res.status !== 429) throw new Error(`ElevenLabs ${res.status}: ${err.slice(0, 300)}`);
    await new Promise((r) => setTimeout(r, 1500 * attempt));
  }
  throw new Error('ElevenLabs failed after 3 attempts');
};

const say = (text, out) => {
  const aiff = out.replace(/\.mp3$/, '.aiff');
  execFileSync('say', ['-v', 'Amira', '-r', '160', '-o', aiff, text]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', aiff, '-ar', '44100', '-b:a', '192k', out]);
  execFileSync('rm', [aiff]);
};

const timing = {};
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  const out = path.join(voDir, `${l.id}.mp3`);
  // ElevenLabs output depends on neighbours (previous_text/next_text), so they are part of the cache key.
  const ctx = provider === 'elevenlabs' && !V3 ? [spoken(lines[i - 1] ?? {text: ''}), spoken(lines[i + 1] ?? {text: ''})] : [];
  const hash = createHash('sha1').update(JSON.stringify([provider, VOICE, MODEL, V3 ? TAGS : SPEED, TRIM, spoken(l), ctx])).digest('hex');
  if (manifest[l.id] !== hash || !existsSync(out)) {
    if (provider === 'elevenlabs') {
      const raw = out.replace(/\.mp3$/, '.raw.mp3');
      writeFileSync(raw, await eleven(i));
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-af', TRIM, '-ar', '44100', '-b:a', '192k', out]);
    }
    else say(spoken(l), out);
    manifest[l.id] = hash;
    console.log(`${provider}  ${l.id}`);
  }
  timing[l.id] = Math.round(duration(out) * 1000) / 1000;
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 1));
writeFileSync(path.join(ROOT, 'studio/src/films', film, 'timing.json'), JSON.stringify({provider, voice: provider === 'say' ? 'Amira (draft)' : VOICE, lines: timing}, null, 1));
const total = Object.values(timing).reduce((a, b) => a + b, 0);
console.log(`done: ${lines.length} lines, ${total.toFixed(1)}s speech, provider=${provider}`);
