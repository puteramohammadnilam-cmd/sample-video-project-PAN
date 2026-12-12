---
name: feedback-stage-tall
description: "DEFAULT for new RADARs since 30 Oct 2026: stage 'tall' (text block drops 150 px, bigger map/3D stage, series tag shrinks to a chip) + hero contrast in 3D (dim backdrop, heavy hero lines, closer establishing camera); old films untouched"
metadata:
  node_type: memory
  type: feedback
  originSessionId: bf6ce4ea-4c49-421d-a706-3047e84013f2
  modified: 2026-10-30T06:12:50.402Z
---

On 30 Oct 2026 the user approved the LPG before/after board (`studio/out/_mockups/stage_tall/`) and made it the default for every NEW RADAR. Old posted films stay as they are, so the setting is opt-in and their re-renders don't change.

**Why:** the lower third of the frame was empty black under the v2 text block, the 3D hero (the LPG store) read at about 100 px, and the luggage tag sat on the story area for the whole video.

**How to apply (new RADARs only):**
- Set `stage: 'tall'` on the Story, alongside `look: 'v2'`, `motion: 'grammar'`, `label` and `coverCard`. The engine (`films/radar/Radar.tsx`) then:
  - drops the text block by `TALL_DROP` (150 px), so it ends at about y 1510, still clear of TikTok's caption;
  - moves the bottom shade and the seal limit down with it;
  - shrinks the tag to a 0.5 chip from 3.0 to 3.6 s and fades the "SIRI PAKSI" kicker. The cover card keeps the full tag for the grid.
- Overlay layout:
  - The free band runs y 400 to 1060.
  - Story rows go down to about y 1020.
  - Callouts right of x 840 sit below `TAG_CHIP_CLEAR` (y 480).
  - A 3D canvas can run `{top: 360, h: 860}`.
- Hero contrast for any 3D scene:
  - One hero object per scene.
  - The backdrop (trees, other buildings) drops to about 0.4 opacity.
  - The hero gets about 2x the outline and line width, a white rim, and a brighter single path into it.
  - The establishing camera sits close enough that the hero is about 180 px or more across at first sight. Pull the first keys toward the target (`pull(k, 0.65)`).
- References:
  - Map template: `films/radar/stories_sawit_v2.tsx`.
  - 3D reference: `films/radar/stories_lpg_tall.tsx` (comp `RadarLpgTall`, not for posting). It uses the `hero`, `box` and `keys` options in `lpg/Lpg3D.tsx`.

**From 30 Oct 2026 the dive also uses `locator` ([[feedback-locator-dive]]); the template for new RADARs is now `films/radar/stories_lpg_locator.tsx`.**

Related: [[feedback-locator-dive]] [[feedback-key-visual-v2]] [[paksi-short-edition]] [[feedback-design-placement]] [[feedback-moving-background]] [[paksi-skills]]
