---
name: feedback-key-visual-v2
description: "Key-visual review 17 Oct 2026, approved fixes (cover card, type floor, declutter, sans headlines, amber budget for UI only) BUT keep the old map look (amber country fill, hotspots, pins, stamps) so the story is shown on the map"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 78302c85-9e65-4ffb-888b-72fb1f577072
  modified: 2026-10-17T03:08:14.030Z
---

On 17 Oct 2026 the user reviewed the before/after boards (`studio/out/_mockups/key_visuals/`, mockup code `studio/src/films/kvmock/`). They said they like it overall and approve the fixes, with one exception: **the map design was better before**. Map indications must stay visible, as in the Indonesia case: amber country fill, amber hotspots, amber pins with labels, and the stamp on the map.

**Why:** the map is where PAKSI shows the story. The subdued after-map (fill 0.3, dim hotspots, white pins) hid the point being made.

**How to apply (new posts only):**
- Approved:
  1. A designed cover card in each RADAR. **Moved to the FRONT (first 0.3 s) on 17 Oct 2026:** the user found the end card weird because it flashed when the video looped. Pick frame 0 in TikTok's cover picker and export the cover PNG at 0.15 s.
  2. 2 to 4 words or one number plus a real hero per cover. Map covers show the story's highlight: the lit country or state, pins, light columns. Rotate 2 or 3 layouts.
  3. Type floor: 28 px for anything meant to be read, 22 px for labels.
  4. Declutter: no barcode, micro text or source pill in the text block, and a brief of 15 words or fewer.
  5. Sans 800 headlines, with mono for the data layer only.
- The amber budget applies to UI chrome only (chips, borders, text, cards), with one amber hero in the text and chips.
- The map layer keeps the old amber look: country fill, hotspots, pins, stamps.
- The HUD-versus-paper rule is relaxed for maps: stamps on the map are fine.

Related: [[paksi-series-library]] [[paksi-short-edition]] [[feedback-design-placement]] [[feedback-cover-frame]]

**Built 17 Oct 2026 as `look: 'v2'`** (see [[paksi-short-edition]]). **The user approved it as the DEFAULT for every new RADAR on 17 Oct 2026.** Every new Story sets `motion: 'grammar'`, `look: 'v2'`, `label` and a `coverCard`, rotating layouts A, B and C. Template: `studio/src/films/radar/stories_sawit_v2.tsx`. Old posted stories stay on v1, so re-renders don't change. **From 30 Oct 2026 new RADARs also set `stage: 'tall'` (see [[feedback-stage-tall]]).**

**7 Nov 2026:** the shared parts still under the label floor (SilentFilm source line, chapter label, series tag, disclosure; Cover face tag and credit; FollowPill handle in RADAR and FOKUS) get the 22 px floor (`LABEL_PX` in lib/theme.ts) only with the opt-in `floor: true` on Story / SilentConfig and `floor` on Cover. Unset keeps posted films' re-renders unchanged. New films set it.
