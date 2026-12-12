# AGENTS.md: PAKSI news videos

Instructions for any coding agent (Codex, Claude Code, others) working in this repo.

## Read first
1. `README.md`: what each folder does and the workflow for one post.
2. `.claude/skills/paksi-pitch/SKILL.md`, `paksi-audit/SKILL.md`, `paksi-deliver/SKILL.md`: the full checklists. Follow them as written.
3. `docs/playbook/MEMORY.md`: one line per house rule; open the linked file when a rule applies.

## Hard rules
- Never pitch, build or post without the editor's pick and OK. Wait for "yes" on the topic and on the closing question.
- On-screen text and captions are DBP standard Malay (saya, anda, kita; tidak, not tak). Chat replies to the editor are in English.
- Every on-screen claim has a source. Use official figures and statements only on 3R topics. A generated picture is labelled ILUSTRASI; never write "AI" on screen or in captions.
- Never commit keys, `.env`, finished videos or raw media. `.gitignore` already blocks them; don't force-add.
- Never reveal who runs PAKSI. Sign as PAKSI. Never post to TikTok, IG, Threads or Buffer from a cloud run.
- Old outputs go to the Trash, never `rm`. A new story gets a new file: run `ls` on `stories_<slug>.tsx` first, never overwrite.

## Build and check
```bash
cd studio
npx tsc --noEmit -p tsconfig.json                                 # typecheck
python3 -I ../tools/slop.py src/films/radar/stories_<slug>.tsx    # wording lint, 0 FAIL required
ENTRY=src/index.<slug>.tsx node ../tools/stills.mjs <CompId> /tmp/stills 1,5,10   # frame stills
npx remotion render src/index.<slug>.tsx <CompId> out/x_raw.mp4 --codec h264 --crf 16 --props '{"noMusic":true}' --gl=swangle
bash ../tools/finish.sh out/x_raw.mp4 out/x.mp4                   # -14 LUFS, 48 kHz (NO_MOBILE=1)
```
- **GL flag:** use `--gl=angle` on a Mac and `--gl=swangle` on Linux or cloud boxes with no GPU (software rendering, slower). On Windows, try `angle` first.
- **Entries:** render through a single-comp entry (`src/index.<slug>.tsx`). The full `Root` won't bundle on a fresh clone because some old story media is not in git.
- **Python tools:** run them as `python3`. Mac notes in the tools say `/usr/bin/python3`; on Linux plain `python3` works after `tools/setup_linux.sh`.

## What is in git and what isn't
- **In git:** all code, tools, skills and the playbook, plus a core asset pack (about 50 MB):
  - globe maps (`public/radar/world|asia|seasia|europe|mideast|indo.jpg`);
  - core SFX (`public/radar/sfxn`) and the 32-sound kit (`public/shared/sfxkit`);
  - country emblems and flags (`public/shared/assets/emblem_*`, `flag_*`).
- **Not in git:**
  - per-story photos and documents (`public/radar/<slug>/`);
  - state textures (`public/radar/states/`; rebuild with `python3 tools/state_tex.py state all`, which needs internet);
  - music, `research/` and finished videos.
- A new story adds its own images under `public/radar/<slug>/`. They stay out of git; mention in the PR which files the editor must add before rendering.

## Codex cloud notes
- **Setup script:** `bash tools/setup_linux.sh`. It installs ffmpeg, the Chrome libraries, npm packages and the Remotion browser.
- **Agent internet:** turn it on for the environment, with an allowlist of at least `fonts.googleapis.com`, `fonts.gstatic.com`, `server.arcgisonline.com` (map tiles), `copernicus-dem-30m.s3.amazonaws.com` (dive heights) and the news or official sites you need. Fonts load from Google at render time; without the network the text falls back to a default font.
- **What a cloud run is good for:** writing the story code, captions, claim table, typecheck, slop lint and stills.
- **Final videos:** render and finish them on the production machine, because a cloud task returns a diff, not an mp4.
