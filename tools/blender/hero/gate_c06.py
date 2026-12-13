"""Hero shot: FOKUS cip v2 (Nvidia, "dua pintu") C06, the lorry of servers passing the MASUK / KELUAR gantries and
the camera rising to the data hall, rebuilt in Blender with real light and materials. Same world as the film's R3F
set (films/cipfokusv2/Gate3D.tsx, three.js metres) and the same camera path, so the two line up frame for frame.

camera: export the film's camera once (keys in gate_c06_keys.json, T from the start of C06; T 1.4 = film 49.5 s):
  cd studio && npx esbuild ../tools/blender/campath.ts --bundle --platform=node --outfile=/tmp/campath.cjs
  node /tmp/campath.cjs ../tools/blender/hero/gate_c06_keys.json 1.4 240 /tmp/gate_c06_cam.json
render:
  Blender -b --factory-startup -P tools/blender/hero/gate_c06.py -- /tmp/gate_c06_cam.json <out_dir> <mode>
  mode: still:N,N (frames, 1-based) | anim | shot:<name> (-> studio/public/blender/<name>/shot.mp4 + anchors.json)
        | look[:q34,cab,side,rear,wheel] (close-ups of the lorry, no motion blur)
env: PAKSI_SAMPLES (48), HAZE (0.0012), EXPOSURE (0.6), FSTOP (8). Canvas 1080x880 (the film's 3D band).
anchors (for <BlenderShot> labels): cargo (top of the racks, moves with the lorry), crate, hall, keluar.
Timing on an M-series Mac: about 13 s a frame with the lorry in view, so 4 s at 60 fps is about 53 min.
"""
import json, math, os, sys

import bpy, bmesh
from mathutils import Vector, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from kit import *  # noqa: F401,F403 (B, materials, bx, cylz, ... night_world, render_setup, bloom)
import lorry as lorry_kit
import shot

argv = sys.argv[sys.argv.index('--') + 1:]
CAM_JSON, OUT, MODE = argv[0], argv[1], argv[2]
cam_frames = json.load(open(CAM_JSON))
T0, N, FPS = cam_frames[0]['T'], len(cam_frames), 60

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
M = materials()

# ---------------------------------------------------------------- the set (numbers from Gate3D.tsx and SetKit.tsx)
LANE_IN, LANE_OUT, LANE_HALF = 3.5, -3.5, 1.8
HALL = dict(x0=21, x1=30, z0=-2, z1=9)
POST_OFF, BEAM_Y, PLATE_W, PLATE_H = 2.4, 4.3, 5.1, 1.4
PLATE_Y = BEAM_Y + 0.45 + PLATE_H / 2

# ground: concrete apron, two asphalt lanes, painted edges, the border line, arrows, a stop line
bx('apron', 150, 0.04, 100, -0.06, -8, 4, M['concrete'], 0)
bx('lane_in', HALL['x0'] + 60, 0.03, 2 * LANE_HALF, -0.03, (HALL['x0'] - 60) / 2, LANE_IN, M['asphalt'], 0)
bx('lane_out', 74, 0.03, 2 * LANE_HALF, -0.03, -23, LANE_OUT, M['asphalt'], 0)
for zz in (LANE_IN - LANE_HALF + 0.08, LANE_IN + LANE_HALF - 0.08):
    bx('edge_in', HALL['x0'] + 60, 0.006, 0.12, 0.0, (HALL['x0'] - 60) / 2, zz, M['paint_road'], 0)
for zz in (LANE_OUT - LANE_HALF + 0.08, LANE_OUT + LANE_HALF - 0.08):
    bx('edge_out', 74, 0.006, 0.12, 0.0, -23, zz, M['paint_road'], 0)
bx('border', 0.42, 0.006, 60, -0.015, 0, 1, M['paint_road'], 0)
bx('stop_line', 0.32, 0.006, 2 * LANE_HALF - 0.2, 0.0, 1.25, LANE_OUT, M['paint_road'], 0)

def chevron(x, z, d):
    for a, b in (((x - 0.7 * d, z - 0.9), (x + 0.4 * d, z)), ((x + 0.4 * d, z), (x - 0.7 * d, z + 0.9))):
        mx, mz = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        ob = bx('chev', L, 0.006, 0.22, 0.0, mx, mz, M['paint_road'], 0)
        ob.rotation_euler = Euler((0, 0, math.atan2(-(b[1] - a[1]), b[0] - a[0])))
