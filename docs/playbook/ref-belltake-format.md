---
name: ref-belltake-format
description: "@belltake.social TikTok study (17 Oct 2026): drawn line-art look is the draw; decided code-drawn SVG line art on black + amber, text-only, new series (topic TBD) + devices; etch.py filter rejected"
metadata:
  node_type: memory
  type: reference
  originSessionId: 78302c85-9e65-4ffb-888b-72fb1f577072
  modified: 2026-10-17T05:35:41.101Z
---

On 17 Oct 2026 the user asked what PAKSI can take from TikTok @belltake.social, the brand account of belltake.com (an opinion app that shows likes as bell curves by "bIQ", age and country). Full notes are in `research/ref_belltake.md`.

**The channel:**
- About 5 days old: 8 videos, 5.7K followers, 97K likes.
- Hits: "The $2 million answer" (cheap drones vs $2M missiles) at 648K, and the fibre-optic drone video at 185K. Survivorship-bias bombers got 68K.
- Plain history trivia (5–8K) and the brand promo (4K) were low.
- Every video runs 49–59 s, is likely narrated, cuts once per sentence and lists full sources in the caption.

**Style:**
- Engraving-style line art (no photos).
- A dark night world for the story and cream paper for data.
- Bold serif subtitles with one terracotta word.
- Museum "specimen tags" showing a price or count (mono kicker, big value).
- Isotype grids, dot grids, hit dots on a plan diagram, dotted routes on maps, dimension callouts.
- Frame 0 is image only (voice hook).

**How to apply to PAKSI:**
- Borrow:
  - specimen price and count tags (paper world, amber value);
  - isotype and dot grids for "how many";
  - incident dots on an outline;
  - dimension callouts;
  - a consistent engraving line-art look for ILUSTRASI beats (no AI faces).
- Format ideas:
  - "Silap Baca Data": reasoning traps in Malaysian news (scam survivorship, IPU averages, median vs mean pay).
  - "Harga Sebenar": what public money buys.
  - "Yang bising bukan majoriti": viral claims against real survey data, with honest sample labels.
- Don't copy:
  - the image-only first frame (keep the headline at frame 0, see);
  - serif or terracotta (the brand stays sans and mono with amber, see [[paksi-brand-palette]]);
  - their drawings;
  - global war trivia with no Malaysian stake;
  - the IQ framing.

**Decisions (17 Oct 2026, second pass):**
- The user is drawn to the art look, not the topics. Belltake frames are drawn illustrations, not filtered photos: one object per beat, lots of empty space, full-bleed art, a single subtitle line.
- The user rejected both 18 s samples (Harga Sebenar LCS, Silap Baca Data hotspots) because the `tools/etch.py` output reads as an edge-detect photo filter. Don't use etch.py for this look.
- Art: code-drawn SVG line art in Remotion. Lines draw on, objects go into a reusable library, no AI.
- Palette: white/cream lines on #050505 with amber for the key object or number. No cream-paper world, no Belltake warm taupe.
- Plan: start a new series that uses the look AND add the devices (specimen tags, dot grids) to RADAR/FOKUS. Stay text-only, no voiceover.
- The user's series idea (17 Oct 2026): storytelling explainers in light 3D ("not too 3D, almost"), best for stories with transport and physical elements (trains, planes, ships, bridges, roads).
- The kit is `studio/src/films/inkline/Ink.tsx`:
  - real R3F geometry, drawn only as fat LineSegments2 strokes;
  - a black fill hides back lines, with `toneMapped={false}` (otherwise the fills show as grey silhouettes);
  - draw-on sorted left to right;
  - a long lens (fov 22 to 28) keeps the depth subtle.
- Stability rules (the user saw "jaggering" in v1, 17 Oct):
  - no line boil and no re-randomised streaks;
  - still water;
  - the camera travels at half the subject's speed, so the subject crosses the frame;
  - render `ThreeCanvas` with `dpr={2}` for supersampling;
  - piers and repeated poles at least 3.6 units apart;
  - counters use `RollingNumber`.
  - Result: v2 measured 22× less flicker than v1.
