---
name: paksi-3d-set-v2
description: "DEFAULT for new ink-line 3D sets since 14 Nov 2026 (user-approved): SetKit line tiers, painted plate words, toned ground, assertCamera + assertLabels; Remotion gotchas"
metadata:
  node_type: memory
  type: project
  originSessionId: f115bcf4-2bcb-470d-b326-4da07c65c68f
  modified: 2026-11-14T07:31:53.843Z
---

**DEFAULT for new 3D sets since 14 Nov 2026.** The user asked whether the 3D model, layers and visuals of the posted FOKUS Nvidia film needed work, said "fix all, show only the parts, show me the comparison", saw the v1 vs v2 sheets and clip, and answered "Yes, make default". The list of what v1 got wrong is my review; the approval of the v2 look is the user's.

**Why:** v1's two gates were told apart only by a thin arm, hero and scenery shared one line weight, models were boxy, nothing moved but the camera, objects floated on black, framing was loose, the camera passed 0.6 m from a lorry tail, and tags sat on the signs they named.

**How to apply:** build every new ink-line 3D set (FOKUS, KUPAS, RADAR) from these, and check the "3D set" bullet in the paksi-audit skill before render. Old films stay as they are.

**Where things live**
- Kit: `studio/src/films/inkline/kit/SetKit.tsx`: `HERO` / `STRUCT` / `FAINT` tiers; `Painted` + `useInkFonts` (words on a 3D plate); `Pool` (contact shadow or light on the ground), `Halo`; rack rows with LEDs, data hall fittings, gantry with sign plate, boom gates up or down, booth, flatbed lorry with spoked wheels, open AI server.
- Rules: `studio/src/components/three/takeRules.ts`: `poseAt` (keys with `via` Bezier bend), `assertCamera` (2 m from every body, keys in order, moves over 1 m last 2.4 s), `assertLabels` (no label over a plate quad, a chip or another label; lists every offending pair). They run in the scene's render beside `assertPhysics`.
- Reference scene: `studio/src/films/cipfokusv2/Gate3D.tsx` with `GateLabels.tsx` (Tag ranks main / sign / note, Tally, GroundWord with seal). Posted v1 is `films/cipfokus/`, untouched.
- Comparison of v1 and v2: `studio/out/_compare/2026-11-14_cip_v2/`.

**Design rules that came out of it**
- One state difference must read at thumb size: up vs down, white vs amber, flowing vs stopped.
- Ground is a toned `Ink` surface (apron 0.13, roads 0.27), or shadows and light pools cannot show.
- Gate words are painted on the plate; the HTML label gives the condition, beside or above the plate. One main label per beat.
- Size physics boxes from the drawn geometry (bumper, mirrors).
- Keep the dim blurred photo plate under the 3D chapter (`blur`, `botA: 0.95` in the film's Plate file) so it matches the 2D chapters with no grey band.
- A 30 m set tops out near 35 px per metre in the 1080 x 880 stage: for the final wide shot use the diagonal and one label at each end.
- No git in this project: copy a posted film's folder before changing it.

**v2.1, same day (user picked "Finish unbuilt parts"):** forklift with seated driver carries the last rack of the front row into the hall and its LEDs come on (`forkliftGeo`, `FORKLIFT`, `FORK_WHEELS` in SetKit; rows are built round their own centre with `rowOf` so one rack can ride the forks); officer walks from the fence to the crate and points (`walkBy` + `fitStride` + `mixPose` from inkline/Figure, legs driven by distance; pass `idle` 0 while walking because Figure seeds idle sway from its position); chip macro (camera 2.6 m from the open server, hero card with a die square lifts as the camera lands); "LUAR NEGARA" back by panning the first key left. `assertCamera` now handles bodies with a yaw.
- Boom gate does NOT drop on arrival: a controlled exit rests down, a boom that rests up would say the gate is open. My call, told to the user.
- MITI notice board removed: about 150 px, unreadable, and C07 shows the page in full. A real artifact must be readable where it sits or it is clutter.
- Still not built: Blender-lit hero shot, depth blur (both would change the approved ink look; ask first).

**Remotion gotchas hit**
- A `delayRender` taken in a `useState` initialiser leaks when the R3F tree suspends on `useLoader`: take it in an effect.
- `document.fonts.check()` returns true before @remotion/google-fonts registers the face: wait on `loadFont(...).waitUntilDone()`.
- `ThreeCanvas` draws once per frame while rendering (frameloop never): after async state, call `advance()` before `continueRender`.
- This machine's ffmpeg has no `drawtext`: label comparison sheets with PIL.
- `theme.FPS` is 60. A 58.6 s 3D take at dpr 2 renders in 8 to 14 minutes.
- Fast stills without the full Root: single-composition entry (`src/index.cipv2.tsx`) and a bundle kept in the scratchpad (delete it after, 1.4 GB); `tools/stills.mjs` rebundles all of public each run.
- SendUserFile to phone viewers stops at 30 MB: make a smaller copy of long side-by-side clips.

Related: [[paksi-smooth-3d]], [[feedback-3d-physics]], [[paksi-motion-grammar]], [[feedback-design-placement]], [[feedback-push-creative-each-film]], [[paksi-blender]], [[paksi-skills]].