for x in range(-18, 22, 4):
    chevron(x, LANE_IN, 1)
for x in (8, 11.5):
    chevron(x, LANE_OUT, -1)

# border fence (galvanised): posts every 1.6 m, two rails
for a, b in ((-0.8, 0.8), (6.2, 16), (-16, -6.2)):
    n = round((b - a) / 1.6)
    for i in range(n + 1):
        cyly('fence_post', 0.04, 1.05, 0, 0, a + (b - a) * i / n, M['galv'], 12)
    for yy in (0.5, 0.95):
        bx('fence_rail', 0.05, 0.05, b - a, yy, 0, (a + b) / 2, M['galv'], 0.01)

# gantries: square hollow posts on base plates, a truss beam, the sign plate with lit words, two floods under the beam
def gantry(zc, word, word_mat):
    g = empty('gantry', (0, 0, zc))
    for dz in (-POST_OFF, POST_OFF):
        bx('post', 0.36, BEAM_Y, 0.36, 0, 0, dz, M['steel_dark'], 0.03, g)
        bx('base', 0.9, 0.06, 0.9, 0, 0, dz, M['galv'], 0.01, g)
        for sx in (-0.33, 0.33):
            for sz in (-0.33, 0.33):
                cyly('bolt', 0.03, 0.09, sx, 0.0, dz + sz, M['galv'], 8, g)
    span = 2 * POST_OFF + 0.36
    for yy in (BEAM_Y + 0.05, BEAM_Y + 0.4):  # truss chords
        for xx in (-0.2, 0.2):
            bx('chord', 0.08, 0.08, span, yy - 0.04, xx, 0, M['steel_dark'], 0.01, g)
    n = 10
    for i in range(n):  # diagonals, zig-zag on both faces
        z0, z1 = -span / 2 + span * i / n, -span / 2 + span * (i + 1) / n
        y0, y1 = (BEAM_Y + 0.05, BEAM_Y + 0.4) if i % 2 == 0 else (BEAM_Y + 0.4, BEAM_Y + 0.05)
        for xx in (-0.2, 0.2):
            L = math.hypot(z1 - z0, y1 - y0)
            ob = bx('diag', 0.04, 0.04, L, (y0 + y1) / 2 - 0.02, xx, (z0 + z1) / 2, M['steel_dark'], 0, g)
            ob.rotation_euler = Euler((math.atan2(-(y1 - y0), z1 - z0), 0, 0))
    bx('plate', 0.14, PLATE_H, PLATE_W, BEAM_Y + 0.45, 0, 0, M['sign_back'], 0.03, g)
    bx('plate_rim', 0.16, PLATE_H + 0.08, PLATE_W + 0.08, BEAM_Y + 0.41, -0.012, 0, M['alu'], 0.02, g)
    text('word', word, 1.0, word_mat, (0.09, PLATE_Y - 0.03, 0), FACE_PX, g, extrude=0.008)
    for dz in (-1.1, 1.1):  # flood heads under the beam, aimed at the lane
        bx('flood', 0.5, 0.12, 0.3, BEAM_Y - 0.14, 0.1, dz, M['steel_dark'], 0.02, g)
        bx('flood_lens', 0.44, 0.01, 0.24, BEAM_Y - 0.15, 0.1, dz, M['lamp_white'], 0, g)
        ld = bpy.data.lights.new('flood', 'SPOT')
        ld.energy = 1300
        ld.color = (1.0, 0.9, 0.78)
        ld.spot_size = math.radians(64)
        ld.spot_blend = 0.6
        ld.shadow_soft_size = 0.25
        lo = link(bpy.data.objects.new('flood', ld), g)
        lo.location = B(0.1, BEAM_Y - 0.2, dz)
        lo.rotation_euler = Euler((0, 0, 0))  # spots point down -Z by default
    return g

gantry(LANE_IN, 'MASUK', M['text_white'])
gantry(LANE_OUT, 'KELUAR', M['text_amber'])

# boom gates: MASUK raised on the outer side, KELUAR lowered across the lane with a flashing amber beacon
def boom_post(at3, lit):
    g = empty('boom', at3)
    bx('boom_base', 0.7, 0.1, 0.7, 0, 0, 0, M['galv'], 0.01, g)
    bx('boom_post', 0.5, 1.25, 0.5, 0.1, 0, 0, M['forklift'] if lit else M['booth'], 0.04, g)
    return g
