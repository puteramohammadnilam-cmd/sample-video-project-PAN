---
name: feedback-nomusic-reuse-sfx
description: From 12 Oct 2026 deliver only the no-music version of videos, and reuse existing SFX/music instead of generating new ElevenLabs audio (save credits)
metadata:
  type: feedback
---

On 12 Oct 2026 the user said: "in the future just give me a non music style and make sure if we can reuse sounds that have been used before, dont take new ones from eleven labs to conserve tokens".

**Why:** the user adds a trending sound in-app anyway ([[paksi-trending-sound]]), and ElevenLabs credits cost money.

**How to apply:**
- Render and deliver only the `_nomusic` version (SFX + official clips, no music bed): props `{"noMusic": true}`. Skip the music render entirely; the folder holds `PAKSI_<slug>_nomusic.mp4`, `_nomusic_mobile.mp4`, cover, captions, `_raw/`.
- Reuse existing sounds first: 112 SFX already exist in `studio/public/<film>/sfx/` (normalised copies in `sfxn/`); their descriptions are in `studio/src/films/<film>/audio.json`. Copy or reference the closest match; RADAR shorts use `public/radar/sfxn/` (ping, decode, whoosh, impact, tear, blip, type).
- Only call ElevenLabs (`tools/sfx.mjs`) when nothing existing fits, and say so to the user first.

Related: [[paksi-trending-sound]] [[feedback-output-folders]] [[paksi-short-edition]]

**Update 4 Nov 2026:** new posts use only the sound kit, see [[paksi-sound-picker]]. The no-music rule and asking before new ElevenLabs batches still hold.
