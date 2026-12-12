---
name: paksi-motion-grammar
description: "From 16 Oct 2026, new FOKUS/KUPAS films use motion: 'grammar' in makeSilentFilm: date lines slide on an event rail, other lines step, rolling numbers, stillness drift, house easing, blur by speed; old films untouched"
metadata:
  node_type: memory
  type: project
  originSessionId: 78302c85-9e65-4ffb-888b-72fb1f577072
  modified: 2026-10-16T09:38:06.879Z
---

On 16 Oct 2026 the user approved the motion grammar after two side-by-side tests (`studio/out/_mockups/motion/PAKSI_motion_test_v2.mp4`, engine demo `PAKSI_grammar_engine_demo.mp4`) and asked for it in the FOKUS/KUPAS engine for future videos.

**How to use it (new FOKUS and KUPAS films only):**
- In the `makeSilentFilm` config, set `motion: 'grammar'`. Leaving it unset keeps the original whip/rise/zoom transitions, so old films render the same. This was checked on Najib: PSNR 36–38 dB against the published video.
- Add `timeline: [{line, label}, ...]` with one node per dated fact. When a node's line starts, the camera slides to it (rail at y 1340, labels below it), and that line moves with `slide`.
- Other lines `step`: the old line leaves first (0.25 s), then the new one arrives (0.45 s). Chapter starts `cut`.
- Override per line with `move: 'slide' | 'step' | 'cut'` on the SilentLine.
- Sound follows the move: only slides whoosh, steps stay quiet, chapter starts keep the shutter sound.
- Held lines drift slightly (stillness).

**Extras (16 Oct 2026, grammar only; demo `studio/out/_mockups/motion_extras/PAKSI_motion_extras_demo.mp4`):**
- Chapter breaks use `components/silent/MarkWipe.tsx` instead of StripeWipe: the whole PAKSI mark at frame width (ink stem + left arm, amber right arm) on a dark wall slides in (ARRIVE), lands centred over the cut, holds 0.08 s, leaves right (LEAVE). 0.56 s. No wipe on the first chapter, so line 1 is on screen from frame 0.
- `reveal: true` on a SilentLine: music and SFX hush to 4% for 0.3 s before the line starts, then `sfxn/impact.mp3` hits at the line start; music returns over 0.5 s. Use for the one number the film builds to.
- `cover: {..., at: 'end'}`: the cover card becomes the last 0.5 s (silent, no cover sfx) so the film opens on motion and the user picks that frame in TikTok's cover picker. Registration is unchanged: `silentTimeline(lines, fps, COVER_S)`. Cover PNG export is then at total − 0.3 s. With no cover in front, line 1's words are already in at frame 0 (its amber box still sweeps).

**Motion kit for viz components:**
- House easing in `lib/motion.ts`:
  - `ARRIVE` for things landing;
  - `LEAVE` for things leaving;
  - `CAMERA` for pans;
  - `STAMP` for stamps only, never anything else.
- Helpers, also in `lib/motion.ts`: `prog`, `drift`, `speedOf`, `blurFor`.
- `components/motion/RollingNumber.tsx`: the same number rolls to its new value instead of being replaced.
  - Odometer carry (fixed 16 Oct): a higher wheel moves only while every lower wheel passes 9 → 0, so multi-digit and decimal values (44.0, 44.0 → 55.9) are safe to roll.
- `components/motion/DirBlur.tsx`: directional blur by speed.
  - Use this, not CameraMotionBlur, inside films. CameraMotionBlur re-renders its children, which would duplicate audio from official clips.
  - CameraMotionBlur is fine in silent tests.

**Rules:** see [[feedback-motion-literal]].
- Literal moves only.
- One scene at a time.
- No counters showing RM0.
- The fact must be on screen from frame 0.
- Show the motion before claiming it: run stills with `tools/stills.mjs`.

RADAR has its own opt-in `motion: 'grammar'` on the Story since 16 Oct 2026: see [[paksi-short-edition]].

Related: [[feedback-motion-literal]] [[feedback-slower-camera]] [[feedback-push-creative-each-film]] [[paksi-kupas-series]]
