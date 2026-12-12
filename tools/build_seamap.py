"""Sea chart for the Myanmar repatriation film: Natural Earth 1:50m country outlines around the Andaman Sea,
projected (equirectangular, cos-lat corrected) to a 1080-wide canvas, plus an illustrative sea route Lumut -> Myanmar.
usage: python3 tools/build_seamap.py research/geo/ne50_countries.geojson studio/src/films/myanmar/seamap.json
"""
import json, math, sys

src, out = sys.argv[1], sys.argv[2]
LON0, LON1, LAT0, LAT1 = 91.5, 104.5, 1.0, 21.0
W = 1080
KX = math.cos(math.radians((LAT0 + LAT1) / 2))
SCALE = W / ((LON1 - LON0) * KX)
H = round((LAT1 - LAT0) * SCALE)
KEEP = {'Malaysia', 'Thailand', 'Myanmar', 'Indonesia', 'Cambodia', 'Laos', 'Vietnam', 'Bangladesh', 'India', 'China', 'Singapore'}


def xy(lon, lat):
    return round((lon - LON0) * KX * SCALE, 1), round((LAT1 - lat) * SCALE, 1)


def inside(ring):
    return any(LON0 - 3 <= p[0] <= LON1 + 3 and LAT0 - 3 <= p[1] <= LAT1 + 3 for p in ring)


def path(ring, step):
    pts = [xy(*p) for i, p in enumerate(ring) if i % step == 0]
    return 'M' + ' L'.join(f'{x},{y}' for x, y in pts) + ' Z' if len(pts) > 2 else ''


d = json.load(open(src))
countries = []
for f in d['features']:
    name = f['properties'].get('NAME') or f['properties'].get('ADMIN')
    if name not in KEEP:
        continue
    g = f['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    paths = [path(poly[0], 2) for poly in polys if inside(poly[0])]
    paths = [p for p in paths if p]
    if paths:
        countries.append({'name': name, 'd': ' '.join(paths)})

PLACES = {
    'Lumut': (100.63, 4.23),
    'Kuala Lumpur': (101.69, 3.14),
    'Yangon': (96.16, 16.84),
}
# Illustrative sea route (the official arrival port was not stated): Lumut, up the Strait of Malacca, across the Andaman Sea.
ROUTE = [(100.55, 4.2), (99.9, 4.7), (98.9, 6.0), (97.9, 7.6), (97.2, 9.8), (96.8, 12.4), (96.5, 14.6), (96.35, 15.9)]
res = {
    'w': W, 'h': H, 'bbox': [LON0, LON1, LAT0, LAT1],
    'countries': countries,
    'places': {k: xy(*v) for k, v in PLACES.items()},
    'route': [xy(*p) for p in ROUTE],
    'graticule': {'lon': [[lon, xy(lon, LAT0)[0]] for lon in range(92, 105, 2)], 'lat': [[lat, xy(LON0, lat)[1]] for lat in range(2, 21, 2)]},
}
assert any(c['name'] == 'Myanmar' for c in countries) and any(c['name'] == 'Malaysia' for c in countries)
json.dump(res, open(out, 'w'))
print('canvas', W, H, 'countries', [c['name'] for c in countries], 'route pts', len(ROUTE))