g_in = boom_post((-1.1, 0, LANE_IN + POST_OFF), False)
tilt = empty('boom_tilt', (0, 0, 0), g_in)
tilt.rotation_euler = Euler((-0.14, 0, 0))  # same pivot as the film: the post's foot
bx('boom_arm_up', 0.16, 4.0, 0.16, 1.05, 0, 0, M['boom_up'], 0.03, tilt)
g_out = boom_post((0.6, 0, -1.4), True)
bx('boom_arm_down', 0.16, 0.16, 4.0, 0.95, 0, -2.3, M['boom_down'], 0.03, g_out)
beacon_mat = principled('beacon', AMBER, emit=AMBER, emit_k=30.0)
cyly('beacon', 0.11, 0.18, 0, 1.35, 0, beacon_mat, 24, g_out)
bl = bpy.data.lights.new('beacon', 'POINT')
bl.color = AMBER
bl.energy = 120
bl.shadow_soft_size = 0.1
bl.use_shadow = False
beacon_light = link(bpy.data.objects.new('beacon', bl), g_out)
beacon_light.location = B(0, 1.6, 0)

# booth: panels, roof slab, lit window band, AC unit
gb = empty('booth', (2.4, 0, -7.0))
bx('booth_body', 1.4, 2.4, 1.2, 0, 0, 0, M['booth'], 0.03, gb)
bx('booth_roof', 1.8, 0.12, 1.6, 2.4, 0, 0, M['steel_dark'], 0.02, gb)
bx('booth_window', 1.42, 0.75, 0.9, 1.15, 0, 0, M['window_lit'], 0.01, gb)
bx('booth_ac', 0.5, 0.3, 0.3, 2.52, -0.3, 0, M['cooling'], 0.02, gb)
pl = bpy.data.lights.new('booth_in', 'POINT'); pl.use_shadow = False; pl.energy = 60; pl.color = (1.0, 0.8, 0.55)
link(bpy.data.objects.new('booth_in', pl), gb).location = B(0, 1.6, 0.9)

# crate of servers on a cargo dolly, front opened (KLIA crate)
gd = empty('dolly', (3.3, 0, LANE_OUT))
bx('dolly_deck', 3.4, 0.12, 1.4, 0.28, 0, 0, M['steel_dark'], 0.02, gd)
for xx in (-1.3, 1.3):
    for zz in (-0.5, 0.5):
        cylz('dolly_wheel', 0.14, 0.1, xx, 0.14, zz, M['rubber'], 32, 0.01, gd)
gc = empty('crate', (0, 0.4, 0), gd)
bx('pallet', 3.2, 0.15, 1.3, 0, 0, 0, M['wood'], 0.01, gc)
bx('crate_back', 3.0, 1.95, 0.04, 0.15, 0, -0.53, M['wood'], 0.01, gc)
for xx in (-1.48, 1.48):
    bx('crate_end', 0.04, 1.95, 1.1, 0.15, xx, 0, M['wood'], 0.01, gc)
bx('crate_top', 3.0, 0.04, 1.1, 2.06, 0, 0, M['wood'], 0.01, gc)
for i in range(6):
    for j in range(5):
        x, y = -1.5 + 0.27 + i * 0.49, 0.15 + 0.08 + j * 0.37
        bx('server', 0.44, 0.32, 0.86, y, x, -0.02, M['server'], 0.012, gc)
        bx('server_face', 0.42, 0.3, 0.02, y + 0.01, x, 0.42, M['bezel'], 0.006, gc)

# data hall, drawn as a cutaway: corrugated walls on three sides (open front and top), raised floor, rows of racks
H = HALL
w, d, cx, cz, t = H['x1'] - H['x0'], H['z1'] - H['z0'], (H['x0'] + H['x1']) / 2, (H['z0'] + H['z1']) / 2, 0.12
bx('hall_back', w + t, 3.4, t, 0, cx, H['z0'], M['wall'], 0.01)
bx('hall_left', t, 3.4, d, 0, H['x0'], cz, M['wall'], 0.01)
bx('hall_right', t, 3.4, d, 0, H['x1'], cz, M['wall'], 0.01)
for x0, z0, ww, dd in ((cx, H['z0'], w + t + 0.04, t + 0.04), (H['x0'], cz, t + 0.04, d), (H['x1'], cz, t + 0.04, d)):
    bx('hall_cap', ww, 0.08, dd, 3.4, x0, z0, M['steel_dark'], 0.01)
