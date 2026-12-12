"""Self-check for state_tex.shade_png: flat ground is exactly 1.0 (v 128, so the tone match between dive levels holds), a slope
facing the sun is brighter, one facing away darker, a dome top brighter and a bowl bottom darker (ridge/valley term), and two
nested levels from shade_patches agree in the fine one's edge band. usage: /usr/bin/python3 tools/shade_check.py"""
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
north = lon.T[::-1]  # metres north of the south edge
dome = 800 * np.exp(-((lon - lon.mean()) ** 2 + (north - north.mean()) ** 2) / (2 * 1500 ** 2))
top, bottom = shade_of(500 + dome)[N // 4, N // 4], shade_of(1500 - dome)[N // 4, N // 4]  # crop centre: no slope, Lambert 1.0
assert top > 128 > bottom, f'dome top {top}, bowl bottom {bottom}'

# Nested levels: a fine box on the flank of a dome on a slope. Its edge band (where it fades over the coarse level) must match
# the coarse shade there; blurring the fine patch alone fakes a valley along its edges.
FINE = [116.04, 6.04, 116.065, 6.065]


def ground(box):
    e = (np.linspace(box[0], box[2], N, endpoint=False) + (box[2] - box[0]) / N / 2 - BOX[0]) * st.box_width_m(BOX) / (BOX[2] - BOX[0])
    n = (np.linspace(box[3], box[1], N, endpoint=False) - (box[3] - box[1]) / N / 2 - BOX[1]) * st.M_LAT
    e, n = np.meshgrid(e, n)
    return 1000 + 0.15 * e + 800 * np.exp(-((e - 5500) ** 2 + (n - 5500) ** 2) / (2 * 1500 ** 2))


for name, box in (('c', BOX), ('f', FINE)):
    Image.fromarray(st.pack_height(ground(box), MAX_M)).save(os.path.join(st.PUBLIC, f'{name}_h.png'))
st.shade_patches([{'height': 'c_h.png', 'box': BOX}, {'height': 'f_h.png', 'box': FINE}], MAX_M)
coarse = st.resample(np.asarray(Image.open(os.path.join(st.PUBLIC, 'c_s.png')), dtype=float), BOX, FINE, (N, N))
u = (np.arange(N) + 0.5) / N
edge = np.minimum(np.minimum(u, 1 - u)[None, :], np.minimum(u, 1 - u)[:, None])  # uv distance to the nearest edge
t = np.clip(edge / 0.06, 0, 1)  # globe.tsx FEATHER 0.06: the fine level fades in with smoothstep(0, feather, edge)
alpha, band = t * t * (3 - 2 * t), edge < 0.06
read = lambda f: np.asarray(Image.open(os.path.join(st.PUBLIC, f)), dtype=float)
seen = lambda f: (alpha * np.abs(read(f) - coarse))[band].mean()  # what the blend shows of the fine level's departure
nested = seen('f_s.png')
st.shade_png('f_h.png', FINE, MAX_M, 'alone_s.png')
alone = seen('alone_s.png')
assert nested <= 0.5 and alone > 5, f'seam in the edge band: nested {nested:.2f}, alone {alone:.2f}'
# GLO-30 sampling, PixelIsPoint (row 0 = the tile's north edge, column 0 its west edge): tiles holding their row or their column
# index read back as (7 - lat) * 3600 and (lon - 116) * 3600 to 0.01 px, so a half-pixel slip either way fails
real = st.glo30_tile
LON, LAT = st.rt.grid(116.2, 6.3, 116.4, 6.5, 40)
try:
    for plane, want in ((np.add.outer(np.arange(3600.0), np.zeros(3600)), (7 - LAT) * 3600), (np.add.outer(np.zeros(3600), np.arange(3600.0)), (LON - 116) * 3600)):
        st.glo30_tile = lambda la, lo: plane if (la, lo) == (6, 116) else None
        assert np.abs(st.glo30((116.2, 6.3, 116.4, 6.5), 40) - want).max() < 0.01
    assert st.glo30((117.2, 6.3, 117.4, 6.5), 8).max() == 0  # no tile: sea
    # across the lat 6 tile edge: N06 rows 0-3599 then N05 rows 3600-7199 read back as one grid
    rows = {6: np.add.outer(np.arange(3600.0), np.zeros(3600)), 5: np.add.outer(np.arange(3600.0, 7200), np.zeros(3600))}
    st.glo30_tile = lambda la, lo: rows.get(la) if lo == 116 else None
    LON, LAT = st.rt.grid(116.2, 5.9, 116.4, 6.1, 40)
    assert np.abs(st.glo30((116.2, 5.9, 116.4, 6.1), 40) - (7 - LAT) * 3600).max() < 0.01
finally:
    st.glo30_tile = real

print(f'ok: flat 128, sun-facing {toward.mean():.0f}, away {away.mean():.0f}, dome top {top}, bowl bottom {bottom}, '
      f'seam {nested:.2f} (one patch alone {alone:.2f})')
