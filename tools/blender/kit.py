"""PAKSI hero-shot kit for Blender 5.2 (headless): materials, geometry helpers, night world, render setup, bloom.

Hero shots are the one or two 3D moments in a film rebuilt in Blender with real light and materials (user decision,
13 Dec 2026); everything else stays in the ink-line look. Scripts work in three.js metres (x along, y up, z across),
so a hero shot can take its layout and camera straight from the film's R3F scene (B() converts to Blender).

  import sys, os; sys.path.insert(0, <tools/blender>); from kit import *
  M = materials()                 # shared library (paint, glass, steel, ground, wood, lamps ...)
  ... build with bx(), cylz(), grid(), tube(), lathe() ...
  night_world(scene, haze=0.0012); render_setup(scene, 1080, 880, samples=48); bloom(scene)

Frames: shot.py (same folder) renders stills, frames or a shot:<name> mp4 for <BlenderShot>.
"""
import math, os

import bpy, bmesh
from mathutils import Vector, Matrix, Euler


def B(x, y, z):
    """three.js (x, y up, z) -> Blender (x, -z, z up)."""
    return Vector((x, -z, y))


def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92 for v in c)


AMBER = srgb('#FFB000')


# ---------------------------------------------------------------- materials
def principled(name, color, rough=0.5, metal=0.0, coat=0.0, emit=None, emit_k=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']

    def put(key, v):
        if key in p.inputs:
            p.inputs[key].default_value = v
    put('Base Color', (*color, 1))
    put('Roughness', rough)
    put('Metallic', metal)
    put('Coat Weight', coat)
    if emit is not None:
        put('Emission Color', (*emit, 1))
        put('Emission Strength', emit_k)
    if alpha < 1:
        put('Alpha', alpha)
        if hasattr(m, 'surface_render_method'):
            m.surface_render_method = 'BLENDED'
    return m


def node_mat(name, build):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    build(nt, nt.nodes['Principled BSDF'])
    return m


def stripes(nt, p, axis, period, a, b):
    """Alternating colour bands along an object axis (boom arms, kerbs). Returns the 0/1 band node."""
    n = nt.nodes
    tc = n.new('ShaderNodeTexCoord')
    sep = n.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Object'], sep.inputs[0])
    mul = n.new('ShaderNodeMath'); mul.operation = 'DIVIDE'; mul.inputs[1].default_value = period
    nt.links.new(sep.outputs[axis], mul.inputs[0])
    fl = n.new('ShaderNodeMath'); fl.operation = 'FLOOR'
    nt.links.new(mul.outputs[0], fl.inputs[0])
    md = n.new('ShaderNodeMath'); md.operation = 'FLOORED_MODULO'; md.inputs[1].default_value = 2
    nt.links.new(fl.outputs[0], md.inputs[0])
    mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    mix.inputs[6].default_value = (*a, 1); mix.inputs[7].default_value = (*b, 1)
    nt.links.new(md.outputs[0], mix.inputs[0])
    nt.links.new(mix.outputs[2], p.inputs['Base Color'])
    return md


def boom_mat(name, lit):
    def build(nt, p):
        md = stripes(nt, p, 'Z' if not lit else 'Y', 0.5, AMBER, (0.015, 0.015, 0.015))
        p.inputs['Roughness'].default_value = 0.35
        if lit:  # lowered amber boom: the amber blocks glow a little (reflective tape under the floods)
            sub = nt.nodes.new('ShaderNodeMath'); sub.operation = 'SUBTRACT'; sub.inputs[0].default_value = 1.0
            nt.links.new(md.outputs[0], sub.inputs[1])
            nt.links.new(sub.outputs[0], p.inputs['Emission Strength'])
            p.inputs['Emission Color'].default_value = (*AMBER, 1)
    return node_mat(name, build)


def perf(name):
    """Perforated steel door: a fine brick pattern, the 'mortar' is the metal web, the bricks are the holes."""
    def build(nt, p):
        n = nt.nodes
        tc = n.new('ShaderNodeTexCoord')
        br = n.new('ShaderNodeTexBrick'); br.inputs['Scale'].default_value = 90; br.inputs['Mortar Size'].default_value = 0.012
        br.inputs['Color1'].default_value = (0.004, 0.004, 0.005, 1); br.inputs['Color2'].default_value = (0.006, 0.006, 0.007, 1)
        br.inputs['Mortar'].default_value = (0.11, 0.115, 0.12, 1)
        nt.links.new(tc.outputs['Object'], br.inputs['Vector'])
        nt.links.new(br.outputs['Color'], p.inputs['Base Color'])
        p.inputs['Metallic'].default_value = 0.8
        p.inputs['Roughness'].default_value = 0.35
    return node_mat(name, build)


def ground_mat(name, base, joint, rough_lo, rough_hi, slab=4.0):
    """Concrete or asphalt: noisy colour and roughness (damp patches reflect the lamps), joints every `slab` metres."""
    def build(nt, p):
        n = nt.nodes
        tc = n.new('ShaderNodeTexCoord')
        noise = n.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 0.35; noise.inputs['Detail'].default_value = 6
        nt.links.new(tc.outputs['Object'], noise.inputs['Vector'])
        ramp = n.new('ShaderNodeMapRange')
        ramp.inputs['From Min'].default_value = 0.35; ramp.inputs['From Max'].default_value = 0.65
        ramp.inputs['To Min'].default_value = rough_lo; ramp.inputs['To Max'].default_value = rough_hi
        nt.links.new(noise.outputs['Fac'], ramp.inputs['Value'])
        nt.links.new(ramp.outputs['Result'], p.inputs['Roughness'])
        fine = n.new('ShaderNodeTexNoise'); fine.inputs['Scale'].default_value = 90; fine.inputs['Detail'].default_value = 8
        nt.links.new(tc.outputs['Object'], fine.inputs['Vector'])
        bump = n.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.25; bump.inputs['Distance'].default_value = 0.002
        nt.links.new(fine.outputs['Fac'], bump.inputs['Height'])
        nt.links.new(bump.outputs['Normal'], p.inputs['Normal'])
        sep = n.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'], sep.inputs[0])

        def near(axis):  # 1 within 1.5 cm of a slab line
            d = n.new('ShaderNodeMath'); d.operation = 'PINGPONG'; d.inputs[1].default_value = slab / 2
            nt.links.new(sep.outputs[axis], d.inputs[0])
            c = n.new('ShaderNodeMath'); c.operation = 'LESS_THAN'; c.inputs[1].default_value = 0.015
            nt.links.new(d.outputs[0], c.inputs[0])
            return c
        mx = n.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'
        nt.links.new(near('X').outputs[0], mx.inputs[0]); nt.links.new(near('Y').outputs[0], mx.inputs[1])
        col = n.new('ShaderNodeMix'); col.data_type = 'RGBA'
        vary = n.new('ShaderNodeMix'); vary.data_type = 'RGBA'
        vary.inputs[6].default_value = (*[v * 0.75 for v in base], 1); vary.inputs[7].default_value = (*[v * 1.2 for v in base], 1)
        nt.links.new(noise.outputs['Fac'], vary.inputs[0])
        nt.links.new(vary.outputs[2], col.inputs[6]); col.inputs[7].default_value = (*joint, 1)
        nt.links.new(mx.outputs[0], col.inputs[0])
        nt.links.new(col.outputs[2], p.inputs['Base Color'])
    return node_mat(name, build)


def corrugated(name, base, along='X', period=0.2):
    def build(nt, p):
        n = nt.nodes
        tc = n.new('ShaderNodeTexCoord')
        w = n.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 1 / period
        w.bands_direction = along
        nt.links.new(tc.outputs['Object'], w.inputs['Vector'])
        bump = n.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.6; bump.inputs['Distance'].default_value = 0.02
        nt.links.new(w.outputs['Fac'], bump.inputs['Height'])
        nt.links.new(bump.outputs['Normal'], p.inputs['Normal'])
        p.inputs['Base Color'].default_value = (*base, 1)
        p.inputs['Metallic'].default_value = 0.7
        p.inputs['Roughness'].default_value = 0.4
    return node_mat(name, build)


def wood(name):
    def build(nt, p):
        n = nt.nodes
        tc = n.new('ShaderNodeTexCoord')
        w = n.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 6; w.inputs['Distortion'].default_value = 6
        w.bands_direction = 'X'
        nt.links.new(tc.outputs['Object'], w.inputs['Vector'])
        mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'
        mix.inputs[6].default_value = (0.32, 0.2, 0.1, 1); mix.inputs[7].default_value = (0.5, 0.33, 0.17, 1)
        nt.links.new(w.outputs['Fac'], mix.inputs[0])
        nt.links.new(mix.outputs[2], p.inputs['Base Color'])
        p.inputs['Roughness'].default_value = 0.75
    return node_mat(name, build)


def materials():
    """The shared library. Amber is kept for meaning (lit signs, live LEDs), never for decoration."""
    M = {}
    M['paint_white'] = principled('cab_paint', (0.5, 0.5, 0.49), rough=0.28, coat=1.0)  # a stop under white: cargo leads
    M['chrome'] = principled('chrome', (0.9, 0.9, 0.9), rough=0.08, metal=1.0)
    M['alu'] = principled('aluminium', (0.7, 0.7, 0.72), rough=0.32, metal=1.0)
    M['steel_dark'] = principled('steel_dark', (0.06, 0.065, 0.07), rough=0.42, metal=0.7)
    M['galv'] = principled('galvanised', (0.55, 0.56, 0.57), rough=0.45, metal=1.0)
    M['rubber'] = principled('rubber', (0.018, 0.018, 0.02), rough=0.78)
    M['glass'] = principled('glass_dark', (0.01, 0.012, 0.015), rough=0.04, coat=1.0)
    M['glass_t'] = principled('glass_tint', (0.004, 0.005, 0.006), rough=0.0, alpha=0.72)
    M['lens'] = principled('lamp_lens', (0.8, 0.82, 0.85), rough=0.02, coat=1.0, alpha=0.22)
    M['reflector'] = principled('reflector', (0.85, 0.85, 0.86), rough=0.12, metal=1.0)
    M['plastic'] = principled('plastic_black', (0.022, 0.022, 0.024), rough=0.62)
    M['trim_black'] = principled('trim_black', (0.008, 0.008, 0.009), rough=0.45)
    M['rack'] = principled('rack_grey', (0.04, 0.042, 0.046), rough=0.35, metal=0.6)
    M['rack_door'] = perf('rack_door')
    M['led'] = principled('led_amber', AMBER, rough=0.4, emit=AMBER, emit_k=12.0)
    M['lamp_white'] = principled('lamp_white', (1, 1, 1), emit=(1.0, 0.93, 0.82), emit_k=40.0)
    M['lamp_red'] = principled('lamp_red', (0.5, 0.02, 0.01), rough=0.3, emit=(1.0, 0.04, 0.02), emit_k=6.0)
    M['lamp_fog'] = principled('lamp_fog', (1, 1, 1), emit=(1.0, 0.9, 0.7), emit_k=8.0)
    M['indicator'] = principled('indicator_amber', (0.6, 0.3, 0.0), rough=0.2, emit=(1.0, 0.45, 0.0), emit_k=1.5)
    M['strap'] = principled('strap', (0.16, 0.16, 0.17), rough=0.75)
    M['sign_back'] = principled('sign_back', (0.012, 0.014, 0.02), rough=0.3, metal=0.3)
    M['text_white'] = principled('text_white', (0.9, 0.9, 0.88), emit=(1.0, 0.97, 0.92), emit_k=4.0)
    M['text_amber'] = principled('text_amber', AMBER, emit=AMBER, emit_k=6.0)
    M['paint_road'] = principled('road_paint', (0.62, 0.62, 0.6), rough=0.6)
    M['booth'] = principled('booth_panel', (0.6, 0.6, 0.58), rough=0.5)
    M['window_lit'] = principled('window_lit', (0.05, 0.05, 0.05), rough=0.1, emit=(1.0, 0.82, 0.55), emit_k=2.5)
    M['forklift'] = principled('forklift_paint', srgb('#E8A400'), rough=0.35, coat=0.6)
    M['floor_hall'] = principled('hall_floor', (0.16, 0.17, 0.18), rough=0.3)
    M['cooling'] = principled('cooling', (0.25, 0.26, 0.27), rough=0.4, metal=0.4)
    M['server'] = principled('server', (0.05, 0.05, 0.055), rough=0.4, metal=0.6)
    M['bezel'] = principled('bezel', (0.45, 0.46, 0.48), rough=0.3, metal=1.0)
    M['tyre'] = principled('tyre', (0.025, 0.025, 0.027), rough=0.85)
    M['rim'] = principled('steel_wheel', (0.55, 0.56, 0.57), rough=0.35, metal=0.7)
    M['fabric'] = principled('seat_fabric', (0.03, 0.03, 0.035), rough=0.95)
    M['dash'] = principled('dashboard', (0.015, 0.015, 0.017), rough=0.6)
    M['plate'] = principled('plate_black', (0.008, 0.008, 0.008), rough=0.4)
    M['plate_rim'] = principled('plate_rim', (0.8, 0.8, 0.8), rough=0.3, metal=0.8)
    M['boom_up'] = boom_mat('boom_up', False)
    M['boom_down'] = boom_mat('boom_down', True)
    M['concrete'] = ground_mat('concrete', (0.075, 0.075, 0.072), (0.045, 0.045, 0.044), 0.72, 0.95, slab=6.0)
    M['asphalt'] = ground_mat('asphalt', (0.03, 0.03, 0.032), (0.03, 0.03, 0.032), 0.1, 0.5, slab=1000)  # damp
    M['wall'] = corrugated('hall_wall', (0.22, 0.23, 0.25), 'X')
    M['roller'] = corrugated('roller_door', (0.5, 0.5, 0.5), 'Z', 0.08)
    M['wood'] = wood('crate_wood')
    return M


# ---------------------------------------------------------------- geometry (three.js metres in, Blender out)
def link(ob, parent=None):
    bpy.context.scene.collection.objects.link(ob)
    if parent is not None:
        ob.parent = parent
    return ob


def empty(name, loc3=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None)
    e.location = B(*loc3)
    return link(e, parent)


def finish(name, bm, mat, parent, bevel, smooth=False):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    if smooth:
        me.shade_smooth()
        if hasattr(me, 'set_sharp_from_angle'):
            me.set_sharp_from_angle(angle=math.radians(35))
    me.materials.append(mat)
    ob = link(bpy.data.objects.new(name, me), parent)
    if bevel > 0:
        b = ob.modifiers.new('bevel', 'BEVEL')
        b.width = bevel
        b.segments = 3
        b.limit_method = 'ANGLE'
    return ob


def mesh(name, verts3, faces, mat, parent, smooth=True, sharp=35):
    """Mesh from three-coords verts and face index lists."""
    me = bpy.data.meshes.new(name)
    me.from_pydata([B(*v) for v in verts3], [], faces)
    me.validate()
    if smooth:
        me.shade_smooth()
        if hasattr(me, 'set_sharp_from_angle'):
            me.set_sharp_from_angle(angle=math.radians(sharp))
    me.materials.append(mat)
    return link(bpy.data.objects.new(name, me), parent)


def bx(name, w, h, d, y0=0.0, x=0.0, z=0.0, mat=None, bevel=0.015, parent=None):
    """three.js box(w, h, d, y0, x, z): w along x, h up, d along z, base at y0, pivot at the centre."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector((w, d, h)), verts=bm.verts)
    ob = finish(name, bm, mat, parent, min(bevel, 0.45 * min(w, h, d)))
    ob.location = B(x, y0 + h / 2, z)
    return ob


def cylz(name, r, w, x=0.0, y=0.0, z=0.0, mat=None, seg=48, bevel=0.0, parent=None):
    """Cylinder with its axis across (three z), centred at (x, y, z)."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=w)
    bmesh.ops.rotate(bm, verts=bm.verts, cent=Vector(), matrix=Matrix.Rotation(math.pi / 2, 3, 'X'))
    bmesh.ops.translate(bm, vec=B(x, y, z), verts=bm.verts)
    return finish(name, bm, mat, parent, bevel, smooth=True)


def cylx(name, r, length, x=0.0, y=0.0, z=0.0, mat=None, seg=32, parent=None):
    """Cylinder with its axis along (three x)."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=length)
    bmesh.ops.rotate(bm, verts=bm.verts, cent=Vector(), matrix=Matrix.Rotation(math.pi / 2, 3, 'Y'))
    bmesh.ops.translate(bm, vec=B(x, y, z), verts=bm.verts)
    return finish(name, bm, mat, parent, 0.0, smooth=True)


def cyly(name, r, h, x=0.0, y0=0.0, z=0.0, mat=None, seg=24, parent=None):
    """Upright cylinder standing at y0."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=h)
    bmesh.ops.translate(bm, vec=B(x, y0 + h / 2, z), verts=bm.verts)
    return finish(name, bm, mat, parent, 0.0, smooth=True)


def tube(name, p0, p1, r, mat, parent=None, seg=12):
    """Round bar between two three-coords points (arms, rails, handles)."""
    a, b = B(*p0), B(*p1)
    d = b - a
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=d.length)
    bmesh.ops.transform(bm, verts=bm.verts, matrix=Vector((0, 0, 1)).rotation_difference(d.normalized()).to_matrix().to_4x4())
    bmesh.ops.translate(bm, vec=(a + b) / 2, verts=bm.verts)
    return finish(name, bm, mat, parent, 0.0, smooth=True)


