---
name: paksi-blender
description: "Blender 5.2 headless 3D (real terrain, OSM cities) + bridge into Remotion: shot:<name> mode writes public/blender/<name>/shot.mp4 + anchors.json, <BlenderShot>/useShotAnchor pins; gotchas (no world volume, linear amber, O(n^2) bmesh, Overpass mirror)"
metadata:
  node_type: memory
  type: reference
  originSessionId: 78302c85-9e65-4ffb-888b-72fb1f577072
  modified: 2026-10-16T08:34:09.236Z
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
