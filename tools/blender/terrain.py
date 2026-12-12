"""PAKSI terrain flyover in Blender (headless). Real elevation from tools/geo_export.py, PAKSI look: graphite relief,
amber contour lines every 250 m, low sun, light haze, amber marker on a point of interest.

usage:
  Blender -b --factory-startup -P tools/blender/terrain.py -- <stem> <out_dir> <anim|still:N,N|shot:name> <poi_lon> <poi_lat>
          [name:lon,lat ...]
  e.g. -- research/geo/blender/kinabalu /tmp/out still:1,90,180 116.5588 6.0753
Anchors (see shot.py): `poi` (the light column's foot) plus each name:lon,lat, 60 m above the terrain surface.
Units: 1 Blender unit = 1 km. Vertical exaggeration EXAG. Portrait 1080x1920, PAKSI_FPS (60).
"""
import json, math, os, sys

import bpy
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shot

EXAG = 1.4
CONTOUR_M = 250
AMBER = (1.0, 0.434, 0.0, 1.0)  # #FFB000 in linear (sRGB 0.69 -> 0.434); keep emission strength <= 1 so it never clips to yellow

argv = sys.argv[sys.argv.index('--') + 1:]
stem, out_dir, mode, poi_lon, poi_lat = argv[0], argv[1], argv[2], float(argv[3]), float(argv[4])
meta = json.load(open(stem + '.json'))
H = np.load(stem + '.npy')  # rows north -> south, metres
# 3x3 median removes single-pixel DEM spikes (voids and noise in the terrarium tiles)
P = np.pad(H, 1, mode='edge')
H = np.median(np.stack([P[r:r + H.shape[0], c:c + H.shape[1]] for r in range(3) for c in range(3)]), axis=0)
rows, cols = H.shape
lon0, lat0, lon1, lat1 = meta['box']
kx, ky = meta['m_per_px_x'] / 1000, meta['m_per_px_y'] / 1000


def to_xy(lon, lat):
    return ((lon - lon0) / (lon1 - lon0) - 0.5) * cols * kx, (0.5 - (lat1 - lat) / (lat1 - lat0)) * rows * ky


def h_at(lon, lat):
    c = int((lon - lon0) / (lon1 - lon0) * cols)
    r = int((lat1 - lat) / (lat1 - lat0) * rows)
    return float(H[min(max(r, 0), rows - 1), min(max(c, 0), cols - 1)]) / 1000 * EXAG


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
scene.view_settings.look = 'None'
try:
    scene.eevee.taa_render_samples = shot.SAMPLES
    scene.eevee.volumetric_end = 120
    scene.eevee.volumetric_tile_size = '4'
except AttributeError:
    pass

# ---------- terrain mesh ----------
xs = (np.arange(cols) - (cols - 1) / 2) * kx
ys = ((rows - 1) / 2 - np.arange(rows)) * ky
X, Y = np.meshgrid(xs, ys)
Z = np.maximum(H, 0) / 1000 * EXAG
verts = np.stack([X, Y, Z], axis=-1).reshape(-1, 3).astype(np.float32)
i = np.arange(rows - 1)[:, None] * cols + np.arange(cols - 1)[None, :]
quads = np.stack([i, i + cols, i + cols + 1, i + 1], axis=-1).reshape(-1, 4)  # counter-clockwise from above: normals up
mesh = bpy.data.meshes.new('terrain')
mesh.vertices.add(len(verts))
mesh.vertices.foreach_set('co', verts.ravel())
mesh.loops.add(quads.size)
mesh.loops.foreach_set('vertex_index', quads.ravel().astype(np.int32))
mesh.polygons.add(len(quads))
mesh.polygons.foreach_set('loop_start', (np.arange(len(quads)) * 4).astype(np.int32))
mesh.polygons.foreach_set('loop_total', np.full(len(quads), 4, dtype=np.int32))
mesh.update(calc_edges=True)
mesh.polygons.foreach_set('use_smooth', np.ones(len(quads), dtype=bool))
terrain = bpy.data.objects.new('terrain', mesh)
scene.collection.objects.link(terrain)