def grid(name, fn, u0, u1, nu, v0, v1, nv, mat, parent=None, smooth=True):
    """Surface patch: fn(u, v) -> three-coords point (glass, trims and lamps that follow a curved shell)."""
    vs = [fn(u0 + (u1 - u0) * i / nu, v0 + (v1 - v0) * j / nv) for i in range(nu + 1) for j in range(nv + 1)]
    fs = [(i * (nv + 1) + j, (i + 1) * (nv + 1) + j, (i + 1) * (nv + 1) + j + 1, i * (nv + 1) + j + 1)
          for i in range(nu) for j in range(nv)]
    return mesh(name, vs, fs, mat, parent, smooth)


def lathe(name, prof, mat, parent=None, seg=64, side=1.0):
    """Surface of revolution about the three z axis: prof = [(r, o)], o = axial offset, mirrored by `side`."""
    vs, fs = [], []
    n = len(prof)
    for k in range(seg):
        ph = k / seg * math.tau
        c, s = math.cos(ph), math.sin(ph)
        vs += [(r * c, r * s, side * o) for r, o in prof]
    for k in range(seg):
        k2 = (k + 1) % seg
        for j in range(n - 1):
            q = (k * n + j, k2 * n + j, k2 * n + j + 1, k * n + j + 1)
            fs.append(q if side > 0 else q[::-1])
    return mesh(name, vs, fs, mat, parent, True, 50)


