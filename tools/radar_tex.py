"""Textures for PAKSI RADAR globes: greyscale shaded relief (AWS terrarium tiles, open data) and state masks.

Every output is an equirectangular image of its lon/lat box, so it drapes straight onto a three.js sphere patch.

usage:
  python -I tools/radar_tex.py relief <z> <lon0> <lat0> <lon1> <lat1> <width> <zfactor> <out.jpg>
  python -I tools/radar_tex.py height <z> <lon0> <lat0> <lon1> <lat1> <width> <max_m> <out.png>
  python -I tools/radar_tex.py mask <geojson> <name[,name]> <lon0> <lat0> <lon1> <lat1> <width> <out.png>
mask PNG: R = fill (anti-aliased), G = outline. The shader in films/radar tints the relief with it.
"""
import io, json, math, os, sys, time, urllib.request
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

TILES = os.path.join(os.path.dirname(__file__), '..', 'research', 'geo', 'terrarium')
URL = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
MERC_MAX = 85.0511
META = os.path.join(os.path.dirname(__file__), '..', 'studio', 'public', 'radar', 'tex_meta.json')
SRTM_M = 30  # terrarium over SE Asia is SRTM 1 arc-second: zooming past z12 adds pixels, not detail


def mpp(z, lat):
    """Ground metres per pixel of a 256 px Web Mercator tile at zoom z and latitude lat."""
    return 156543.03 * math.cos(math.radians(lat)) / 2 ** z


def write_meta(out, src_m, src, width):
    """Record a texture's real ground resolution for the engine's map-HD check (films/radar, Story.map 'hd')."""
    meta = json.load(open(META)) if os.path.exists(META) else {}
    key = os.path.relpath(os.path.abspath(out), os.path.dirname(os.path.abspath(META)))  # the Patch `tex` path
    meta[key if not key.startswith('..') else os.path.basename(out)] = {'srcM': round(src_m, 2), 'w': width, 'src': src}
    with open(META, 'w') as f:
        json.dump(dict(sorted(meta.items())), f, indent=1)
        f.write('\n')


def tile(z, x, y):
    path = os.path.join(TILES, f'{z}_{x}_{y}.png')
    if not os.path.exists(path):
        for attempt in range(4):
            try:
                data = urllib.request.urlopen(URL.format(z=z, x=x, y=y), timeout=30).read()
                break
            except OSError:
                if attempt == 3:
                    raise
                time.sleep(2 ** attempt)
        os.makedirs(TILES, exist_ok=True)
        open(path, 'wb').write(data)
    rgb = np.asarray(Image.open(path).convert('RGB'), dtype=np.float64)
    return rgb[..., 0] * 256 + rgb[..., 1] + rgb[..., 2] / 256 - 32768


def merc(lon, lat, z):
    """Global pixel coords at zoom z."""
    n = 2 ** z * 256
    la = np.radians(np.clip(lat, -MERC_MAX, MERC_MAX))
    return (lon + 180) / 360 * n, (1 - np.log(np.tan(la) + 1 / np.cos(la)) / math.pi) / 2 * n


def grid(lon0, lat0, lon1, lat1, width):
    height = round(width * (lat1 - lat0) / (lon1 - lon0))
    lons = lon0 + (np.arange(width) + 0.5) / width * (lon1 - lon0)
    lats = lat1 - (np.arange(height) + 0.5) / height * (lat1 - lat0)
    return np.meshgrid(lons, lats)


