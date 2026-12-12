"""Real elevation for Blender scenes: AWS terrarium tiles (same cache as radar_tex.py) -> float32 metres .npy + meta.

usage:
  /usr/bin/python3 tools/geo_export.py terrain <z> <lon0> <lat0> <lon1> <lat1> <width> <out_stem>
writes <out_stem>.npy (rows north to south, metres) and <out_stem>.json (box, size, metres per pixel).
Run with /usr/bin/python3 (not -I): numpy and PIL live in the user site.
"""
import json, math, os, sys

sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from radar_tex import elevation


def terrain(z, lon0, lat0, lon1, lat1, width, stem):
    H, _ = elevation(z, lon0, lat0, lon1, lat1, width)
    lat_mid = (lat0 + lat1) / 2
    meta = {
        'box': [lon0, lat0, lon1, lat1],
        'size': [int(H.shape[1]), int(H.shape[0])],
        'm_per_px_x': (lon1 - lon0) * 111320 * math.cos(math.radians(lat_mid)) / H.shape[1],
        'm_per_px_y': (lat1 - lat0) * 110574 / H.shape[0],
        'min_m': float(H.min()),
        'max_m': float(H.max()),
    }
    np.save(stem + '.npy', H.astype(np.float32))
    json.dump(meta, open(stem + '.json', 'w'), indent=1)
    print(stem, meta)


if __name__ == '__main__':
    cmd, *a = sys.argv[1:]
    if cmd == 'terrain':
        terrain(int(a[0]), *map(float, a[1:5]), int(a[5]), a[6])
    else:
        sys.exit(__doc__)
