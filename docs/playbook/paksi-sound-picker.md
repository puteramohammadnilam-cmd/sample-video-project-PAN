---
name: paksi-sound-picker
description: "DEFAULT new posts since 4 Nov 2026 - only the 32 Tactical and Stealth sounds (lib/sfxKit.ts), set kit:{style,seed}; old films untouched"
metadata:
  type: feedback
---

User, 4 Nov 2026: wanted alternatives "fit for modern warfare or hitman game sound", then "use all tactical and stealth only, use all tactical and stealth except satelite zoom, drone dive, military terminal, hud glitch". That leaves 32 sounds in `public/shared/sfxkit/`, listed in `studio/src/lib/sfxKit.ts`.

**Why:** the old core kit was repeating (whoosh 243, impact 176, type 171, ping 155, blip 120 uses across RADARs).

**How to apply (new posts only):**
- Set `kit: {style, seed}` on `Story` or `SilentConfig`. Claude picks the style: `tactical` for security, crime, war, world; `stealth` for money, politics, courts, investigations, victims. `seed` = the post's number in `_video-log.md`.
- One style and one sound per job in a post; the seed rotates pools so all get used. Engine built-in cues are remapped too.
- Cues: job names dive, hit, type, pin, tick, cut (old core names map). Ambience such as `rain` throws at bundle time because the user said kit only.
- Hero SFX column in the log: `kit stealth 112`. The "never same as the 2 posts before" rule holds through the seed within a style.
- Tactical dive has only jet and high wind after the user's removals, so high wind is shared with stealth.
- Checks: `tools/check_moverule.sh` runs `sfxKit.check.ts`.

Claude can't hear audio: judge generated sound by peak, level above 200 Hz and waveform. ElevenLabs at 0.5 s gave near-silent clips, "sub" prompts a phone-inaudible hum, single piano notes near silence; ask for 1 s or more with "followed by silence", then trim. Picker page: https://claude.ai/artifact/C2Cfta1SwHUVX4giiv2WK1. Old clips: `public/sfxpick/sfx/`.

Related: [[feedback-nomusic-reuse-sfx]] [[paksi-trending-sound]]