def elevation(z, lon0, lat0, lon1, lat1, width):
    LON, LAT = grid(lon0, lat0, lon1, lat1, width)
    X, Y = merc(LON, LAT, z)
    tx0, tx1 = int(X.min() // 256), int(X.max() // 256)
    ty0, ty1 = int(Y.min() // 256), int(Y.max() // 256)
    n = 2 ** z
    mosaic = np.concatenate([np.concatenate([tile(z, x % n, y) for x in range(tx0, tx1 + 1)], axis=1) for y in range(ty0, ty1 + 1)], axis=0)
    # bilinear sample
    fx, fy = X - tx0 * 256 - 0.5, Y - ty0 * 256 - 0.5
    x0 = np.clip(np.floor(fx).astype(int), 0, mosaic.shape[1] - 2)
    y0 = np.clip(np.floor(fy).astype(int), 0, mosaic.shape[0] - 2)
    ax, ay = np.clip(fx - x0, 0, 1), np.clip(fy - y0, 0, 1)
    top = mosaic[y0, x0] * (1 - ax) + mosaic[y0, x0 + 1] * ax
    bot = mosaic[y0 + 1, x0] * (1 - ax) + mosaic[y0 + 1, x0 + 1] * ax
    H = top * (1 - ay) + bot * ay
    H[np.abs(LAT) > MERC_MAX] = -4000  # polar caps outside Web Mercator: plain dark sea
    return H, LAT


def hillshade(H, LAT, lon_span, lat_span, zfactor):
    h, w = H.shape
    dx = lon_span / w * 111320 * np.cos(np.radians(LAT))
    dy = lat_span / h * 110574
    gy, gx = np.gradient(H * zfactor)
    gx, gy = gx / dx, gy / dy
    slope = np.arctan(np.hypot(gx, gy))
    aspect = np.arctan2(-gx, gy)
    az, alt = math.radians(315), math.radians(38)
    return np.clip(np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect), 0, 1)


def relief(z, lon0, lat0, lon1, lat1, width, zfactor, out):
    H, LAT = elevation(z, lon0, lat0, lon1, lat1, width)
    shade = hillshade(H, LAT, lon1 - lon0, lat1 - lat0, zfactor)
    land = H > 0
    # grey satellite-relief look: mid-grey land lit from the NW, near-black sea with faint bathymetry
    lift = np.clip(H / 2500, 0, 1)
    v_land = 0.17 + 0.50 * shade + 0.10 * lift
    depth = np.clip(-H / 5000, 0, 1)
    v_sea = 0.055 - 0.03 * depth + 0.03 * shade
    v = np.where(land, v_land, v_sea)
    img = Image.fromarray((np.clip(v, 0, 1) * 255).astype(np.uint8), 'L')
    # soften the coast by one pixel so the land edge never aliases at speed
    img = img.filter(ImageFilter.SMOOTH)
    img.convert('RGB').save(out, quality=90)
    write_meta(out, max(SRTM_M, mpp(z, (lat0 + lat1) / 2)), f'terrarium z{z} hillshade', width)
    print(out, img.size, f'land {land.mean():.0%}')


def height(z, lon0, lat0, lon1, lat1, width, max_m, out):
    """Elevation as 8-bit grey (0 = sea level or below, 255 = max_m) for vertex displacement."""
    H, _ = elevation(z, lon0, lat0, lon1, lat1, width)
    v = np.clip(H / max_m, 0, 1)
    img = Image.fromarray((v * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(1.2))
    img.save(out)
    print(out, img.size, f'max {H.max():.0f} m')


def mask(geojson, names, lon0, lat0, lon1, lat1, width, out):
    height = round(width * (lat1 - lat0) / (lon1 - lon0))
    S = 2  # supersample for anti-aliasing
    fill = Image.new('L', (width * S, height * S), 0)
    edge = Image.new('L', (width * S, height * S), 0)
    df, de = ImageDraw.Draw(fill), ImageDraw.Draw(edge)
    px = lambda lon, lat: ((lon - lon0) / (lon1 - lon0) * width * S, (lat1 - lat) / (lat1 - lat0) * height * S)
    wanted = set(names.split(','))
    found = set()
    for f in json.load(open(geojson))['features']:
        p = f['properties']
        name = p.get('shapeName') or p.get('NAME') or p.get('ADMIN')
        if name not in wanted:
            continue
        found.add(name)
        g = f['geometry']
        for poly in (g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]):
            ring = [px(*pt[:2]) for pt in poly[0]]
            if len(ring) > 2:
                df.polygon(ring, fill=255)
                de.line(ring + [ring[0]], fill=255, width=max(2, round(width * S / 700)), joint='curve')
    missing = wanted - found
    if missing:
        sys.exit(f'not in {geojson}: {sorted(missing)}')
    r = fill.resize((width, height), Image.LANCZOS)
    g = edge.resize((width, height), Image.LANCZOS)
    Image.merge('RGB', (r, g, Image.new('L', (width, height), 0))).save(out)
    print(out, (width, height), sorted(found))


if __name__ == '__main__':
    cmd, a = sys.argv[1], sys.argv[2:]
    if cmd == 'relief':
        relief(int(a[0]), *map(float, a[1:5]), int(a[5]), float(a[6]), a[7])
    elif cmd == 'height':
        height(int(a[0]), *map(float, a[1:5]), int(a[5]), float(a[6]), a[7])
    elif cmd == 'mask':
        mask(a[0], a[1], *map(float, a[2:6]), int(a[6]), a[7])
    else:
        sys.exit(__doc__)
