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
  - Costs: a dive build takes about 2 min, and height PNGs add about 26 MB. The finest level's DEM is 30 m, so ridges can facet slightly (the hillshade smooths slopes at 30 m, so no facets show).
  - **Hillshade (DEFAULT for new RADARs since 13 Dec 2026, user-approved):** relief was unlit, so tilted mountains read as a flat photo. Set `shade: DIVE_SHADE` (0.6, `states.ts`) next to `relief`.
    - `state_tex.py dive` bakes `<name>_s.png` per level and lists it in dive.json. Old dives: `/usr/bin/python3 tools/state_tex.py shade <slug>` (~10 s). Self-check `tools/shade_check.py`.
    - Strength 1.0 blacks out the shadow side of a summit; 0.6 keeps detail.
    - Mid-tones only (Fable review, 13 Dec 2026): the shader skips deep shadows, cloud and bright rock, so matching the photo's sun no longer double-darkens. Pure black at 9 km fell from 13.3% to 0.1%, and clouds no longer streak.
    - Sun from the ENE (az 60, alt 50), because the Esri photos have the sun baked in from NNE to E (measured on Sabah, Perak, Pahang, Sarawak). The usual NW map light fought the photo.
    - Baked, not computed in the shader: the 16-bit height PNG is split across two bytes, and GPU mipmaps round each byte (±8 m garbage far off).
    - shade 0 (old films) is pixel-identical to before; shade maps load only when shade > 0. Set without maps, the engine throws.
    - Ridge/valley term (Fable review, 13 Dec 2026, in every shade map since): ridges lift and valleys sink whatever the sun, so ridgelines read at 30-160 km. Ridge-scale contrast rose 6-15% with no clipping.
      - It compares height with its local mean at 400 m and 2 km (`RIDGE_M` in `tools/state_tex.py`). Each mean is blurred once, on the coarsest level that resolves it, and shared down the levels, so they agree where one fades into the next.
      - Blurring each level alone fakes a dark valley along the edges of small levels: a seam 15.4 in the self-check, against 0.27 shared.
      - In the shader, shading-driven brightening rolls off above luminance 0.8, so summit granite no longer clips white.
      - Self-check: `/usr/bin/python3 tools/shade_check.py`. Re-bake a dive with `state_tex.py shade <slug>`.
  - **Haze (DEFAULT for new RADARs since 13 Dec 2026, user-approved after a Fable review):** set `haze: DIVE_HAZE` (1.0, `states.ts`). On tilted views, ground beyond the camera target fades to warm dark grey: depth, and a calmer map behind the header chips.
    - The target and pins stay crisp (0.24/255, the dither), the top-down opening is unchanged, and 9 km close-ups are barely touched.
    - It fades by distance relative to the target distance, from 1.1x, with a steep ramp (RATE 6, max 0.6). Peaks keep 0.6 of it. Constants are in `globe.tsx`.
    - A static ±0.5/255 dither comes with it, so H.264 doesn't band. A 60 fps dive clip showed no pop at the level handoff.
    - haze 0 (old films) is pixel-identical.
  - **Dense mesh (DEFAULT for new RADARs since 13 Dec 2026, user-approved after a Fable review):** set `mesh: DIVE_MESH` ('dense', `states.ts`). Each relief patch gets about 650k vertices in square cells (`DENSE_VERTS` in `globe.tsx`), so ridges and summits follow the height map.
    - The old mesh was 360 x 300, with 300 rows on the taller N-S side: 135 x 232 m cells on a 24 m height map at dive2.
    - Against a 3M-vertex reference, the error fell 65-74% at 12-160 km and 19% at 9 km (there the old cells were already 8 x 14 m).
    - Cost on an M1 with 8 GB at concurrency 2: about 15% slower renders and about +113 MB GPU for a 5-level dive. No context loss, and no pop at level handoffs.
    - Unset (old films) is pixel-identical.
  - **GLO-30 heights (DEFAULT for new dives since 13 Dec 2026, user-approved after a Fable review):** `tools/state_tex.py dive` reads Copernicus GLO-30 for dive levels with texels under 20 m (`GLO_FROM_M`), heights and ground grid both, so pins stand on the drawn ground. The state level and the wide dive1 keep terrarium.
    - Why: terrarium is SRTM, whose voids on steep peaks are filled smooth. Kinabalu's Low's Gully (~1 km deep) came out a gentle slope with the gully photo smeared over it; GLO-30 draws the chasm. Summit levels differed by 330-390 m (p95). Ground at Sayat-Sayat: 3,673 m (true 3,668).
    - Tiles (1 x 1 deg, 25-50 MB) download once into `research/geo/glo30`; sea tiles do not exist and read 0. `--srtm` builds the old way. Old dives keep their PNGs, nothing is re-built.
    - Steep walls now show the photo stretched down the cliff (the orthophoto has no pixels for a vertical face): expected.
    - Credit in the caption when a GLO-30 dive is used: "Data ketinggian: Copernicus DEM GLO-30 (ESA)." next to the Esri satellite credit.
    - Self-check: `/usr/bin/python3 tools/shade_check.py` (also checks GLO-30 sampling to 0.01 px, across a tile edge).
  - Demo frame-diff showed no flicker spikes during the dive.
- Built in parallel by agents ([[feedback-parallel-agents]]). Each dive takes about 1 min with cached tiles; terrarium tiles are pre-fetched in parallel by state_tex.py.

Related: [[feedback-locator-dive]], [[feedback-calm-intro]], [[feedback-emblems-flags-default]].

**Closer landing on one building (14 Nov 2026, RADAR Hospital Pasir Gudang):** `state_tex.py dive` stops at Esri z16 (2.4 m), which only holds sharp down to about 5.7 km. `/usr/bin/python3 tools/dive_z17.py <slug> [margin]` appends one z17 level (1.19 m, tone-matched, with mask, height and ground grid) to an existing `dive.json`, so the camera can hold at 3 km and a single block fills the stage; `divePatches` and `diveRelief` take the fifth level as is and `mapRule` passed. Standing objects drawn through `proj(lat, lon, altKm)` (altKm is height above the ground) have no screen height at tilt 0, so tip the camera first (`orbit` to tilt 54 to 56) and only then land them.
