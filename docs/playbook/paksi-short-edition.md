---
name: paksi-short-edition
description: "PAKSI RADAR — 16 s globe-loop breaking-news shorts modelled on @netwatchglobal1; engine in studio/src/films/radar, spec in research/short_edition_spec.md"
metadata:
  node_type: memory
  type: project
  originSessionId: d89bc0f0-9484-4a12-94cb-dae29500735a
  modified: 2026-10-12T00:19:34.659Z
---

On 12 Oct 2026 the user asked for a short breaking-news series copying TikTok @netwatchglobal1's style ("be bold but copy the reference"). Named **PAKSI RADAR** by the user. Scope: mostly local breaking news from what local media report; global only when Malaysia-linked. Full measured breakdown: `research/short_edition_spec.md`.

**Rules from the user:**
- Source links shown on screen at the end (not clickable, but visible) for defamation cover; same links in the caption.
- First two shorts (12 Oct): RM1.1 juta TikTok-ad scam (Pahang) and TUDM low flights Kota Belud/Labuan (`RadarScam`, `RadarTudm`).
- Then two international ones the same day: Riyadh airport attacks / 0 Malaysian casualties (`RadarRiyadh`) and DPM Zahid's China visit (`RadarZahid`). Tags: `TERKINI` (local), `DUNIA → MALAYSIA` (world event, Malaysia angle), `MALAYSIA → DUNIA` (Malaysia abroad).
- Animate the subject on the map (plane flyby etc.): see [[feedback-animate-subject-on-map]].

