---
name: feedback-3d-physics
description: 3D animations must obey a bit of real physics — no passing through, grounded, no instant moves; enforced by components/three/physics.ts assertPhysics
metadata:
  type: feedback
---

On 24 Oct 2026 the user asked that future 3D animation follow rules "where dont go through if collided with each other etc. like real physics a bit".

**Why:** objects clipping through each other or teleporting make the ink-3D scenes look fake. The first run of the guard caught both faults in the delivered Ketamin RADAR: patrol boats on a 22 m orbit sailed through the 57 m tanker, and they rushed 90 m in 1.6 s (~70 m/s², 9× a hard brake). The posted video has these; fixed in source (orbit 36 m, arrival over the whole beat).

**How to apply (every new 3D scene, RADAR or film):**
- Declare each moving object as a `Body` (size from its real geometry, `centre` offset, `at(t)` from the same function that places the mesh) and call `assertPhysics(name, bodies, span)` inside the scene's render (example: `kapalBodies` in films/radar/kapal/Kapal3D.tsx, called in stories_ketamin Set3D).
- Rules: solid (yawed boxes, 0.5 m clearance), grounded (`ground(x,z)` for road/deck/sea, ±0.3 m), mass (≤ 8 m/s² default; give ships/trains a lower `maxAccel`). Intended contact → `contacts`; cargo riding a vehicle is part of it.
- Dropped/let-go things use `fall()` (real gravity + one small bounce), not a pop-in.
- Self-check: `node tools/physics_check.mjs`.
- Old scenes (Ambulans3D, Train3D, City3D, Pudu3D, Farm3D, inkline) are not wired yet: add bodies when one is reused.

Related: [[feedback-motion-literal]] [[feedback-slower-camera]] [[feedback-design-placement]] [[paksi-blender]]
