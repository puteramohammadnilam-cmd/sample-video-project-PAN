---
name: feedback-cover-frame
description: "Every PAKSI film opens with a 0.5 s static cover card (topic photo + short headline) so the platform cover/thumbnail is designed, not random"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-09T20:21:59.746Z
---

On 10 Oct 2026 (STR & SARA film) the user asked for "a 0.5 second split to have a cover page topic photo for the video." They then confirmed: "make sure to add cover for all future videos."

**Why:** TikTok and Reels take the cover from a video frame, and an auto-picked frame looks random on the profile grid and in search.

**How to apply:**
- Use `components/silent/Cover.tsx` through `makeSilentFilm({... cover: {component, seconds: 0.5, sfx: 'impact'}})`. Register the composition with `silentTimeline(lines, fps, COVER_S)`.
- Use a real topic photo: an official clip frame with the mouth closed, or a Commons photo of the official.
- Headline: 3–6 words, with a question or tension. The last line goes in the amber box.
- Keep everything inside the 3:4 grid crop (y 240–1680) and above y about 1550, where the caption overlay sits.
- Export the cover PNG (frame 0.2 s) to `out/<film>_cover.png` for Reels/Shorts upload.
- Do not claim more in the headline than the facts support (STR/SARA used "NAIK ATAU SAMA?", not "STR turun", because STR only fell for some categories).

Related: [[feedback-house-style-cukai]] [[paksi-brand-palette]] [[paksi-asset-rules]]
