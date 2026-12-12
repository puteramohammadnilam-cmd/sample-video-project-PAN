---
name: paksi-trending-sound
description: "PAKSI's TikTok is a personal (not business) account; trending sounds are added in-app over a music-free export, never downloaded and baked in"
metadata:
  node_type: memory
  type: project
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-11T17:39:47.476Z
---

On 12 Oct 2026 the user asked about downloading TikTok music into the films to help them go viral. They then confirmed PAKSI's TikTok is a **personal account, not a Business account**, so the full TikTok sound library is available in the app.

**Approach agreed:**
- Never download or bake in TikTok songs. They show up as "original sound" (no link to the trending sound page) and risk a copyright mute.
- For each film, also deliver a music-free export: `PAKSI_<slug>_nomusic_mobile.mp4`, with SFX and official clips only.
  - Made with `tools/nomusic.sh <CompositionId> <slug> <out-folder>`: the same render with `--props '{"fps":60,"noMusic":true}'` (engine flag in `makeSilentFilm`), then `tools/finish.sh`.
- The user adds a trending sound in-app at about 15–25% volume so the clips stay audible.
- The version with our own ElevenLabs score stays the default for Threads and anywhere without an added sound.

Related: [[feedback-output-folders]] [[feedback-audio-48k]]

**Update 12 Oct 2026:** the user now wants only the no-music version delivered; see [[feedback-nomusic-reuse-sfx]].

**Update 13 Oct 2026 (phonk):** the user asked for viral phonk ripped from YouTube; Claude declined copyrighted rips (also muted/no trend link on TikTok) and instead built a CC-licensed phonk library: 9 tracks (CC0/CC BY, from Openverse — Wikimedia Commons/Freesound, mostly Alexi Action) in `studio/public/shared/music/phonk_XX_*.{ogg,opus,mp3}`, licences logged in `licenses.json`, 20 s previews in `studio/out/_phonk_previews/`. CC BY needs the credit line in the caption. Pixabay is behind a Cloudflare check (can't fetch). Option C (own PAKSI phonk via one ElevenLabs generation) still open.
- **Approved by the user (13 Oct 2026): tracks 1, 2, 4, 6, 7, 8, 9** (not 3 Negative, not 5 Krush Me). First use: #8 "current" (WhiteWhyne, CC BY 3.0) on the Pahang scam trio, drop synced to the camera landing; engine `Story.music {src, start, vol}`. Phonk versions are delivered alongside the no-music version, with a `caption_tiktok_ig_phonk.txt` carrying the CC BY credit.
