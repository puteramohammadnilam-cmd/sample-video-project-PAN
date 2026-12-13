---
name: paksi-blender
description: "Blender 5.2 headless 3D (real terrain, OSM cities, HERO SHOTS since 13 Dec 2026: tools/blender/kit.py + lorry.py + hero/) + bridge into Remotion: shot:<name> mode writes public/blender/<name>/shot.mp4 + anchors.json, <BlenderShot>/useShotAnchor pins; gotchas (no world volume, linear amber, O(n^2) bmesh, Overpass mirror)"
metadata:
  node_type: memory
  type: reference
  originSessionId: 78302c85-9e65-4ffb-888b-72fb1f577072
  modified: 2026-12-13T12:00:00.000Z
---

On 16 Oct 2026 the user approved installing Blender (`brew install --cask blender`). It is Blender 5.2.2 LTS at `/Applications/Blender.app/Contents/MacOS/Blender`. Test renders are in `studio/out/_mockups/blender/` (Kinabalu, KL city).

**Pipeline:**
- **Terrain:** `/usr/bin/python3 tools/geo_export.py terrain <z> <lon0> <lat0> <lon1> <lat1> <width> <stem>` writes a metres `.npy` and a meta `.json` from the terrarium tile cache. Fetching new tiles needs the network, so run it outside the sandbox. Then: `Blender -b --factory-startup -P tools/blender/terrain.py -- <stem> <out_dir> <anim|still:N,N|shot:name> <poi_lon> <poi_lat> [name:lon,lat ...]`.
- **City:** fetch OSM with Overpass:
  - query `(way["building"];way["building:part"];relation["building"];)` over the bbox, with `out geom tags`;
  - send a User-Agent header, or overpass-api.de answers 406.
  - Then: `Blender -b --factory-startup -P tools/blender/city.py -- <osm.json> <out_dir> <anim|still:N,N|shot:name> [hero_osm_id] [cam=… look=… lens=…] [name:osm_id[:height_m] ...]`.
- KL core data is cached at `research/geo/kl_core_buildings_osm.json`: 4,185 buildings, Merdeka 118 at 678.9 m, Petronas as building parts. A wider box is at `research/geo/blender/kl118_osm.json` (15k elements, 3.112–3.168 N, 101.672–101.726 E). It fills the foreground south of Merdeka 118; the core box leaves the lower frame empty.
- city.py follows the OSM Simple 3D Buildings rule: an outline that has `building:part`s is not drawn. Towers mapped in tiers keep their real shape. Merdeka 118 has tiers at 125, 250, 375, 500, 525 and 550 m plus a 635 m spire part; the spire is raised to the outline's tagged 678.9 m so the model and the pin match the official height.
- Frames come out as PNG at 1080x1920, **60 fps by default** (since the bridge, 16 Oct 2026).
- Speed with EEVEE: about 3 s per frame for 1080x1920 terrain at 1536 px. City with 15k buildings: setup 12 s, about 2.5 s per frame at 48 samples, so a 9 s shot at 60 fps takes about 22 min (run it in the background).

**Bridge into Remotion (built 16 Oct 2026):**
- Both scripts share `tools/blender/shot.py`. The third argument is the mode:
  - `still:N,N` writes stills plus `anchors.json` into out_dir. Use it to check framing first (seconds).
  - `anim` writes PNG frames.
  - `shot:<name>` writes frames into out_dir (use `research/geo/blender/_frames/<name>`), then `studio/public/blender/<name>/shot.mp4` (h264 crf 16, bt709-tagged) and `anchors.json`.
