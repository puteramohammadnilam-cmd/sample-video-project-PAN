"""OSM -> compact city JSON for the ink-line 3D look (studio/src/films/inkline/InkCity.tsx).

usage: python3 -I tools/build_ink_city.py <buildings_osm.json> <lines_osm.json> <out.json> <hero_osm_id|auto> [name:osm_id ...]
Batch use for every town: tools/build_towns.py (imports convert()).

Buildings follow the same rules as tools/blender/city.py: height tag, else levels x 3.4 m, else 9 m; building:part
uses min_height; an outline that has parts is not drawn (its parts are); the hero's tallest part is raised to the
outline's official height (Merdeka 118: 678.9 m). Coordinates are metres from the origin (the hero's centre, or a
town centre): x east, z south (three.js: y up, north is -z). Footprints are simplified (0.8 m) and tiny low-rise
sheds dropped to keep files light. Lines: highways, railways, waterways, natural=water and leisure=park ways.
"""
import json
import math
import sys

LEVEL_M = 3.4
TOWER_M = 60
MID_M = 15
ROAD_W = {'motorway': 3, 'trunk': 3, 'motorway_link': 2, 'trunk_link': 2, 'primary': 2, 'primary_link': 1, 'secondary': 2, 'tertiary': 1, 'residential': 0}


def num(v):
    try:
        return float(str(v).replace(',', '.').split()[0].rstrip('m'))
    except (ValueError, IndexError):
        return None


def heights(tags):
    """(base, top, measured): measured is False when the 9 m default was used."""
    top = num(tags.get('height')) or ((num(tags.get('building:levels')) or 0) * LEVEL_M)
    base = num(tags.get('min_height')) or (num(tags.get('building:min_level')) or 0) * LEVEL_M
    return base, max(top or 9.0, base + 2), bool(top)


def rings(el):
    if el['type'] == 'way' and 'geometry' in el:
        yield el['geometry']
    elif el['type'] == 'relation':
        for m in el.get('members', []):
            if m.get('role') == 'outer' and 'geometry' in m:
                yield m['geometry']


def centre(pts):
    return sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)


def inside(pt, poly):
    x, y = pt
    hit = False
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            hit = not hit
    return hit


def area(pts):
    return abs(sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]))) / 2


def simplify(pts, tol):
    """Douglas-Peucker on an open polyline."""
    if len(pts) < 3:
        return pts
    (ax, ay), (bx, by) = pts[0], pts[-1]
    dx, dy = bx - ax, by - ay
    norm = math.hypot(dx, dy) or 1e-9
    far, idx = 0.0, 0
    for i, (px, py) in enumerate(pts[1:-1], 1):
        d = abs(dy * px - dx * py + bx * ay - by * ax) / norm
        if d > far:
            far, idx = d, i
    if far <= tol:
        return [pts[0], pts[-1]]
    return simplify(pts[: idx + 1], tol)[:-1] + simplify(pts[idx:], tol)