# graphite by height, amber contour every CONTOUR_M metres
mat = bpy.data.materials.new('paksi_relief')
mat.use_nodes = True
nt = mat.node_tree
n = nt.nodes
L = nt.links
bsdf = n['Principled BSDF']
bsdf.inputs['Roughness'].default_value = 0.92
geo = n.new('ShaderNodeNewGeometry')
sep = n.new('ShaderNodeSeparateXYZ')
L.new(geo.outputs['Position'], sep.inputs[0])
norm = n.new('ShaderNodeMath'); norm.operation = 'DIVIDE'; norm.inputs[1].default_value = float(H.max()) / 1000 * EXAG
L.new(sep.outputs['Z'], norm.inputs[0])
ramp = n.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].color = (0.035, 0.035, 0.032, 1)
ramp.color_ramp.elements[1].position = 1.0
ramp.color_ramp.elements[1].color = (0.5, 0.5, 0.48, 1)
mid = ramp.color_ramp.elements.new(0.45); mid.color = (0.16, 0.16, 0.15, 1)
L.new(norm.outputs[0], ramp.inputs[0])
L.new(ramp.outputs[0], bsdf.inputs['Base Color'])
# contour: fract(z_m / step) close to 0 -> line
zm = n.new('ShaderNodeMath'); zm.operation = 'MULTIPLY'; zm.inputs[1].default_value = 1000 / EXAG / CONTOUR_M
L.new(sep.outputs['Z'], zm.inputs[0])
fr = n.new('ShaderNodeMath'); fr.operation = 'FRACT'
L.new(zm.outputs[0], fr.inputs[0])
ln = n.new('ShaderNodeMath'); ln.operation = 'LESS_THAN'; ln.inputs[1].default_value = 0.035
L.new(fr.outputs[0], ln.inputs[0])
above = n.new('ShaderNodeMath'); above.operation = 'GREATER_THAN'; above.inputs[1].default_value = 0.6 / 1000 * EXAG * 1000 / 1000  # lines only above ~600 m
L.new(sep.outputs['Z'], above.inputs[0])
mask = n.new('ShaderNodeMath'); mask.operation = 'MULTIPLY'
L.new(ln.outputs[0], mask.inputs[0]); L.new(above.outputs[0], mask.inputs[1])
emit = n.new('ShaderNodeEmission'); emit.inputs['Color'].default_value = AMBER; emit.inputs['Strength'].default_value = 1.0
mix = n.new('ShaderNodeMixShader')
L.new(mask.outputs[0], mix.inputs['Fac'])
L.new(bsdf.outputs[0], mix.inputs[1]); L.new(emit.outputs[0], mix.inputs[2])
# distance haze inside the material (an EEVEE world volume blocks the sun): PAKSI_HAZE scales it, 0 = clear air
haze = float(os.environ.get('PAKSI_HAZE', '1'))
camd = n.new('ShaderNodeCameraData')
mr = n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 6; mr.inputs['From Max'].default_value = 45; mr.inputs['To Max'].default_value = min(0.95, 0.8 * haze)
L.new(camd.outputs['View Distance'], mr.inputs['Value'])
fog = n.new('ShaderNodeEmission'); fog.inputs['Color'].default_value = (0.03, 0.027, 0.022, 1)
fmix = n.new('ShaderNodeMixShader')
L.new(mr.outputs['Result'], fmix.inputs['Fac'])
L.new(mix.outputs[0], fmix.inputs[1]); L.new(fog.outputs[0], fmix.inputs[2])
L.new(fmix.outputs[0], n['Material Output'].inputs['Surface'])
terrain.data.materials.append(mat)

# ---------- point of interest: amber light column ----------
px, py = to_xy(poi_lon, poi_lat)
pz = h_at(poi_lon, poi_lat)
bpy.ops.mesh.primitive_cylinder_add(radius=0.035, depth=2.4, location=(px, py, pz + 1.2))
col = bpy.context.object
cm = bpy.data.materials.new('poi'); cm.use_nodes = True
ce = cm.node_tree.nodes.new('ShaderNodeEmission'); ce.inputs['Color'].default_value = AMBER; ce.inputs['Strength'].default_value = 1.0
cm.node_tree.links.new(ce.outputs[0], cm.node_tree.nodes['Material Output'].inputs['Surface'])
col.data.materials.append(cm)

# ---------- light + atmosphere ----------
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(58), 0, math.radians(-125)))
sun = bpy.context.object.data; sun.energy = 4.5; sun.color = (1.0, 0.93, 0.82); sun.angle = math.radians(1.5)
world = bpy.data.worlds.new('paksi'); scene.world = world; world.use_nodes = True
wn = world.node_tree.nodes; wn['Background'].inputs['Color'].default_value = (0.0015, 0.0015, 0.0015, 1)  # #050505; wn['Background'].inputs['Strength'].default_value = 1
vol = wn.new('ShaderNodeVolumePrincipled'); vol.inputs['Density'].default_value = 0.006; vol.inputs['Color'].default_value = (0.75, 0.7, 0.62, 1)
# no world volume: it blocks the sun in EEVEE (haze lives in the terrain material above)

# ---------- camera: slow push toward the POI (sine ease), always looking at it ----------
target = bpy.data.objects.new('target', None); scene.collection.objects.link(target)
target.location = (px, py, pz * 0.55)
cam_data = bpy.data.cameras.new('cam'); cam_data.lens = 32; cam_data.clip_end = 400
cam = bpy.data.objects.new('cam', cam_data); scene.collection.objects.link(cam); scene.camera = cam
tr = cam.constraints.new('TRACK_TO'); tr.target = target; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
shot.move(cam, (px - 13.0, py - 19.0, 9.5), (px - 7.5, py - 11.5, 7.8))  # house CAMERA ease

LIFT = 0.06  # km: anchors float just above the ground, or rugged ground right in front of a summit hides it at grazing angles
anchors = {'poi': ((px, py, pz + LIFT), True)}
for a in argv[5:]:
    name, ll = a.split(':')
    lon, lat = map(float, ll.split(','))
    anchors[name] = ((*to_xy(lon, lat), h_at(lon, lat) + LIFT), True)
shot.render(scene, out_dir, mode, anchors)
