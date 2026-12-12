// Sound effects + music bed from ElevenLabs for silent films.
// Usage: node tools/sfx.mjs <film>   reads studio/src/films/<film>/audio.json
//   {"sfx": {"name": {"text": "...", "dur": 2.5}}, "music": {"prompt": "...", "secs": 95}}
// Writes studio/public/<film>/sfx/<name>.mp3 and music.mp3. Skips files that exist (delete to regenerate).
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const film = process.argv[2];
if (!film) throw new Error('usage: node tools/sfx.mjs <film>');
const env = Object.fromEntries(
  readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
);
const KEY = env.ELEVENLABS_API_KEY;
if (!KEY?.startsWith('sk_')) throw new Error('ELEVENLABS_API_KEY missing in .env');

const spec = JSON.parse(readFileSync(path.join(ROOT, 'studio/src/films', film, 'audio.json'), 'utf8'));
const outDir = path.join(ROOT, 'studio/public', film);
mkdirSync(path.join(outDir, 'sfx'), {recursive: true});

const post = async (url, body, out) => {
  if (existsSync(out)) return console.log(`cached  ${path.basename(out)}`);
  const res = await fetch(url, {method: 'POST', headers: {'xi-api-key': KEY, 'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  if (!res.ok) throw new Error(`${path.basename(out)}: HTTP ${res.status} ${await res.text()}`);
  writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log(`made    ${path.basename(out)}`);
};

const failures = [];
for (const [name, {text, dur}] of Object.entries(spec.sfx ?? {})) {
  await post('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {text, duration_seconds: dur, prompt_influence: 0.5}, path.join(outDir, 'sfx', `${name}.mp3`))
    .catch((e) => failures.push(e.message));
}
if (spec.music) {
  await post('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {prompt: spec.music.prompt, music_length_ms: spec.music.secs * 1000}, path.join(outDir, 'music.mp3'))
    .catch((e) => failures.push(e.message));
}
if (failures.length) {
  console.error(`\n${failures.length} failed:\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