bx('roller', 0.02, 3.0, 3.2, 0, H['x0'] - t / 2 - 0.01, 3.5, M['roller'], 0)
bx('hall_floor', w - t, 0.05, d, -0.01, cx, cz, M['floor_hall'], 0)
for x in [23.9 + i * 0.66 for i in range(6)]:
    for row, z in enumerate((6.8, 4.7, 2.6, 0.5)):
        if row == 0 and x == 23.9:
            continue  # the forklift brings this one
        bx('rack', 0.6, 2.0, 1.0, 0.04, x, z, M['rack'], 0.015)
        bx('rack_door', 0.5, 1.8, 0.02, 0.14, x, z + 0.51, M['rack_door'], 0.006)
        for k in range(4):
            bx('rack_led', 0.07, 0.07, 0.02, 0.5 + k * 0.36, x - 0.17, z + 0.525, M['led'], 0)
for u in (0.15, 0.39, 0.63, 0.87):
    bx('cooling', 1.5, 2.3, 0.8, 0, H['x0'] + w * u, H['z0'] + 0.62, M['cooling'], 0.03)
for i, x in enumerate((23.0, 26.0, 29.0)):
    for z in (1.5, 5.5):
        al = bpy.data.lights.new('hall_light', 'AREA'); al.use_shadow = False; al.energy = 70; al.size = 1.6; al.color = (0.85, 0.9, 1.0)
        link(bpy.data.objects.new('hall_light', al)).location = B(x - 1.5, 3.3, z)
text('pusat_data', 'PUSAT DATA', 0.95, M['paint_road'], (cx, 0.005, H['z1'] + 1.6), FLAT_UP, extrude=0.0)

# street lamps: sodium heads on poles beside lane MASUK, the warm light of a real checkpoint at night
SODIUM = (1.0, 0.56, 0.2)
for x, z in ((-7.0, 7.6), (-14.0, -8.6)):
    cyly('pole', 0.09, 9.0, x, 0, z, M['galv'], 16)
    arm_dir = -1 if z > 0 else 1
    bx('lamp_arm', 0.1, 0.1, 1.8, 8.9, x, z + arm_dir * 0.9, M['galv'], 0.02)
    bx('lamp_head', 0.6, 0.18, 0.35, 8.85, x, z + arm_dir * 1.8, M['steel_dark'], 0.03)
    sl = bpy.data.lights.new('sodium', 'SPOT'); sl.energy = 2600; sl.color = SODIUM
    sl.spot_size = math.radians(110); sl.spot_blend = 0.8; sl.shadow_soft_size = 0.3
    link(bpy.data.objects.new('sodium', sl)).location = B(x, 8.75, z + arm_dir * 1.8)

# ---------------------------------------------------------------- the lorry (lorry.py)
L = lorry_kit.build(M, 0.0, LANE_IN)
lorry, body, wheel_objs = L.root, L.body, L.wheels

# ---------------------------------------------------------------- forklift bringing the last rack (drives towards -z into the hall)
FORK_X, FORK_START, FORK_STOP = 23.9, 14.6, 6.8 + 1.3
fork = empty('forklift', (FORK_X, 0, FORK_START))
fork.rotation_euler = Euler((0, 0, math.pi / 2))
bx('fl_chassis', 1.5, 0.75, 1.1, 0.25, -0.2, 0, M['forklift'], 0.05, fork)
bx('fl_counter', 0.55, 0.5, 1.1, 1.0, -0.72, 0, M['forklift'], 0.06, fork)
bx('fl_seat', 0.5, 0.12, 0.6, 1.0, -0.15, 0, M['rubber'], 0.03, fork)
for zz in (-0.5, 0.5):
    for xx in (-0.95, 0.4):
        cyly('fl_guard_post', 0.03, 1.2, xx, 1.0, zz, M['steel_dark'], 12, fork)
bx('fl_roof', 1.4, 0.05, 1.05, 2.2, -0.27, 0, M['steel_dark'], 0.01, fork)
for zz in (-0.38, 0.38):
    bx('fl_mast', 0.1, 2.4, 0.1, 0.1, 0.62, zz, M['steel_dark'], 0.01, fork)
