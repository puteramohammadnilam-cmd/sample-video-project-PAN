---
name: paksi-mission-briefing
description: "RADAR mission-briefing layer (1 Nov 2026, MW/Hitman feel) - dive readouts, landing title card, lock-on, tone tiers, orbit, dossier, night lights; demos in demo/missionDemo.tsx"
metadata:
  node_type: memory
  type: project
  originSessionId: 7dea4f51-5a88-4440-980a-13d029c7f9e5
  modified: 2026-11-01T18:29:12.697Z
---

User, 1 Nov 2026: make the state dive "feel more like modern warfare kinda mission or hitman 47 intro mission". They approved all six ideas and asked to see them on fake stories.

**DEFAULT on every new RADAR from 2 Nov 2026.** The user said "ok now will implement automatic in the future" after seeing the demos.
- Set `mission` on every new RADAR without asking.
- Pick these automatically:
  - the tone (calm for deaths, disasters and victims);
  - night (for an event at night);
  - orbit (for a mountain, site or building);
  - a dossier (for an organisation, project or site).
- Report the picks in one line of the audit.
- Old films stay untouched.

**Built** (studio/src/films/radar). The engine fields are opt-in, so old films are untouched.
- `mission: {tone, target, land, place, region, time}` (`mission/fxMission.tsx`), engine-checked by `missionRule`:
  - Readouts panel (KETINGGIAN real camera height, SKALA 1-2-5 bar, LOKASI coordinates counting in) at x 112 above the text block.
  - Crosshair during the dive.
  - Landing title card: amber rule, typed `PLACE · REGION`, then `~ground height · coords · time`.
  - Lock-on brackets 180 → 120 → 92 px.
  - SFX are added automatically: type, scan, ping.
  - `tone: 'calm'` (deaths, disasters, victims) drops the crosshair and lock-on.
  - `moveRule` counts the readouts window as on-screen change.
- `mission/orbit.ts` `orbit(pose, t0, t1, deg, tilt=42)` returns the end key only. The story adds a hold key at t0. Gentle cap of 9°/s; it throws under 2 s.
- `mission/Dossier.tsx` (`Dossier`, `dossierCues`, `dossierMinS`): a briefing file card for an organisation, project or site, never a private person. Rows type in with scrambled digits, then the stamp slams. It needs at least 4.07 s for 3 rows plus a stamp.
- Night: `Story.night` → `Globe night` (cool grade plus real VIIRS Black Marble lights, `Patch.lights`). Build with `state_tex.py dive ... --night`. Bit-identical at night 0. Weakest look is around 150 km (hazy amber).

**Rules:**
- Plain Malay labels; no TARGET, MISSION, OPERATION or LOCKED.
- Our own look, not the games' UI.
- No added seconds.
- Keep y 900 to 1060 free of story overlays from `land` to `land + 2.3`.
- The title card's ~height comes from DEM `relief.ground`. Make it agree with any height the story states.

**Demos (fake, a CONTOH chip on every frame):** RadarDemoDay (Kinabalu, relief, orbit, project dossier), RadarDemoNight (Shah Alam, 2:40 am raid, night lights, company dossier), RadarDemoCalm (Rembau fire, calm tone). Rendered to `studio/out/_mockups/mission/`. Never post them.

Built with parallel agents ([[feedback-parallel-agents]]): Opus did the readouts layer, Sonnet the night look and the dossier/orbit. Related: [[feedback-state-dive]], [[paksi-kupas-series]] (KUPAS intel panels inspired the dossier), [[feedback-plain-labels]].

**Added 6 Nov 2026:** `mission.area: 'BANDAR SEREMBAN'` replaces the LOKASI coordinates with a place name. Use it on crime stories, so town-centre numbers don't read as the scene.
