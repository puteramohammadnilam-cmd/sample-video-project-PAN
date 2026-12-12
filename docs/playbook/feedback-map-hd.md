---
name: feedback-map-hd
description: "DEFAULT for new RADARs since 1 Nov 2026 - close map patches HD (Esri z16, 2.4 m) + Story map:'hd' (engine mapRule); 30 m DEM / Sentinel-2 went mushy in close dives"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 7dea4f51-5a88-4440-980a-13d029c7f9e5
  modified: 2026-11-01T11:05:32.547Z
---

User (1 Nov 2026): "map layout must be much more clearer, HD quality", then approved making HD satellite the default for new posts. Audit of Kinabalu + KB Sentral RADARs: wide relief sharp, close dives soft. Cause = source data, not encode (CRF 16, 1080p60 fine): the close dive shows ~2.5 m per screen pixel, but Copernicus GLO-30 hillshade is 30 m (12x stretch) and EOX Sentinel-2 2016 is 10 m nominal, reads like 20 m.

**Why:** a blurry map under sharp UI reads as low quality; the user noticed.

**How to apply (new RADARs; old films untouched, opt-in):**
- Close patch: `python3 tools/sat_tex.py 16 <lon0> <lat0> <lon1> <lat1> 0 studio/public/radar/<name>.jpg` (Esri World Imagery is now the default source, `s2` still available; width 0 = native; box 5 to 15 km, MAX_W 8192). Credit "Esri, Maxar, Earthstar Geographics" in the card credit.
- Set `map: 'hd'` on the Story. `mapRule` (Radar.tsx) throws if at any camera key the finest visible patch under the target is coarser than 1.5 screen pixels (`screenMetres(alt)` in globe.tsx). Resolutions live in `studio/public/radar/tex_meta.json`, written by sat_tex.py and radar_tex.py relief; an unknown texture also throws.
- Self-check: `tools/check_moverule.sh` (now runs moveRule + mapHd checks).
- Tools need numpy/PIL from user site: run `/usr/bin/python3` without `-I`.
- Test asset: `kbl_close_hd.jpg` (Kinabalu, CLOSE_BOX, 6525 px). Engine stills showed trees, rock and the Sayat-Sayat huts; satellite reads darker and flatter than hillshade, so check that the pin area isn't lost in shadow.

Related: [[feedback-locator-dive]], [[paksi-asset-rules]], [[paksi-skills]].
