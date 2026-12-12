"""Satellite texture for PAKSI globes, stitched and resampled to an equirectangular lon/lat box so it drapes onto a radar
globe patch. Graded to the PAKSI mono look (warm duotone). Records its ground resolution in studio/public/radar/tex_meta.json
for the engine's map-HD check (Story.map 'hd' in films/radar/Radar.tsx).

sources:
  esri (default since 1 Nov 2026, user: "the map must be much clearer, HD"): Esri World Imagery, 2.4 m per pixel at z16 near
       the equator, 1.2 m at z17. credit: "Esri, Maxar, Earthstar Geographics"
  s2   EOX Sentinel-2 cloudless 2016 (CC BY 4.0), 10 m nominal, reads like 20 m: fine for wide views, mushy under a close dive.
       credit: "Sentinel-2 cloudless 2016 by EOX IT Services GmbH (CC BY 4.0), contains modified Copernicus Sentinel data 2016"
  night NASA GIBS VIIRS Black Marble (2016 composite), ~500 m, GoogleMapsCompatible_Level8 so never past z8. Not a picture of the
       ground: a LIGHTS map (grey luminance of the city lights, dark land = black) for the engine's night look
       (Story.night, films/radar/globe.tsx adds it as warm glow on a darkened map). No duotone grade, no tone matching, no sea
       darkening, no tex_meta.json entry (lights are not sharpness-checked). credit: "NASA Earth Observatory / NASA GIBS
       (VIIRS Black Marble)"

usage:
  python -I tools/sat_tex.py <z> <lon0> <lat0> <lon1> <lat1> <width|0> <out.jpg> [esri|s2|night]
width 0 = native (one texture pixel per source pixel). Over MAX_W the box is too big for one texture: tighten it.
build(..., match=(ref.jpg, ref_box)) tone-matches to a coarser, already graded texture whose box contains this one (nested
dives, tools/state_tex.py) instead of autocontrasting on its own.
"""
import importlib.util, math, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageOps

GEO = os.path.join(os.path.dirname(__file__), '..', 'research', 'geo')
# name: (tile URL, cache folder under research/geo, finest real ground resolution in m)
SOURCES = {
    'esri': ('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', 'esri', 0),
    # nominal 10 m, but the 2016 mosaic reads like 20 m: KB Sentral's z14 chip at a 26 km hold (7 m screen pixel) looked soft
    's2': ('https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg', 's2c2016', 20),
    # layer is a PNG tile pyramid with 2012 and 2016 annual composites; 2016 is the default
    'night': ('https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png', 'gibs_night', 500),
}
SRC_MAX_Z = {'night': 8}  # coarsest pyramids stop here: a finer z would ask for tiles that do not exist
NIGHT_BLACK, NIGHT_GAMMA = 0.06, 0.75  # lights map levels: this much of the 0..1 luminance is black (the land's dim VIIRS floor is 10 to 14 of 255), then lifted by gamma so small towns glow
NIGHT_CREDIT = 'NASA Earth Observatory / NASA GIBS (VIIRS Black Marble)'
MAX_W = 8192  # a bigger texture costs GPU memory in every render tab and gains nothing on a 1080 px frame
GRADE = dict(black='#0A0908', white='#F1E9D8', mid='#7D7568')  # the PAKSI duotone
STATS_W, SEA_L = 1024, 12  # width the tones are compared at; a graded pixel under luminance SEA_L is darkened sea


def tile(src, z, x, y):
    url, cache, _ = SOURCES[src]
    p = os.path.join(GEO, cache, f'{z}_{x}_{y}.{"png" if src == "night" else "jpg"}')
    if not os.path.exists(p):
        os.makedirs(os.path.dirname(p), exist_ok=True)
        for attempt in range(4):
            try:
                req = urllib.request.Request(url.format(z=z, x=x, y=y), headers={'User-Agent': 'PAKSI/1.0 (news shorts)'})
                data = urllib.request.urlopen(req, timeout=30).read()
                open(p, 'wb').write(data)
                break
            except Exception as e:  # network hiccup: retry, then fail loudly
                if attempt == 3:
                    raise RuntimeError(f'tile {src} {z}/{x}/{y} failed: {e}')
                time.sleep(1.5)
    return Image.open(p).convert('RGB')