- Camera angles (the user asked for "different angle", 17 Oct): v3 cuts to a new angle on every sentence, like Belltake, and each shot only pushes slowly. The six angles:
  1. north-up top-down, about 50° (JB at the top, Singapore at the bottom);
  2. station cutaway with passenger dots through the flagged e-gates;
  3. road level from the jam;
  4. wide side;
  5. high isotype (1 dot is 10,000 a day);
  6. low front with the price and date tags.
- Artwork v4 (the user asked "improve the artwork", 17 Oct):
  - `Ink` fills are an engraving shader: world-space hatch strokes only on lit faces, so they stick to the object and never swim;
  - a stroke fades out before it aliases;
  - roofs get diagonal strokes, walls horizontal, and columns vertical (`strokes="v"`), otherwise piers read as ladders;
  - scene fog scales with each shot's camera distance;
  - more detail: doors, bogies and headlights on the train, parapets and rails on the deck, pier caps, lamps, station fins and roof ribs, trees;
  - pier reflections in the water;
  - an engraved sun with `fog={false}`, kept out of any shot where it sits behind the HUD;
  - person icons in the station cutaway.
- v5 look, current (the user called the v4 hatching "crazy lines", 17 Oct):
  - no hatch stripes; fills take four flat light tones plus a world-space mottled texture (`tone` prop);
  - key objects get one constant-pixel contour (`outline`, an inverted hull on smoothed normals);
  - only real creases are drawn inside;
  - figures and pawns are smooth capsules and spheres with `edges={false}` and a contour;
  - "alleged" is a broken contour;
  - land is lighter than water so the strait reads.
- Scope and plan (17 Oct):
  - The ink-line 3D look is for FOKUS and KUPAS only. RADAR stays on the fast map and globe engine.
  - Map layouts are generated from real data (OSM footprints and heights, roads, water, terrarium relief), not hand-modelled.
  - A small generic starter kit is built ahead of time (vehicles, building types, props).
  - Story-specific landmarks and models are made per episode.
  - Crime or victim homes always use generic models, never the real footprint.
- OSM ink city generator (built 17 Oct):
  - Fetch buildings (the Blender city query) plus lines: a highway/railway/waterway/natural=water/leisure=park Overpass query, sent with a User-Agent.
  - Convert: `python3 -I tools/build_ink_city.py <bldg.json> <lines.json> studio/src/films/inkline/city/<stem>.json <hero_osm_id> name:osm_id ...`.
  - Render: `<InkCity data>`, at 1 unit = 10 m (`CITY_SCALE`). One merged mesh per class (hero amber, landmark, tower ≥60 m, mid, low).
  - Low-rise buildings get faint roof outlines only, to keep the line budget down.
  - Test comp `CityTest` (KL, Merdeka 118 = way 645604854, Petronas 279944536, Exchange 106 503451214), flicker 0.020.
  - Framing: Merdeka and Petronas line up from the SW; shoot from the SE.
  - Always credit "© OpenStreetMap contributors (ODbL)" on screen.
- All towns (built 17 Oct):
  - Source: Geofabrik extract `research/geo/osm/malaysia-singapore-brunei-261016.osm.pbf` (md5 checked). The public Overpass server refuses bulk use.
  - Run: `~/.paksi-venv/bin/python -I tools/build_towns.py <pbf> studio/public/inkline/city/towns research/geo/towns/towns_work.sqlite`, which needs pyosmium. It takes about 5 min.
  - Output: 483 Malaysian towns, 451 with buildings. Coverage table is in `research/geo/towns/COVERAGE.md`.
  - Boxes: 5.5 km for cities, 3.3 km for towns.
  - Each town's hero is its tallest building with a tagged height.
  - Sabah's state relation fails to assemble, so the script uses a lon > 115.3 / lat > 4 fallback (reviewed: all Malaysian).
  - The Thai-side Padang Besar was removed by hand.
  - Atlas comp: `TownAtlas` (one frame per town, keyed by slug).
  - Villages: add the 4th argument `village` and write to `.../city/villages` (box about 1.5 km square).
    - 4,844 villages, 2,483 with buildings.
    - Coverage table: `research/geo/towns/VILLAGE_COVERAGE.md`.
    - Atlas comp: `VillageAtlas`.
  - Sabah: its polygon is rebuilt from member ways into `research/geo/towns/sabah_rings.json`. Places outside every MY state are dropped (47 border villages in ID/PH/TH).
