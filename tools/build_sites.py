"""Cut named sites out of the Geofabrik extract into ink-city JSON (one pass), plus a state outline.

usage: ~/.paksi-venv/bin/python -I tools/build_sites.py <extract.osm.pbf> <out_dir> <state_name> slug:lat:lon:half_deg[:hero_way_id] ...

Each site: buildings, roads, rail, rivers, water and parks inside a box of +-half_deg around (lat, lon), converted with
tools/build_ink_city.convert() (origin at lat, lon; hero = the given OSM way id, else none). Also writes
<out_dir>/<state>_outline.json: the state's outer rings as [lon, lat] lists (admin_level 4, by name), for overview maps.
OSM data (c) OpenStreetMap contributors, ODbL.
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import osmium  # noqa: E402
from build_ink_city import ROAD_W, convert  # noqa: E402

PBF, OUT, STATE = sys.argv[1], sys.argv[2], sys.argv[3]
SITES = []
for arg in sys.argv[4:]:
    parts = arg.split(':')
    slug, lat, lon, half = parts[0], float(parts[1]), float(parts[2]), float(parts[3])
    SITES.append({'slug': slug, 'lat': lat, 'lon': lon, 'box': (lat - half, lon - half, lat + half, lon + half), 'hero': int(parts[4]) if len(parts) > 4 else None, 'b': [], 'l': []})
KEEP = ('building', 'building:part', 'height', 'min_height', 'building:levels', 'building:min_level', 'highway', 'railway', 'waterway', 'natural', 'leisure', 'name', 'amenity', 'landuse')
os.makedirs(OUT, exist_ok=True)


def hits(coords):
    la0, la1 = min(c[0] for c in coords), max(c[0] for c in coords)
    lo0, lo1 = min(c[1] for c in coords), max(c[1] for c in coords)
    return [s for s in SITES if la0 <= s['box'][2] and la1 >= s['box'][0] and lo0 <= s['box'][3] and lo1 >= s['box'][1]]


outline = []
fp = (
    osmium.FileProcessor(PBF)
    .with_locations()
    .with_areas(osmium.filter.KeyFilter('building', 'building:part', 'natural', 'leisure', 'amenity', 'boundary'))
    .with_filter(osmium.filter.KeyFilter('building', 'building:part', 'highway', 'railway', 'waterway', 'natural', 'leisure', 'amenity', 'boundary'))
)
for o in fp:
    tags = {t.k: t.v for t in o.tags}
    if o.is_area():
        if tags.get('boundary') == 'administrative' and tags.get('admin_level') == '4' and tags.get('name') == STATE:
            outline = [[(n.lon, n.lat) for n in r] for r in o.outer_rings()]
            continue
        kind = 'b' if ('building' in tags or 'building:part' in tags) else 'l' if (tags.get('natural') == 'water' or tags.get('leisure') == 'park' or tags.get('amenity') in ('college', 'school', 'university', 'courthouse')) else None
        if not kind:
            continue
        for r in o.outer_rings():
            coords = [(n.lat, n.lon) for n in r]
            for s in hits(coords):
                s[kind].append({'type': 'way', 'id': o.orig_id(), 'geometry': [{'lat': a, 'lon': b} for a, b in coords], 'tags': {k: v for k, v in tags.items() if k in KEEP}})
    elif o.is_way():
        if tags.get('tunnel') == 'yes' or not (tags.get('highway') in ROAD_W or tags.get('railway') in ('rail', 'light_rail', 'monorail') or tags.get('waterway') in ('river', 'canal')):
            continue
        try:
            coords = [(n.lat, n.lon) for n in o.nodes]
        except osmium.InvalidLocationError:
            continue
        for s in hits(coords):
            s['l'].append({'type': 'way', 'id': o.id, 'geometry': [{'lat': a, 'lon': b} for a, b in coords], 'tags': {k: v for k, v in tags.items() if k in KEEP}})

for s in SITES:
    out, stats = convert(s['b'], s['l'], s['hero'], origin=(s['lat'], s['lon']))
    # campus or court grounds (amenity areas) as extra outlines for highlighting
    out['grounds'] = [
        {'name': el['tags'].get('name', ''), 'amenity': el['tags'].get('amenity'), 'ring': [[round(v, 1) for v in ((p['lon'] - s['lon']) * 111320 * __import__('math').cos(__import__('math').radians(s['lat'])), -(p['lat'] - s['lat']) * 110574)] for p in el['geometry']]}
        for el in s['l']
        if el['tags'].get('amenity') in ('college', 'school', 'university', 'courthouse')
    ]
    json.dump(out, open(os.path.join(OUT, f"{s['slug']}.json"), 'w'), separators=(',', ':'))
    print(s['slug'], stats, 'grounds', [(g['name'], g['amenity']) for g in out['grounds']])
json.dump(outline, open(os.path.join(OUT, f'{STATE.lower().replace(" ", "_")}_outline.json'), 'w'))
print('state outline rings', len(outline), [len(r) for r in outline][:5])
