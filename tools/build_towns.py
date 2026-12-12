"""Every Malaysian city and town from the Geofabrik extract -> ink-city JSON, one file per town.

usage: ~/.paksi-venv/bin/python -I tools/build_towns.py <extract.osm.pbf> <out_dir> <work.sqlite> [places] [Town,Town,...]
       places: comma list of place types, default city,town (villages: `village`, written to their own out_dir)

1. Places: every named node of the chosen place types that falls inside a Malaysian state polygon (admin_level 4,
   ISO3166-2 MY-*). Sabah's relation (3879783) does not assemble in this extract (2 member ways missing, checked
   17 Okt 2026), so its outer ring is chained from its member ways into research/geo/towns/sabah_rings.json and
   used instead. Anything outside every state polygon is foreign (Thai, Indonesian and Philippine places at the
   extract edge), logged and dropped; Singapore and Brunei are also checked explicitly.
2. Extract: one pass over the file; buildings and building parts (closed ways and multipolygons), water and park
   polygons, and roads, rail and rivers (no tunnels) are stored in SQLite under every town box they touch.
   Box half-size: city 0.025 deg (about 5.5 km square), town 0.015 deg (about 3.3 km square), village 0.007 deg
   (about 1.5 km square). Places with no mapped buildings are listed in the index but get no file.
3. Convert: tools/build_ink_city.convert() per town, origin at the town's place node, hero = tallest building with
   a tagged height (none if no heights are mapped). Writes <out_dir>/<slug>.json and <out_dir>/index.json.
The optional town list limits the run to those names (for testing). OSM data (c) OpenStreetMap contributors, ODbL.
"""
import json
import os
import re
import sqlite3
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import osmium  # noqa: E402
from build_ink_city import ROAD_W, convert  # noqa: E402

PBF, OUT, DB = sys.argv[1], sys.argv[2], sys.argv[3]
KINDS = tuple(sys.argv[4].split(',')) if len(sys.argv) > 4 else ('city', 'town')
ONLY = set(sys.argv[5].split(',')) if len(sys.argv) > 5 else None
HALF = {'city': 0.025, 'town': 0.015, 'village': 0.007}
CELL = 0.05
KEEP = ('building', 'building:part', 'height', 'min_height', 'building:levels', 'building:min_level', 'highway', 'railway', 'waterway', 'natural', 'leisure', 'name')
RAIL = ('rail', 'light_rail', 'monorail')
RIVER = ('river', 'canal')


def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)


def slugify(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def inside(x, y, ring):
    hit = False
    for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]):
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            hit = not hit
    return hit


# ---------- 1. places and states ----------
t0 = time.time()
states, places, foreign = [], [], []
fp = (
    osmium.FileProcessor(PBF)
    .with_locations()
    .with_areas(osmium.filter.TagFilter(('boundary', 'administrative')))
    .with_filter(osmium.filter.KeyFilter('place', 'boundary'))
)
for o in fp:
    if o.is_node():
        if o.tags.get('place') in KINDS and 'name' in o.tags:
            places.append({'id': o.id, 'name': o.tags['name'], 'place': o.tags['place'], 'lat': o.location.lat, 'lon': o.location.lon})
    elif o.is_area():
        is_state = o.tags.get('admin_level') == '4' and o.tags.get('ISO3166-2', '').startswith('MY-')
        is_foreign = o.tags.get('admin_level') == '2' and o.tags.get('ISO3166-1') in ('SG', 'BN')
        if not (is_state or is_foreign):
            continue
        rings = [[(n.lon, n.lat) for n in r][::3] for r in o.outer_rings()]  # every 3rd vertex is plenty for town centres
        rings = [r for r in rings if len(r) > 3]
        boxes = [(min(p[0] for p in r), min(p[1] for p in r), max(p[0] for p in r), max(p[1] for p in r)) for r in rings]
        (states if is_state else foreign).append((o.tags.get('name', '?'), list(zip(rings, boxes))))
SABAH = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'research', 'geo', 'towns', 'sabah_rings.json')
if not any(n == 'Sabah' for n, _ in states):
    ring = [tuple(p) for p in json.load(open(SABAH))[0]][::3]
    states.append(('Sabah', [(ring, (min(p[0] for p in ring), min(p[1] for p in ring), max(p[0] for p in ring), max(p[1] for p in ring)))]))
log(f'pass 1: {len(places)} places, {len(states)} Malaysian state areas, {len(foreign)} foreign ({time.time() - t0:.0f} s)')


def match(polys, lat, lon):
    for name, parts in polys:
        for ring, (x0, y0, x1, y1) in parts:
            if x0 <= lon <= x1 and y0 <= lat <= y1 and inside(lon, lat, ring):
                return name
    return None


def state_of(p):
    if match(foreign, p['lat'], p['lon']):
        return None
    st = match(states, p['lat'], p['lon'])
    if st:
        return st
    log(f'outside Malaysia, dropped: {p["name"]} ({p["lat"]:.4f}, {p["lon"]:.4f})')
    return None


