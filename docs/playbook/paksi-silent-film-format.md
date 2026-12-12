---
name: paksi-silent-film-format
description: "PAKSI silent-film format (no narrator, on-screen Malay text, ChatGPT images, ElevenLabs SFX+music) — first built for F1 Sepang 9 Oct 2026"
metadata:
  node_type: memory
  type: project
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-09T09:23:25.573Z
---

From 9 Oct 2026 the user also wants **silent films**: no voice, story told by on-screen Malay text (Gaya PAKSI still applies), music bed + SFX, images made by the user in ChatGPT from prompts Claude writes.

Workflow that worked (F1 Sepang, `studio/src/films/f1sepang/`):
1. Research → fact file in `research/` with sources.
2. Write the script plus two ChatGPT handoff docs: `CHATGPT_1_SCRIPT_CHECK.md` (script check for human tone / AI slop) and `CHATGPT_2_IMAGE_PROMPTS.md` (a style setup message, then one prompt per image: top 35% dark for text, no text/logos/faces, red accent).
3. User returns ChatGPT's review → Claude merges it, overruling where it breaks facts or retention → user vets.
4. `node tools/sfx.mjs <film>` reads `audio.json` and makes ElevenLabs SFX + music. Raw clips vary from -4 to -34 LUFS, so normalise copies into `sfxn/` before mixing.
5. `script.json` lines carry `dur` seconds (no audio timing). Composition `F1Sepang`; render ~5 min for 91s at 60fps.

**Why:** the user wanted better visuals and no voice retakes.
**How to apply:** for a new silent film, copy the f1sepang structure (F1Film.tsx + Graphics.tsx). ChatGPT may save images under `~/Documents/Codex/<date>/.../outputs/` rather than Downloads.

**Bold variant (user asked for "more sound, transition, more bold", 9 Oct 2026):** see `studio/src/films/gajimin/`. It's pure motion graphics with no images: a transition on every line (whip, rise or zoom), stripe wipes at chapter starts, an SFX on every number, shake and flash on impacts, amber highlight boxes. Shared effects live in `studio/src/components/fx.tsx` and the logo in `components/PaksiLogo.tsx`. The user picked no-images for speed. ElevenLabs music sometimes returns 429; retry.

Related: [[feedback-paksi-script-voice]] [[feedback-no-teaser-chips]]