def text(name, body, size, mat, loc3, rot, parent=None, extrude=0.01,
         font='/System/Library/Fonts/Supplemental/Arial Bold.ttf', spacing=1.0):
    cu = bpy.data.curves.new(name, 'FONT')
    cu.body = body
    cu.font = bpy.data.fonts.load(font, check_existing=True)
    cu.size = size
    cu.align_x = 'CENTER'
    cu.align_y = 'CENTER'
    cu.extrude = extrude
    cu.space_character = spacing
    cu.materials.append(mat)
    ob = link(bpy.data.objects.new(name, cu), parent)
    ob.location = B(*loc3)
    ob.rotation_euler = rot
    return ob


FACE_PX = Euler((math.pi / 2, 0, math.pi / 2))  # text facing +x (three), read left to right from the +x side
FLAT_UP = Euler((0, 0, 0))                       # text lying on the ground, read from the +z side


def aim(ob, target3):
    """Point a light or camera (its -Z) at a three-coords target."""
    ob.rotation_mode = 'QUATERNION'
    ob.rotation_quaternion = (B(*target3) - ob.location).to_track_quat('-Z', 'Y')


def spot(name, energy, color, size_deg, at3, target3, blend=0.8, soft=0.3, shadow=True):
    sd = bpy.data.lights.new(name, 'SPOT')
    sd.energy = energy; sd.color = color; sd.spot_size = math.radians(size_deg); sd.spot_blend = blend
    sd.shadow_soft_size = soft; sd.use_shadow = shadow
    ob = link(bpy.data.objects.new(name, sd)); ob.location = B(*at3)
    aim(ob, target3)
    return ob