def merc(lon, lat, z):
    n = 2 ** z
    return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n


def match_tone(grey, sea, match, box):
    """Histogram-match a raw grey to the graded coarser texture over the same ground. The camera zooms through nested
    textures, and autocontrast stretches each box differently (mean luminance 67, 55, 40, 53, 79 down one Kinabalu dive),
    which flickers; matching to the parent keeps every level on the parent's tones. Sea is left out of the statistics."""
    ref_path, rb = match
    lon0, lat0, lon1, lat1 = box
    if not (rb[0] <= lon0 and rb[1] <= lat0 and lon1 <= rb[2] and lat1 <= rb[3]):
        sys.exit(f'match box {list(rb)} does not contain {list(box)}')
    ref = Image.open(ref_path).convert('L')
    sw = min(grey.width, STATS_W)
    size = (sw, round(sw * (lat1 - lat0) / (lon1 - lon0)))
    # equirectangular: pixels are linear in lon and lat, so the box is a plain crop of the parent
    kx, ky = ref.width / (rb[2] - rb[0]), ref.height / (rb[3] - rb[1])
    lum = np.asarray(ref.resize(size, Image.LANCZOS, box=((lon0 - rb[0]) * kx, (rb[3] - lat1) * ky, (lon1 - rb[0]) * kx, (rb[3] - lat0) * ky)), np.float32)
    # undo the colorize: graded luminance back to the grey that made it (colorize is monotonic)
    ramp = np.asarray(ImageOps.colorize(Image.fromarray(np.arange(256, dtype=np.uint8)[None]), **GRADE).convert('L'))[0]
    ref_g = np.interp(lum, ramp, np.arange(256))
    own = np.asarray(grey.resize(size, Image.LANCZOS))
    keep = (lum >= SEA_L) & (np.asarray(sea.resize(size, Image.BILINEAR)) == 0)
    if keep.sum() < 500:  # (almost) all sea: nothing to match against
        return ImageOps.autocontrast(grey, cutoff=1)
    own_cdf = np.cumsum(np.bincount(own[keep], minlength=256)) / keep.sum()
    ref_cdf = np.cumsum(np.bincount(np.rint(ref_g[keep]).astype(int), minlength=256)) / keep.sum()
    lut = np.rint(np.interp(own_cdf, ref_cdf, np.arange(256))).astype(np.uint8)
    own = lut[own]
    # Esri's tones also differ by area between zooms (z10 vs z12 imagery), which one global curve cannot fix: a smooth gain
    # field, one cell per 1/32 of the box, pulls each cell's mean onto the parent's while the detail stays the texture's.
    cells = (32, max(1, round(32 * size[1] / size[0])))
    part = lambda a: np.asarray(Image.fromarray((a * keep).astype(np.float32)).resize(cells, Image.BOX))
    seen, have, want = part(np.ones_like(own)), part(own.astype(np.float32)), part(ref_g)
    gain = np.where((seen > 0.05) & (have > 1), want / np.maximum(have, 1), 1).clip(0.5, 2).astype(np.float32)
    gain = np.asarray(Image.fromarray(gain).resize(grey.size, Image.BICUBIC))
    return Image.fromarray(np.clip(np.asarray(grey.point(lut.tolist()), np.float32) * gain, 0, 255).astype(np.uint8))


def lights_map(eq):
    """VIIRS Black Marble RGB (equirectangular, uint8) -> grey luminance of the lights, for the engine's night look. Only red and
    green count: the blue channel carries the dark-sky floor (~15/255 everywhere, sea included), which would glow the whole map."""
    a = np.asarray(eq, np.float32) / 255
    lum = 0.4 * a[..., 0] + 0.6 * a[..., 1]
    v = np.clip((lum - NIGHT_BLACK) / (1 - NIGHT_BLACK), 0, 1) ** NIGHT_GAMMA
    return Image.fromarray(np.rint(v * 255).astype(np.uint8))


