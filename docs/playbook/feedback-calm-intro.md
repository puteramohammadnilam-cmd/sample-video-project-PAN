---
name: feedback-calm-intro
description: User hates rushed RADAR openings (28 Okt 2026): emblem shown properly on a sharp, still map, then pins held; engine rule intro 'calm'
metadata:
  type: feedback
---

The user said the RADAR intros for the past few videos were "super rushed" and did a "sloppy job" showing the map and the emblem (28 Okt 2026, after the cash-at-CIQ-BSI post). What the frames showed: the state seal up ~1 s while the camera dived, over a grey blurry relief texture (too coarse at that zoom), and pins popping in during the move.

**Why:** the opening tells the viewer where the story is; a flashing emblem over mush looks careless and template-made.

**How to apply:**
- New RADARs set `intro: 'calm'` on the Story (studio/src/films/radar/Radar.tsx). The engine then refuses to render unless every seal is up ≥2.6 s over a still camera and every pin is fully shown ≥1.2 s on a still map.
- Recipe: seal ~0.15 to 2.75 s on a still establishing view, one gentle zoom (≤4x, ≥2 s), pins appear as it settles and hold, first story beat ~6 to 6.5 s.
- Make the map sharp at the intro zoom: build an area texture with tools/sat_tex.py (run from an empty scratch folder with plain python3; the CLT python3 has numpy only via user site, so -I fails and -P does not exist) or radar_tex.py relief. Example: public/radar/jb_sat.jpg (z13, box 103.35,1.15 to 104.15,1.75) for JB, the Causeway and Singapore.
- Related: [[feedback-slower-camera]] [[feedback-emblems-flags-default]] [[feedback-moving-background]]
