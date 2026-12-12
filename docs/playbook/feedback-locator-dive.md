---
name: feedback-locator-dive
description: "DEFAULT for new RADARs since 30 Oct 2026: Story `locator` (place ladder, district ring, target box that becomes the 3D frame, KLIA-style anchors with measured line, sharp pins) + two-level satellite; engine moveRule bans empty dives"
metadata:
  node_type: memory
  type: feedback
  originSessionId: bf6ce4ea-4c49-421d-a706-3047e84013f2
  modified: 2026-11-01T11:05:27.710Z
---

On 30 Oct 2026 the user called the old map zoom "slop": the camera dived in and the frame showed only blurred terrain. They approved locator dive v3 (LPG intro, `studio/out/_mockups/locator_dive/`) as the default for every NEW RADAR. Old films stay untouched, because the setting is opt-in.

**Why:** a camera move with nothing changing on screen tells the viewer nothing. The zoom should answer "where is this" on the way down.

**How to apply (new RADARs):**
- Set `locator` on the Story. The type is `Locator` in `films/radar/fxLocator.tsx`, and the engine draws it. Template: `films/radar/stories_lpg_locator.tsx`.
  - `ladder`: the place path from country down to town, each step timed to the scale the camera passes. It sits on a dark chip under the date.
  - `ring`: the district outline, from `research/geo/mys_adm2_full.geojson`. Fade it out before the close-up and let the state border carry the line from there.
  - `box`: a target box on the ground. With `into`, its corners become the next scene's frame, e.g. the 3D stage `[64, 380, 1016, 1100]`.
  - `anchors`: places viewers know (KLIA, a highway, a town).
    - Give each one `origin` for the dashed measured line.
    - Give it `dist` for the distance. Once the place leaves the top of the frame it becomes an edge chip with an arrow and the distance.
    - Compute the distance and state from where, e.g. "11 KM DARI SUNGAI PELEK".
  - The engine draws the story's pins in the screen layer, so they stay sharp during the dive.
- Imagery:
  - Wide patch: `tools/sat_tex.py` at z12, with a box that covers the whole opening frame.
  - Close patch: since 1 Nov 2026 Esri z16 (2.4 m) via `tools/sat_tex.py 16 <box> 0 <out>` + Story `map: 'hd'`, fading in mid-dive via Patch `show` plus an hl key. The old z14 Sentinel-2 chip was too soft; see [[feedback-map-hd]].
  - Masks: `tools/radar_tex.py mask` built from `mys_adm1_full.geojson`.
  - Check that the patch edges stay off-frame by projecting the box corners (node + three); see the `edge.cjs` approach in the session.
  - Run the python tools from an empty folder with plain python3.
- Opening view: frame the district inside the stage band, not under the text block.
- Engine check (`moveRule`, on whenever `locator` is set):
  - It covers every camera move that zooms 2x or more, or pans one frame width or more.
  - During that move, something must be on screen: a pin, seal, badge, flight, locator ring, box or anchor, or a card or photo.
  - Gaps of up to 0.3 s are allowed.
  - It doesn't see story overlays, so anchor those beats with a locator element.
  - Self-check: `tools/check_moverule.sh`.
- Known limit: the open boundary data is about 1 km accurate. Overpass (exact OSM) is often overloaded, and reading the local `.osm.pbf` would need pyosmium, which isn't installed.

Related: [[feedback-stage-tall]] [[feedback-calm-intro]] [[feedback-slower-camera]] [[feedback-moving-background]] [[feedback-motion-literal]] [[paksi-short-edition]] [[paksi-skills]]
