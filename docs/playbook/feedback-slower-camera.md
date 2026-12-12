---
name: feedback-slower-camera
description: "User finds fast map/camera motion (pan, zoom, rotation) too fast; keep moves slow and smooth in RADAR shorts and map scenes"
metadata:
  node_type: memory
  type: feedback
  originSessionId: d89bc0f0-9484-4a12-94cb-dae29500735a
  modified: 2026-10-12T04:28:57.358Z
---

On 12 Oct 2026, after the first PAKSI RADAR shorts, the user said the rotating / pan / zoom motion was too fast ("make it a lil bit slow").

**Why:** a 10× globe dive in 1.3 s with cubic easing whipped past before the eye could settle; it read as frantic rather than "radar calm".

**How to apply:**
- Opening globe dive at least ~2.4 s; other camera moves ~2 s or more; prefer one wide hold that shows several pins over many short hops.
- Sine in-out easing (gentler peak speed) for camera keys, not cubic.
- Radar-scope sweep ~6 s per turn; plane flybys ~2.5 s.
- If a story needs more moves than 16 s allows, cut a move rather than speed them up.

Related: [[paksi-short-edition]] [[feedback-animate-subject-on-map]]
