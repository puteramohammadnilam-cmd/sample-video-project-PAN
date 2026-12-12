"""Whole-state satellite views and a dive pyramid for PAKSI RADAR globes (Malaysia's 16 states).

state: for each state, a sharp Esri texture + a state mask + the camera pose that frames the whole state on the 1080x1920
       frame (vertical FOV 30 deg, camera target 634 px from the top, see films/radar/globe.tsx). The state must fit a
       920x600 px window around the target. The texture box covers the whole frame: 650 s west/east, 760 s north,
       1100 s south (s = ground metres per screen pixel at the framing altitude), at half a screen pixel per texel.
       Registry: studio/src/films/radar/states.json, keyed by the seal label the stories use (Malacca -> "Melaka",
       Penang -> "Pulau Pinang"; the other 14 equal the geojson shapeName). Either spelling works on the command line.
       File slugs follow the shapeName (malacca.jpg, penang.jpg).
dive:  nested, progressively sharper textures from that state view down to a 2.4 m close-up at a target (Esri z16 native),
       so a camera zoom never meets a blurry altitude. Each level is 4x sharper than the one before and covers 1.25x the
       frame at the screen size where the previous level runs out (previous texel / 2.5 m per pixel).
       Output: studio/public/radar/<slug>/dive<i>.jpg + dive<i>_mask.png, studio/src/films/radar/<slug>/dive.json
       (patches coarse -> fine: [state patch, dive1, dive2, ...], ready for a Story's `patches`).
       Each level is tone-matched to the one before it (sat_tex match=), so the zoom does not flicker between boxes.
       Relief (true 3D ground): every patch, the state level included, also gets a height map and a coarse ground grid.
       reliefKm = max_m / 1000, true scale: max_m is the highest ground in the state's texture box (z9 scan, refined at
       z12 round the peak), rounded up to the next 100 m.
       height PNG (same box as its texture, studio/public/radar/states/<state>_h.png and <slug>/dive<i>_h.png): width
       min(2048, texture width), equirectangular, terrarium z = min(12, level z), Gaussian sigma 0.8 px on the float
       heights, then 16 bits packed into RGB: v = round(clip(h, 0, max_m) / max_m * 65535), R = v >> 8, G = v & 255,
       B = 0 (sea and anything <= 0 is 0). Decode: (R * 256 + G) / 65535 * max_m metres.
       ground grid (dive.json `ground`, one per patch, same order): {"box", "w": 96, "h", "m"}, h = max(2, round(96 *
       dlat / dlon)), m = row-major metres (ints, <= 0 stored as 0), rows north -> south, columns west -> east, sampled
       at pixel centres from the same elevation as that level's height PNG (raw, before the smoothing).
       dive.json = {state, target, reliefKm, patches: [{tex, box, maskA, height, shade}], ground: [...]}.
       --night (night look, Story.night): also one LIGHTS texture per patch, NASA VIIRS Black Marble (sat_tex source `night`,
       z8 at best, ~500 m: smooth glow, not detail) over the same box: width min(1024, texture width), grey luminance of the
       lights, dark land black. Files: studio/public/radar/<slug>/dive<i>_lights.jpg and states/<state>_lights.jpg; each patch in
       dive.json gains "lights": "<that path>". Without --night dive.json is exactly as before.
       credit (when a night story shows lights): "NASA Earth Observatory / NASA GIBS (VIIRS Black Marble)".
       shade (Globe/Story `shade`): one hillshade PNG per height map (<name>_s.png next to <name>_h.png), each patch in
       dive.json gains "shade": "<that path>". Grey 8-bit, k = v / 128: flat ground (and sea) is exactly 1.0, so the
       tone match between levels holds; slopes facing the sun (SUN_AZ, SUN_ALT) go up to ~2, slopes away down to 0. Slopes
       come from the decoded heights, Gaussian-smoothed at SHADE_SMOOTH_M ground metres (the DEM is ~38 m: finer levels only
       interpolate it, unsmoothed they facet). A separate PNG, not a shader slope: the 16-bit height PNG is packed in two
       bytes, and GPU mipmaps round each byte, so its far mips are garbage; an 8-bit shade map mips cleanly.
       Ridge/valley term (Fable review, 13 Dec 2026): per RIDGE_M scale s, k *= 1 + RIDGE_K tanh((h - mean_s) / RIDGE_DH),
       mean_s the Gaussian local mean at sigma s: ridges lift, valleys sink, whatever the sun. mean_s is blurred once, on
       the coarsest level whose texel is <= s/2, and resampled into the finer ones, so nested levels agree at their hand-
       over and no patch edge fakes a valley; a level too coarse to resolve s skips it. Flat ground stays exactly 1.0.

usage (from the project root, no -I: numpy/PIL live in the user site):
  /usr/bin/python3 tools/state_tex.py state <shapeName|all>
  /usr/bin/python3 tools/state_tex.py dive <shapeName> <lat> <lon> <slug> [--night] [--srtm]
       Dive levels with texels under GLO_FROM_M take heights and ground from Copernicus GLO-30 (DEFAULT since 13 Dec 2026,
       user-approved; 1 x 1 deg tiles, 25-50 MB each, fetched once into research/geo/glo30) instead of terrarium: SRTM's voids
       on steep peaks are filled flat (Kinabalu's Low's Gully, ~1 km deep, came out a smooth slope; GLO-30 draws it). The state
       level and wide dive levels keep terrarium. --srtm: all terrarium, as dives built before 13 Dec 2026.
       credit: "Copernicus DEM GLO-30, (c) DLR e.V. 2010-2014 and (c) Airbus 2014-2018, provided under COPERNICUS by the
       European Union and ESA"
  /usr/bin/python3 tools/state_tex.py shade <slug>      (add shade maps to an existing dive.json; its PNGs must be local)
Textures also land in studio/public/radar/tex_meta.json (sat_tex does that) for the engine's map-HD check.
"""
import importlib.util, json, math, os, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, PngImagePlugin

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
GEOJSON = os.path.join(ROOT, 'research', 'geo', 'mys_adm1_full.geojson')
PUBLIC = os.path.join(ROOT, 'studio', 'public', 'radar')
FILMS = os.path.join(ROOT, 'studio', 'src', 'films', 'radar')
REGISTRY = os.path.join(FILMS, 'states.json')

