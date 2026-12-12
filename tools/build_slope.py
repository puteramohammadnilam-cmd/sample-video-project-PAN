"""Real hillside around one point -> compact JSON for an ink-line 3D slope (AWS terrarium heights + ink-city buildings).

usage: ~/.paksi-venv/bin/python -I tools/build_slope.py <lat> <lon> <half_m> <city.json> <street.geojson|-> <out.json>

- Heights: terrarium z15 tiles (cached in research/geo/terrarium, fetched by tools/radar_tex.tile), bilinear-sampled on a
  10 m grid over a square of +-half_m around the point. Height = R*256 + G + B/256 - 32768 m. In Malaysia these tiles come
  from SRTM (about 30 m), so the slope is an estimate: label it "anggaran" on screen.
- Buildings: rows of an ink-city JSON (tools/build_ink_city.py) whose centre falls inside the square, moved to the point's
  frame, each standing on the lowest ground under its footprint.
- Street: an OSM way as GeoJSON LineString (Nominatim lookup polygon_geojson=1), drawn amber.
- Profile: from the street's middle, walk the steepest ascent for 400 m in 10 m steps (distance, height), for the 2D
  cross-section. Frame: metres, x east, z south, y up; the point is the origin.
"""
import json
import math
import os
import sys

import numpy as np


sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from radar_tex import tile  # noqa: E402

LAT, LON, HALF = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3])
CITY, STREET, OUT = sys.argv[4], sys.argv[5], sys.argv[6]
Z = 15
CELL = 10.0
N = int(2 * HALF / CELL) + 1
KX = 111320 * math.cos(math.radians(LAT))
KZ = 110574

def to_ll(x, z):
    return LAT - z / KZ, LON + x / KX

def tile_xy(la, lo):
    n = 2 ** Z
    x = (lo + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(la)) + 1 / math.cos(math.radians(la))) / math.pi) / 2 * n
    return x, y

# mosaic of the tiles covering the square
la0, lo0 = to_ll(-HALF, HALF)
la1, lo1 = to_ll(HALF, -HALF)
tx0, ty0 = (int(v) for v in tile_xy(la1, lo0))
tx1, ty1 = (int(v) for v in tile_xy(la0, lo1))
H = np.concatenate([np.concatenate([tile(Z, tx, ty) for tx in range(tx0, tx1 + 1)], axis=1) for ty in range(ty0, ty1 + 1)], axis=0)  # metres

def height(x, z):
    la, lo = to_ll(x, z)
    px, py = tile_xy(la, lo)
    fx, fy = (px - tx0) * 256 - 0.5, (py - ty0) * 256 - 0.5
    i, j = int(math.floor(fy)), int(math.floor(fx))
    a, b = fy - i, fx - j
    i = min(max(i, 0), H.shape[0] - 2)
    j = min(max(j, 0), H.shape[1] - 2)
    return (H[i, j] * (1 - a) * (1 - b) + H[i, j + 1] * (1 - a) * b + H[i + 1, j] * a * (1 - b) + H[i + 1, j + 1] * a * b)

grid = [[round(height(-HALF + c * CELL, -HALF + r * CELL), 1) for c in range(N)] for r in range(N)]

# buildings from the ink-city file
city = json.load(open(CITY))
clat, clon = city['origin']
ckx = 111320 * math.cos(math.radians(clat))
dx = (clon - LON) * KX
dz = -(clat - LAT) * KZ
blds = []
for row in city['b']:
    pts = row[3:]
    xs = [p + dx for p in pts[0::2]]
    zs = [p + dz for p in pts[1::2]]
    cx, cz = sum(xs) / len(xs), sum(zs) / len(zs)
    if abs(cx) > HALF - 20 or abs(cz) > HALF - 20:
        continue
    g = min(height(x, z) for x, z in zip(xs, zs))
    blds.append([round(g, 1), round(row[1] - row[0], 1), row[2]] + [round(v, 1) for xz in zip(xs, zs) for v in xz])

roads = []
for r in city['roads']:
    pts = list(zip(r[1::2], r[2::2]))
    seg = [(x + dx, z + dz) for x, z in pts]
    if any(abs(x) < HALF and abs(z) < HALF for x, z in seg):
        roads.append([r[0]] + [round(v, 1) for x, z in seg for v in (x, z, round(height(max(-HALF, min(HALF, x)), max(-HALF, min(HALF, z))) + 0.6, 1))])

street = []
if STREET != '-':
    gj = json.load(open(STREET))
    coords = gj['coordinates'] if gj['type'] == 'LineString' else gj['coordinates'][0]
    for lo, la in coords:
        x, z = (lo - LON) * KX, -(la - LAT) * KZ
        street.append([round(x, 1), round(z, 1), round(height(x, z) + 0.8, 1)])

# steepest ascent from the street's middle
sx, sz = (street[len(street) // 2][0], street[len(street) // 2][1]) if street else (0.0, 0.0)
prof = []
x, z = sx, sz
for k in range(41):
    prof.append([k * CELL, round(height(x, z), 1), round(x, 1), round(z, 1)])
    e = 2.0
    gx = (height(x + e, z) - height(x - e, z)) / (2 * e)
    gz = (height(x, z + e) - height(x, z - e)) / (2 * e)
    g = math.hypot(gx, gz) or 1
    x, z = x + gx / g * CELL, z + gz / g * CELL

# contour segments every 10 m (marching squares on the grid; saddles take the first pairing)
G = np.array(grid)
cont = []
for lv in np.arange(math.ceil(G.min() / 10) * 10, G.max(), 10):
    for r in range(N - 1):
        for c in range(N - 1):
            q = [G[r, c], G[r, c + 1], G[r + 1, c + 1], G[r + 1, c]]
            corners = [(c, r), (c + 1, r), (c + 1, r + 1), (c, r + 1)]
            pts = []
            for k in range(4):
                a, b = q[k], q[(k + 1) % 4]
                if (a < lv) != (b < lv):
                    t = (lv - a) / (b - a)
                    (x0, y0), (x1, y1) = corners[k], corners[(k + 1) % 4]
                    pts.append((-HALF + (x0 + (x1 - x0) * t) * CELL, -HALF + (y0 + (y1 - y0) * t) * CELL))
            for i in range(0, len(pts) - 1, 2):
                cont += [round(pts[i][0], 1), round(float(lv), 1), round(pts[i][1], 1), round(pts[i + 1][0], 1), round(float(lv), 1), round(pts[i + 1][1], 1)]

json.dump({'origin': [LAT, LON], 'half': HALF, 'cell': CELL, 'n': N, 'h': grid, 'b': blds, 'roads': roads, 'street': street, 'profile': prof, 'contours': cont}, open(OUT, 'w'), separators=(',', ':'))
hs = [v for r in grid for v in r]
print('contour segs', len(cont) // 6, 'grid', N, 'h', min(hs), max(hs), 'buildings', len(blds), 'roads', len(roads), 'street pts', len(street))
print('profile', [(p[0], p[1]) for p in prof[::5]])