def convert(b_elements, l_elements, hero_id=None, named=None, origin=None):
    """Build the compact city dict. hero_id: OSM id, 'auto' (tallest building with a tagged height) or None.
    origin: (lat, lon) of the scene centre; defaults to the hero's centre."""
    named = named or {}
    b_elements = [el for el in b_elements if el.get('tags', {}).get('building:part') != 'proposed']
    if origin is None:
        hero_el = next(el for el in b_elements if el['id'] == hero_id)
        hg = next(rings(hero_el))
        origin = (sum(p['lat'] for p in hg) / len(hg), sum(p['lon'] for p in hg) / len(hg))
    lat_c, lon_c = origin
    kx, ky = 111320 * math.cos(math.radians(lat_c)), 110574

    def xy(p):
        return (p['lon'] - lon_c) * kx, (p['lat'] - lat_c) * ky  # east, north

    buildings = []  # [id, base, top, pts, is_part, measured]
    for el in b_elements:
        tags = el.get('tags', {})
        base, top, measured = heights(tags)
        for g in rings(el):
            pts = [xy(p) for p in g]
            if len(pts) > 3 and pts[0] == pts[-1]:
                buildings.append([el['id'], base, top, pts[:-1], 'building:part' in tags, measured])
    parts = [(centre(b[3]), b) for b in buildings if b[4]]

    def parts_of(b):
        x0, x1 = min(p[0] for p in b[3]), max(p[0] for p in b[3])
        y0, y1 = min(p[1] for p in b[3]), max(p[1] for p in b[3])
        return [q for c, q in parts if x0 <= c[0] <= x1 and y0 <= c[1] <= y1 and inside(c, b[3])]

    outline_parts = {b[0]: parts_of(b) for b in buildings if not b[4]} if parts else {b[0]: [] for b in buildings if not b[4]}
    by_id = {b[0]: b for b in buildings}
    if hero_id == 'auto':
        measured = [b for b in buildings if not b[4] and (b[5] or outline_parts[b[0]])]
        hero_id = max(measured, key=lambda b: max([b[2]] + [q[2] for q in outline_parts[b[0]]]))[0] if measured else None
    hero_parts = []
    if hero_id in by_id:
        hero = by_id[hero_id]
        hero_parts = outline_parts.get(hero_id) or [hero]
        spire = max(hero_parts, key=lambda b: b[2])
        if spire[2] < hero[2]:
            spire[2] = hero[2]
    landmark_parts = {n: outline_parts.get(i) or [by_id[i]] for n, i in named.items() if i in by_id}
    cls_of = {id(b): 'h' for b in hero_parts}
    for ps in landmark_parts.values():
        cls_of.update({id(b): 'l' for b in ps})

    out_b, dropped = [], 0
    for b in buildings:
        if not (b[4] or not outline_parts[b[0]]):
            continue  # outline with parts: draw the parts
        c = cls_of.get(id(b)) or ('t' if b[2] >= TOWER_M else 'm' if b[2] >= MID_M else 'w')
        pts = b[3]
        if c == 'w' and area(pts) < 30:
            dropped += 1
            continue
        if c in 'wm':
            s = simplify(pts + [pts[0]], 0.8)[:-1]
            pts = s if len(s) >= 3 else pts
        out_b.append([round(b[1], 1), round(b[2], 1), c, *[round(v, 1) for x, y in pts for v in (x, -y)]])

    def top_of(ps):
        t = max(ps, key=lambda q: q[2])
        cx, cy = centre(t[3])
        return [round(cx, 1), round(t[2], 1), round(-cy, 1)]

    labels = {**({'hero': top_of(hero_parts)} if hero_parts else {}), **{n: top_of(ps) for n, ps in landmark_parts.items()}}

    roads, rail, rivers, water, parks = [], [], [], [], []
    for el in l_elements:
        t = el.get('tags', {})
        for g in rings(el):
            flat = [round(v, 1) for p in g for x, y in [xy(p)] for v in (x, -y)]
            if len(flat) < 4:
                continue
            if t.get('highway') in ROAD_W:
                roads.append([ROAD_W[t['highway']], *flat])
            elif t.get('railway'):
                rail.append(flat)
            elif t.get('waterway'):
                rivers.append(flat)
            elif t.get('natural') == 'water' and g[0] == g[-1]:
                water.append(flat[:-2])
            elif t.get('leisure') == 'park' and g[0] == g[-1]:
                parks.append(flat[:-2])

    stats = {'buildings': len(out_b), **{k: sum(1 for x in out_b if x[2] == k) for k in 'hltmw'}, 'dropped': dropped, 'roads': len(roads)}
    return {'origin': [lat_c, lon_c], 'hero': hero_id, 'labels': labels, 'b': out_b, 'roads': roads, 'rail': rail, 'rivers': rivers, 'water': water, 'parks': parks}, stats


if __name__ == '__main__':
    b_path, l_path, out_path, hero_arg = sys.argv[1:5]
    named = dict((n, int(i)) for n, i in (a.split(':') for a in sys.argv[5:]))
    out, stats = convert(json.load(open(b_path))['elements'], json.load(open(l_path))['elements'], 'auto' if hero_arg == 'auto' else int(hero_arg), named)
    json.dump(out, open(out_path, 'w'), separators=(',', ':'))
    print(stats)
    print('labels', out['labels'])
