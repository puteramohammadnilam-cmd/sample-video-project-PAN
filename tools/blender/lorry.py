"""Cab-over flatbed lorry (Malaysian medium-truck style: Hino 500 / Isuzu Forward class), modelled in code for
PAKSI hero shots. Lofted cab shell with raked windscreen and tumblehome, tinted glass you can see the cab through,
rubber surrounds, wipers, headlamp clusters with lenses, indicators, bumper with fog lamps, mirrors on bent arms,
steps, arch flares, C-section chassis, leaf springs, axles, tanks, plank flatbed with stake pockets and a cab guard,
tail lights, plates (blank: no real registration), and lathed tyres with tread blocks on 10-hole steel wheels
(duals at the rear). No brand badges. Carries eight server racks with grey ratchet straps (cargo() to change).

  from kit import *; import lorry
  M = materials(); L = lorry.build(M, x=0, z=3.5)
  L.root (move along x), L.body (pitch for a brake dip, pivot near the front axle), L.wheels (spin: angle = x / 0.5)

Three.js metres: x forward, y up, z across (+z = driver side, right-hand drive). Root on the ground under the middle.
Wheel radius 0.5. Deck top y 1.20, 4 cm over the tyres (3D physics rule: nothing passes through anything).
"""
import math
from collections import namedtuple

import bpy, bmesh
from mathutils import Vector, Matrix, Euler

from kit import B, link, empty, finish, mesh, bx, cylz, cylx, cyly, tube, grid, lathe

Lorry = namedtuple('Lorry', 'root body wheels')
WHEEL_R = 0.5
DECK_TOP = 1.20


def tab(pts, y):
    """Piecewise-linear lookup in [(y, v), ...]."""
    if y <= pts[0][0]:
        return pts[0][1]
    for (y0, v0), (y1, v1) in zip(pts, pts[1:]):
        if y <= y1:
            return v0 + (v1 - v0) * (y - y0) / (y1 - y0)
    return pts[-1][1]