def build(z, lon0, lat0, lon1, lat1, width, out, src='esri', match=None):
    z = min(z, SRC_MAX_Z.get(src, z))
    spec = importlib.util.spec_from_file_location('radar_tex', os.path.join(os.path.dirname(__file__), 'radar_tex.py'))
    rt = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(rt)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    mid = (lat0 + lat1) / 2
    src_m = max(rt.mpp(z, mid), SOURCES[src][2])
    width = width or round((lon1 - lon0) * 111320 * math.cos(math.radians(mid)) / src_m)
    if width > MAX_W:
        sys.exit(f'{width} px wide at {src_m:.1f} m per pixel: over {MAX_W}; tighten the box (an HD close patch is 5 to 15 km)')
    x0, y0 = merc(lon0, lat1, z)
    x1, y1 = merc(lon1, lat0, z)
    tx0, ty0, tx1, ty1 = int(x0), int(y0), int(x1), int(y1)
    jobs = [(tx, ty) for tx in range(tx0, tx1 + 1) for ty in range(ty0, ty1 + 1)]
    with ThreadPoolExecutor(8) as pool:
        tiles = list(pool.map(lambda j: tile(src, z, *j), jobs))
    mosaic = Image.new('RGB', ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
    for (tx, ty), im in zip(jobs, tiles):
        mosaic.paste(im, ((tx - tx0) * 256, (ty - ty0) * 256))
    # Mercator pixels are square on the ground, so scale both axes by k with one filtered resize (LANCZOS, so a width under
    # native does not alias); x is then exact, since Mercator x is linear in lon. The lights map is only ever upscaled (a 500 m
    # source on a close box): bicubic, since LANCZOS rings round a bright city.
    k = width / ((x1 - x0) * 256)
    scaled = mosaic.resize((width, round(mosaic.height * k)), Image.BICUBIC if src == 'night' else Image.LANCZOS, box=((x0 - tx0) * 256, 0, (x1 - tx0) * 256, mosaic.height))
    # Mercator y is not linear in lat: map each output row to its source row, bilinear, in strips to bound memory.
    a = np.asarray(scaled)
    height = round(width * (lat1 - lat0) / (lon1 - lon0))
    lats = lat1 - (np.arange(height) + 0.5) / height * (lat1 - lat0)
    py = ((1 - np.arcsinh(np.tan(np.radians(lats))) / math.pi) / 2 * 2 ** z - ty0) * 256 * k - 0.5
    yi = np.clip(np.floor(py).astype(int), 0, a.shape[0] - 2)
    ay = np.clip(py - yi, 0, 1).astype(np.float32)[:, None, None]
    eq = np.empty((height, width, 3), np.uint8)
    for s in range(0, height, 512):
        e = slice(s, s + 512)
        eq[e] = np.rint(a[yi[e]] * (1 - ay[e]) + a[yi[e] + 1] * ay[e]).astype(np.uint8)
    if src == 'night':  # a lights map, not a picture: no grade, no tone match, no sea darkening, no tex_meta.json entry
        lights = lights_map(eq)
        lights.save(out, quality=95)
        print(out, lights.size, f'{len(jobs)} tiles, lights, {src_m:.0f} m per pixel, credit: {NIGHT_CREDIT}')
        return lights.size
    # Turbid sea grades bright: darken everything at or below sea level (terrarium elevation, via radar_tex).
    elev, _ = rt.elevation(min(z, 11), lon0, lat0, lon1, lat1, width // 2)
    sea = Image.fromarray(((elev <= 0.5) * 255).astype(np.uint8))
    grey = ImageOps.grayscale(Image.fromarray(eq))
    grey = match_tone(grey, sea, match, (lon0, lat0, lon1, lat1)) if match else ImageOps.autocontrast(grey, cutoff=1)
    graded = ImageOps.colorize(grey, **GRADE)
    sea = sea.resize(graded.size, Image.BILINEAR)
    graded = Image.composite(Image.new('RGB', graded.size, GRADE['black']), graded, sea.point(lambda v: int(v * 0.9)))
    graded.save(out, quality=90)
    rt.write_meta(out, src_m, f'{src} z{z}', width)
    print(out, graded.size, f'{len(jobs)} tiles, {src_m:.2f} m per pixel')


if __name__ == '__main__':
    a = sys.argv[1:]
    build(int(a[0]), *map(float, a[1:5]), int(a[5]), a[6], *a[7:8])
