---
name: paksi-assets-wiped
description: "10 Nov 2026 wipe of generated assets (public/radar, research/geo, public/haze+inkline, out folders); cause unknown; what was rebuilt, what is still gone"
metadata:
  node_type: memory
  type: project
  originSessionId: ca52d092-4b16-4f6b-864d-53ec32815b0f
  modified: 2026-11-10T11:52:43.068Z
---

Found 10 Nov 2026 (between ~10:22 and 14:09 local) while building RADAR Kepala Air Lata Jebus. Cause NOT found: no Claude session transcript shows a delete of these folders (only mp4 moves to ~/.Trash on 7-8 Nov and rm of studio/out/_mockups). Claude cannot read ~/.Trash (macOS). The user was asked to check Finder Trash; if the originals are there, put them back (they hold sfxn/, music.mp3 and the dated out folders, which cannot be regenerated).

**Restored same day (restore session):**
- `npx remotion bundle src/index.ts` works again; `tools/check_moverule.sh` exits 0; temp `RootPertak.tsx` / `index.pertak.ts` deleted.
- 9 JSON: haze/geo.json (tools/build_geo.py), haze/johor72.json (csv export, plus the 8 Oct 17:00 point), perda x4 + bbintang + bandaraya-melaka via Overpass attic 2026-10-16 (no Geofabrik pbf; scripts kept in the side-session notes folder as build_all.py), perancis/republique.json via the 19 Oct prep/fix_parts/impute pipeline.
- research/geo: ne50_countries, mys_adm1 (simplified, geoBoundaries @9469f09), mys_adm2, mys_adm1_full, yem_adm1, terrarium + esri caches.
- public/radar: world, asia, seasia, mideast, all country/state masks, state dives, plus every texture of stories dated 1 Nov or later, plus textures shared by 2+ files (about 316 files, 620 MB). tex_meta.json has entries for them.

**Still missing / caveats:**
- music.mp3 NOT restored on purpose (user said skip, 10 Nov: a regenerated cue would not match the old brand cue; posts ship _nomusic). public/radar/sfxn/ IS restored (31 wav 48k mono): 19 copied from other films' sfxn mp3s, 12 regenerated with the .env ElevenLabs key (cut, hit, rainbed, thunder have reconstructed prompts). Dated studio/out folders. Photos, covers (cover*.png), evidence screenshots under public/radar (65 radar-prefixed refs listed in the notes folder missing_refs_all.json).
- ~70 single-story pre-Nov textures deferred (gig melaka.jpg/masks, gurun kedah, perak, tnb, ecrl, sireh, intl, kupas intros, ...): list in agent3-report.md of the notes folder; rebuild on demand with recipes from old transcripts.
- gig/Gig3D.tsx HOSP_ROWS = [1076,1077,3109,3110,3265,3266] no longer matches the rebuilt Melaka city; rows inside hospital way 768331768 are now [1074,1075,3257,3258]. One-line story edit needed before re-rendering RadarGig.
- kv_sat, puchong_*, kb_*, yaman sat patches were built with Sentinel-2 (as originals pre-1 Nov); tones may differ slightly.

**How to apply:** check this before promising a v2 of an old post; pre-Nov stories not in the shared set need their textures rebuilt first. Overpass: overpass-api.de / kumi / private.coffee work, maps.mail.ru flaky. Always `~/.paksi-venv/bin/python -I`.

Related: [[paksi-short-edition]] [[feedback-state-dive]] [[paksi-content-queue]]