bx('fl_carriage', 0.08, 0.6, 0.86, 0.25, 0.72, 0, M['steel_dark'], 0.01, fork)
for zz in (-0.22, 0.22):
    bx('fl_fork', 1.15, 0.06, 0.12, 0.25, 1.28, zz, M['galv'], 0.005, fork)
for (x, y, z, r) in ((0.35, 0.3, -0.5, 0.3), (0.35, 0.3, 0.5, 0.3), (-0.75, 0.24, -0.45, 0.24), (-0.75, 0.24, 0.45, 0.24)):
    cylz('fl_wheel', r, 0.22 if r > 0.27 else 0.2, x, y, z, M['rubber'], 48, 0.04, fork)
bx('fl_load', 0.6, 2.0, 1.0, 0.31, 1.3, 0, M['rack'], 0.015, fork)

# high-mast apron lights (as at a port or cargo checkpoint): neutral-warm, wide, from 16 m, so the whole set reads
NEUTRAL = (1.0, 0.86, 0.7)
for x, z in ((-6.0, 13.0), (32.0, -12.0)):
    cyly('mast', 0.18, 16.0, x, 0, z, M['galv'], 20)
    bx('mast_ring', 1.6, 0.25, 1.6, 15.8, x, z, M['steel_dark'], 0.04)
    ml = bpy.data.lights.new('high_mast', 'SPOT'); ml.energy = 7000; ml.color = NEUTRAL
    ml.spot_size = math.radians(120); ml.spot_blend = 0.9; ml.shadow_soft_size = 0.8
    mo = link(bpy.data.objects.new('high_mast', ml)); mo.location = B(x, 15.7, z)
    tgt = B(6.0, 0, 2.0) - mo.location
    mo.rotation_mode = 'QUATERNION'; mo.rotation_quaternion = tgt.to_track_quat('-Z', 'Y')
# soft warm key from the camera side at lamp height (a lane flood), so the faces we look at carry light
key = bpy.data.lights.new('key', 'SPOT'); key.energy = 9000; key.spot_size = math.radians(34); key.spot_blend = 0.9; key.shadow_soft_size = 1.2; key.color = (1.0, 0.9, 0.78)
ko = link(bpy.data.objects.new('key', key)); ko.location = B(17, 6.5, 17)
ko.rotation_mode = 'QUATERNION'; ko.rotation_quaternion = (B(7, 1.2, 3.5) - ko.location).to_track_quat('-Z', 'Y')
# cool rim from behind the lorry lane, so silhouettes separate from the night
rim = bpy.data.lights.new('rim', 'AREA'); rim.energy = 9000; rim.size = 10; rim.color = (0.6, 0.72, 1.0)
ro = link(bpy.data.objects.new('rim', rim)); ro.location = B(-12, 9, -14)
ro.rotation_mode = 'QUATERNION'; ro.rotation_quaternion = (B(6, 1.5, 3.5) - ro.location).to_track_quat('-Z', 'Y')

# ---------------------------------------------------------------- world, render, bloom
night_world(scene, haze=float(os.environ.get('HAZE', '0.0012')))
render_setup(scene, 1080, 880, samples=shot.SAMPLES, fps=FPS, exposure=float(os.environ.get('EXPOSURE', '0.6')))
bloom(scene)

cd = bpy.data.cameras.new('cam')
cd.sensor_fit = 'VERTICAL'
cd.sensor_height = 24.0
cd.clip_start = 0.2
cd.clip_end = 400
cd.dof.use_dof = True
cd.dof.aperture_fstop = float(os.environ.get('FSTOP', '8'))
cam = link(bpy.data.objects.new('cam', cd))
cam.rotation_mode = 'QUATERNION'
scene.camera = cam

# ---------------------------------------------------------------- animation: camera from the film, lorry 1, forklift, beacon
V1 = 15 / 2.25
def lorry1X(T):
    if T < 3.5:
        return V1 * (T - 3)
    if T < 7:
        return V1 * 0.5 + V1 * (T - 3.5) - 0.5 * V1 * (T - 3.5) ** 2 / 3.5
    return 15.0