FOV_DEG, FRAME_H = 30, 1920
FIT_W, FIT_H = 920, 600                    # px window the state must fit, centred on the camera target
EAST_WEST, NORTH, SOUTH = 650, 760, 1100   # texture box, in screen px (x s) around the target
TAKEOVER_K = 2.5                           # a level takes over at the screen size where the previous texel is 2.5 px wide
MARGIN = 1.25                              # dive boxes cover 1.25x the frame at the take-over screen size
STOP_M = 2.38 * 1.6                        # no extra x4 level once the texel is within 1.6x of Esri z16 native
MAX_Z, MAX_W, NATIVE_Z = 17, 8192, 16
M_LON, M_LAT = 111320, 110574              # metres per degree (lon x cos lat)
ELEV_MAX_Z, HEIGHT_MAX_W = 12, 2048        # terrarium is SRTM 30 m: nothing new past z12; height PNGs at most 2048 px wide
SCAN_Z, PEAK_WINDOW = 9, 0.2               # max_m: scan the box at z9, then re-read z12 within +-0.2 deg of the highest tile
SMOOTH_SIGMA, GROUND_W = 0.8, 96           # height smoothing (px, float heights) and ground grid columns
GLO30 = 'https://copernicus-dem-30m.s3.amazonaws.com/{n}/{n}.tif'  # Copernicus GLO-30 DSM on AWS open data, 1 x 1 deg COG tiles
GLO_FROM_M = 20                            # dive levels with texels under this many metres read GLO-30 (unless --srtm)
SUN_AZ, SUN_ALT = 60, 50                   # hillshade light: ENE, as the sun baked into the Esri photos (measured 13 Dec 2026 on
                                           # Sabah, Perak, Pahang, Sarawak dives: best fit 30-90 deg; the map convention NW fought it)
