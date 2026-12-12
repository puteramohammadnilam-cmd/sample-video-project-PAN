---
name: paksi-smooth-3d
description: "DEFAULT for new 3D scenes since 13 Dec 2026 (user-approved, all five incl. shutter): SMOOTH_DEFAULT = smooth camera path, stable lines, density fade, round wheels, camera shutter"
metadata:
  node_type: memory
  type: project
  originSessionId: 6f809165-d7bf-49b7-a26f-79b404d0fb9f
  modified: 2026-12-12T22:44:20.495Z
---

**DEFAULT for new 3D scenes since 13 Dec 2026.** Fable 5.2 reviewed the ink-line sets and ranked the fixes. The user saw before/after clips of the LPG dive and the Nvidia gate set C06, plus stills, and picked "All five incl. shutter" as the default. Old films stay unset and render pixel-identical.

**Why:**
- The camera stopped and started at every key.
- The LPG dive slammed to a stop on landing.
- Thin and dense lines flickered and made moiré in fast moves.
- Tyres were 20-sided.

**How to apply:**
- Wrap every new 3D scene (FOKUS/KUPAS set or RADAR hero) in `<Smooth3D.Provider value={SMOOTH_DEFAULT}>` from `studio/src/components/three/Smooth3D.ts`.
- R3F does not carry the context into the canvas, so the canvas provides it again inside `ThreeCanvas`. It also:
  - passes `path` to `poseAt`, `assertCamera` and `assertLabels`;
  - sets `spacing` on dense line sets;
  - mounts `<Shutter poseAt>`.
- Copy `GateStage` in `films/cipfokusv2/Gate3D.tsx` or `LpgCanvas` in `films/radar/lpg/Lpg3D.tsx`.
- The paksi-audit "3D set" bullet has the checks.

**The five picks:**
- **path:** monotone cubic camera curve, distance eased in log space. Bends around objects (`via`) are kept exact.
- **stable:** 1.4 px line floor, plus anti-aliased tone steps.
- **density:** dense line sets fade to 30% when tighter than 3–7 px.
- **round:** 48-sided wheels.
- **shutter:** 6 sub-frame camera samples averaged. This is camera blur only; moving objects are not blurred.

**Cost:**
- Path, stable, density and round together add about 10–20% render time.
- Shutter makes moving frames 2–3× slower: C06 4 s went from 21 s to 68 s at concurrency 2. Held frames cost nothing extra.
- No WebGL context loss at concurrency 2 on the M1.

**Dropped and not built:**
- Alpha-to-coverage was dropped: it put bright dots where translucent lines meet.
- Not built: pick #5, a toned ground and shadows for the solo LPG and Kapal scenes.
- Not tried, per Fable: dpr 3, FXAA/SMAA, Remotion CameraMotionBlur around ThreeCanvas.

Related: [[paksi-3d-set-v2]], [[feedback-slower-camera]], [[feedback-3d-physics]], [[feedback-fable-review]].
