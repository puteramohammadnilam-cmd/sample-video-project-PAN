"""Emblem registry for PAKSI maps: every negeri and negara gets its emblem, a label point and two ring colours.

usage:
  ~/.paksi-venv/bin/python -I tools/emblems.py [label ...]   # no labels = every place; files already on disk are kept

Writes studio/src/films/radar/emblems.json and logs each new file in studio/public/shared/assets/licenses.json.
Emblem = Wikidata P94 (coat of arms image), else the P237 coat-of-arms item's image, else Commons "Coat of arms of <title>.svg",
else P41 (flag). Ring colours = the two strongest colours of the P41 flag.
Label point = the most inland point of the place's largest polygon (distance transform), so the seal sits on land.
Silver = one treatment for every seal: silver_<file>.png, greyscale stretched to silver-white (see silver()).
Territory designs also get: fitKm (radius of the biggest circle inside the land, sizes the emblem to cover the region),
flagFile (the P41 flag as PNG) and the outline in emblem_shapes.json.
Add a place: one PLACES row, then run the tool with its label.
"""
import io, json, math, os, re, sys, time, urllib.parse, urllib.request
import numpy as np
from PIL import Image, ImageDraw, ImageOps
from scipy.ndimage import distance_transform_edt

ROOT = os.path.join(os.path.dirname(__file__), '..')
GEO = os.path.join(ROOT, 'research', 'geo')
ASSETS = os.path.join(ROOT, 'studio', 'public', 'shared', 'assets')
OUT = os.path.join(ROOT, 'studio', 'src', 'films', 'radar', 'emblems.json')
SHAPES = os.path.join(ROOT, 'studio', 'src', 'films', 'radar', 'emblem_shapes.json')  # simplified outlines, [lat, lon] rings
UA = {'User-Agent': 'PAKSI-studio/1.0 (map emblems; python urllib)'}
NE, MY = 'ne50_countries.geojson', 'mys_adm1.geojson'

