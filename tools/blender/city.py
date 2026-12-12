"""PAKSI city scene in Blender (headless): OSM building footprints extruded to their real heights, graphite towers
with scattered lit windows, the hero building in amber, dusk sun, distance haze, slow push toward the hero.

usage:
  Blender -b --factory-startup -P tools/blender/city.py -- <osm.json> <out_dir> <anim|still:N,N|shot:name> [hero_osm_id]
          [cam=dx,dy,z,dx,dy,z] [look=dx,dy,z] [lens=mm] [amber=osm_id,osm_id] [name:osm_id[:height_m] ...]
cam: camera start and end (metres from the hero's centre, z absolute), look: aim point (same frame). Anchors (see
shot.py): `hero_top` always; `name:osm_id` = top of that building (its tallest part); `name:osm_id:height_m` = a point
at that height inside the building (no occlusion test: it sits inside the mass).
Heights: `height` tag, else levels x 3.4 m, else 9 m. building:part ways use min_height. An outline that has parts is
not drawn (OSM Simple 3D Buildings rule), so towers mapped in tiers (Merdeka 118, Petronas) keep their real shape.
Hero defaults to the tallest building. Units: metres. Portrait 1080x1920, PAKSI_FPS (60).
"""
import json, math, os, sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shot

AMBER = (1.0, 0.434, 0.0, 1.0)  # #FFB000 in linear
LEVEL_M = 3.4

argv = sys.argv[sys.argv.index('--') + 1:]
osm_path, out_dir, mode = argv[0], argv[1], argv[2]
opts = argv[3:]
hero_id = int(opts.pop(0)) if opts and opts[0].isdigit() else None
kv = dict(o.split('=', 1) for o in opts if '=' in o)
anchor_args = [o.split(':') for o in opts if '=' not in o]
cam_path = [float(v) for v in kv.get('cam', '-1500,-1700,520,-950,-1150,430').split(',')]
look = [float(v) for v in kv['look'].split(',')] if 'look' in kv else None
elements = [el for el in json.load(open(osm_path))['elements'] if el.get('tags', {}).get('building:part') != 'proposed']


def num(v):
    try:
        return float(str(v).replace(',', '.').split()[0].rstrip('m'))
    except (ValueError, IndexError):
        return None


def heights(tags):
    top = num(tags.get('height')) or ((num(tags.get('building:levels')) or 0) * LEVEL_M) or 9.0
    base = num(tags.get('min_height')) or (num(tags.get('building:min_level')) or 0) * LEVEL_M
    return base, max(top, base + 2)


def rings(el):
    if el['type'] == 'way' and 'geometry' in el:
        yield el['geometry']
    elif el['type'] == 'relation':
        for m in el.get('members', []):
            if m.get('role') == 'outer' and 'geometry' in m:
                yield m['geometry']


lats = [p['lat'] for el in elements for g in rings(el) for p in g]
lons = [p['lon'] for el in elements for g in rings(el) for p in g]
lat_c, lon_c = (min(lats) + max(lats)) / 2, (min(lons) + max(lons)) / 2
kx, ky = 111320 * math.cos(math.radians(lat_c)), 110574


def xy(p):
    return (p['lon'] - lon_c) * kx, (p['lat'] - lat_c) * ky


def centre(pts):
    return sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)


def inside(pt, poly):
    x, y = pt
    hit = False
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            hit = not hit
    return hit


# building = [id, base, top, pts, is_part]
buildings = []
for el in elements:
    tags = el.get('tags', {})
    base, top = heights(tags)
    for g in rings(el):
        pts = [xy(p) for p in g]
        if len(pts) > 3 and pts[0] == pts[-1]:
            buildings.append([el['id'], base, top, pts[:-1], 'building:part' in tags])
parts = [(centre(b[3]), b) for b in buildings if b[4]]


def parts_of(b):
    """building:parts whose centre falls inside outline b (bbox prefilter, then point in polygon)."""
    x0, x1 = min(p[0] for p in b[3]), max(p[0] for p in b[3])
    y0, y1 = min(p[1] for p in b[3]), max(p[1] for p in b[3])
    return [q for c, q in parts if x0 <= c[0] <= x1 and y0 <= c[1] <= y1 and inside(c, b[3])]


outline_parts = {b[0]: parts_of(b) for b in buildings if not b[4]}
by_id = {b[0]: b for b in buildings}
hero = by_id.get(hero_id) or max((b for b in buildings if not b[4]), key=lambda b: b[2])
hero_parts = outline_parts.get(hero[0]) or [hero]
spire = max(hero_parts, key=lambda b: b[2])
if spire[2] < hero[2]:
    # the outline's height tag is the official overall height (Merdeka 118: 678.9 m) and the tallest mapped part
    # stops short (spire part 635 m): raise that part to the tag so the model and the pin agree with the real figure
    print('hero spire', spire[0], spire[2], '->', hero[2])
    spire[2] = hero[2]