**Engine (built 12 Oct 2026):** `studio/src/films/radar/`
- `globe.tsx`: three.js sphere (world relief) + sharper equirect patches draped over the region; shader tints a state from a mask (R fill, G outline), fill thins when zoomed close. Camera = lat/lon/alt keys, log-alt fly-to; same maths drives the HTML overlay projector. Target sits at 33 % height.
- `ui.tsx`: decode-scramble text, TERKINI tag, headline, viewfinder badge, radar-blip pins, radar-scope logo, torn-paper evidence card.
- `Radar.tsx`: `Story` type + `makeRadar`. 16 s timeline; text hides during the card (≈6.5–11.7 s); sources replace the brief at 13 s; everything clears by 15.85 s; camera's last key = first key so the loop is invisible.
- Bold kit (FA-50M short, 12 Oct): flight `hero` (big jet, engine glow, contrail) + `formation` (wingman); `chase` (camera rides a flight); `sweep` (radar sweep picks up blips); `hits` (shake + flash); badge `slam`; photo `reticle` + zoom; parked mini jets via a short flight with `hold`. User asked "can we make it bolder?" and approved all of these.
- Local kit (Pahang scam trio, 13 Oct): `fx3d.tsx` (LightColumn with rail `slot`, MoneyStream, AccountNode, Odometer, LurePhone, LogoTile); `Story.overlay` hook for story-specific layers (gets `proj(lat, lon, altKm)`); `Patch.height`/`reliefKm` 3D terrain; heading now orbits when tilted. See [[feedback-local-radar-creative]].
- Weather kit (Pasir Mas lightning, 13 Oct): `fxWeather.tsx` (StormClouds with sheet-lightning `lit`, Rain, LightningBolt, KmRing = real-km ring via `offsetKm`, line Pictograms for safety cards); `Story.underlay` = layer under pins/badges (clouds/rain must go there or they hide badges). Somber stories: no phonk, no victim name/photo; atmospheric version uses Passion (#7) intro.
- Bold kit 2 (MAS + Imigresen Perak, 13 Oct): `fxBold.tsx` — `Arc3D` (great-circle route lifted off the globe, plane rides it, `cut` greys it + BATAL stamp, `live` pulse), `FlapBoard` (airport split-flap departures on the card), `DayStrip` (days crossed out), `Stamp` (rubber stamp slam), `VerdictTrace` (polygraph line BERSALAH/BEBAS per court, on the card), `Gavel` (travels between court pins, strikes on the beat), `PrisonBars` (slam over the stage on the final hit), `MonthGrid` (sentence months), `NoRaidChip`. Long-haul route views need alt ~27000 km to fit KUL→Jeddah in portrait. Stories: `stories_mas.tsx`, `stories_perak.tsx`.
- Street + fact-check kits (14 Oct): `fxStreet.tsx`:
  - `Buildings3D`: OSM footprints extruded on the globe.
  - `StreetNet`: roads, plus glowing rails.
  - `TrackCloseUp`, `CarTop` (headlights), `Tape` (a metre counter that follows the car), `ClockHUD` (sweeping hours).
  - Data comes from Overpass via `research/geo/*_osm.json` (overpass-api.de or overpass.private.coffee; the API is often busy, so retry mirrors), preprocessed to `films/radar/ktm/geo.json`. A street zoom (alt ~1.3 km) needs a z15 relief patch.
- `fxCheck.tsx`:
  - `ViralPost`: phone with the claim; PALSU stamp plus a glitch slice.
  - `Ferry` with a wake, `XRayScan` (baggage scan reveals packets), `ProfileFlip` (claim flips to fact).
- Stories: `stories_ktm.tsx`, `stories_syabu.tsx`.
- Map heading rotates the view: positive `head` puts north-west up. Use it to stretch an east–west route vertically so labels don't collide.
- Story features: `dur` (default 16; Riyadh/Zahid are 24 s so text is readable, music loop repeats on the bar line); `photo` = torn-paper photo beat before the card; badge `img` ({src, fit: 'photo'|'emblem', credit}) for Commons portraits or national emblems in grey (never Jata Negara); `hl` = highlight timing per mask file; `badges[]` (each with its own place and time windows); `pins[]` (`tone: 'ink'` for secondary places); `flights[]` (plane icon along lat/lon waypoints, dashed trail, optional tag + 'ILUSTRASI' note); `fillAlt` (raise for big countries like Saudi/China so the fill stays a tint).
- `stories.tsx` (local) and `stories_intl.tsx` (international): one `Story` per short (headline segs, brief, sources, patches, cam keys, badge, pins, card body, SFX cues). Add new stories here and register in `Root.tsx` with `RADAR_DUR * FPS`.
- Textures: `tools/radar_tex.py relief|mask …` → `studio/public/radar/` (world.jpg, asia.jpg [30–150E, 15S–55N], seasia.jpg are shared; country masks from `research/geo/ne50_countries.geojson`, Malaysian states from `mys_adm1.geojson`; add a local patch z10–11 and state masks per story). Tiles cache in `research/geo/terrarium/`.
- Audio: signature 16 s loop `public/radar/music.mp3` + SFX in `public/radar/sfxn/` (from `films/radar/audio.json` via `tools/sfx.mjs radar`). Reuse for every short — it's the sonic logo.

Related: [[paksi-brand-palette]] [[paksi-asset-rules]] [[feedback-follow-cta]] [[paksi-3d-terrain]] [[feedback-editorial-playbook]] [[feedback-output-folders]]

**Viewer comments (14 Oct 2026):** when the user relays a comment ('buat infographic pasal...'), the commenter means a VIDEO; make a RADAR short meant to be posted as TikTok 'reply to comment' (open on the comment card plus an instant verdict stamp in the first 3 s). A carousel (Remotion composition, 1 slide per frame, 1080x1350, rendered with tools/stills.mjs) is an optional extra for IG.
**Real data on the map:** NASA FIRMS 7-day CSVs (firms.modaps.eosdis.nasa.gov/data/active_fire/noaa-20-viirs-c2/csv/J1_VIIRS_C2_SouthEast_Asia_7d.csv) download without a key; filter by a country polygon and draw the detections day by day.
- Time-lapse kit (sekolah buka RADAR, 14 Oct 2026; `stories_sekolah2.tsx`; user asked "is this the boldest?"):
  - Engine additions in `Radar.tsx`:
    - `textDelay`: the headline waits for a cold open.
    - `top` layer: drawn over the text block.
    - `scene3d`: real three.js objects inside the Globe canvas; `Globe` now takes `children`.
  - Data from the DOE APIMS hourly feed: `eqms.doe.gov.my/api3/publicportalapims/apitablehourly?stateid=N&datetime=YYYY-MM-DDTHH:00:00`, 25 h per station; the station list endpoint is `mapcaqm`. Fetch them in the in-app browser.
  - Lessons from the build:
    - Real 3D cylinders looked stubby and muddy at tilt 30–35 from 1,300 km. Crisp SVG columns over 3D haze sprites and 3D glass ceilings worked better.
    - Pin stamps to fixed screen spots, not map coordinates, when the camera rotates.
    - Cold open: phone notice over a CC0 haze photo, labelled ILUSTRASI.
    - Stepped hourly interpolation, so a crossing lands on the real hour and on the music drop.
- Court-case kit (Gurun RADAR, 15 Oct 2026, `stories_gurun.tsx`): timeline rail across the top (dated nodes, active node drops an elbow leader line straight down then across to its map dot, so it never cuts the labels), a bracket under the rail for a time window (charge window 58.5 h), a "claim vs record" split panel with a slammed 0, and a card that stacks the accused as redacted person tiles by age (minors hatched amber). Compact `Mark` with `side: 'below'` for landmarks. Kedah textures: kedah.jpg/_h/_kedah/_kmuda + seasia_kedah.png (box 100.0 5.4 101.0 6.2; run radar_tex.py with /usr/bin/python3, not -I, numpy lives in user site). When the camera sits inside a lit state, fade the state mask after the dive or the whole frame goes beige.
- Route-and-cargo kit (Laos jet RADAR, 15 Oct 2026, `stories_laos.tsx`): cargo chip anchored left of a pin (KARGO 0 BEG), local-time clock chips, a 23-suitcase grid that lights 21 amber, a cut Arc3D to the destination, and a charter receipt that prints row by row on the card. Textures: indo.jpg [95,0,125,23] with indo_my/indo_la masks, lpq.jpg + lpq_h.png 3D close-up. Lessons: a high-res close-up patch inside a lit country must carry the same mask slot (maskB if the country is maskB on the big patch) and only light up after the dive, or it shows as a square; wide two-country views need alt ~9000 km to keep both pins on screen; don't hang tags at an arc end near the frame edge.
- Recon-plate kit (Laos jet v2, 15 Oct 2026, `stories_laos2.tsx`): a Sentinel-2 satellite crop (`tools/sat_tex.py` z15, then cropped to lpq_recon.jpg) shown as a tilted HUD plate in the `top` layer, with a scan line, local-time clocks, a jet that lands and taxis along pixel paths, CarTop vehicles, hopping bags, a counter, and an honesty strip (Sentinel-2 2016; positions are illustration). Also a role roster (13 ditahan by role) and a "firm" panel ending with the investigation question. Overpass mirrors were all overloaded that day, so satellite imagery is the fallback for airports and ports.
- Threshold kit (sekolah tutup RADAR, 15 Oct 2026, `stories_sekolah3.tsx`): per-station "limbo bar" (a short amber bar at the threshold height over each column) that moves with a dated strip (7 OKT 200, 8 OKT 180, 15 OKT 200); columns turn amber only while they pierce the bar. Close view = alt ~330 km, tilt 50; columns read best as height above IPU 100 at 0.17 km per point (say so on screen), and only a tight station cluster fits between the top rail (y 330–470) and the strip (y 742). District view = alt ~620, tilt 14, with ADM2 masks and PPD labels; put the punch stamp in the sea, not over labels. Giant split-flap cold open (5 tiles, 168×236) flips a status word on the hook.

**Motion grammar in RADAR (16 Oct 2026, opt-in, new shorts only):** set `motion: 'grammar'` on the `Story`. Unset = the old look; RadarPasirGudang and RadarGurun re-rendered identical to before (PSNR inf vs pre-edit, 33–38 dB vs published mp4 = codec noise).
- Headline, tag and rule are on screen from frame 0; `textDelay` is ignored. A `top` cold-open layer now draws BEHIND the text block, so keep it in the map stage (y ~300–900) and clear it (LEAVE) before the first dive. Data: delayed-headline shorts held 16–28 % vs 61–78 % for hits.
- Speed blur (DirBlur via speedOf/blurFor) on the map layers during camera moves, on card/photo entries and exits, on the text block exit/return, and on badge slams. HUD (date, scope, text) stays sharp.
- House easing: ARRIVE in / LEAVE out for text block, pins, non-slam badges, cards; CAMERA for camera keys and chase. Text leaves before the card lands and returns after it leaves (one scene at a time). Headline stays to the last frame; only the sources fade.
- Camera keys are checked at render: a 4x+ dive/climb needs ≥2.4 s, any other move ≥2 s, else the comp throws with the key numbers. Use whole-ish times (28 − 25.6 fails the 2.4 s check by float error).
- Keep `dur` ≤28 s (all hits 16–28 s).
- Example: `stories_pg_grammar.tsx` (comp `RadarPasirGudangGrammar`, mockup only, 28 s). Mockups in `studio/out/_mockups/radar_motion/`.

**Look v2 in RADAR (17 Oct 2026, the DEFAULT for every new RADAR, approved by the user the same day):** set `look: 'v2'` on the Story (with `motion: 'grammar'`).
- Text block (`TextBlockV2` in Radar.tsx):
  - tag with an amber bar;
  - sans 800 headline (`headSize` default 88, sentence case, one `s: 'a'` amber word);
  - brief of 15 words or fewer, typed by words (the comp throws if it's longer);
  - no "Ringkas:", pill or barcode;
  - sources at the end in mono 22.
- Width is 830 so it stays clear of TikTok's right rail.
- The map layer is unchanged on purpose (user, 17 Oct): lit region, amber pins, hotspots and stamps stay.
- `coverCard` (`films/radar/coverCard.tsx`, `COVER_S` 0.3 s) plays FIRST (moved from the end on 17 Oct 2026; the user found the end card weird on loop). The engine plays the story in a Sequence after it, so story times, cues and music need no offset; beat sync shifts the map start by COVER_S. `.dur` includes it. Pick frame 0 in TikTok's cover picker and export the cover PNG at 0.15 s.
- Cover layouts, to rotate:
  - A: hero on top, words at the bottom.
  - B: words on top, hero below (the tag and logo move to the bottom).
  - C: hero full frame, word centred with an amber bar.
- Hero types:
  - `map`: pose, `hl` and `marks`, drawn as amber Pins.
  - `image`: from public/.
- For the region to light amber, pass it as `maskA` in the patches.
- Story chips follow the type floor (labels at least 22 px mono in #A9A8A2, reading text at least 28 px sans), with grey #3A3A37 borders and one amber hero per frame.
- From 30 Oct 2026 new RADARs also set `stage: 'tall'` + hero contrast in 3D ([[feedback-stage-tall]]) and `locator` with two-level satellite ([[feedback-locator-dive]]); template `stories_lpg_locator.tsx` (comp `RadarLpgLocator`).
- Example: `stories_sawit_v2.tsx` (comp `RadarSawitFahmiV2`); three-layout demo in comp `RadarCoverDemo` (`films/kvmock/CoverDemo.tsx`).
- Old stories are pixel-identical: the pre-edit and post-edit engines were compared on the sawit story (PSNR ∞).

**Layout note (sireh RADAR, 18 Oct 2026):** the series luggage tag covers roughly x 600 to 1020, y 270 to 545 for the whole headline window. Keep pins, stamps, 3D callouts and paper cards out of that box (cards top at 565 or lower, map pins left or below it). The v2 text block shades anything below about y 830, so paper cards should end above that. 3D ink farm kit: films/radar/sireh/Farm3D.tsx (stake rows with leaf plates, half-built frame, tape drawn round a plot, faceless figures with confirmed or dashed status).

**Text reveal (28 Oct 2026, user):** the Netwatch-style scramble is gone engine-wide for posts from 28 Okt on. `decode()` in `films/radar/ui.tsx` now types on left to right with real letters only (same signature, so headline, pins, seals, date stamp, card titles, photo credits and source lists all changed together). Reason: three slop sniffs in a day flagged garbled paused frames ("JOHHT", "BERNAMQ") as the clearest AI tell. Posts already delivered were not re-rendered; re-rendering an old story now gives the type-on. Split-flap boards (fxBold FlapBoard, story-local Flap) still flip random glyphs on purpose.
