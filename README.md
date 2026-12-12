# sample video project

How the sample short-video pipeline works: the Remotion engine, the tools, the Claude skills and the house rules. Finished videos, research files, raw media and keys are **not** in this repo. They stay on the production Mac.

## What is here

| Path | What it holds |
|---|---|
| `.claude/skills/paksi-pitch` | Find the news, check it is fresh, write the pitch, then wait for the pick |
| `.claude/skills/paksi-audit` | Pre-render audit: claim table, stills pass, reading time, closing-question gate, captions |
| `.claude/skills/paksi-deliver` | Render, finish to -14 LUFS at 48 kHz, three packs (1_NO_MUSIC, 2_MUSIC, 3_IG), 10 MB pair, log, post |
| `studio/src/films/radar/` | RADAR and FOKUS engine (`Radar.tsx`, globe, summary beats, mission layer) and every story (`stories_<slug>.tsx`) |
| `studio/src/films/igcarousel/` | IG motion carousel kit and per-story slides |
| `studio/src/films/inkline/` | Ink-line 3D set kit (`kit/SetKit.tsx`) |
| `studio/src/index.<slug>.tsx` | Single-composition entry per post (renders without bundling every film) |
| `studio/src/lib/` | Theme, fonts, motion easing, shared components |
| `tools/` | `stills.mjs` (frame checks), `finish.sh` (loudness + 48 kHz), `phonk.py` (music version), `organize.py` (packs), `post.py` (Threads via Buffer), `slop.py` (wording lint), `sat_tex.py` / `state_tex.py` (map textures), `beatmap.py`, `emblems.py`, `sfx.mjs`, `tts.mjs` |
| `PAKSI_VIDEO_TECHNIQUES.md`, `VIDEO_STYLE_PROMPT.md`, `PAKSI_CHATGPT_BRIEF.md` | Older style notes (October 2026); the skills hold the current rules |
| `brand/` | PAKSI mark (SVG) and logo brief |
| `docs/playbook/` | The house rules and lessons, one file each (index: `MEMORY.md`), copied from Claude's memory on 12 Dis 2026 |

## Workflow, one post

1. **Pitch** (`paksi-pitch`): scan the last 24 h of news, check past posts in `studio/out/_video-log.md`, pick RADAR (short, one fact, map) or FOKUS (deep dive). Wait for the pick before building.
2. **Build**: copy the nearest story as a template (for example `stories_ekuiti.tsx` + `ekuiti/Beats.tsx` for a FOKUS with a chart, a quote deck and a real document), then add `src/index.<slug>.tsx`.
3. **Check frames**:
   ```bash
   cd studio && ENTRY=src/index.<slug>.tsx node ../tools/stills.mjs <CompId> /tmp/stills 1,5,10,20
   ```
4. **Audit** (`paksi-audit`): build the claim table, look at every still, check reading time (3 words a second), get the closing question approved, and run `python3 -I tools/slop.py` on the captions.
5. **Render and deliver** (`paksi-deliver`):
   ```bash
   npx remotion render src/index.<slug>.tsx <CompId> out/<folder>/PAKSI_<slug>_nomusic_raw.mp4 --codec h264 --crf 16 --gl=angle --concurrency=3 --props '{"noMusic":true}'
   NO_MOBILE=1 ../tools/finish.sh out/<folder>/PAKSI_<slug>_nomusic_raw.mp4 out/<folder>/PAKSI_<slug>_nomusic.mp4
   python3 ../tools/phonk.py out/<folder> --mood calm
   python3 ../tools/organize.py out/<folder>
   ```

## Setup on a new machine

- **Mac:** Node 20+, then `cd studio && npm install`. ffmpeg, and Python 3.12 with numpy, Pillow and PyMuPDF. Blender 5.2 only for terrain shots.
- **Linux, WSL on Windows, or Codex cloud:** `bash tools/setup_linux.sh`. Render with `--gl=swangle`. See `AGENTS.md`.
- **Windows without WSL:** Node + `npm install` work as on Mac. Run `tools/*.sh` from Git Bash and use `--gl=angle`.
- **Assets:** a core pack is in git: globe maps, SFX, the sound kit, emblems and flags. Story photos, state textures and music are not. Copy `studio/public/` from the production Mac, or rebuild state textures with `python3 tools/state_tex.py state all`.
- **Keys:** they live outside the repo, in `.env` (`ELEVENLABS_API_KEY`) and `~/.config/paksi/buffer.env` (Buffer + R2). Never commit them.

## House rules in one screen

- On-screen text and captions in DBP standard Malay. Use saya, anda and kita.
- Every claim is sourced. A claim found only in a secondary source is labelled as such. Generated images are labelled ILUSTRASI and never get AI wording.
- 3R topics use official figures and statements only.
- At least one real artifact per post: a document page, an official photo, real data or an official clip.
- The cover sits at the front, the motion is literal, and no text overlaps.
- Every finished file is 1080p, 48 kHz and about -14 LUFS.
