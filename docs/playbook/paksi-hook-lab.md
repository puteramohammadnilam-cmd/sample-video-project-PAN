---
name: paksi-hook-lab
description: "6 Dis 2026 Hook Lab v2: user wants the MAP opening itself fixed (first 6 s). 3 map openings M1 TERJUN / M2 PETA+BUKTI / M3 ORBIT; Fable: M2 default nationwide, M1 world/travel, M3 local state; awaiting user pick"
metadata:
  node_type: memory
  type: project
  originSessionId: 36ef3372-f89f-4a73-9e80-6c01cbfbc260
  modified: 2026-12-06T15:40:40.589Z
---

On 6 Dis 2026 the user asked for openings that hold viewers past 6 s. v1 (non-map hooks A/B/C, HookLab.tsx) missed the point. The user clarified: keep the map, fix ITS first 6 s ("that one counted as 6 seconds").

v2 delivered at research/hooklab_2026-12-06/: PAKSI_HookLab_v2_pembuka_peta.pdf plus map_M1_terjun / map_M2_peta_bukti / map_M3_orbit.mp4. Code: studio/src/films/hooklab/stories_maphook.tsx, entry src/index.maphook.tsx (story gajitahunan, first 8 s).

- Netwatch now (checked 6 Dis): the globe is already flying in at frame 0, headline by 1.5 s, country lit ~4 s, emblem ~6 s. The camera never stops.
- M1 TERJUN: fall from space at frame 0, land on whole Malaysia at 2.6 s, pin at 2.8 s, payslip at 4.0 s, stamp at 5.4 s.
- M2 PETA+BUKTI: lit map + pin + payslip tied to the pin at frame 0, slow drift, stamp at 2.2 s, court photo at 3.4 s.
- M3 ORBIT: flat amber fill + chips on a still map, chips clear, dive 2.6–4.7 s, payslip at 4.8 s.
- Fable: M2 is the default for nationwide court/policy stories, M1 for world/travel stories, M3 only for local stories where the state is the story.
- Engine to-dos if adopted: small series tag in the map open (the big tag covers the land until 3.5 s), 70 px MALAYSIA chip, readable credits, cover card at the end, frame-0 texture check.
- Gotcha: camRule float error. 4.6 − 2.6 = 1.9999 fails the ≥2 s check, so leave margin. mapRule: alt 2600 over seasia.jpg is too stretched; hold ≥3000.
- **Status:** awaiting the user's pick. Nothing has changed in the engine.

**How to apply:** check the user's decision before the next RADAR build.

Related: [[feedback-calm-intro]] [[feedback-slower-camera]] [[feedback-fable-review]]
