# Sungai Perak map assets

From repository root, use Python 3 with Pillow and NumPy installed.

```sh
python3 -I studio/src/films/radar/airperakv2/geography.py
```

This builds `north.jpg` (3,328 px square, zoom 12) and `muda.jpg` (3,712 px square, zoom 15) inside `studio/public/radar/airperakv2/`. It uses the existing satellite imagery tile cache under `research/geo/esri/`. Missing tiles are fetched from [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer). Credit Esri, Maxar, Earthstar Geographics. Tiles were retrieved on 12 December 2026. The imagery is a mosaic and does not establish construction progress or a single acquisition date.

The map overlays are included in `geography.json`. Both maps are equirectangular with north up. Bounding boxes list west, south, east and north in decimal degrees. Pin coordinates and SVG paths are in each image’s pixel space from top left. The close-up uses `mudaBox`, `mudaPin` and `mudaRiver`. All other paths and pins use the wide map.

## Location sources

- Seberang Perai Tengah and Seberang Perai Selatan are administrative districts in [geoBoundaries MYS ADM2, 2020](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MYS/ADM2/geoBoundaries-MYS-ADM2.geojson). Credit geoBoundaries and citypopulation.de, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). District outlines were clipped, simplified and converted to SVG paths. They show the two districts identified by PBAPP, not promised service boundaries.
- Water features © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), via [Geofabrik](https://download.geofabrik.de/asia/malaysia-singapore-brunei.html), extract timestamp 11 December 2026 at 21:21:20 UTC. Water feature data in `geography.json` are made available under that same licence.
- [Sungai Muda](https://www.openstreetmap.org/way/319712227) at 5.5728691° N, 100.4053295° E and [Sungai Perak](https://www.openstreetmap.org/way/320815367) at 5.0463222° N, 100.9607535° E use nodes on the mapped river centre lines. The river paths combine named river ways and are clipped to each map.
- The pin at 5.011° N, 100.671° E lies within the [Bukit Merah reservoir](https://www.openstreetmap.org/relation/3217918). The path follows its outer shore. The pin marks the water body, not the [dam structure](https://www.openstreetmap.org/relation/3322533).

No project intake, pipe alignment, plant site or actual water movement is inferred from a pin or district boundary.