# amber=id,id: more buildings lit like the hero (e.g. every property named in a charge)
for extra in (int(v) for v in kv.get('amber', '').split(',') if v):
    hero_parts = hero_parts + (outline_parts.get(extra) or [by_id[extra]])
drawn = [b for b in buildings if b[4] or not outline_parts[b[0]]]
hero_ids = {id(b) for b in hero_parts}
print('buildings', len(buildings), 'drawn', len(drawn), 'hero', hero[0], hero[2], 'parts', len(hero_parts))


def top_of(osm_id, h=None):
    """Anchor point: centre of the building's tallest part at its top, or at height h."""
    b = by_id[osm_id]
    t = max(outline_parts.get(osm_id) or [b], key=lambda q: q[2])
    return (*centre(t[3]), h if h is not None else t[2])


# ---------- scene ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
for engine in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        scene.render.engine = engine
        break
    except TypeError:
        continue
scene.render.resolution_x, scene.render.resolution_y = 1080, 1920
scene.render.fps = shot.FPS
scene.frame_start, scene.frame_end = 1, shot.FRAMES
scene.view_settings.view_transform = 'Standard'
try:
    scene.eevee.taa_render_samples = shot.SAMPLES
except AttributeError:
    pass


def extrude(items, name):
    """Prisms from footprints, built in one pass (a bmesh extrude per building is O(n^2): 15k buildings never finish)."""
    verts, faces = [], []
    for _, base, top, pts, *_ in items:
        pts = [p for i, p in enumerate(pts) if p != pts[i - 1]]  # drop repeated nodes
        if len(pts) < 3:
            continue
        if sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1])) < 0:
            pts = pts[::-1]  # counter-clockwise from above, so roofs face up and walls face out
        n, o = len(pts), len(verts)
        verts += [(x, y, base) for x, y in pts] + [(x, y, top) for x, y in pts]
        faces.append(list(range(o + n - 1, o - 1, -1)))
        faces.append(list(range(o + n, o + 2 * n)))
        faces += [(o + i, o + (i + 1) % n, o + n + (i + 1) % n, o + n + i) for i in range(n)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob


def haze(nt, surface):
    """Mix a surface toward the night haze colour with camera distance."""
    n, L = nt.nodes, nt.links
    cam = n.new('ShaderNodeCameraData')
    mr = n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 900; mr.inputs['From Max'].default_value = 4200; mr.inputs['To Max'].default_value = 0.85
    L.new(cam.outputs['View Distance'], mr.inputs['Value'])
    fog = n.new('ShaderNodeEmission'); fog.inputs['Color'].default_value = (0.0015, 0.0015, 0.0015, 1)  # = sky, no horizon seam
    mix = n.new('ShaderNodeMixShader')
    L.new(mr.outputs['Result'], mix.inputs['Fac']); L.new(surface, mix.inputs[1]); L.new(fog.outputs[0], mix.inputs[2])
    L.new(mix.outputs[0], n['Material Output'].inputs['Surface'])


# graphite towers; facades get a sparse scatter of warm lit windows
city = extrude([b for b in drawn if id(b) not in hero_ids], 'city')
m = bpy.data.materials.new('paksi_city'); m.use_nodes = True
n, L = m.node_tree.nodes, m.node_tree.links
bsdf = n['Principled BSDF']; bsdf.inputs['Base Color'].default_value = (0.03, 0.03, 0.028, 1); bsdf.inputs['Roughness'].default_value = 0.55
geo = n.new('ShaderNodeNewGeometry')
# window grid: one cell per floor (3.4 m) and per 2.6 m along the facade; ~30% of cells lit (white noise per cell)
pos = n.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'], pos.inputs[0])
along = n.new('ShaderNodeMath'); along.operation = 'ADD'; L.new(pos.outputs['X'], along.inputs[0]); L.new(pos.outputs['Y'], along.inputs[1])
cell = n.new('ShaderNodeCombineXYZ')
fz = n.new('ShaderNodeMath'); fz.operation = 'DIVIDE'; fz.inputs[1].default_value = 3.4; L.new(pos.outputs['Z'], fz.inputs[0])
fa = n.new('ShaderNodeMath'); fa.operation = 'DIVIDE'; fa.inputs[1].default_value = 2.6; L.new(along.outputs[0], fa.inputs[0])
flz = n.new('ShaderNodeMath'); flz.operation = 'FLOOR'; L.new(fz.outputs[0], flz.inputs[0])
fla = n.new('ShaderNodeMath'); fla.operation = 'FLOOR'; L.new(fa.outputs[0], fla.inputs[0])
L.new(fla.outputs[0], cell.inputs['X']); L.new(flz.outputs[0], cell.inputs['Z'])
rnd = n.new('ShaderNodeTexWhiteNoise'); rnd.noise_dimensions = '3D'; L.new(cell.outputs[0], rnd.inputs['Vector'])
on = n.new('ShaderNodeMath'); on.operation = 'GREATER_THAN'; on.inputs[1].default_value = 0.7; L.new(rnd.outputs['Value'], on.inputs[0])
frz = n.new('ShaderNodeMath'); frz.operation = 'FRACT'; L.new(fz.outputs[0], frz.inputs[0])
fra = n.new('ShaderNodeMath'); fra.operation = 'FRACT'; L.new(fa.outputs[0], fra.inputs[0])
pz = n.new('ShaderNodeMath'); pz.operation = 'LESS_THAN'; pz.inputs[1].default_value = 0.55; L.new(frz.outputs[0], pz.inputs[0])
pa = n.new('ShaderNodeMath'); pa.operation = 'LESS_THAN'; pa.inputs[1].default_value = 0.6; L.new(fra.outputs[0], pa.inputs[0])
pane = n.new('ShaderNodeMath'); pane.operation = 'MULTIPLY'; L.new(pz.outputs[0], pane.inputs[0]); L.new(pa.outputs[0], pane.inputs[1])
win = n.new('ShaderNodeMath'); win.operation = 'MULTIPLY'; L.new(on.outputs[0], win.inputs[0]); L.new(pane.outputs[0], win.inputs[1])
nz = n.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], nz.inputs[0])
absz = n.new('ShaderNodeMath'); absz.operation = 'ABSOLUTE'; L.new(nz.outputs['Z'], absz.inputs[0])
wall = n.new('ShaderNodeMath'); wall.operation = 'LESS_THAN'; wall.inputs[1].default_value = 0.3; L.new(absz.outputs[0], wall.inputs[0])
lit = n.new('ShaderNodeMath'); lit.operation = 'MULTIPLY'; L.new(win.outputs[0], lit.inputs[0]); L.new(wall.outputs[0], lit.inputs[1])
glow = n.new('ShaderNodeEmission'); glow.inputs['Color'].default_value = (1.0, 0.78, 0.5, 1); glow.inputs['Strength'].default_value = 0.45
wmix = n.new('ShaderNodeMixShader'); L.new(lit.outputs[0], wmix.inputs['Fac']); L.new(bsdf.outputs[0], wmix.inputs[1]); L.new(glow.outputs[0], wmix.inputs[2])
haze(m.node_tree, wmix.outputs[0])
city.data.materials.append(m)

