"""Mini-model demo (style lab, 26 Dis 2026): Johor lifts off the map, then a small model of a broken bund. ILUSTRASI, not to scale.
usage: blender -b -P model_benteng.py -- <johor|kampung> <out dir> <still:N,N|shot:name> <johor.json> <johor.jpg>
env: PAKSI_FPS, PAKSI_SECONDS, PAKSI_SAMPLES (shot.py)"""
import json, math, os, random, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import bpy, bmesh
from mathutils import Vector, noise
from kit import AMBER, principled, node_mat, link, render_setup, srgb
import shot

PART, OUT, MODE, RING, TEX = sys.argv[sys.argv.index('--') + 1:][:5]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
N, FPS = shot.FRAMES, shot.FPS
scene.frame_start, scene.frame_end = 1, N
render_setup(scene, 1080, 1200, samples=shot.SAMPLES, fps=FPS, exposure=0.35, motion_blur=False)
for key, v in (('use_raytracing', False), ('use_fast_gi', False), ('shadow_ray_count', 1), ('shadow_step_count', 4), ('use_volumetric_shadows', False)):
    setattr(scene.eevee, key, v)  # soft area lights carry the look; ray tracing cost 29 s a frame
rnd = random.Random(4)
smooth = lambda k: (lambda c: c * c * (3 - 2 * c))(max(0.0, min(1.0, k)))


def mesh(name, vs, fs, mat, smooth_=True, uv=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(vs, [], fs)
    me.validate()
    if smooth_:
        me.shade_smooth()
        me.set_sharp_from_angle(angle=math.radians(38))
    if uv:
        lay = me.uv_layers.new()
        for lp in me.loops:
            lay.data[lp.index].uv = uv(me.vertices[lp.vertex_index].co)
    if mat:
        me.materials.append(mat)
    return link(bpy.data.objects.new(name, me))


def box(name, a, b, mat, bevel=0.0):
    (x0, y0, z0), (x1, y1, z1) = a, b
    vs = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]
    ob = mesh(name, vs, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat, False)
    if bevel:
        m = ob.modifiers.new('b', 'BEVEL'); m.width = bevel; m.segments = 3
    return ob


def area(name, at, to, size, energy, color):
    d = bpy.data.lights.new(name, 'AREA'); d.size = size; d.energy = energy; d.color = color
    ob = link(bpy.data.objects.new(name, d)); ob.location = at
    ob.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()


def camera(path, lens, fstop):
    """path(k 0..1) -> (eye, target)"""
    cd = bpy.data.cameras.new('cam'); cam = link(bpy.data.objects.new('cam', cd)); scene.camera = cam
    cd.lens = lens; cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop
    cam.rotation_mode = 'QUATERNION'
    q0 = None
    for f in range(1, N + 1):
        eye, to = (Vector(v) for v in path((f - 1) / max(1, N - 1)))
        q = (to - eye).to_track_quat('-Z', 'Y')
        if q0 and q0.dot(q) < 0:
            q.negate()
        q0 = q
        cam.location, cam.rotation_quaternion, cd.dof.focus_distance = eye, q, (to - eye).length
        cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_quaternion', frame=f)
        cd.dof.keyframe_insert('focus_distance', frame=f)


world = bpy.data.worlds.new('w'); scene.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.55, 0.62, 0.75, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.09
glow = principled('amber_edge', AMBER, emit=AMBER, emit_k=2.2)
table = principled('table', (0.012, 0.012, 0.013), rough=0.34)


