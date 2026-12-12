---
name: feedback-state-dive
description: "DEFAULT for new RADARs since 1 Nov 2026 - open on the WHOLE negeri (states.json, 16 prebuilt) then a seamless tone-matched dive (tools/state_tex.py dive); template stories_state_dive.tsx"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 7dea4f51-5a88-4440-980a-13d029c7f9e5
  modified: 2026-11-01T12:51:21.583Z
---

User (1 Nov 2026): "for each state... a perfect visual of the whole state and not zoomed in version... make sure it zoomed in seamlessly". Kinabalu had opened on a red-tinted chunk of Sabah at 170 km, so the state's shape never showed.

**Why:** viewers should see which negeri this is, as a whole shape, before the camera dives in. A blurry or flickering level mid-zoom breaks the HD look ([[feedback-map-hd]]).

**How to apply (new RADARs; old films untouched):**
- Opening: `cam[0]` (and the seal hold) = `stateView('<label>')` from `films/radar/states.ts`.
  - All 16 negeri are prebuilt: `public/radar/states/<slug>.jpg` + `_mask.png`, Esri, about 2600x3730.
  - The registry `films/radar/states.json` is keyed by seal labels (Melaka, Pulau Pinang; file slugs malacca, penang). It holds the box, view {lat, lon, alt} and texelM.
  - Each state fits 920x600 px around the camera target.
- Dive: `/usr/bin/python3 tools/state_tex.py dive '<label>' <lat> <lon> <slug>` builds nested levels (each 4x sharper, the last Esri z16 2.4 m), sized so every altitude stays sharp, tone-matched to the parent level. It writes `films/radar/<slug>/dive.json`.
- In the story: `patches: [WORLD, ...divePatches(DIVE)]`, `hl: maskHl(PATCHES, fn)`, `map: 'hd'`. Credit "IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS".
- `mapRule` checks the whole camera path: 1.5x on holds, 2.5x in big moves.
- Speed: the first demo dived 238x in 2.5 s and the map smeared mid-dive, even with sharp textures, because of the engine speed blur.
  - `diveRule` (map 'hd') now requires ≥ 0.75 · ln(zoom) s per dive (Sabah: 4.1 s).
  - Set `pan: 0.35` (CamKey field, globe.tsx) on the landing key, so the ~90 km slide from the state centre finishes while the camera is still high. The default 0.7 is for old films.
  - With both, every frame of the demo reads.
- 3D relief (user approved, 1 Nov 2026):
  - `state_tex.py dive` also writes a 16-bit height PNG per level (RG packed, true scale, `reliefKm` = state max), plus 96-wide `ground` grids in dive.json.
  - Story `relief: diveRelief(DIVE)` makes the engine:
    - lift the camera target (smooth grid);
    - project every pin, badge, seal, locator element and overlay at true ground height;
    - cut holes in coarser levels under finer ones;
    - polygon-offset dive stacks (old stories untouched);
    - check camera clearance ≥ 0.5 km.
  - Found 1 Nov: pins drawn at sea level on a tilted mountain sit km off. The posted Kinabalu film (old relief, no pin lift) likely had Sayat-Sayat on the lower forest.
  - Costs: a dive build takes about 2 min, and height PNGs add about 26 MB. The finest level's DEM is 30 m, so ridges can facet slightly; unlit, so barely visible.
  - Demo frame-diff showed no flicker spikes during the dive.
- Built in parallel by agents ([[feedback-parallel-agents]]). Each dive takes about 1 min with cached tiles; terrarium tiles are pre-fetched in parallel by state_tex.py.

Related: [[feedback-locator-dive]], [[feedback-calm-intro]], [[feedback-emblems-flags-default]].

**Closer landing on one building (14 Nov 2026, RADAR Hospital Pasir Gudang):** `state_tex.py dive` stops at Esri z16 (2.4 m), which only holds sharp down to about 5.7 km. `/usr/bin/python3 tools/dive_z17.py <slug> [margin]` appends one z17 level (1.19 m, tone-matched, with mask, height and ground grid) to an existing `dive.json`, so the camera can hold at 3 km and a single block fills the stage; `divePatches` and `diveRelief` take the fifth level as is and `mapRule` passed. Standing objects drawn through `proj(lat, lon, altKm)` (altKm is height above the ground) have no screen height at tilt 0, so tip the camera first (`orbit` to tilt 54 to 56) and only then land them.