- Env vars: `PAKSI_SECONDS` (default 3), `PAKSI_FPS` (60), `PAKSI_SAMPLES` (48), `PAKSI_HAZE` (terrain).
- The camera is keyed every frame on the `CAMERA` curve from `lib/motion.ts` (Python bezier checked equal to Remotion's).
- Anchors are named 3D points projected through the Blender camera per frame: `[x, y, visible]` in pixels. `visible` means in front of the camera, inside the frame, and not hidden behind geometry (ray cast, 1% slack).
  - City: `hero_top` is automatic. Add `name:osm_id` for the top of a building, or `name:osm_id:height_m` for a point inside one (no occlusion test).
  - Terrain: `poi` is automatic. Add `name:lon,lat` for more. Terrain anchors sit 60 m above the ground, because rugged ground just in front of a summit hides surface points at grazing angles.
- City camera args: `cam=dx,dy,z,dx,dy,z` (start and end, metres from the hero's centre, z absolute), `look=dx,dy,z`, `lens=mm`.
- In the film: `import data from '../../../public/blender/<name>/anchors.json'`, then `<BlenderShot shot="<name>" data={data}>` (`components/blender/BlenderShot.tsx`). Inside it, `useShotAnchor('hero_top')` gives `{x, y, visible}` for the current frame. A 30 fps shot also works: anchors hold frames the same way the video does.
- Pilot: `films/blenderpilot` (comp `BlenderPilot`), Merdeka 118 against Petronas with pins, a level line and a 227 m bracket. Output in `studio/out/_mockups/blender_bridge/`. The exact Blender command is in the file header.

**Gotchas learned:**
- **No world volume in EEVEE:** it blocks the sun and leaves surfaces black. Do haze in the material instead (Camera Data View Distance → Map Range → mix toward the sky colour). The `PAKSI_HAZE` env var scales the terrain haze, so it can go up for jerebu stories.
- **Amber in linear space:** #FFB000 is (1, 0.434, 0) with the Standard view transform. Keep emission strength at 1 or below, or it clips to pure yellow.
- **Point lights at km scale flood the scene:** use emissive geometry for markers instead.
- **Never extrude buildings one by one with bmesh:** it is O(n²), and 15k buildings never finish. city.py builds all prisms in one `from_pydata` call.
- **Overpass at capacity:** overpass-api.de often answers 502 or 504. The mirror `overpass.private.coffee` worked. Send a generic User-Agent with no personal details.
- **Face winding:** grid quads must be counter-clockwise seen from above (`[i, i+cols, i+cols+1, i+1]` when rows run north to south), or the normals point down and the sun lights the underside.
- **Despike the DEM:** a 3x3 median removes needles from tile voids.
- **Node name:** the volume node in 5.2 is `ShaderNodeVolumePrincipled`.
- **Fog colour equals sky colour,** or a horizon seam shows.

**Limits:**
- An OSM footprint extrusion has no facets and no roof shapes (the tiers are flat prisms). Model the hero by hand if a story needs the real silhouette.
- The lit windows are random, so label every city render "ILUSTRASI 3D".
- Many buildings have no height tag and default to 9 m.
- Check camera paths stay inside the terrain box, or the mesh edge shows.

Related: [[paksi-3d-terrain]] [[paksi-short-edition]] [[paksi-motion-grammar]] [[feedback-motion-literal]]

**RADAR use (22 Okt 2026, TH hibah):** a city shot plays inside a RADAR overlay via `<Sequence from={start*fps} layout="none"><BlenderShot …>`; v2 text block owns y ≥ 990 and the series tag x 600–1020 / y 270–545, so put anchor labels below the buildings (dy +56…+150). `amber=osm_id,osm_id` in city.py lights extra buildings with the hero material. Putrajaya (low-rise, 3.5k buildings) rendered dark and empty: use dense cores (KLCC) for city shots.

**Hero shots (user decision, 13 Dec 2026: "Yes, hero shots only"):** after a Blender rebuild of the FOKUS Nvidia gate scene (C06), the user chose Blender for the hero 3D moments only. The rest of a film stays ink-line (SetKit + Smooth 3D).
- **Quality bar (user, 13 Dec 2026, same day):** "later future video if i ask 3d elements, the quality must be the same like what we did just now". Any 3D element the user asks for is built with this kit at this quality; ink-line never stands in for a requested 3D element and stays only for small supporting bits.
- **Use:** plan the 3D around the moments the story turns on (the lorry of chips at the gate). A detailed set takes about 13 s a frame, so 4 s at 60 fps is about 53 min: run it in the background, check stills first, and state the render time in the pitch when a film carries a lot of 3D.
- **Kit (`tools/blender/`):**
  - `kit.py`: three.js-metres helpers (`B`, `bx`, `cylz`, `cylx`, `cyly`, `tube`, `grid`, `lathe`, `text`, `spot`, `aim`), the shared material library (`materials()`: clear-coat paint, tinted see-through glass, chrome, galvanised steel, damp asphalt, jointed concrete, corrugated walls, wood, perforated rack doors, lamps), `night_world()` (dim HDRI, haze volume CUBE, cool moon), `render_setup()` (EEVEE ray tracing + GI, AgX Medium High Contrast, half-frame motion blur) and `bloom()` (compositor Glare, bright pixels only).
  - `lorry.py`: `lorry.build(M, x, z, cargo=True)` returns `(root, body, wheels)`: a cab-over flatbed (Hino 500 / Isuzu Forward class) with a lofted cab, glass you can see into, lamps, mirrors, chassis, springs, tanks, plank deck, lathed tyres on steel wheels, eight server racks strapped down. Spin wheels by `x / WHEEL_R`, pitch `body` for a brake dip. No brand badges, blank plates.
  - `campath.ts`: exports the film's own camera keys (takeRules `poseAt`) per frame, so the Blender shot and the ink scene share one camera path.
  - `hero/gate_c06.py` + `hero/gate_c06_keys.json`: the first hero shot, a template for the next (run lines in its header). Modes: `still:N,N`, `anim`, `shot:<name>` (shot.py bridge: mp4 + anchors for `<BlenderShot>`), `look[:q34,cab,side,rear,wheel]` for model close-ups without motion blur.
- **Anchors:** shot.py takes a callable `frame -> xyz` for anchors on moving things (the gate's `cargo` pin rides with the lorry).
- **Look rules learned (Fable review, 13 Dec):** keep the cab paint a stop under white so the cargo leads; amber only where it means something (lit KELUAR, live hall), never decoration; small lights `use_shadow = False` (EEVEE's shadow buffer overflows at about 2,048 tiles); bloom threshold high (`bloom()` defaults) so letters stay sharp; f-stop 8 for depth of field that still reads; a haze volume cube at density about 0.0012 works with lights inside it (a world volume does not).
- **Amber under AgX:** the hero kit uses AgX, which holds the amber hue up to an emission strength of about 6. The "strength 1 or below" gotcha above is for the Standard view transform in terrain and city.
- **Labels on a Blender frame:** the frames are busier than ink, so labels need a dark scrim at about 0.8. Label a modelled scene "ILUSTRASI". Model vehicles generically: no real brand, badge or registration.
- **Assets:** free model sites mostly need a sign-in (Sketchfab downloads answer 401 without one). Model the hero in code with the kit instead; that took one session for the lorry.