def build(M, x=0.0, z=0.0, cargo=True):
    """Build the lorry at (x, 0, z) facing +x. Returns Lorry(root, body, wheels)."""
    # ------------------------------------------------------------------ the rig
    WHEELS = [(4.1, 1.03, 'single'), (-1.8, 1.07, 'dual'), (-3.0, 1.07, 'dual')]
    lorry = empty('lorry', (x, 0, z))
    body = empty('lorry_body', (0.65, 0.6, 0), lorry)   # pivot for the brake dip
    bod = empty('lorry_body_local', (-0.65, -0.6, 0), body)

    # ------------------------------------------------------------------ cab shell: horizontal rounded-rectangle slices, lofted
    XB, RB, YB, YT = 3.0, 0.07, 1.05, 2.95
    R_ROOF, RF_ROOF, BOW = 0.14, 0.26, 0.035
    def xf_of(y): return tab([(1.05, 5.20), (1.72, 5.165), (2.70, 4.955), (2.95, 4.93)], y)
    def w_of(y):  return tab([(1.05, 1.20), (1.75, 1.195), (2.95, 1.125)], y)
    def rf_of(y): return tab([(1.05, 0.20), (1.80, 0.28), (2.95, 0.30)], y)

    def ring(y, inset_side=0.0, inset_front=0.0):
        xb, xf = XB + inset_side, xf_of(y) - inset_front
        w = w_of(y) - inset_side
        rf = min(rf_of(y), w - 0.05)
        rb = RB
        flat = w - rf
        def lin(p, q, n): return [(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n) for i in range(n)]
        def arc(cx, cz, r, a0, a1, n): return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cz + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n)]
        d = math.radians
        pts = (lin((xb, -w + rb), (xb, w - rb), 8)
               + arc(xb + rb, w - rb, rb, d(180), d(90), 6)
               + lin((xb + rb, w), (xf - rf, w), 14)
               + arc(xf - rf, w - rf, rf, d(90), d(0), 7)
               + [(x + BOW * (1 - (z / flat) ** 2), z) for x, z in lin((xf, w - rf), (xf, -w + rf), 12)]
               + arc(xf - rf, -w + rf, rf, d(0), d(-90), 7)
               + lin((xf - rf, -w), (xb + rb, -w), 14)
               + arc(xb + rb, -w + rb, rb, d(-90), d(-180), 6))
        return [(x, y, z) for x, z in pts]

    rings = [ring(YB, 0.025, 0.025), ring(YB + 0.012, 0.008, 0.008)]
    ys = [YB + 0.035 + (YT - R_ROOF - YB - 0.035) * i / 28 for i in range(29)]
    rings += [ring(y) for y in ys]
    for k in range(1, 9):
        th = k / 9 * math.pi / 2
        rings.append(ring(YT - R_ROOF + R_ROOF * math.sin(th), R_ROOF * (1 - math.cos(th)), RF_ROOF * (1 - math.cos(th))))
    NR = len(rings[0])
    verts = [p for r in rings for p in r]
    faces = []
    for i in range(len(rings) - 1):
        for j in range(NR):
            j2 = (j + 1) % NR
            faces.append((i * NR + j, i * NR + j2, (i + 1) * NR + j2, (i + 1) * NR + j))
    top_c = len(verts); verts.append((sum(p[0] for p in rings[-1]) / NR, YT, 0.0))
    bot_c = len(verts); verts.append((sum(p[0] for p in rings[0]) / NR, YB, 0.0))
    last = (len(rings) - 1) * NR
    faces += [(last + j, last + (j + 1) % NR, top_c) for j in range(NR)]
    faces += [((j + 1) % NR, j, bot_c) for j in range(NR)]
    cab = mesh('cab_shell', verts, faces, M['paint_white'], bod, True, 40)
    _bm = bmesh.new(); _bm.from_mesh(cab.data); bmesh.ops.recalc_face_normals(_bm, faces=_bm.faces); _bm.to_mesh(cab.data); _bm.free()
    cab.modifiers.new('wn', 'WEIGHTED_NORMAL').keep_sharp = True

    # surface samplers so trims, glass and lamps sit on the shell
    def front_pt(y, z, off=0.0):
        w, rf, xf = w_of(y), rf_of(y), xf_of(y)
        flat = w - rf
        az, sg = abs(z), (1 if z >= 0 else -1)
        if az <= flat:
            return (xf + BOW * (1 - (z / flat) ** 2) + off, y, z)
        dz = min(az - flat, rf * 0.995)
        dx = math.sqrt(rf * rf - dz * dz)
        return (xf - rf + dx + off * dx / rf, y, sg * (flat + dz + off * dz / rf))
    def side_pt(x, y, s, off=0.0):
        return (x, y, s * (w_of(y) + off))
    def back_pt(z, y, off=0.0):
        return (XB - off, y, z)

    def front_frame(name, y0, y1, z0, z1, t, off, mat):
        grid(name + '_b', lambda z, y: front_pt(y, z, off), z0 - t, z1 + t, 24, y0 - t, y0, 1, mat, bod)
        grid(name + '_t', lambda z, y: front_pt(y, z, off), z0 - t, z1 + t, 24, y1, y1 + t, 1, mat, bod)
        grid(name + '_l', lambda z, y: front_pt(y, z, off), z0 - t, z0, 1, y0, y1, 8, mat, bod)
        grid(name + '_r', lambda z, y: front_pt(y, z, off), z1, z1 + t, 1, y0, y1, 8, mat, bod)

    # windscreen: tinted glass in a black rubber surround, wipers parked at the base
    front_frame('screen_rubber', 1.80, 2.62, -1.0, 1.0, 0.04, 0.004, M['trim_black'])
    grid('windscreen', lambda z, y: front_pt(y, z, 0.006), -1.0, 1.0, 28, 1.80, 2.62, 6, M['glass_t'], bod)
    for z0 in (-0.62, 0.12):
        a = front_pt(1.83, z0, 0.02)
        b = front_pt(2.32, z0 + 0.5, 0.02)
        tube('wiper', a, b, 0.009, M['trim_black'], bod, 8)

    # side door windows + frames, door shut lines, handles, rear window
    for s in (-1, 1):
        grid('door_glass', lambda x, y, s=s: side_pt(x, y, s, 0.006), 3.62, 4.56, 10, 1.86, 2.60, 6, M['glass_t'], bod)
        grid('door_rubber_b', lambda x, y, s=s: side_pt(x, y, s, 0.004), 3.58, 4.60, 10, 1.82, 1.86, 1, M['trim_black'], bod)
        grid('door_rubber_t', lambda x, y, s=s: side_pt(x, y, s, 0.004), 3.58, 4.60, 10, 2.60, 2.64, 1, M['trim_black'], bod)
        grid('door_rubber_r', lambda x, y, s=s: side_pt(x, y, s, 0.004), 3.58, 3.62, 1, 1.86, 2.60, 6, M['trim_black'], bod)
        grid('door_rubber_f', lambda x, y, s=s: side_pt(x, y, s, 0.004), 4.56, 4.60, 1, 1.86, 2.60, 6, M['trim_black'], bod)
        for x0 in (3.46, 4.64):   # shut lines
            grid('shut_v', lambda x, y, s=s: side_pt(x, y, s, 0.002), x0, x0 + 0.008, 1, 1.09, 2.76, 12, M['trim_black'], bod)
        grid('shut_t', lambda x, y, s=s: side_pt(x, y, s, 0.002), 3.46, 4.648, 8, 2.752, 2.76, 1, M['trim_black'], bod)
        hx, hy = 3.62, 1.70
        bx('door_handle', 0.18, 0.035, 0.03, hy, hx + 0.09, s * (w_of(hy) + 0.012), M['chrome'], 0.008, bod)
        bx('handle_recess', 0.22, 0.07, 0.006, hy - 0.018, hx + 0.09, s * (w_of(hy) + 0.002), M['trim_black'], 0.0, bod)
        tube('grab_handle', (3.12, 1.25, s * (w_of(1.25) + 0.045)), (3.12, 2.45, s * (w_of(2.45) + 0.045)), 0.016, M['chrome'], bod, 10)
        for yy in (1.25, 2.45):
            tube('grab_stand', (3.12, yy, s * w_of(yy)), (3.12, yy, s * (w_of(yy) + 0.045)), 0.012, M['chrome'], bod, 8)
    grid('rear_glass', lambda z, y: back_pt(z, y, 0.005), -0.5, 0.5, 6, 2.05, 2.48, 3, M['glass_t'], bod)

    # front face: grille with slats, blank nameplate, headlamp clusters, indicators
    grid('grille', lambda z, y: front_pt(y, z, 0.003), -0.62, 0.62, 16, 1.24, 1.62, 4, M['trim_black'], bod)
    for k in range(6):
        y = 1.27 + k * 0.064
        grid('grille_slat', lambda z, yy, y=y: front_pt(yy, z, 0.012), -0.6, 0.6, 16, y, y + 0.022, 1, M['bezel'], bod)
    grid('nameplate', lambda z, y: front_pt(y, z, 0.006), -0.38, 0.38, 8, 1.66, 1.70, 1, M['chrome'], bod)
    for s in (-1, 1):
        z0, z1 = (0.62, 1.02) if s > 0 else (-1.02, -0.62)
        grid('lamp_housing', lambda z, y: front_pt(y, z, 0.004), z0, z1, 10, 1.09, 1.33, 3, M['reflector'], bod)
        for zc in ((0.73, 0.91) if s > 0 else (-0.73, -0.91)):
            p = front_pt(1.21, zc, 0.004)
            cylx('lamp_bowl', 0.075, 0.02, p[0] + 0.004, p[1], p[2], M['trim_black'], 32, bod)
            cylx('lamp_core', 0.05, 0.02, p[0] + 0.006, p[1], p[2], M['lamp_white'], 32, bod)
        grid('lamp_lens', lambda z, y: front_pt(y, z, 0.022), z0, z1, 10, 1.09, 1.33, 3, M['lens'], bod)
        zi0, zi1 = (1.03, 1.12) if s > 0 else (-1.12, -1.03)
        grid('indicator', lambda z, y: front_pt(y, z, 0.006), zi0, zi1, 4, 1.10, 1.32, 2, M['indicator'], bod)
        hl = bpy.data.lights.new('headlamp', 'SPOT'); hl.energy = 350; hl.color = (1.0, 0.95, 0.86)
        hl.spot_size = math.radians(55); hl.spot_blend = 0.7; hl.shadow_soft_size = 0.06; hl.use_shadow = False
        ho = link(bpy.data.objects.new('headlamp', hl), bod)
        ho.location = B(5.35, 1.21, s * 0.82)
        ho.rotation_euler = Euler((0, math.radians(-85), 0))

    # lower fascia, bumper, fog lamps, air dam, plate, tow hook
    bx('fascia', 0.5, 0.45, 2.34, 0.62, 4.95, 0, M['paint_white'], 0.05, bod)
    bx('bumper', 0.2, 0.38, 2.36, 0.43, 5.26, 0, M['plastic'], 0.06, bod)
    for s in (-1, 1):
        bx('bumper_end', 0.42, 0.38, 0.12, 0.43, 5.02, s * 1.12, M['plastic'], 0.05, bod)
        cylx('fog_bezel', 0.06, 0.03, 5.36, 0.6, s * 0.86, M['trim_black'], 32, bod)
        cylx('fog_lamp', 0.045, 0.02, 5.375, 0.6, s * 0.86, M['lamp_fog'], 32, bod)
    bx('air_dam', 0.16, 0.1, 2.2, 0.33, 5.22, 0, M['trim_black'], 0.02, bod)
    bx('step_bar', 0.06, 0.04, 1.0, 0.82, 5.37, 0, M['alu'], 0.01, bod)
    bx('plate_rim', 0.01, 0.135, 0.54, 0.5, 5.365, 0, M['plate_rim'], 0.004, bod)
    bx('plate', 0.012, 0.115, 0.52, 0.51, 5.372, 0, M['plate'], 0.003, bod)
    cylz('tow_pin', 0.02, 0.12, 5.38, 0.38, 0, M['chrome'], 12, 0, bod)

    # sun visor + roof markers + aerial
    v = bx('sun_visor', 0.26, 0.035, 2.1, 2.70, 5.03, 0, M['plastic'], 0.012, bod)
    v.rotation_euler = Euler((0, math.radians(8), 0))
    for z in (-0.35, 0, 0.35):
        bx('roof_marker', 0.04, 0.035, 0.12, 2.705, 5.165, z, M['led'], 0.008, bod)
    tube('aerial', (3.3, YT, 0.9), (3.25, YT + 0.6, 0.9), 0.004, M['trim_black'], bod, 6)

    # mirrors on bent arms, black housings with the glass facing back
    for s in (-1, 1):
        tube('mirror_arm_up', front_pt(2.56, s * 1.0, -0.01), (5.36, 2.40, s * 1.43), 0.014, M['trim_black'], bod)
        tube('mirror_arm_lo', front_pt(1.76, s * 1.06, -0.01), (5.36, 1.92, s * 1.43), 0.014, M['trim_black'], bod)
        bx('mirror_head', 0.07, 0.48, 0.22, 1.90, 5.38, s * 1.44, M['plastic'], 0.025, bod)
        bx('mirror_glass', 0.004, 0.43, 0.18, 1.925, 5.342, s * 1.44, M['reflector'], 0.0, bod)
        bx('spot_mirror', 0.06, 0.16, 0.16, 1.66, 5.36, s * 1.41, M['plastic'], 0.02, bod)

    # wheel arches: black flares + liners over the front wheel; steps behind it
    for s in (-1, 1):
        a0, a1, n = math.radians(18), math.radians(162), 20
        vs, fs = [], []
        for i in range(n + 1):
            a = a0 + (a1 - a0) * i / n
            c, sn = math.cos(a), math.sin(a)
            for r, z in ((0.57, w_of(1.05) - 0.03), (0.67, w_of(1.05) + 0.03), (0.67, w_of(1.05) - 0.03)):
                vs.append((4.1 + r * c, WHEEL_R + r * sn, s * z))
        for i in range(n):
            for j in range(2):
                q = (i * 3 + j, (i + 1) * 3 + j, (i + 1) * 3 + j + 1, i * 3 + j + 1)
                fs.append(q if s > 0 else q[::-1])
        mesh('arch_flare', vs, fs, M['plastic'], bod, True, 50)
        grid('arch_liner', lambda a, z: (4.1 + 0.575 * math.cos(a), WHEEL_R + 0.575 * math.sin(a), z),
             math.radians(15), math.radians(165), 18, s * 0.5, s * (w_of(1.05) - 0.03), 1, M['plastic'], bod)
        zo = s * 1.12
        bx('step_box', 0.48, 0.66, 0.16, 0.38, 3.28, zo, M['plastic'], 0.03, bod)
        for y in (0.44, 0.76):
            bx('step_tread', 0.42, 0.035, 0.2, y, 3.28, s * 1.13, M['alu'], 0.008, bod)

    # cab interior (seen through the glass): dash, wheel, seats, rear wall
    bx('dash', 0.38, 0.32, 2.1, 1.45, 4.86, 0, M['dash'], 0.04, bod)
    bx('cab_floor', 1.9, 0.03, 2.3, 1.08, 4.05, 0, M['dash'], 0.0, bod)
    bx('cab_rear_trim', 0.03, 1.7, 2.2, 1.1, 3.06, 0, M['dash'], 0.0, bod)
    st = cylz('steering_wheel', 0.2, 0.035, 0, 0, 0, M['dash'], 36, 0.012, bod)
    st.location = B(4.55, 2.0, 0.55); st.rotation_euler = Euler((math.radians(90), math.radians(-55), 0))
    tube('steer_col', (4.55, 2.0, 0.55), (4.85, 1.62, 0.55), 0.03, M['dash'], bod, 10)
    for z in (0.55, -0.55):
        bx('seat_base', 0.48, 0.14, 0.5, 1.42, 4.05, z, M['fabric'], 0.05, bod)
        sb = bx('seat_back', 0.12, 0.72, 0.5, 1.56, 3.76, z, M['fabric'], 0.05, bod)
        sb.rotation_euler = Euler((0, math.radians(-10), 0))

    # ------------------------------------------------------------------ chassis, suspension, tanks
    for s in (-1, 1):
        zc = s * 0.42
        bx('rail_web', 8.9, 0.25, 0.008, 0.75, 0.5, zc, M['steel_dark'], 0.0, bod)
        for y in (0.75, 0.992):
            bx('rail_flange', 8.9, 0.008, 0.07, y, 0.5, zc - s * 0.035, M['steel_dark'], 0.0, bod)
        bx('subframe', 6.6, 0.04, 0.09, 1.0, -0.6, zc - s * 0.03, M['steel_dark'], 0.0, bod)
    for x in (-3.8, -2.4, -0.4, 1.2, 2.8, 4.7):
        bx('crossmember', 0.12, 0.18, 0.84, 0.78, x, 0, M['steel_dark'], 0.005, bod)
    def leaf_spring(xc, zc, half):
        for k in range(5):
            L = half * 2 * (1 - 0.15 * k)
            bx('leaf', L, 0.014, 0.075, 0.70 - k * 0.017, xc, zc, M['steel_dark'], 0.003, bod)
        for sx in (-1, 1):
            bx('hanger', 0.06, 0.1, 0.09, 0.66, xc + sx * half, zc, M['steel_dark'], 0.005, bod)
    for s in (-1, 1):
        leaf_spring(4.1, s * 0.42, 0.65)
        leaf_spring(-2.4, s * 0.42, 1.15)
    bx('front_axle', 0.1, 0.12, 1.9, 0.44, 4.1, 0, M['steel_dark'], 0.01, bod)
    for xa in (-1.8, -3.0):
        cylz('rear_axle', 0.075, 1.9, xa, WHEEL_R, 0, M['steel_dark'], 24, 0, bod)
        sph = bmesh.new(); bmesh.ops.create_uvsphere(sph, u_segments=24, v_segments=12, radius=0.19)
        d = finish('diff', sph, M['steel_dark'], bod, 0.0, smooth=True); d.location = B(xa, WHEEL_R, 0); d.scale = (1.0, 0.8, 1.0)
    tube('prop_shaft', (2.9, 0.62, 0), (-1.8, 0.52, 0), 0.04, M['steel_dark'], bod, 12)
    # fuel tank (driver side, aluminium with straps and cap), battery box + air tanks (passenger side), exhaust
    bx('fuel_tank', 1.3, 0.52, 0.5, 0.42, 1.95, 0.9, M['alu'], 0.12, bod)
    for x in (1.5, 2.4):
        bx('tank_strap', 0.05, 0.56, 0.52, 0.40, x, 0.9, M['steel_dark'], 0.02, bod)
    cyly('tank_cap', 0.06, 0.03, 2.35, 0.94, 0.95, M['chrome'], 20, bod)
    bx('battery_box', 0.7, 0.42, 0.45, 0.5, 2.1, -0.92, M['steel_dark'], 0.03, bod)
    for x in (0.6, 1.25):
        cylx('air_tank', 0.12, 0.6, x, 0.62, -0.75, M['steel_dark'], 20, bod)
    cylx('silencer', 0.14, 0.9, 0.4, 0.62, 0.72, M['steel_dark'], 20, bod)
    tube('tailpipe', (-0.05, 0.62, 0.72), (-0.6, 0.45, 0.95), 0.045, M['steel_dark'], bod, 12)
    for s in (-1, 1):
        bx('side_guard', 2.5, 0.06, 0.04, 0.55, 0.05, s * 1.2, M['steel_dark'], 0.01, bod)
        bx('side_guard_bracket', 0.05, 0.25, 0.75, 0.55, -0.9, s * 0.83, M['steel_dark'], 0.0, bod)

    # ------------------------------------------------------------------ flatbed: bearers, planks, side rails with stake pockets, cab guard
    DECK0, DECK1 = 1.04, 1.20       # bearer bottom (4 cm over the tyres) and floor top
    x_bed0, x_bed1 = -3.95, 2.70
    nb = 15
    for i in range(nb):
        x = x_bed0 + 0.1 + (x_bed1 - x_bed0 - 0.2) * i / (nb - 1)
        bx('bearer', 0.07, 0.12, 2.46, DECK0, x, 0, M['steel_dark'], 0.004, bod)
    for i in range(10):
        z = -1.2 + 0.12 + i * 0.24
        bx('plank', x_bed1 - x_bed0, 0.04, 0.232, DECK1 - 0.04, (x_bed0 + x_bed1) / 2, z, M['wood'], 0.006, bod)
    for s in (-1, 1):
        bx('side_rail', x_bed1 - x_bed0, 0.18, 0.05, DECK0, (x_bed0 + x_bed1) / 2, s * 1.255, M['steel_dark'], 0.01, bod)
        for i in range(11):
            x = x_bed0 + 0.3 + i * 0.6
            bx('stake_pocket', 0.07, 0.12, 0.035, DECK0 + 0.03, x, s * 1.295, M['steel_dark'], 0.004, bod)
    bx('rear_rail', 0.05, 0.18, 2.56, DECK0, x_bed0 + 0.02, 0, M['steel_dark'], 0.01, bod)
    GX = 2.72
    for s in (-1, 1):
        bx('guard_post', 0.08, 1.55, 0.08, DECK1, GX, s * 1.18, M['steel_dark'], 0.01, bod)
    for y in (DECK1 + 0.02, 1.98, DECK1 + 1.51):
        bx('guard_rail_h', 0.07, 0.06, 2.3, y, GX, 0, M['steel_dark'], 0.008, bod)
    for i in range(19):
        z = -1.08 + i * 0.12
        bx('guard_bar', 0.025, 1.5, 0.025, DECK1 + 0.02, GX, z, M['steel_dark'], 0.0, bod)

    # ------------------------------------------------------------------ rear: mudguards, flaps, light bar, under-run bar, plate
    for s in (-1, 1):
        bx('mudguard', 2.5, 0.03, 0.66, 1.005, -2.4, s * 0.93, M['plastic'], 0.01, bod)
        for x in (-3.68, -1.12):
            bx('mudguard_skirt', 0.03, 0.25, 0.66, 0.78, x, s * 0.93, M['plastic'], 0.005, bod)
        bx('mudflap', 0.015, 0.62, 0.62, 0.18, -3.70, s * 0.93, M['rubber'], 0.005, bod)
    bx('light_bar', 0.08, 0.14, 2.3, 0.80, -3.92, 0, M['steel_dark'], 0.01, bod)
    for s in (-1, 1):
        bx('tail_red', 0.02, 0.1, 0.24, 0.82, -3.965, s * 0.9, M['lamp_red'], 0.01, bod)
        bx('tail_amber', 0.02, 0.1, 0.08, 0.82, -3.965, s * 0.72, M['indicator'], 0.01, bod)
        bx('tail_white', 0.02, 0.1, 0.06, 0.82, -3.965, s * 0.62, M['lamp_white'], 0.01, bod)
        bx('underrun_post', 0.06, 0.32, 0.06, 0.5, -3.85, s * 0.7, M['steel_dark'], 0.0, bod)
    bx('underrun_bar', 0.1, 0.12, 2.0, 0.42, -3.88, 0, M['steel_dark'], 0.01, bod)
    bx('rear_plate_rim', 0.01, 0.135, 0.54, 0.6, -3.97, 0.0, M['plate_rim'], 0.004, bod)
    bx('rear_plate', 0.012, 0.115, 0.52, 0.61, -3.978, 0.0, M['plate'], 0.003, bod)

    # ------------------------------------------------------------------ cargo: eight racks, doors out, grey ratchet straps
    for xx in (-3.2, -1.9, -0.6, 0.7) if cargo else ():
        for zz in (-0.58, 0.58):
            bx('load_rack', 0.6, 2.0, 1.0, DECK1, xx, zz, M['rack'], 0.015, bod)
            f = zz + math.copysign(0.51, zz)
            bx('load_door', 0.5, 1.76, 0.02, DECK1 + 0.12, xx, f, M['rack_door'], 0.006, bod)
            bx('rack_handle', 0.025, 0.22, 0.02, DECK1 + 0.9, xx + 0.19, f + math.copysign(0.015, zz), M['chrome'], 0.004, bod)
    for xx in (-2.55, -1.25, 0.05) if cargo else ():
        bx('strap_top', 0.05, 0.012, 2.4, DECK1 + 2.0, xx, 0, M['strap'], 0, bod)
        for s in (-1, 1):
            bx('strap_side', 0.05, 2.0, 0.012, DECK1, xx, s * 1.095, M['strap'], 0, bod)
            bx('ratchet', 0.08, 0.12, 0.04, DECK1 + 0.5, xx, s * 1.11, M['steel_dark'], 0.008, bod)

    # ------------------------------------------------------------------ wheels: tyres with shoulders, sidewalls and lugs; steel disc rims
    TYRE = [(0.298, -0.118), (0.33, -0.132), (0.40, -0.140), (0.455, -0.131), (0.483, -0.114), (0.496, -0.088),
            (0.488, -0.06), (0.488, 0.06), (0.496, 0.088), (0.483, 0.114), (0.455, 0.131), (0.40, 0.140),
            (0.33, 0.132), (0.298, 0.118)]
    RIM = [(0.292, -0.118), (0.292, 0.098), (0.31, 0.112), (0.31, 0.122), (0.288, 0.124), (0.268, 0.088),
           (0.205, 0.072), (0.165, 0.082), (0.125, 0.096), (0.125, 0.104), (0.0, 0.104)]
    def tyre(name, wg, zc, side):
        t = lathe(name, [(r, o) for r, o in TYRE], M['tyre'], wg, 72, side)
        t.location = B(0, 0, zc)
        bm = bmesh.new()
        for k in range(44):            # two staggered rows of tread blocks
            for row, o in ((0, -0.05), (1, 0.05)):
                ph = (k + 0.5 * row) / 44 * math.tau
                bmesh.ops.create_cube(bm, size=1.0)
                vs = bm.verts[-8:]
                bmesh.ops.scale(bm, vec=Vector((0.026, 0.07, 0.022)), verts=vs)   # Blender axes: x tangent, y axial(-z three), z radial
                bmesh.ops.rotate(bm, verts=vs, cent=Vector(), matrix=Matrix.Rotation(math.radians(18 if row else -18), 3, 'Z'))
                bmesh.ops.translate(bm, vec=Vector((0, -o, 0.492)), verts=vs)
                bmesh.ops.rotate(bm, verts=vs, cent=Vector(), matrix=Matrix.Rotation(-(ph - math.pi / 2), 3, 'Y'))
        lugs = finish(name + '_tread', bm, M['tyre'], wg, 0.004)
        lugs.location = B(0, 0, zc)
    def rim(name, wg, zc, side, nuts=True):
        r = lathe(name, RIM, M['rim'], wg, 64, side)
        r.location = B(0, 0, zc)
        for k in range(10):
            a = (k + 0.5) / 10 * math.tau
            cylz('hand_hole', 0.034, 0.004, 0.226 * math.cos(a), 0.226 * math.sin(a), zc + side * 0.079, M['trim_black'], 16, 0, wg)
            if nuts:
                cylz('nut', 0.019, 0.03, 0.15 * math.cos(a + 0.31), 0.15 * math.sin(a + 0.31), zc + side * 0.105, M['chrome'], 6, 0, wg)
        if nuts:
            cylz('hub_cap', 0.075, 0.06, 0, 0, zc + side * 0.13, M['chrome'], 32, 0.015, wg)
    wheel_objs = []
    for (x, zo, kind) in WHEELS:
        for s in (-1, 1):
            wg = empty('wheel', (x, WHEEL_R, s * zo), lorry)
            tyre('tyre', wg, 0.0, s)
            rim('rim', wg, 0.0, s)
            if kind == 'dual':
                tyre('tyre_inner', wg, -s * 0.3, s)
                rim('rim_inner', wg, -s * 0.3, s, nuts=False)
            wheel_objs.append(wg)
    return Lorry(lorry, body, wheel_objs)