# (on-screen label, enwiki title or None to use the geojson's WIKIDATAID, geojson, name in it, local file, [lat, lon] override)
PLACES = [
    ('Johor', 'Johor', MY, 'Johor', None, None),
    ('Kedah', 'Kedah', MY, 'Kedah', None, None),
    ('Kelantan', 'Kelantan', MY, 'Kelantan', None, None),
    ('Melaka', 'Malacca', MY, 'Malacca', None, None),
    ('Negeri Sembilan', 'Negeri Sembilan', MY, 'Negeri Sembilan', None, None),
    ('Pahang', 'Pahang', MY, 'Pahang', None, None),
    ('Pulau Pinang', 'Penang', MY, 'Penang', None, None),
    ('Perak', 'Perak', MY, 'Perak', None, None),
    ('Perlis', 'Perlis', MY, 'Perlis', None, None),
    ('Sabah', 'Sabah', MY, 'Sabah', None, None),
    ('Sarawak', 'Sarawak', MY, 'Sarawak', None, None),
    ('Selangor', 'Selangor', MY, 'Selangor', None, None),
    ('Terengganu', 'Terengganu', MY, 'Terengganu', None, None),
    ('Kuala Lumpur', 'Kuala Lumpur', MY, 'Kuala Lumpur', None, None),
    ('Putrajaya', 'Putrajaya', MY, 'Putrajaya', None, None),
    ('Labuan', 'Labuan', MY, 'Labuan', None, None),
    # Malaysia: never the Jata Negara (Akta Lambang dan Nama 1963); the Jalur Gemilang's crescent and star instead.
    # Label point on the peninsula, where most stories happen (largest polygon is Borneo).
    ('Malaysia', None, NE, 'Malaysia', 'emblem_malaysia_bulan_bintang_pd.svg', [3.9, 102.3]),
    ('Indonesia', None, NE, 'Indonesia', 'emblem_indonesia_pd.svg', None),
    ('Thailand', None, NE, 'Thailand', 'emblem_thailand_pd.svg', None),
    ('Singapura', None, NE, 'Singapore', None, None),
    ('Filipina', None, NE, 'Philippines', 'emblem_philippines_pd.svg', None),
    ('Vietnam', None, NE, 'Vietnam', None, None),
    ('Myanmar', None, NE, 'Myanmar', None, None),
    ('Kemboja', None, NE, 'Cambodia', None, None),
    ('Laos', None, NE, 'Laos', 'emblem_laos_pd.svg', None),
    ('Brunei', None, NE, 'Brunei', None, None),
    ('Timor-Leste', None, NE, 'Timor-Leste', None, None),
    ('China', None, NE, 'China', 'emblem_china_2020_pd.png', None),
    ('Taiwan', None, NE, 'Taiwan', None, None),
    ('Jepun', None, NE, 'Japan', 'emblem_japan_pd.svg', None),
    ('Korea Selatan', None, NE, 'South Korea', 'emblem_korea_pd.svg', None),
    ('India', None, NE, 'India', None, None),
    ('Poland', None, NE, 'Poland', None, None),
    ('Hungary', None, NE, 'Hungary', None, None),
    ('Bangladesh', None, NE, 'Bangladesh', None, None),
    ('Pakistan', None, NE, 'Pakistan', None, None),
    ('Arab Saudi', None, NE, 'Saudi Arabia', 'emblem_saudi_pd.svg', None),
    ('Qatar', None, NE, 'Qatar', 'emblem_qatar_ccbysa.svg', None),
    ('UAE', None, NE, 'United Arab Emirates', None, None),
    ('Yaman', None, NE, 'Yemen', None, None),
    ('Oman', None, NE, 'Oman', None, None),
    ('Mauritius', None, NE, 'Mauritius', None, None),
    ('Iran', None, NE, 'Iran', None, None),
    ('Israel', None, NE, 'Israel', None, None),
    ('Palestin', 'Palestine', NE, 'Palestine', None, None),  # NE's Wikidata id (territories) has no images
    ('Turkiye', None, NE, 'Turkey', None, None),
    ('Rusia', None, NE, 'Russia', None, None),
    ('Ukraine', None, NE, 'Ukraine', None, None),
    ('Amerika Syarikat', None, NE, 'United States of America', None, None),
    ('United Kingdom', None, NE, 'United Kingdom', None, None),
    ('Perancis', None, NE, 'France', None, None),
    ('Australia', None, NE, 'Australia', None, None),
    ('Jerman', None, NE, 'Germany', None, None),
    ('Norway', None, NE, 'Norway', None, None),
    ('Sweden', None, NE, 'Sweden', None, None),
    ('Belgium', None, NE, 'Belgium', None, None),
    ('Denmark', None, NE, 'Denmark', None, None),
    ('Kanada', None, NE, 'Canada', None, None),
    ('Lubnan', None, NE, 'Lebanon', None, None),
    ('Itali', None, NE, 'Italy', None, None),
    ('Portugal', None, NE, 'Portugal', None, None),
    ('Sepanyol', None, NE, 'Spain', None, None),
    ('Ireland', None, NE, 'Ireland', None, None),
    ('Kenya', None, NE, 'Kenya', None, None),
    ('Singapura', None, NE, 'Singapore', None, None),
]


def get(url, tries=8):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1:
                raise
            time.sleep(int(e.headers.get('Retry-After') or 0) or 5 * (i + 1))


def api(base, **q):
    return json.loads(get(base + '?' + urllib.parse.urlencode({'format': 'json', **q})))


def feature(geo, name):
    for f in json.load(open(os.path.join(GEO, geo)))['features']:
        p = f['properties']
        if name in (p.get('shapeName'), p.get('NAME'), p.get('ADMIN')):
            return f
    sys.exit(f'{name!r} not in {geo}')


