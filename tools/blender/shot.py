"""Shot export shared by the PAKSI Blender scripts (terrain.py, city.py): house-eased camera move, anchor sidecar,
mp4 straight into Remotion's public folder for <BlenderShot> (studio/src/components/blender/BlenderShot.tsx).

mode (each script's 3rd argument):
  still:N,N    PNG stills of those frames into out_dir (+ out_dir/anchors.json, to check framing cheaply)
  anim         PNG frames into out_dir
  shot:<name>  PNG frames into out_dir, then studio/public/blender/<name>/shot.mp4 + anchors.json
env: PAKSI_FPS (default 60 = PAKSI comps, so no interpolation), PAKSI_SECONDS (3), PAKSI_SAMPLES (EEVEE TAA, 48)

anchors.json: {fps, width, height, frames, anchors: {name: [[x, y, visible], ...one per frame]}} with x, y in output
pixels (top-left origin) and visible = in front of the camera, inside the frame and (if asked) not hidden by geometry.
"""
import json, os, shutil, subprocess

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

FPS = int(os.environ.get('PAKSI_FPS', '60'))
FRAMES = max(2, round(float(os.environ.get('PAKSI_SECONDS', '3')) * FPS))
SAMPLES = int(os.environ.get('PAKSI_SAMPLES', '48'))
PUBLIC = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'studio', 'public', 'blender'))


def bezier(x1, y1, x2, y2):
    """CSS cubic-bezier: the same curve as Remotion's Easing.bezier, so Blender cameras share lib/motion.ts easing."""
    def bx(s, a, b):
        return 3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s * s * b + s ** 3

    def f(t):
        lo, hi = 0.0, 1.0
        for _ in range(40):  # bisection: x(s) is monotonic for x1, x2 in [0, 1]
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if bx(mid, x1, x2) < t else (lo, mid)
        return bx((lo + hi) / 2, y1, y2)
    return f


CAMERA = bezier(0.37, 0, 0.63, 1)  # lib/motion.ts CAMERA (sine in-out) for pans and pushes


def move(ob, a, b, ease=CAMERA):
    """Key ob.location from a to b on `ease`, one key per frame, so every rendered frame sits exactly on the curve."""
    for f in range(1, FRAMES + 1):
        k = ease((f - 1) / (FRAMES - 1))
        ob.location = [p + (q - p) * k for p, q in zip(a, b)]
        ob.keyframe_insert('location', frame=f)


def project(scene, anchors):
    """anchors {name: (xyz or frame -> xyz, occlude)} -> per-frame screen positions through the scene camera."""
    w, h = scene.render.resolution_x, scene.render.resolution_y
    out = {n: [] for n in anchors}
    for f in range(scene.frame_start, scene.frame_end + 1):
        scene.frame_set(f)
        dg = bpy.context.evaluated_depsgraph_get()
        cam = scene.camera.evaluated_get(dg)
        eye = cam.matrix_world.translation
        for n, (p, occlude) in anchors.items():
            p = Vector(p(f) if callable(p) else p)  # a callable follows a moving object: frame -> xyz
            v = world_to_camera_view(scene, cam, p)
            vis = v.z > 0 and 0 <= v.x <= 1 and 0 <= v.y <= 1
            if vis and occlude:
                d = p - eye
                # 1% slack: a point on a summit or spire tip is grazed by its own surface on the way in
                vis = not scene.ray_cast(dg, eye, d.normalized(), distance=d.length * 0.99)[0]
            out[n].append([round(v.x * w, 1), round((1 - v.y) * h, 1), int(vis)])
    return {'fps': scene.render.fps, 'width': w, 'height': h, 'frames': scene.frame_end - scene.frame_start + 1, 'anchors': out}


def encode(frames_dir, mp4):
    ffmpeg = shutil.which('ffmpeg') or '/opt/homebrew/bin/ffmpeg'
    subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-framerate', str(FPS), '-start_number', '1',
                    '-i', os.path.join(frames_dir, 'frame_%04d.png'),
                    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',  # tag bt709 so amber survives decode
                    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
                    '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-movflags', '+faststart', mp4], check=True)


def render(scene, out_dir, mode, anchors):
    """Render per mode (see module doc). Anchors are projected first (seconds), the frames after (minutes)."""
    os.makedirs(out_dir, exist_ok=True)
    data = project(scene, anchors)
    json.dump(data, open(os.path.join(out_dir, 'anchors.json'), 'w'), separators=(',', ':'))
    scene.render.image_settings.file_format = 'PNG'
    if mode.startswith('still:'):
        for f in map(int, mode[6:].split(',')):
            scene.frame_set(f)
            scene.render.filepath = os.path.join(out_dir, f'still_{f:04d}.png')
            bpy.ops.render.render(write_still=True)
        print('PAKSI_DONE', out_dir)
        return
    scene.render.filepath = os.path.join(out_dir, 'frame_')
    bpy.ops.render.render(animation=True)
    if mode.startswith('shot:'):
        dest = os.path.join(PUBLIC, mode[5:])
        os.makedirs(dest, exist_ok=True)
        encode(out_dir, os.path.join(dest, 'shot.mp4'))
        json.dump(data, open(os.path.join(dest, 'anchors.json'), 'w'), separators=(',', ':'))
        out_dir = dest
    print('PAKSI_DONE', out_dir)