def dip(T, brake=3.5, stop=7.0, a=V1 / 3.5):
    if T <= brake:
        return 0.0
    amp = -0.012 * a
    if T < stop:
        return amp * min(1, (T - brake) / 0.5)
    return amp * math.exp(-3.2 * (T - stop)) * math.cos(7 * (T - stop))
def prog(T, a, b):
    return max(0.0, min(1.0, (T - a) / (b - a)))
def ease(k):
    return 0.5 - 0.5 * math.cos(math.pi * k)
def forkZ(T):
    return FORK_START - (FORK_START - FORK_STOP) * ease(prog(T, 3.8, 7.4))

for i, c in enumerate(cam_frames):
    f, T = i + 1, c['T']
    pos, tgt = B(*c['pos']), B(*c['target'])
    cam.location = pos
    cam.rotation_quaternion = (tgt - pos).to_track_quat('-Z', 'Y')
    cd.lens = cd.sensor_height / 2 / math.tan(math.radians(c['fov']) / 2)
    cd.dof.focus_distance = (tgt - pos).length
    cam.keyframe_insert('location', frame=f)
    cam.keyframe_insert('rotation_quaternion', frame=f)
    cd.keyframe_insert('lens', frame=f)
    cd.keyframe_insert('dof.focus_distance', frame=f)
    x = lorry1X(T)
    lorry.location = B(x, 0, LANE_IN)
    lorry.keyframe_insert('location', frame=f)
    body.rotation_euler = Euler((0, -dip(T), 0))
    body.keyframe_insert('rotation_euler', frame=f)
    for wg in wheel_objs:
        wg.rotation_euler = Euler((0, x / lorry_kit.WHEEL_R, 0))
        wg.keyframe_insert('rotation_euler', frame=f)
    fork.location = B(FORK_X, 0, forkZ(T))
    fork.keyframe_insert('location', frame=f)
    k = 0.3 + 0.7 * (0.5 + 0.5 * math.sin(T * math.pi * 2 * 1.1)) ** 2
    bl.energy = 160 * k
    bl.keyframe_insert('energy', frame=f)
    beacon_mat.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 40 * k
    beacon_mat.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].keyframe_insert('default_value', frame=f)

for ad in bpy.data.actions:
    for fc in getattr(ad, 'fcurves', []):
        for kp in fc.keyframe_points:
            kp.interpolation = 'LINEAR'
scene.frame_start, scene.frame_end = 1, N

LOOKS = {'q34': ((10.5, 2.3, 11.5), (1.6, 1.5, 3.5), 34), 'cab': ((9.4, 2.1, 8.2), (4.6, 1.55, 3.5), 28),
         'side': ((0.8, 1.9, 12.5), (0.6, 1.4, 3.5), 40), 'rear': ((-9.5, 2.4, 9.5), (-2.0, 1.2, 3.5), 34),
         'wheel': ((6.2, 1.0, 6.4), (4.1, 0.55, 4.5), 26)}
if MODE.startswith('look'):
    scene.frame_set(1 + round((3.0 - T0) * FPS))   # T 3.0: the lorry sits at x 0
    cam.animation_data_clear(); cd.animation_data_clear()
    scene.render.use_motion_blur = False
    os.makedirs(OUT, exist_ok=True)
    for nm in (MODE.split(':')[1].split(',') if ':' in MODE else list(LOOKS)):
        p, t, fov = LOOKS[nm]
        cam.location = B(*p)
        aim(cam, t)
        cd.lens = cd.sensor_height / 2 / math.tan(math.radians(fov) / 2)
        cd.dof.focus_distance = (B(*t) - B(*p)).length
        cd.dof.aperture_fstop = 11
        scene.render.filepath = os.path.join(OUT, f'look_{nm}.png')
        bpy.ops.render.render(write_still=True)
    print('PAKSI_DONE', OUT)
else:
    cargo_top = lambda f: B(lorry1X(cam_frames[f - 1]['T']) - 1.25, lorry_kit.DECK_TOP + 2.0, LANE_IN)
    anchors = {'cargo': (cargo_top, False), 'crate': (B(3.3, 2.6, LANE_OUT), True),
               'hall': (B((HALL['x0'] + HALL['x1']) / 2, 3.5, HALL['z1']), False),
               'keluar': (B(0.0, PLATE_Y + PLATE_H / 2, LANE_OUT), True)}
    shot.render(scene, OUT, MODE, anchors)