def rdp(pts, tol):
    """Douglas-Peucker: drop points closer than tol to the line between the kept ones."""
    keep = np.zeros(len(pts), bool)
    keep[[0, -1]] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        if b <= a + 1:
            continue
        seg = pts[b] - pts[a]
        rel = pts[a + 1:b] - pts[a]
        d = np.abs(seg[0] * rel[:, 1] - seg[1] * rel[:, 0]) / (np.hypot(*seg) or 1)
        i = int(d.argmax())
        if d[i] > tol:
            keep[a + 1 + i] = True
            stack += [(a, a + 1 + i), (a + 1 + i, b)]
    return pts[keep]


def outline(geom):
    """Outer rings of every polygon at least 3 % the size of the largest (tiny islands dropped), simplified, as [lat, lon]."""
    polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
    rings = [np.array(p[0])[:, :2] for p in polys]
    area = lambda a: abs(np.dot(a[:, 0], np.roll(a[:, 1], 1)) - np.dot(a[:, 1], np.roll(a[:, 0], 1))) / 2
    big = max(area(r) for r in rings)
    span = max(np.ptp(np.vstack(rings)[:, 0]), np.ptp(np.vstack(rings)[:, 1]))
    def simplify(r):  # a closed ring's ends coincide: split it at the point farthest from the start, simplify each half
        k = int(np.hypot(*(r - r[0]).T).argmax())
        return np.vstack([rdp(r[:k + 1], span * 0.003)[:-1], rdp(r[k:], span * 0.003)])
    keep = [simplify(r) for r in rings if area(r) >= 0.03 * big]
    return [[[round(lat, 3), round(lon, 3)] for lon, lat in r] for r in keep if len(r) > 3]


def pole(geom):
    """Most inland point of the largest polygon, on a cos(lat)-corrected raster (good enough for a label), and the radius in
    km of the biggest circle that fits inside the land there."""
    polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
    def area(ring):
        a = np.array(ring)[:, :2]
        return abs(np.dot(a[:, 0], np.roll(a[:, 1], 1)) - np.dot(a[:, 1], np.roll(a[:, 0], 1))) * math.cos(math.radians(a[:, 1].mean()))
    poly = max(polys, key=lambda p: area(p[0]))
    a = np.array(poly[0])[:, :2]
    lon0, lat0, lon1, lat1 = a[:, 0].min(), a[:, 1].min(), a[:, 0].max(), a[:, 1].max()
    kx = math.cos(math.radians((lat0 + lat1) / 2))
    s = 400 / max((lon1 - lon0) * kx, lat1 - lat0)
    w, h = int((lon1 - lon0) * kx * s) + 3, int((lat1 - lat0) * s) + 3
    img = Image.new('L', (w, h), 0)
    px = lambda lon, lat: (1 + (lon - lon0) * kx * s, 1 + (lat1 - lat) * s)
    d = ImageDraw.Draw(img)
    d.polygon([px(*pt[:2]) for pt in poly[0]], fill=1)
    for hole in poly[1:]:
        d.polygon([px(*pt[:2]) for pt in hole], fill=0)
    dt = distance_transform_edt(np.array(img))
    y, x = np.unravel_index(dt.argmax(), dt.shape)
    return [round(lat1 - (y - 1) / s, 3), round(lon0 + (x - 1) / (kx * s), 3)], round(float(dt.max()) / s * 111.2, 1)


def claim(claims, prop):
    for c in claims.get(prop, []):
        v = c['mainsnak'].get('datavalue', {}).get('value')
        if v:
            return v
    return None


def commons_has(fname):
    pages = api('https://commons.wikimedia.org/w/api.php', action='query', titles='File:' + fname)['query']['pages']
    return '-1' not in pages


def emblem_file(claims, title):
    if claim(claims, 'P94'):
        return claim(claims, 'P94')
    arms = claim(claims, 'P237')
    if arms:
        c = next(iter(api('https://www.wikidata.org/w/api.php', action='wbgetentities', props='claims', ids=arms['id'])['entities'].values())).get('claims', {})
        if claim(c, 'P18') or claim(c, 'P94'):
            return claim(c, 'P18') or claim(c, 'P94')
    guess = f'Coat of arms of {title}.svg'
    return guess if title and commons_has(guess) else None


