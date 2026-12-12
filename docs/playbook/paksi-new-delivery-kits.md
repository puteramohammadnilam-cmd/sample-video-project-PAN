---
name: paksi-new-delivery-kits
description: "Three new FOKUS containers built 15 Nov 2026: seat chamber (films/kuiz), lock-screen notifications (films/notif), boarding-pass money trail (films/airborneo); each has a single-comp entry"
metadata:
  node_type: memory
  type: project
  originSessionId: 84df5fd7-ab3c-43b1-abc6-46f901914c31
  modified: 2026-11-15T03:37:29.007Z
---

Built 15 Nov 2026 when the user asked for a different delivery style (see [[feedback-inform-not-quiz]]). User feedback on the finished films: not yet received when this was written.

- **Seat chamber** `studio/src/films/kuiz/` (comp `FokusMelakaKuiz`, entry `src/index.kuiz.tsx`). A hemicycle of seat boxes projected in plain SVG (`Chamber.tsx`, no WebGL): blocs as patterns (BN solid, PH hatched, PN dashed), seats light amber, dim, or turn over (`flip`) from the old owner to the new. `layout(n)` handles 28, 42, 59 seats. Folder name is from the rejected quiz version; content is fact beats now.
- **Lock screen** `studio/src/films/notif/` (comp `FokusPolitikNotif`, entry `src/index.notif.tsx`). Politics roundup: rolling clock, each story a notification that drops, expands into a card (who, verbatim quote or big number, BERLAKU/CAKAP stamp, source), collapses into the stack; recap sheet with tally. Times shown are report publish times (said in credits). Data in `data.ts`, each story's `hold` times the film.
- **Boarding pass** `studio/src/films/airborneo/` (comp `FokusAirBorneo`, entry `src/index.airborneo.tsx`). Money as the PENUMPANG: fields print (DARI/KE/KELAS/SAH HINGGA), map of hub spokes (`RouteMap.tsx`, legs out and back from a hub, Sarawak/Sabah outlines from films/radar/emblem_shapes.json), stubs tear off, pass flips to a back with two quotes and a rule line, GATE card for the question.

Gotchas hit: macOS has no `timeout` command, so `timeout 300 npx tsc` silently never ran; typecheck with a scoped tsconfig (`{"extends": "./tsconfig.json", "include": ["src/index.<x>.tsx", "src/**/*.d.ts"]}`). `tools/stills.mjs` now takes `ENTRY=src/index.<x>.tsx` so stills skip Root.tsx (another session may be editing it).

Related: [[paksi-politik-room]] [[feedback-push-creative-each-film]] [[paksi-motion-grammar]]

Added later on 15 Nov 2026 (two more FOKUS kits, single-comp entries, scoped tsconfig.<x>.json):
- **Fuel drum + price board** `studio/src/films/tambang/` (comp `FokusTambang`, entry `src/index.tambang.tsx`): 2D SVG ink-line drum (`Barrel.tsx`, cut-away fuel level), rolling price board snapped to whole monthly values, real-data line chart (`Chart.tsx`, EIA monthly), cost-share bar with a hatched range, `ArticleCard` (real page screenshot in a paper frame with amber line marks; screenshots via headless Edge at 520 px wide, see [[ref-page-screenshot]]).
- **Institution board** `studio/src/films/takhta/` (comp `FokusTakhtaNS`, entry `src/index.takhta.tsx`), built by a Sonnet agent from a written spec: engraved plaques per body in two groups (state emblem, Jalur Gemilang), a dated rail, the acting body lights and its statement card lands, stamps inside a plaque, pending table. `Act.who` optional: unset lights no plaque (use when the actor is disputed). Good for 3R / official-statements-only stories.
Finish note: the drum film came out of finish.sh at -16.2 LUFS (sparse SFX); lifted with volume +3.7 dB + alimiter 0.8 + aac_at to -14.6. Files over 30 MiB don't reach Remote Control viewers: also send a `_phone/` copy (libx264 1.9 Mbps, level 4.2).