def johor():
    g = json.load(open(RING)); W, H = g['w'], g['h']
    ring = g['ring']
    cx, cy = (min(p[0] for p in ring) + max(p[0] for p in ring)) / 2, (min(p[1] for p in ring) + max(p[1] for p in ring)) / 2
    k = 8.0 / (max(p[0] for p in ring) - min(p[0] for p in ring))
    P = lambda px, py: ((px - cx) * k, (cy - py) * k)
    uv = lambda co: ((co.x / k + cx) / W, 1 - (cy - co.y / k) / H)

    def print_mat(name, gain, rough):
        def build(nt, p):
            t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(TEX); t.extension = 'EXTEND'
            br = nt.nodes.new('ShaderNodeMix'); br.data_type = 'RGBA'; br.blend_type = 'MULTIPLY'; br.inputs[0].default_value = 1
            br.inputs[7].default_value = (gain, gain, gain, 1); br.clamp_result = False
            nt.links.new(t.outputs['Color'], br.inputs[6]); nt.links.new(br.outputs[2], p.inputs['Base Color'])
            p.inputs['Roughness'].default_value = rough
        return node_mat(name, build)
    a, b = P(0, H), P(W, 0)
    mesh('sheet', [(a[0], a[1], 0), (b[0], a[1], 0), (b[0], b[1], 0), (a[0], b[1], 0)], [(0, 1, 2, 3)], print_mat('sheet', 0.75, 0.95), False, uv)
    box('floor', (-60, -60, -0.3), (60, 60, -0.01), table)
    pts = [P(*p) for p in ring]
    n, th = len(pts), 0.42
    top = print_mat('state', 2.6, 0.55)
    slab = mesh('slab', [(x, y, th) for x, y in pts], [tuple(range(n))], top, False, uv)
    if slab.data.polygons[0].normal.z < 0:
        slab.data.flip_normals()
    side = mesh('side', [(x, y, z) for z in (0.0, th - 0.045) for x, y in pts], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)],
                principled('side', (0.035, 0.034, 0.032), rough=0.6), False)
    rim = mesh('rim', [(x, y, z) for z in (th - 0.045, th + 0.004) for x, y in pts], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], glow, False)
    root = link(bpy.data.objects.new('root', None))
    for o in (slab, side, rim):
        o.parent = root
    lift = lambda f: -0.44 + 1.5 * smooth(((f - 1) / FPS - 0.35) / 1.5)
    for f in range(1, N + 1):
        root.location.z = lift(f); root.keyframe_insert('location', frame=f)
    px, py = P(*g['pontian'])
    area('key', (-7, 7, 11), (0, 0, 0), 5, 1500, (1.0, 0.95, 0.88))
    area('rim', (9, 6, 5), (0, 0, 1), 4, 500, (0.75, 0.85, 1.0))

    def path(k):
        e = smooth((k * N / FPS - 1.5) / 2.9)
        w0, w1 = (Vector((-1.5, -12.5, 14.5)), Vector((0, -0.2, 0.4))), (Vector((px - 1.6, py - 5.2, 5.6)), Vector((px + 0.35, py + 0.25, 1.4)))
        d = Vector((0.5 * k, 0.3 * k, 0))
        return w0[0].lerp(w1[0], e) + d, w0[1].lerp(w1[1], e)
    camera(path, 50, 0.22)
    return {'pontian': (lambda f: (px, py, lift(f) + th), False)}


GAP_Y, SEA, X_B = -0.4, 0.40, -1.3
LOW, HIGH = 0.0, 0.24