towns, seen = [], {}
for p in sorted(places, key=lambda p: (p['place'] != 'city', p['name'])):
    st = state_of(p)
    if not st or (ONLY and p['name'] not in ONLY):
        continue
    slug = slugify(p['name']) or f'place-{p["id"]}'
    if slug in seen:
        slug = f'{slug}-{slugify(st)}'
    if slug in seen:
        slug = f'{slug}-{p["id"]}'  # same name twice in one state (common for kampung names)
    seen[slug] = True
    h = HALF[p['place']]
    towns.append({**p, 'state': st, 'slug': slug, 'box': (p['lat'] - h, p['lon'] - h, p['lat'] + h, p['lon'] + h)})
log(f'places in Malaysia: {len(towns)} ' + str({k: sum(t["place"] == k for t in towns) for k in KINDS}))

grid = {}
for i, t in enumerate(towns):
    la0, lo0, la1, lo1 = t['box']
    for a in range(int(la0 // CELL), int(la1 // CELL) + 1):
        for b in range(int(lo0 // CELL), int(lo1 // CELL) + 1):
            grid.setdefault((a, b), []).append(i)


def towns_for(la0, lo0, la1, lo1):
    hits = set()
    for a in range(int(la0 // CELL), int(la1 // CELL) + 1):
        for b in range(int(lo0 // CELL), int(lo1 // CELL) + 1):
            for i in grid.get((a, b), ()):
                tb = towns[i]['box']
                if la0 <= tb[2] and la1 >= tb[0] and lo0 <= tb[3] and lo1 >= tb[1]:
                    hits.add(i)
    return hits


# ---------- 2. extract into SQLite ----------
if os.path.exists(DB):
    os.remove(DB)
db = sqlite3.connect(DB)
db.execute('create table obj (town int, kind text, data text)')
rows, count = [], 0


def put(kind, oid, coords, tags):
    global count
    if len(coords) < 2:
        return
    lats = [c[0] for c in coords]
    lons = [c[1] for c in coords]
    hit = towns_for(min(lats), min(lons), max(lats), max(lons))
    if not hit:
        return
    data = json.dumps({'type': 'way', 'id': oid, 'g': coords, 'tags': {k: v for k, v in tags.items() if k in KEEP}}, separators=(',', ':'))
    rows.extend((i, kind, data) for i in hit)
    count += 1
    if len(rows) > 50000:
        db.executemany('insert into obj values (?,?,?)', rows)
        rows.clear()


t1 = time.time()
fp = (
    osmium.FileProcessor(PBF)
    .with_locations()
    .with_areas(osmium.filter.KeyFilter('building', 'building:part', 'natural', 'leisure'))
    .with_filter(osmium.filter.KeyFilter('building', 'building:part', 'highway', 'railway', 'waterway', 'natural', 'leisure'))
)
for o in fp:
    if o.is_area():
        tags = {t.k: t.v for t in o.tags}
        if 'building' in tags or 'building:part' in tags:
            kind = 'b'
        elif tags.get('natural') == 'water' or tags.get('leisure') == 'park':
            kind = 'l'
        else:
            continue
        for r in o.outer_rings():
            put(kind, o.orig_id(), [(round(n.lat, 7), round(n.lon, 7)) for n in r], tags)
    elif o.is_way():
        tags = o.tags
        if tags.get('tunnel') == 'yes':
            continue
        if not (tags.get('highway') in ROAD_W or tags.get('railway') in RAIL or tags.get('waterway') in RIVER):
            continue
        try:
            coords = [(round(n.lat, 7), round(n.lon, 7)) for n in o.nodes]
        except osmium.InvalidLocationError:
            continue
        put('l', o.id, coords, {t.k: t.v for t in tags})
if rows:
    db.executemany('insert into obj values (?,?,?)', rows)
db.commit()
db.execute('create index town_idx on obj(town)')
log(f'pass 2: {count} objects stored ({time.time() - t1:.0f} s)')

# ---------- 3. convert each town ----------
os.makedirs(OUT, exist_ok=True)
index = []
for i, t in enumerate(towns):
    b_el, l_el = [], []
    for kind, data in db.execute('select kind, data from obj where town = ?', (i,)):
        el = json.loads(data)
        el['geometry'] = [{'lat': a, 'lon': b} for a, b in el.pop('g')]
        (b_el if kind == 'b' else l_el).append(el)
    entry = {k: t[k] for k in ('slug', 'id', 'name', 'place', 'state', 'lat', 'lon')}
    if not b_el:
        index.append({**entry, 'buildings': 0})
        log(f'{t["name"]}: no buildings mapped')
        continue
    out, stats = convert(b_el, l_el, 'auto', origin=(t['lat'], t['lon']))
    hero = next((el for el in b_el if el['id'] == out['hero']), None)
    entry.update(stats, hero=(hero or {}).get('tags', {}).get('name'), hero_m=out['labels'].get('hero', [0, 0])[1] if hero else None)
    json.dump(out, open(os.path.join(OUT, f'{t["slug"]}.json'), 'w'), separators=(',', ':'))
    index.append(entry)
    log(f'{i + 1}/{len(towns)} {t["name"]} ({t["state"]}): {stats["buildings"]} buildings, {stats["roads"]} roads, hero {entry["hero"]} {entry["hero_m"]}')
json.dump(index, open(os.path.join(OUT, 'index.json'), 'w'), indent=1)
log(f'done: {len(index)} towns, {sum(1 for e in index if e["buildings"])} with buildings ({time.time() - t0:.0f} s total)')
