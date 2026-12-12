---
name: paksi-3d-terrain
description: Real 3D terrain in PAKSI films (AWS terrarium tiles → heights JSON + baked hillshade) and the R3F texture-loading gotcha in Remotion
metadata:
  node_type: memory
  type: reference
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-11T13:22:23.147Z
---

First built for the Nepal film (`films/nepal/Terrain.tsx`, 11 Oct 2026). It is reusable for any place-based story (floods, landslides, borders, haze sources).

- **Tiles:** `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png`. No key needed. Height = R·256 + G + B/256 − 32768 m.
  - z12 with 6×6 tiles covers about 51 km square.
  - Credit on screen: "Rupa bumi: AWS Terrain Tiles (SRTM)".
- **Build script:** `tools/build_terrain_nepal.py` (tile range and waypoints are hard-coded for Rasuwa; copy and edit for a new place). Needs numpy and PIL from the tools venv. It writes:
  - a heights grid JSON imported into TSX;
  - a baked hillshade JPG (sun from the NW, warm near-black, snow above about 4,700 m);
  - a river or flood path traced by Dijkstra least-cost over height, through waypoints.
  - The grid size must divide the mosaic (1536 → 384). 320 left the heights covering only 83% of the area.
- **Render:** `PlaneGeometry` rotated −90° on X, then set each vertex Y from the grid, with `meshBasicMaterial` and the baked map (no lights needed).
  - Draw paths as `TubeGeometry`, revealed with `setDrawRange`. Use `depthTest={false}` so ridges don't hide the line.
  - Camera from the SW, so a NE→SW river runs top-to-bottom on a 9:16 frame. Check poses with `tools/terrain_proj.mjs` (run from `studio/`) before rendering stills.
- **Gotcha:** load textures with R3F `useLoader(TextureLoader, staticFile(...))` inside `ThreeCanvas`. Its built-in Suspense holds `delayRender`.
  - A hand-rolled TextureLoader + `delayRender` + `setState` reached the frame too late. Stills came out black or magenta even with a double-rAF `continueRender`.
- Fog must start beyond the camera distance (about 60–90 units at 1 unit = 1 km), or the ground renders black.

Related: [[paksi-video-clips]] [[feedback-push-creative-each-film]]