SHADE_SMOOTH_M = 30                        # hillshade slope smoothing, Gaussian sigma in ground metres
RIDGE_M, RIDGE_K, RIDGE_DH = (400, 2000), 0.25, 60  # ridge/valley term: local-mean scales (m), strength, height step (m)
EQ_M = 156543.03                           # metres per z0 pixel at the equator

STATES = ['Selangor', 'Johor', 'Kuala Lumpur', 'Malacca', 'Negeri Sembilan', 'Sabah', 'Sarawak', 'Kelantan', 'Putrajaya',
          'Terengganu', 'Pahang', 'Kedah', 'Perlis', 'Perak', 'Penang', 'Labuan']


# registry key = the seal label the stories use (emblems.json); only two differ from the geojson shapeName
LABEL = {'Malacca': 'Melaka', 'Penang': 'Pulau Pinang'}
SHAPE = {v: k for k, v in LABEL.items()}


def shape_name(name):
    """geojson shapeName for either spelling (shapeName or seal label)."""
    return SHAPE.get(name, name)


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(os.path.dirname(__file__), name + '.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


sat, rt = load('sat_tex'), load('radar_tex')


def slugify(name):
    return name.lower().replace(' ', '_')


def altitude_km(s):
    """Camera altitude whose screen pixel covers s ground metres (inverse of globe.tsx screenMetres)."""
    return s * FRAME_H / (2 * math.tan(math.radians(FOV_DEG / 2))) / 1000


def bbox(name):
    for f in json.load(open(GEOJSON))['features']:
        if f['properties'].get('shapeName') != name:
            continue
        g = f['geometry']
        polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        pts = [pt for poly in polys for ring in poly for pt in ring]
        lons, lats = [p[0] for p in pts], [p[1] for p in pts]
        return min(lons), min(lats), max(lons), max(lats)
    sys.exit(f'{name!r} not in {GEOJSON}; states: {", ".join(STATES)}')


def frame_box(lat, lon, s):
    """Lon/lat box covering the whole frame around a camera target when a screen pixel is s ground metres."""
    dlon = EAST_WEST * s / (M_LON * math.cos(math.radians(lat)))
    return [round(lon - dlon, 4), round(lat - SOUTH * s / M_LAT, 4), round(lon + dlon, 4), round(lat + NORTH * s / M_LAT, 4)]


def box_width_m(box):
    return (box[2] - box[0]) * M_LON * math.cos(math.radians((box[1] + box[3]) / 2))


def zoom_for(r, lat):
    """Coarsest Esri zoom whose source pixel is at least as sharp as the texel r (so the resize only ever downsamples)."""
    return min(MAX_Z, math.ceil(math.log2(EQ_M * math.cos(math.radians(lat)) / r)))


def prefetch(ze, box, workers=8):
    """Fetch (and cache) in parallel the terrarium tiles at zoom ze that cover a lon/lat box: radar_tex fetches them one by
    one, ~1.5 s each, which is minutes per state."""
    x0, y0 = rt.merc(box[0], box[3], ze)
    x1, y1 = rt.merc(box[2], box[1], ze)
    jobs = [(ze, tx % 2 ** ze, ty) for tx in range(int(x0 // 256), int(x1 // 256) + 1) for ty in range(int(y0 // 256), int(y1 // 256) + 1)]
    with ThreadPoolExecutor(workers) as pool:
        list(pool.map(lambda j: rt.tile(*j), jobs))


def texture(z, box, width, out, match=None):
    """sat_tex.build, after prefetching the terrarium tiles its sea darkening reads.
    match = (parent texture, parent box) tone-matches a dive level to its parent."""
    prefetch(min(z, 11), box)
    sat.build(z, *box, width, out, match=match)


def lights(box, tex_w, out):
    """VIIRS Black Marble lights texture of a patch's box (sat_tex source `night`): width min(1024, the patch texture's), since the
    source is ~500 m. Returns the file's size in px."""
    return sat.build(8, *box, min(1024, tex_w), out, src='night')


def tile_lonlat(z, x, y, px, py):
    """lon, lat of pixel (px, py) inside terrarium tile (x, y) at zoom z."""
    n = 2 ** z * 256
    gx, gy = x * 256 + px, y * 256 + py
    return gx / n * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * gy / n))))