# ---------------------------------------------------------------- world, render, bloom
def night_world(scene, haze=0.0012, box=((0, -4, 14.9), (140, 110, 30)), sky=0.035):
    """Built-in night HDRI (dim), a haze volume cube (never a world volume: it blocks the lights) and a weak cool moon."""
    world = bpy.data.worlds.new('night'); scene.world = world; world.use_nodes = True
    wn = world.node_tree.nodes
    hdri = os.path.join(bpy.utils.resource_path('LOCAL'), 'datafiles', 'studiolights', 'world', 'night.exr')
    if os.path.exists(hdri):
        env = wn.new('ShaderNodeTexEnvironment')
        env.image = bpy.data.images.load(hdri)
        world.node_tree.links.new(env.outputs['Color'], wn['Background'].inputs['Color'])
    wn['Background'].inputs['Strength'].default_value = sky
    if haze > 0:
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
        bmesh.ops.scale(bm, vec=Vector(box[1]), verts=bm.verts)
        bmesh.ops.translate(bm, vec=Vector(box[0]), verts=bm.verts)
        me = bpy.data.meshes.new('haze'); bm.to_mesh(me); bm.free()
        vm = bpy.data.materials.new('haze'); vm.use_nodes = True
        vn = vm.node_tree.nodes; vn.remove(vn['Principled BSDF'])
        pv = vn.new('ShaderNodeVolumePrincipled')
        pv.inputs['Density'].default_value = haze
        pv.inputs['Anisotropy'].default_value = 0.45
        pv.inputs['Color'].default_value = (0.75, 0.78, 0.85, 1)
        vm.node_tree.links.new(pv.outputs[0], vn['Material Output'].inputs['Volume'])
        me.materials.append(vm)
        link(bpy.data.objects.new('haze', me))
    moon = bpy.data.lights.new('moon', 'SUN'); moon.energy = 0.08; moon.color = (0.62, 0.72, 1.0); moon.angle = math.radians(3)
    link(bpy.data.objects.new('moon', moon)).rotation_euler = Euler((math.radians(55), 0, math.radians(-150)))


