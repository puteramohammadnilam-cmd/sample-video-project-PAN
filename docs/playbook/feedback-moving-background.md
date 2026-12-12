---
name: feedback-moving-background
description: No static backgrounds in RADARs; the map camera keeps moving under every beat and scrims stay light enough to show it
metadata:
  node_type: memory
  type: feedback
  originSessionId: 173b5c53-7257-4c8b-8abf-7db03afc7258
  modified: 2026-10-27T03:30:22.779Z
---

On 27 Okt 2026 (RADAR 28,401 lesen) the user said: "i dont like the background is static like that, if can have a bit move around or have things move". v1 had a near-still camera (26,000 to 23,000 km over 30 s) and a 94% black scrim behind the data beats, so the frame looked frozen.

**Why:** a frozen frame reads as a slide, not a video; viewers scroll.

**How to apply:**
- Give `cam` a real path through the whole video: 5 or 6 long sine moves (each ≥2 s, dives ≥2.4 s per [[feedback-slower-camera]]) that drift across the story's places under every beat, not one slow push.
- Data-beat scrims at about 0.8, not 0.94, so the moving map shows behind bars, rows and boards. Check the text still reads in stills.
- Small literal motion on still elements is fine: slow zoom on a person photo, marching dashes on an "unknown" outline. No decorative particles or glow ([[feedback-motion-literal]]).
- In grammar mode the overlay sits under the v2 text-block shade (dark from y 820, 0.86 at 1060), so keep story rows above about y 870 or they dim.