- Starter kit (built 17 Oct, `films/inkline/kit/`):
  - `Vehicles.tsx`: Car, Bus, Lorry, Motorcycle, Plane, CargoShip.
  - `Buildings.tsx`: Terrace, Shophouses, Flats (PPR), School, Office, Factory, KampungHouse, OilPalm.
  - `Props.tsx`: Documents, Cash, Phone, Laptop, Parcels, Container, Cctv, Barrier, Chair.
  - `Figure.tsx`: SIT (+SIT_DROP), RAISE_HAND, ON_PHONE, plus a `hold` slot for props.
  - Units are metres, built from `kit/geo.ts` helpers. Generic only: no liveries, brands or banknote designs.
  - Review reel: comp `KitCatalogue` (3 pages, turntables, Malay names), flicker 0.031.
- Making a real FOKUS in the 3D look (Perda, 17 Oct):
  - Pass the 3D world as `backdrop` to makeSilentFilm. It keeps the house text, chapters, cover, follow card and cues.
  - Read the current line with useBeat slots, and give each line one shot (a slow push only).
  - Place sets far apart in one ThreeCanvas with `camera={{near: 0.2, far: 5000}}`. The default far of 1000 clipped the map.
  - Use a gentler fog (near 1.4d, far 3.6d) for dioramas.
  - The text band is y 330–600, so frame 3D subjects at y 700–1450.
  - Lay the diorama out front to back, because a vertical frame shows only about ±4 units across at 25 units' distance.
  - Cut sites with `tools/build_sites.py` (slug:lat:lon:half[:hero_way]).
  - Anything OSM doesn't have gets labelled ILUSTRASI.
- Real photos with the 3D (the user asked, 18 Oct): every FOKUS in the 3D look also carries real reference pictures.
  - Use the house PhotoCard (greyscale, amber corners, credit) and LogoBadge, one asset per beat, in the y 1050–1460 band or under the text.
  - The person's court-day photo goes on the cover and replaces the 3D name label.
  - Add a real place photo next to any ILUSTRASI model, and logos for agencies and banks.
  - Confirm identity from captions in 2+ outlets before putting a face on screen.
  - Crop the Jata Negara out of agency logos.
  - Credits go in both the credits line and the caption, and every asset is logged in licenses.json.
- People and investigations (17 Oct, `films/inkline/Figure.tsx`, study comp `FigureStudy`):
  - figures are faceless jointed mannequins built from faceted low-poly parts (smooth spheres lose their outlines);
  - poses are joint-angle presets plus a procedural walk;
  - roles are shown with labels, never likeness;
  - pawns for crowds;
  - status grammar: solid and hatched is confirmed, dashed (`dash`) is alleged, faint is unknown;
  - numbered amber evidence markers;
  - amber is reserved for the story's subject.
- The world lives in `films/inkline/World.tsx`, and an interior set is built off to one side at `SET` (x -60). The SFX are reused clips in `public/inkline/sfxn`.
- Style test: `films/inkline/RtsSample.tsx` (comp `InkRtsSample`, RTS Link JB to Woodlands, v3 is 33 s, `_nomusic` with SFX), rendered to `out/_mockups/inkline/`. The series name is not chosen yet.

Related: [[feedback-key-visual-v2]] [[paksi-motion-grammar]] [[feedback-long-term-mission]]

**Kit additions 7 Nov 2026 (new films only, user OK):** `kit/Ground.tsx` Road (lanes, centre line, roadside posts) and Fence (posts along a path, rail or amber police tape, `draw` 0..1), `Shed` in Buildings.tsx (gable or rim roof, open or door front), `Rack` in Props.tsx (pallet bays or shop shelves, optional loads). Catalogue page "Jalan dan tapak" (KitCatalogue, 15–20 s). Use these before hand-building roads, sheds, racks or fences; posted scenes keep their own copies. The Ink `contact` ground ring was tried and dropped (hidden under boxes).