def ring_colours(flag_png):
    """Two strongest saturated colours of the flag, readable on #050505; ink fills any gap."""
    im = Image.open(io.BytesIO(flag_png)).convert('RGBA').convert('RGB').quantize(8).convert('RGB')
    picks = []
    total = im.width * im.height
    for n, (r, g, b) in sorted(im.getcolors(), reverse=True):
        mx, mn = max(r, g, b), min(r, g, b)
        # skip black, greyish, tiny (anti-alias edges) and near-duplicate colours
        if mx < 40 or (mx - mn) / mx < 0.45 or n < 0.04 * total:
            continue
        if mx < 150:  # dark greens/blues vanish on #050505: lift them, same hue
            r, g, b = (min(255, round(v * 150 / mx)) for v in (r, g, b))
        if any(sum((x - y) ** 2 for x, y in zip((r, g, b), q)) < 80 ** 2 for q in picks):
            continue
        picks.append((r, g, b))
    return ([f'#{r:02X}{g:02X}{b:02X}' for r, g, b in picks] + ['#E8E6DF', '#E8E6DF'])[:2]


def silver(png, out):
    """Emblem as silver on transparent: white page backgrounds flooded out, a big white field (disc, shield) flipped so the
    drawing reads instead of the field, one-colour line art (India, Iran) as a flat white silhouette, the rest stretched to
    0.5..1 grey so dark emblems never vanish on the dark map."""
    im = Image.open(io.BytesIO(png)).convert('RGBA')
    w, h = im.size
    if min(im.getpixel(c)[3] for c in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]) > 230:
        for c in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
            ImageDraw.floodfill(im, c, (0, 0, 0, 0), thresh=40)
    a = np.asarray(im).astype(np.float32) / 255
    lum, al = a[..., :3] @ np.array([0.299, 0.587, 0.114], np.float32), a[..., 3]
    op = al > 0.5
    if (lum[op] > 0.92).mean() > 0.35:
        lum = 1 - lum
    lo, hi = np.percentile(lum[op], [5, 95])
    sv = np.full_like(lum, 0.95) if hi - lo < 0.15 else 0.5 + 0.5 * np.clip((lum - lo) / (hi - lo), 0, 1)
    Image.fromarray((np.dstack([sv, sv, sv, al]) * 255).astype(np.uint8)).save(os.path.join(ASSETS, out))
    return out


def license_of(fname):
    pages = api('https://commons.wikimedia.org/w/api.php', action='query', titles='File:' + fname, prop='imageinfo', iiprop='extmetadata')['query']['pages']
    meta = next(iter(pages.values()))['imageinfo'][0]['extmetadata']
    val = lambda k: re.sub('<[^>]+>', '', meta.get(k, {}).get('value', '')).strip()
    return val('LicenseShortName') or 'see source', val('LicenseUrl'), val('Artist') or 'Wikimedia Commons'


def suffix(lic):
    l = lic.lower()
    return 'pd' if 'public domain' in l or l.startswith('pd') or l == 'cc0' else 'ccbysa' if 'by-sa' in l else 'ccby' if 'by' in l else 'lic'


def slug(label):
    return re.sub('[^a-z0-9]+', '_', label.lower()).strip('_')