def render_setup(scene, width=1080, height=1920, samples=48, fps=60, exposure=0.6, motion_blur=True):
    """EEVEE with ray tracing, GI and volumes; AgX Medium High Contrast; half-frame motion blur (the shutter)."""
    scene.render.engine = 'BLENDER_EEVEE'
    ee = scene.eevee
    for k, v in (('taa_render_samples', samples), ('use_raytracing', True), ('use_shadows', True), ('shadow_ray_count', 2),
                 ('shadow_step_count', 8), ('volumetric_tile_size', '4'), ('volumetric_samples', 64),
                 ('volumetric_end', 140.0), ('use_volumetric_shadows', True), ('fast_gi_method', 'GLOBAL_ILLUMINATION'),
                 ('use_fast_gi', True)):
        if hasattr(ee, k):
            try:
                setattr(ee, k, v)
            except Exception as e:  # settings move between Blender versions: say so, keep going
                print('eevee setting skipped', k, e)
    scene.render.resolution_x, scene.render.resolution_y, scene.render.resolution_percentage = width, height, 100
    scene.render.fps = fps
    scene.render.use_motion_blur = motion_blur
    scene.render.motion_blur_shutter = 0.5
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
    scene.view_settings.exposure = exposure
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'


def bloom(scene, threshold=2.0, strength=0.25, size=0.35):
    """Compositor glare (Bloom) on bright pixels only: lit signs, lamps and LEDs glow, letters stay sharp."""
    ng = bpy.data.node_groups.new('paksi_bloom', 'CompositorNodeTree')
    ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    rl = ng.nodes.new('CompositorNodeRLayers')
    gl = ng.nodes.new('CompositorNodeGlare')
    for key, v in (('Type', 'Bloom'), ('Threshold', threshold), ('Strength', strength), ('Size', size)):
        try:
            gl.inputs[key].default_value = v
        except Exception as e:
            print('bloom input skipped', key, e)
    out = ng.nodes.new('NodeGroupOutput')
    ng.links.new(rl.outputs['Image'], gl.inputs['Image'])
    ng.links.new(gl.outputs['Image'], out.inputs['Image'])
    scene.compositing_node_group = ng
