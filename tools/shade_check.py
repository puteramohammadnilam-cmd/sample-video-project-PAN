"""Self-check for state_tex.shade_png: flat ground is exactly 1.0 (v 128, so the tone match between dive levels holds), a slope
facing the sun is brighter, one facing away darker. usage: /usr/bin/python3 tools/shade_check.py"""
import importlib.util, math, os, tempfile
import numpy as np
from PIL import Image

spec = importlib.util.spec_from_file_location('state_tex', os.path.join(os.path.dirname(__file__), 'state_tex.py'))
st = importlib.util.module_from_spec(spec)
spec.loader.exec_module(st)

BOX, MAX_M, N = [116.0, 6.0, 116.1, 6.1], 4000, 256  # ~11 km square, 43 m texels
st.PUBLIC = tempfile.mkdtemp()
lon = np.linspace(0, 1, N)[None, :].repeat(N, 0) * st.box_width_m(BOX)  # metres east of the west edge
az = math.radians(st.SUN_AZ)


def shade_of(h):
    Image.fromarray(st.pack_height(h, MAX_M)).save(os.path.join(st.PUBLIC, 'h.png'))
    st.shade_png('h.png', BOX, MAX_M, 's.png')
    return np.asarray(Image.open(os.path.join(st.PUBLIC, 's.png')))[N // 4:-N // 4, N // 4:-N // 4]  # clear of the edges


flat = shade_of(np.full((N, N), 500.0))
assert (flat == 128).all(), f'flat ground must be v 128, got {flat.min()}..{flat.max()}'
rise = 0.3 * lon  # 30 % slope rising to the east: faces west
toward, away = (shade_of(rise[:, ::-1]), shade_of(rise)) if math.sin(az) > 0 else (shade_of(rise), shade_of(rise[:, ::-1]))
assert toward.min() > 128 > away.max(), f'sun-facing {toward.min()}, away {away.max()}'
print(f'ok: flat 128, sun-facing {toward.mean():.0f}, away {away.mean():.0f}')
