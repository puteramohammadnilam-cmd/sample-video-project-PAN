---
name: feedback-1080p-only
description: "From 14 Oct 2026 deliver only the full 1080p files, no _mobile copies; finish with NO_MOBILE=1 tools/finish.sh"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 9e00aed1-134b-4923-9641-9a264bc5b0c8
  modified: 2026-10-31T22:36:28.720Z
---

On 14 Oct 2026 (jerebu "Ya, tapi" film) the user said "only provide 1080p" when asking for the no-music and phonk versions.

**Why:** the user posts the 1080p file; the 720p-ish `_mobile` copy is clutter in the output folder.

**How to apply:**
- Run `NO_MOBILE=1 tools/finish.sh <raw> <out>` (switch added 14 Oct 2026); it still does the -14 LUFS, 48 kHz finish.
- `tools/nomusic.sh` still moves a `_mobile` file; render manually or set NO_MOBILE and skip that mv.
- Output folder then holds `PAKSI_<slug>_nomusic.mp4` (plus `_phonk.mp4` when asked), cover, captions, `_raw/`.
- If a later request explicitly wants a phone copy, make it again.
- Phone transfer (1 Nov 2026, "i need to open at my phone"): SendUserFile caps at 30 MB, so a 44 MB FOKUS never reached the phone. When the mp4 is over ~28 MB, also make a send-only copy in the scratchpad: 1080p, same fps, libx265 two-pass at the bitrate that lands ~27 MB, `-tag:v hvc1 -c:a copy -movflags +faststart`. Send that; keep it out of the output folder. The user may post it straight from the phone.

Related: [[feedback-output-folders]] [[feedback-audio-48k]] [[feedback-nomusic-reuse-sfx]]

**Phone playback (8 Nov 2026):** any extra re-encode (e.g. to get under 30 MB) must force `-profile:v high -level:v 4.2`. A plain `libx264 -preset slow` encode of 1080x1920 60 fps came out at level 5.0 and the user's phone would not open it (RADAR roti). Check `ffprobe ... level` = 42 before sending, like the raw render and finish.sh output.