# hero in amber
hero_ob = extrude(hero_parts, 'hero')
hm = bpy.data.materials.new('paksi_hero'); hm.use_nodes = True
hb = hm.node_tree.nodes['Principled BSDF']; hb.inputs['Base Color'].default_value = AMBER; hb.inputs['Roughness'].default_value = 0.35
hb.inputs['Emission Color'].default_value = AMBER; hb.inputs['Emission Strength'].default_value = 0.35
hero_ob.data.materials.append(hm)

# ground
bpy.ops.mesh.primitive_plane_add(size=20000, location=(0, 0, -0.5))
gm = bpy.data.materials.new('ground'); gm.use_nodes = True
gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.004, 0.004, 0.004, 1)
haze(gm.node_tree, gm.node_tree.nodes['Principled BSDF'].outputs[0])
bpy.context.object.data.materials.append(gm)

# dusk light
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(74), 0, math.radians(-105)))
sun = bpy.context.object.data; sun.energy = 3.0; sun.color = (1.0, 0.82, 0.62)
world = bpy.data.worlds.new('paksi'); scene.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.0015, 0.0015, 0.0015, 1)

# camera: slow push toward the hero on the house CAMERA ease, looking at its upper third (or `look`)
hx, hy = centre(hero[3])
target = bpy.data.objects.new('target', None); scene.collection.objects.link(target)
target.location = (hx + look[0], hy + look[1], look[2]) if look else (hx, hy, hero[2] * 0.42)
cam_data = bpy.data.cameras.new('cam'); cam_data.lens = float(kv.get('lens', 30)); cam_data.clip_end = 30000
cam = bpy.data.objects.new('cam', cam_data); scene.collection.objects.link(cam); scene.camera = cam
tr = cam.constraints.new('TRACK_TO'); tr.target = target; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
a, b = cam_path[:3], cam_path[3:]
shot.move(cam, (hx + a[0], hy + a[1], a[2]), (hx + b[0], hy + b[1], b[2]))

anchors = {'hero_top': (top_of(hero[0]), True)}
for name, osm_id, *h in anchor_args:
    anchors[name] = (top_of(int(osm_id), float(h[0]) if h else None), not h)
shot.render(scene, out_dir, mode, anchors)