def kampung():
    X0, X1, Y0, Y1 = -5.0, 5.0, -4.0, 4.0

    def h(x, y):
        nz = noise.noise(Vector((x * 0.7, y * 0.7, 3))) * 0.05 + noise.noise(Vector((x * 3, y * 3, 9))) * 0.015
        d = math.hypot(x - X_B, (y - GAP_Y))
        land = -0.03 + 0.052 * d + nz if x > X_B else -0.55 + nz * 2 + 0.55 * smooth((x - (X_B - 1.6)) / 1.6)
        ragged = 0.12 * noise.noise(Vector((x * 4, y * 4, 5)))
        gap = smooth((abs(y - GAP_Y) + ragged - 0.62) / 0.42)  # 0 inside the breach
        crest = 0.80 + nz * 0.8
        prof = 1 - smooth((abs(x - X_B) - 0.24) / 0.62)
        return land + (crest - land) * prof * gap
    # ground, coloured by height and place
    nx, ny = 220, 176
    vs = [(X0 + (X1 - X0) * i / nx, Y0 + (Y1 - Y0) * j / ny) for i in range(nx + 1) for j in range(ny + 1)]
    top = [(x, y, h(x, y)) for x, y in vs]
    fs = [(i * (ny + 1) + j, (i + 1) * (ny + 1) + j, (i + 1) * (ny + 1) + j + 1, i * (ny + 1) + j + 1) for i in range(nx) for j in range(ny)]

    def ground(nt, p):
        a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'col'
        no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 14; no.inputs['Detail'].default_value = 8
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'OVERLAY'; mx.inputs[0].default_value = 0.6
        nt.links.new(a.outputs['Color'], mx.inputs[6]); nt.links.new(no.outputs['Color'], mx.inputs[7])
        bw = nt.nodes.new('ShaderNodeRGBToBW'); nt.links.new(no.outputs['Color'], bw.inputs[0]); nt.links.new(bw.outputs[0], mx.inputs[7])
        nt.links.new(mx.outputs[2], p.inputs['Base Color'])
        bu = nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = 0.5; bu.inputs['Distance'].default_value = 0.03
        nt.links.new(no.outputs['Fac'], bu.inputs['Height']); nt.links.new(bu.outputs['Normal'], p.inputs['Normal'])
        p.inputs['Roughness'].default_value = 0.9
    land = mesh('land', top, fs, node_mat('ground', ground))
    grass, soil, mud = srgb('#6E7A4E'), srgb('#8A6F4E'), srgb('#5C5240')
    col = land.data.color_attributes.new('col', 'FLOAT_COLOR', 'POINT')
    for i, (x, y, z) in enumerate(top):
        bund = (1 - smooth((abs(x - X_B) - 0.3) / 0.6))
        wet = smooth(1 - math.hypot(x - X_B, y - GAP_Y) / 1.9)
        c = [g * (1 - bund) + s * bund for g, s in zip(grass, soil)]
        if x < X_B - 0.9:
            c = mud
        c = [v * (1 - wet) + w * wet for v, w in zip(c, mud)]
        col.data[i].color = (*c, 1)
    # cut sides of the model
    earth = principled('earth', srgb('#4A3B2B'), rough=0.95)
    edge = [[(X0 + (X1 - X0) * i / nx, y) for i in range(nx + 1)] for y in (Y0, Y1)] + [[(x, Y0 + (Y1 - Y0) * j / ny) for j in range(ny + 1)] for x in (X0, X1)]
    for e in edge:
        n = len(e)
        mesh('skirt', [(x, y, h(x, y)) for x, y in e] + [(x, y, -0.95) for x, y in e], [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)], earth, False)
    box('plinth', (X0 - 0.16, Y0 - 0.16, -1.25), (X1 + 0.16, Y1 + 0.16, -0.95), principled('plinth', (0.01, 0.01, 0.01), rough=0.3), 0.03)
    box('line', (X0 - 0.175, Y0 - 0.175, -1.00), (X1 + 0.175, Y1 + 0.175, -0.965), glow)
    box('floor', (-60, -60, -1.6), (60, 60, -1.25), table)

    # water: sea block, flood block that rises, and the stream through the breach
    drive = []

    def water(name, foam):
        def build(nt, p):
            tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.6, 3.2, 1) if foam else (1, 1, 1)
            no = nt.nodes.new('ShaderNodeTexNoise'); no.noise_dimensions = '4D'; no.inputs['Scale'].default_value = 2.2 if foam else 5; no.inputs['Detail'].default_value = 5
            nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], no.inputs['Vector'])
            drive.append((mp.inputs['Location'], no.inputs['W'], foam))
            bu = nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = 0.55 if foam else 0.22; bu.inputs['Distance'].default_value = 0.04
            nt.links.new(no.outputs['Fac'], bu.inputs['Height']); nt.links.new(bu.outputs['Normal'], p.inputs['Normal'])
            p.inputs['Base Color'].default_value = (*srgb('#2E4650'), 1); p.inputs['Roughness'].default_value = 0.09
            if foam:
                r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = 0.5; r.color_ramp.elements[1].position = 0.68
                r.color_ramp.elements[0].color = (*srgb('#2E4650'), 1); r.color_ramp.elements[1].color = (0.75, 0.8, 0.82, 1)
                at = nt.nodes.new('ShaderNodeVertexColor'); at.layer_name = 'foam'
                fo = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(at.outputs['Color'], fo.inputs[0])
                ml = nt.nodes.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'
                nt.links.new(no.outputs['Fac'], ml.inputs[0]); nt.links.new(fo.outputs[0], ml.inputs[1])
                nt.links.new(ml.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs['Base Color'])
                nt.links.new(fo.outputs[1], p.inputs['Alpha'])
            if not foam:
                p.inputs['Alpha'].default_value = 0.86
        m = node_mat(name, build); m.surface_render_method = 'DITHERED'
        return m
    calm, fast = water('calm', False), water('fast', True)
    box('sea', (X0 + 0.004, Y0 + 0.004, -0.9), (X_B - 0.02, Y1 - 0.004, SEA), calm)
    flood = box('flood', (X_B + 0.02, Y0 + 0.004, -1), (X1 - 0.004, Y1 - 0.004, 0), calm)
    sx, sy = 60, 24
    sv = []
    for i in range(sx + 1):
        for j in range(sy + 1):
            sv.append((X_B - 0.75 + 2.3 * i / sx, GAP_Y - 0.95 + 1.9 * j / sy))

    def stream(level):
        out = []
        for x, y in sv:
            k = smooth((x - (X_B - 0.45)) / 1.35)
            rip = 0.022 * noise.noise(Vector((x * 5, y * 7, 1))) * math.sin(math.pi * max(0, min(1, (x - X_B + 0.75) / 2.3)))
            out.append((x, y, SEA + 0.004 + (level + 0.004 - SEA) * k + rip))
        return out
    st = mesh('stream', stream(LOW), [(i * (sy + 1) + j, (i + 1) * (sy + 1) + j, (i + 1) * (sy + 1) + j + 1, i * (sy + 1) + j + 1) for i in range(sx) for j in range(sy)], fast)
    fc = st.data.color_attributes.new('foam', 'FLOAT_COLOR', 'POINT')
    for i, (x, y) in enumerate(sv):
        u, v = (x - X_B + 0.75) / 2.3, abs(y - GAP_Y) / 0.95
        along = smooth(u / 0.35) * smooth((1 - u) / 0.6)
        across = smooth((1 - v) / 0.45)
        fc.data[i].color = (1.12 * along * (0.55 + 0.45 * across), 0.93 * smooth(u / 0.2) * smooth((1 - u) / 0.45) * across, 0, 1)
    st.shape_key_add(name='low'); hi = st.shape_key_add(name='high')
    for v, c in zip(hi.data, stream(HIGH)):
        v.co = c
    level = lambda f: smooth((f - 1) / FPS / 7.5)
    for f in range(1, N + 1):
        t = (f - 1) / FPS
        flood.location.z = LOW + (HIGH - LOW) * level(f); flood.keyframe_insert('location', index=2, frame=f)
        hi.value = level(f); hi.keyframe_insert('value', frame=f)
    for loc, w, foam in drive:
        for f, t in ((1, 0), (N, N / FPS)):
            loc.default_value = (-1.5 * t if foam else -0.05 * t, 0, 0); loc.keyframe_insert('default_value', frame=f)
            w.default_value = 0.35 * t; w.keyframe_insert('default_value', frame=f)
    acts = [a for a in bpy.data.actions]
    for a in acts:  # constant speed for the water texture
        for lay in getattr(a, 'layers', []):
            for strip in lay.strips:
                for bag in strip.channelbags:
                    for fc in bag.fcurves:
                        for kp in fc.keyframe_points:
                            kp.interpolation = 'LINEAR'

    for o in scene.objects:
        if o.name.split('.')[0] in ('sea', 'flood', 'stream'):
            o.visible_shadow = False  # see-through shadow casters cost 17 s a frame

    # houses on stilts
    wall, wall2 = principled('wall', srgb('#D9D3C4'), rough=0.7), principled('wall2', srgb('#A9A594'), rough=0.7)
    roof, roof2 = principled('roof', srgb('#5A5552'), rough=0.6), principled('roof2', srgb('#7B4A38'), rough=0.65)
    lit = principled('lit', (0.9, 0.7, 0.4), emit=(1.0, 0.66, 0.28), emit_k=2.4)
    timber = principled('timber', srgb('#4B3A2A'), rough=0.8)
    homes = [(1.0, 1.55, 12, wall, roof2), (2.75, 0.75, -14, wall2, roof), (1.35, -1.7, 24, wall, roof), (3.15, 2.55, 6, wall, roof), (3.7, -0.9, -8, wall2, roof2)]
    for hx, hy, deg, wm, rm in homes:
        root = link(bpy.data.objects.new('home', None)); root.location = (hx, hy, h(hx, hy)); root.rotation_euler.z = math.radians(deg)
        L, D, F, T = 0.62, 0.42, 0.26, 0.40
        parts = [box('st', (x - 0.03, y - 0.03, -0.15), (x + 0.03, y + 0.03, F), timber) for x in (-L + 0.08, 0, L - 0.08) for y in (-D + 0.08, D - 0.08)]
        parts += [box('fl', (-L - 0.03, -D - 0.03, F - 0.03), (L + 0.03, D + 0.03, F + 0.01), timber), box('bd', (-L, -D, F), (L, D, F + T), wm, 0.008)]
        ov, rh = 0.12, 0.36
        z0 = F + T - 0.02
        rv = [(-L - ov, -D - ov, z0), (L + ov, -D - ov, z0), (L + ov, D + ov, z0), (-L - ov, D + ov, z0), (-L - ov, 0, z0 + rh), (L + ov, 0, z0 + rh)]
        parts.append(mesh('rf', rv, [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)], rm, False))
        for x in (-0.36, 0.30):
            for s in (-1, 1):
                parts.append(box('wn', (x - 0.09, s * D - 0.006, F + 0.14), (x + 0.09, s * D + 0.006, F + 0.30), lit))
        parts.append(box('dr', (-0.09, -D - 0.008, F + 0.01), (0.09, -D + 0.004, F + 0.29), timber))
        parts += [box('sp', (-0.1, -D - 0.08 - 0.07 * i, F - 0.07 * (i + 1)), (0.1, -D - 0.01 - 0.07 * i, F - 0.045 - 0.07 * i), timber) for i in range(4)]
        for o in parts:
            o.parent = root

    # coconut palms (shared mesh)
    trunk, leaf = principled('trunk', srgb('#7A6A55'), rough=0.9), principled('leaf', srgb('#4E6A3A'), rough=0.6)
    leaf2 = principled('leaf2', srgb('#5E7044'), rough=0.8)
    pv, pf, mats = [], [], []
    bend = lambda t: (0.22 * t * t, 0, 1.25 * t)
    for i in range(9):
        c = bend(i / 8); r = 0.045 - 0.02 * i / 8
        pv += [(c[0] + r * math.cos(a), r * math.sin(a), c[2]) for a in [j * math.tau / 7 for j in range(7)]]
    for i in range(8):
        for j in range(7):
            pf.append((i * 7 + j, i * 7 + (j + 1) % 7, (i + 1) * 7 + (j + 1) % 7, (i + 1) * 7 + j)); mats.append(0)
    cx, _, cz = bend(1)
    for q in range(13):
        a = q * 2.399; up = 0.30 - 0.05 * (q % 4); ln = 0.62 + 0.06 * (q % 3)
        for side in (-1, 1):
            b0 = len(pv)
            for s in range(8):
                t = s / 7; rr = ln * t; zz = cz + up * math.sin(t * 2.2) - 0.42 * t * t
                wd = 0.10 * math.sin(math.pi * min(1, t * 0.9 + 0.1)) + 0.004
                ex, ey = cx + rr * math.cos(a), rr * math.sin(a)
                pv += [(ex, ey, zz), (ex - side * wd * math.sin(a), ey + side * wd * math.cos(a), zz - wd * 0.55)]
            for s in range(7):
                pf.append((b0 + 2 * s, b0 + 2 * s + 1, b0 + 2 * s + 3, b0 + 2 * s + 2)); mats.append(1)
    palm = mesh('palm', pv, pf, trunk); palm.data.materials.append(leaf)
    if len(palm.data.polygons) == len(mats):
        palm.data.polygons.foreach_set('material_index', mats)
    spots = [(0.3, 2.9), (0.2, 0.75), (1.9, 2.5), (2.2, 3.4), (4.4, 3.5), (4.3, 1.5), (4.6, 0.4), (1.9, 0.0), (0.4, -2.6), (2.4, -0.8), (0.6, 3.6), (3.6, 1.6), (4.5, -0.1), (0.15, 1.9), (2.1, 1.65)]
    for i, (x, y) in enumerate(spots):
        o = palm if i == 0 else link(bpy.data.objects.new('palm', palm.data))
        s = 0.85 + 0.45 * rnd.random()
        o.location = (x, y, h(x, y) - 0.02); o.rotation_euler.z = rnd.random() * 6.28; o.scale = (s, s, s)
    # orchard rows and shore bushes
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=0.2)
    for v in bm.verts:
        v.co *= 1 + 0.35 * noise.noise(v.co * 11) + 0.12 * noise.noise(v.co * 30)
        v.co.z = v.co.z * 0.85 + 0.27
    me = bpy.data.meshes.new('tree'); bm.to_mesh(me); bm.free(); me.materials.append(leaf2); me.shade_smooth()
    stem = bpy.data.meshes.new('stem')
    rows = [(2.0 + 0.62 * i, -3.55 + 0.6 * j) for i in range(5) for j in range(4)]
    shore = [(X_B - 1.0 - 0.5 * rnd.random(), y) for y in (-3.6, -3.1, -2.5, 1.7, 2.2, 2.9, 3.5)]
    for x, y in rows + shore:
        o = link(bpy.data.objects.new('tree', me)); s = 0.85 + 0.35 * rnd.random()
        x, y = x + rnd.uniform(-.05, .05), y + rnd.uniform(-.05, .05)
        o.location = (x, y, max(h(x, y), -0.02 if x > X_B else 0.25)); o.scale = (s, s, s); o.rotation_euler.z = rnd.random() * 6
        if x > X_B:
            box('stem', (x - 0.018, y - 0.018, h(x, y) - 0.05), (x + 0.018, y + 0.018, h(x, y) + 0.2), timber)

    area('key', (-6, -5, 11), (0, 0, 0), 4, 1500, (1.0, 0.93, 0.82))
    area('back', (7, 9, 6), (0, 0, 0), 5, 900, (0.7, 0.82, 1.0))

    def path(k):
        e = smooth(k)
        az = math.radians(-128 + 46 * e)
        r, z = 16.4 - 1.5 * math.sin(math.pi * k), 10.6 - 1.4 * e
        return (r * math.cos(az) + 0.2, r * math.sin(az), z), (0.25, -0.1, 0.0)
    camera(path, 50, 0.16)
    lv = lambda f: LOW + (HIGH - LOW) * level(f)
    return {'pecah': ((X_B, GAP_Y, 0.55), False), 'rumah': ((1.0, 1.55, 1.15), False), 'kebun': ((3.2, -2.7, 0.65), False),
            'laut': ((-3.2, -2.2, SEA), False)}


anchors = johor() if PART == 'johor' else kampung()
shot.render(scene, OUT, MODE, anchors)