def build(row, licenses):
    label, wiki, geo, gname, local, at = row
    f = feature(geo, gname)
    q = f['properties'].get('WIKIDATAID')
    ent = api('https://www.wikidata.org/w/api.php', action='wbgetentities', props='claims|sitelinks', sitefilter='enwiki', **({'sites': 'enwiki', 'titles': wiki} if wiki else {'ids': q}))['entities']
    qid, e = next(iter(ent.items()))
    claims = e.get('claims', {})
    flag = claim(claims, 'P41')
    ring = ring_colours(get('https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(flag) + '?width=240')) if flag else ['#E8E6DF', '#E8E6DF']
    kind = 'emblem'
    if local:
        file = local
    else:
        src = emblem_file(claims, wiki or e.get('sitelinks', {}).get('enwiki', {}).get('title'))
        if not src:
            src, kind = flag, 'flag'
        if not src:
            sys.exit(f'{label}: {qid} has no coat of arms or flag image; give its PLACES row an enwiki title or a local file')
        lic, lic_url, author = license_of(src)
        file = f'{kind}_{slug(label)}_{suffix(lic)}.png'
        if not os.path.exists(os.path.join(ASSETS, file)):
            open(os.path.join(ASSETS, file), 'wb').write(get('https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(src) + '?width=800'))
        licenses.setdefault(file, {
            'subject': f'{"Lambang" if kind == "emblem" else "Bendera"} {label}',
            'source': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(src.replace(' ', '_')),
            'license': lic, 'licenseUrl': lic_url, 'author': author,
            'credit': f'{"Lambang" if kind == "emblem" else "Bendera"}: Wikimedia Commons · {lic}',
        })
    if kind == 'flag' or file.startswith('emblem_malaysia_'):
        sv = file  # flags stay in colour; the Malaysia crescent and star is already white
    else:
        if file.endswith('.svg'):  # no SVG rasteriser here: Commons renders the source of a local SVG
            png = get('https://commons.wikimedia.org/wiki/Special:FilePath/' + licenses[file]['source'].rsplit('File:', 1)[1] + '?width=800')
        else:
            png = open(os.path.join(ASSETS, file), 'rb').read()
        sv = silver(png, 'silver_' + file.rsplit('.', 1)[0] + '.png')
    (plat, plon), fit_km = pole(f['geometry'])
    lat, lon = at or (plat, plon)
    flag_file = None
    if file.startswith('emblem_malaysia_'):
        flag_file = 'flag_malaysia_pd.svg'
    elif flag:
        flic, flic_url, fauthor = license_of(flag)
        flag_file = f'flag_{slug(label)}_{suffix(flic)}.png'
        if not os.path.exists(os.path.join(ASSETS, flag_file)):
            open(os.path.join(ASSETS, flag_file), 'wb').write(get('https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(flag) + '?width=800'))
        licenses.setdefault(flag_file, {
            'subject': f'Bendera {label}', 'source': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(flag.replace(' ', '_')),
            'license': flic, 'licenseUrl': flic_url, 'author': fauthor, 'credit': f'Bendera: Wikimedia Commons · {flic}',
        })
    entry = {'file': file, 'silver': sv, 'kind': kind, 'lat': lat, 'lon': lon, 'fitKm': fit_km, 'flagFile': flag_file, 'ring': ring, 'wikidata': qid}
    return label, entry, outline(f['geometry'])


if __name__ == '__main__':
    want = set(sys.argv[1:])
    rows = [r for r in PLACES if not want or r[0] in want]
    if want - {r[0] for r in rows}:
        sys.exit(f'no PLACES row for: {sorted(want - {r[0] for r in rows})}')
    lic_path = os.path.join(ASSETS, 'licenses.json')
    licenses = json.load(open(lic_path))
    reg = json.load(open(OUT)) if os.path.exists(OUT) else {}
    shapes = json.load(open(SHAPES)) if os.path.exists(SHAPES) else {}
    for r in rows:
        label, entry, rings = build(r, licenses)
        reg[label] = entry
        shapes[label] = rings
        print(f'{label:18} {entry["kind"]:6} {entry["file"]:44} fit {entry["fitKm"]:7} km  {sum(map(len, rings)):4} pts  {entry["ring"]}', flush=True)
        # saved after every place, so a rate-limit crash keeps the progress
        json.dump(dict(sorted(reg.items())), open(OUT, 'w'), indent=1, ensure_ascii=False)
        json.dump(dict(sorted(shapes.items())), open(SHAPES, 'w'), separators=(',', ':'))
        json.dump(licenses, open(lic_path, 'w'), indent=2, ensure_ascii=False)
        time.sleep(1.5)
    print(OUT, len(reg), 'places')