def peak_m(box):
    """Highest terrarium pixel in a box, in metres (as the z12 maps will see it): scan at z9, then re-read z12 round the winner,
    since the coarse tiles are averaged and read some 100 m low at a summit."""
    prefetch(SCAN_Z, box)
    x0, y0 = rt.merc(box[0], box[3], SCAN_Z)
    x1, y1 = rt.merc(box[2], box[1], SCAN_Z)
    best = (-1e9, 0, 0, 0, 0)
    for tx in range(int(x0 // 256), int(x1 // 256) + 1):
        for ty in range(int(y0 // 256), int(y1 // 256) + 1):
            t = rt.tile(SCAN_Z, tx % 2 ** SCAN_Z, ty)
            py, px = np.unravel_index(np.argmax(t), t.shape)
            if t[py, px] > best[0]:
                best = (float(t[py, px]), tx, ty, int(px), int(py))
    lon, lat = tile_lonlat(SCAN_Z, *best[1:])
    win = [lon - PEAK_WINDOW, lat - PEAK_WINDOW, lon + PEAK_WINDOW, lat + PEAK_WINDOW]
    prefetch(ELEV_MAX_Z, win)
    x0, y0 = rt.merc(win[0], win[3], ELEV_MAX_Z)
    x1, y1 = rt.merc(win[2], win[1], ELEV_MAX_Z)
    fine = max(float(rt.tile(ELEV_MAX_Z, tx, ty).max()) for tx in range(int(x0 // 256), int(x1 // 256) + 1) for ty in range(int(y0 // 256), int(y1 // 256) + 1))
    return max(best[0], fine), lon, lat


def smooth(a, sigma):
    """Separable Gaussian blur of a float array (edges repeated)."""
    r = math.ceil(3 * sigma)
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2)
    k /= k.sum()
    for axis in (0, 1):
        p = np.pad(a, [(r, r) if i == axis else (0, 0) for i in range(2)], mode='edge')
        n = a.shape[axis]
        a = sum(w * (p[i:i + n] if axis == 0 else p[:, i:i + n]) for i, w in enumerate(k))
    return a


def pack_height(h, max_m):
    """Metres -> 16-bit height packed into RGB (R high byte, G low byte, B 0); sea and anything <= 0 is 0."""
    v = np.rint(np.clip(h, 0, max_m) / max_m * 65535).astype(np.uint16)
    return np.dstack([v >> 8, v & 255, np.zeros_like(v)]).astype(np.uint8)


def glo30_tile(la, lo):
    """Copernicus GLO-30 tile whose south-west corner is (la, lo), metres (float32); None where there is none (open sea)."""
    n = f'Copernicus_DSM_COG_10_{"N" if la >= 0 else "S"}{abs(la):02d}_00_{"E" if lo >= 0 else "W"}{abs(lo):03d}_00_DEM'
    p = os.path.join(sat.GEO, 'glo30', n + '.tif')
    if not os.path.exists(p):
        try:
            data = urllib.request.urlopen(GLO30.format(n=n), timeout=300).read()
        except urllib.error.HTTPError as e:
            if e.code in (403, 404):  # no tile: all sea
                return None
            raise
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p + '.part', 'wb').write(data)
        os.replace(p + '.part', p)
    return np.asarray(Image.open(p), np.float32)


def glo30(box, width):
    """GLO-30 heights (m) on radar_tex.grid(box, width), the grid rt.elevation samples, bilinear over a mosaic of the tiles it
    covers. Tiles are PixelIsPoint: row 0 is the tile's north edge, column 0 its west edge. Sea and missing tiles are 0."""
    LON, LAT = rt.grid(*box, width)
    la0, la1, lo0, lo1 = (math.floor(v) for v in (LAT.min(), LAT.max(), LON.min(), LON.max()))
    tiles = [[glo30_tile(la, lo) for lo in range(lo0, lo1 + 1)] for la in range(la1, la0 - 1, -1)]
    shapes = {t.shape for row in tiles for t in row if t is not None}
    if not shapes:
        return np.zeros_like(LON, dtype=np.float32)
    if len(shapes) > 1:  # GLO-30 tiles narrow past 50 deg latitude: a box across that line needs per-row widths
        sys.exit(f'glo30: box {box} spans tiles of sizes {shapes}')
    rows, cols = shapes.pop()
    dem = np.block([[t if t is not None else np.zeros((rows, cols), np.float32) for t in row] for row in tiles])
    fx = np.clip((LON - lo0) * cols, 0, dem.shape[1] - 1.001)
    fy = np.clip((la1 + 1 - LAT) * rows, 0, dem.shape[0] - 1.001)
    x0, y0 = fx.astype(int), fy.astype(int)
    ax, ay = fx - x0, fy - y0
    H = (dem[y0, x0] * (1 - ax) + dem[y0, x0 + 1] * ax) * (1 - ay) + (dem[y0 + 1, x0] * (1 - ax) + dem[y0 + 1, x0 + 1] * ax) * ay
    return np.clip(H, 0, None)


def height_png(z, box, tex_w, max_m, out, dem='terrarium'):
    """Height map of a texture's box (see the module docstring); returns its (width, height) in px. dem 'glo30': Copernicus."""
    ze, w = min(ELEV_MAX_Z, z), min(HEIGHT_MAX_W, tex_w)
    if dem == 'glo30':
        h = glo30(box, w)
    else:
        prefetch(ze, box, 16)
        h, _ = rt.elevation(ze, *box, w)
    if h.max() > max_m:
        print(f'warning: {os.path.basename(out)} peaks at {h.max():.0f} m, over max_m {max_m} (clipped)')
    meta = PngImagePlugin.PngInfo()
    meta.add_text('max_m', str(max_m))
    Image.fromarray(pack_height(smooth(h, SMOOTH_SIGMA), max_m)).save(out, pnginfo=meta, compress_level=9)
    return h.shape[1], h.shape[0]


def decode_height(h_rel, max_m):
    """Metres from a packed height PNG (relative to PUBLIC). A state level's PNG is shared and rebuilt per max_m (state_height):
    decoding it at another dive's max_m would put the shared ridge means on the wrong scale, so that fails."""
    img = Image.open(os.path.join(PUBLIC, h_rel))
    if img.text.get('max_m', str(max_m)) != str(max_m):
        sys.exit(f"{h_rel}: built for max_m {img.text['max_m']}, this dive uses {max_m}; rebuild the dive")
    a = np.asarray(img.convert('RGB'), dtype=np.float64)
    return (a[..., 0] * 256 + a[..., 1]) / 65535 * max_m


def texel_m(box, shape):
    """Ground metres per texel (east, north) of a box drawn at shape (rows, cols)."""
    return box_width_m(box) / shape[1], (box[3] - box[1]) * M_LAT / shape[0]


def resample(a, src, box, shape):
    """a (on lon/lat box src, north up) bilinear-resampled onto box at shape (rows, cols); box must lie inside src."""
    if not (src[0] <= box[0] and src[1] <= box[1] and box[2] <= src[2] and box[3] <= src[3]):
        sys.exit(f'resample: box {box} is not inside {src}')
    (rows, cols), (lo0, la0, lo1, la1) = a.shape, src
    crop = ((box[0] - lo0) / (lo1 - lo0) * cols, (la1 - box[3]) / (la1 - la0) * rows,
            (box[2] - lo0) / (lo1 - lo0) * cols, (la1 - box[1]) / (la1 - la0) * rows)
    img = Image.fromarray(a.astype(np.float32)).resize((shape[1], shape[0]), Image.BILINEAR, box=crop)
    return np.asarray(img, dtype=np.float64)


def shade_png(h_rel, box, max_m, out_rel, means=None):
    """Hillshade PNG of a height PNG (see the module docstring), both paths relative to PUBLIC. means: {scale: local mean on
    this grid} from shade_patches; None blurs this patch alone (fine for one patch, biased near its edges)."""
    h = decode_height(h_rel, max_m)
    dx, dy = texel_m(box, h.shape)
    if means is None:
        means = {s: smooth(h, s / min(dx, dy)) for s in RIDGE_M if max(dx, dy) <= s / 2}
    hs = smooth(h, max(1.0, SHADE_SMOOTH_M / min(dx, dy)))
    d_row, d_col = np.gradient(hs, dy, dx)
    gx, gy = d_col, -d_row  # east and north slopes (rows run north -> south)
    az, alt = math.radians(SUN_AZ), math.radians(SUN_ALT)
    sx, sy, sz = math.sin(az) * math.cos(alt), math.cos(az) * math.cos(alt), math.sin(alt)
    k = (sz - gx * sx - gy * sy) / np.sqrt(gx * gx + gy * gy + 1) / sz  # light on the surface normal, 1.0 on flat ground
    for mean in means.values():
        k *= 1 + RIDGE_K * np.tanh((hs - mean) / RIDGE_DH)
    Image.fromarray(np.rint(np.clip(k, 0, 255 / 128) * 128).astype(np.uint8)).save(os.path.join(PUBLIC, out_rel), compress_level=9)


def shade_patches(patches, max_m):
    """dive.json patches, each relief one plus its 'shade' map (<name>_h.png -> <name>_s.png). Patches run coarse to fine and
    nest; each ridge scale's local mean comes from the coarsest relief patch that resolves it (module docstring)."""
    relief = [p for p in patches if 'height' in p]
    bad = [p['height'] for p in relief if not p['height'].endswith('_h.png')]
    if bad:
        sys.exit(f'{bad}: height maps end in _h.png')
    shapes = [Image.open(os.path.join(PUBLIC, p['height'])).size[::-1] for p in relief]
    src = {}  # scale -> (index of the source patch, its box, local mean on its grid)
    for s in RIDGE_M:
        i = next((i for i, p in enumerate(relief) if max(texel_m(p['box'], shapes[i])) <= s / 2), None)
        if i is not None:
            h = decode_height(relief[i]['height'], max_m)
            src[s] = (i, relief[i]['box'], smooth(h, s / min(texel_m(relief[i]['box'], h.shape))))
    out = {}
    for j, p in enumerate(relief):
        means = {s: resample(m, b, p['box'], shapes[j]) for s, (i, b, m) in src.items() if j >= i}
        rel = p['height'][:-len('_h.png')] + '_s.png'
        shade_png(p['height'], p['box'], max_m, rel, means)
        out[id(p)] = {**p, 'shade': rel}
    return [out.get(id(p), p) for p in patches]


def shade_dive(slug):
    """Add shade maps to an existing dive.json (built before shade maps existed)."""
    path = os.path.join(FILMS, slug, 'dive.json')
    doc = json.load(open(path))
    max_m = round(doc['reliefKm'] * 1000)
    write_dive(path, {**doc, 'patches': shade_patches(doc['patches'], max_m)})
    print(path)


def ground_grid(z, box, dem='terrarium'):
    """Coarse ground grid of a box for physics and camera clearance: GROUND_W columns, metres, <= 0 stored as 0. It reads the
    same dem as the level's height map, so pins stand on the drawn ground."""
    gh = max(2, round(GROUND_W * (box[3] - box[1]) / (box[2] - box[0])))
    h = glo30(box, GROUND_W) if dem == 'glo30' else rt.elevation(min(ELEV_MAX_Z, z), *box, GROUND_W)[0]
    if h.shape != (gh, GROUND_W):
        sys.exit(f'ground grid {h.shape} for box {box}, expected {(gh, GROUND_W)}')
    return {'box': box, 'w': GROUND_W, 'h': gh, 'm': np.rint(np.clip(h, 0, None)).astype(int).ravel().tolist()}


def ground_at(g, lat, lon):
    """Metres of the grid cell holding a point (nearest pixel centre)."""
    lon0, lat0, lon1, lat1 = g['box']
    col = min(g['w'] - 1, max(0, int((lon - lon0) / (lon1 - lon0) * g['w'])))
    row = min(g['h'] - 1, max(0, int((lat1 - lat) / (lat1 - lat0) * g['h'])))
    return g['m'][row * g['w'] + col]


def write_dive(out, doc):
    """dive.json, 2-space indent, every ground grid's `m` on one line."""
    grids = [g['m'] for g in doc['ground']]
    text = json.dumps({**doc, 'ground': [{**g, 'm': f'@@{i}@@'} for i, g in enumerate(doc['ground'])]}, indent=2)
    for i, m in enumerate(grids):
        text = text.replace(f'"@@{i}@@"', json.dumps(m, separators=(',', ':')))
    with open(out, 'w') as f:
        f.write(text + '\n')


def read_registry():
    return json.load(open(REGISTRY)) if os.path.exists(REGISTRY) else {}


def write_registry(reg):
    os.makedirs(FILMS, exist_ok=True)
    with open(REGISTRY, 'w') as f:
        json.dump(dict(sorted(reg.items())), f, indent=2)
        f.write('\n')


def build_state(name):
    lon0, lat0, lon1, lat1 = bbox(name)
    lat, lon = (lat0 + lat1) / 2, (lon0 + lon1) / 2
    w_m = (lon1 - lon0) * M_LON * math.cos(math.radians(lat))
    h_m = (lat1 - lat0) * M_LAT
    s = max(w_m / FIT_W, h_m / FIT_H)
    view = {'lat': round(lat, 4), 'lon': round(lon, 4), 'alt': round(altitude_km(s), 1)}
    box = frame_box(lat, lon, s)
    r = s / 2
    width = round(box_width_m(box) / r)
    slug = slugify(name)
    tex, mask = f'states/{slug}.jpg', f'states/{slug}_mask.png'
    os.makedirs(os.path.join(PUBLIC, 'states'), exist_ok=True)
    texture(zoom_for(r, lat), box, width, os.path.join(PUBLIC, tex))
    rt.mask(GEOJSON, name, *box, width, os.path.join(PUBLIC, mask))
    entry = {'tex': tex, 'mask': mask, 'box': box, 'view': view, 'texelM': round(r, 1)}
    reg = {**read_registry(), LABEL.get(name, name): entry}
    write_registry(reg)
    print(f'{LABEL.get(name, name)}: alt {view["alt"]} km, texel {entry["texelM"]} m, {width} px, z{zoom_for(r, lat)}')
    return entry


def state_height(name, state, max_m):
    """Height PNG of the state level (states/<state>_h.png), reused while it was built for the same max_m."""
    rel = f'states/{slugify(name)}_h.png'
    out = os.path.join(PUBLIC, rel)
    z = zoom_for(state['texelM'], state['view']['lat'])
    tex_w = Image.open(os.path.join(PUBLIC, state['tex'])).size[0]
    if os.path.exists(out) and Image.open(out).text.get('max_m') == str(max_m):
        return rel, z, Image.open(out).size
    return rel, z, height_png(z, state['box'], tex_w, max_m, out)


def dive(name, lat, lon, slug, night=False, glo=True):
    name = shape_name(name)
    state = read_registry().get(LABEL.get(name, name)) or build_state(name)
    r_prev = state['texelM']
    texels = []
    r = r_prev / 4
    while r > STOP_M:
        texels.append((r, None))
        r /= 4
    texels.append((rt.mpp(NATIVE_Z, lat), NATIVE_Z))
    os.makedirs(os.path.join(PUBLIC, slug), exist_ok=True)
    peak, peak_lon, peak_lat = peak_m(state['box'])
    max_m = math.ceil(peak / 100) * 100
    print(f'highest ground in the {state["box"]} box: {peak:.0f} m at {peak_lat:.3f}, {peak_lon:.3f}; max_m {max_m}')
    h_rel, z_state, h_size = state_height(name, state, max_m)
    patches = [{'tex': state['tex'], 'box': state['box'], 'maskA': state['mask'], 'height': h_rel}]
    if night:
        patches[0]['lights'] = f'states/{slugify(name)}_lights.jpg'
        lights(state['box'], Image.open(os.path.join(PUBLIC, state['tex'])).size[0], os.path.join(PUBLIC, patches[0]['lights']))
    ground = [ground_grid(z_state, state['box'])]
    rows, prev = [], r_prev
    parent = (os.path.join(PUBLIC, state['tex']), state['box'])  # each level takes its tones from the one before
    for i, (r, z) in enumerate(texels, 1):
        s_t = prev / TAKEOVER_K
        box = frame_box(lat, lon, MARGIN * s_t)
        width = round(box_width_m(box) / r)
        if width > MAX_W:
            sys.exit(f'dive{i}: {width} px wide at {r:.2f} m per texel (box {box_width_m(box) / 1000:.1f} km): over {MAX_W}')
        z = z or zoom_for(r, lat)
        tex, mask, height = f'{slug}/dive{i}.jpg', f'{slug}/dive{i}_mask.png', f'{slug}/dive{i}_h.png'
        texture(z, box, width, os.path.join(PUBLIC, tex), match=parent)
        parent = (os.path.join(PUBLIC, tex), box)
        rt.mask(GEOJSON, name, *box, width, os.path.join(PUBLIC, mask))
        dem = 'glo30' if glo and r < GLO_FROM_M else 'terrarium'
        size = height_png(z, box, width, max_m, os.path.join(PUBLIC, height), dem)
        patches.append({'tex': tex, 'box': box, 'maskA': mask, 'height': height})
        if night:
            patches[-1]['lights'] = f'{slug}/dive{i}_lights.jpg'
            lights(box, width, os.path.join(PUBLIC, patches[-1]['lights']))
        ground.append(ground_grid(z, box, dem))
        rows.append((i, z, r, box_width_m(box) / 1000, width, size, ground_at(ground[-1], lat, lon), dem))
        prev = r
    out = os.path.join(FILMS, slug, 'dive.json')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    patches = shade_patches(patches, max_m)
    write_dive(out, {'state': LABEL.get(name, name), 'target': [lat, lon], 'reliefKm': round(max_m / 1000, 2), 'patches': patches, 'ground': ground})
    print(f'\n{out}\nlevel   z   texel m   box km     px   height px   ground at target m   dem')
    print(f'state   {z_state:>2}   {state["texelM"]:>7.1f}   {box_width_m(state["box"]) / 1000:>6.1f}  {round(box_width_m(state["box"]) / state["texelM"]):>5}   {h_size[0]}x{h_size[1]}   {ground_at(ground[0], lat, lon)}')
    for i, z, r, km, w, size, g, dem in rows:
        print(f'dive{i}   {z:>2}   {r:>7.2f}   {km:>6.1f}  {w:>5}   {size[0]}x{size[1]}   {g}   {dem}')


if __name__ == '__main__':
    cmd, a = (sys.argv[1], sys.argv[2:]) if len(sys.argv) > 1 else ('', [])
    if cmd == 'state' and len(a) == 1:
        for n in STATES if a[0] == 'all' else [shape_name(a[0])]:
            build_state(n)
    elif cmd == 'dive' and len([x for x in a if x not in ('--night', '--srtm')]) == 4:
        pos = [x for x in a if x not in ('--night', '--srtm')]
        dive(pos[0], float(pos[1]), float(pos[2]), pos[3], night='--night' in a, glo='--srtm' not in a)
    elif cmd == 'shade' and len(a) == 1:
        shade_dive(a[0])
    else:
        sys.exit(__doc__)
