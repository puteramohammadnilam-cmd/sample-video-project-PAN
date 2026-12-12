"""District masks for RADAR budakkrai: Kuala Krai (ADM2, research/geo/mys_adm2.geojson) filled on each patch box.
R = fill, G = outline (the engine's maskB convention). Usage: /usr/bin/python3 studio/src/films/radar/budakkrai/make_dist.py"""
import json, math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'studio', 'public', 'radar', 'budakkrai')
dive = json.load(open(os.path.join(ROOT, 'studio', 'src', 'films', 'radar', 'budakkrai', 'dive.json')))
g = json.load(open(os.path.join(ROOT, 'research', 'geo', 'mys_adm2.geojson')))
feat = [f for f in g['features'] if f['properties']['shapeName'] == "Kuala Krai"][0]['geometry']
polys = feat['coordinates'] if feat['type'] == 'MultiPolygon' else [feat['coordinates']]
LINE_M = 380
names = ['dist_state', 'dist_d1', 'dist_d2', 'dist_d3']
for name, p in zip(names, dive['patches']):
    lo0, la0, lo1, la1 = p['box']
    W = min(2048, 2602); S = 2
    mid = (la0 + la1) / 2
    wm = (lo1 - lo0) * 111320 * math.cos(math.radians(mid)); hm = (la1 - la0) * 110574
    H = round(W * hm / wm)
    fill = Image.new('L', (W * S, H * S), 0); d = ImageDraw.Draw(fill)
    line = Image.new('L', (W * S, H * S), 0); dl = ImageDraw.Draw(line)
    px_m = wm / W
    lw = max(2, round(LINE_M / px_m)) * S
    for poly in polys:
        for ri, ring in enumerate(poly):
            pts = [((x - lo0) / (lo1 - lo0) * W * S, (la1 - y) / (la1 - la0) * H * S) for x, y in ring]
            if ri == 0: d.polygon(pts, fill=255)
            dl.line(pts + [pts[0]], fill=255, width=lw, joint='curve')
    r = np.array(fill.resize((W, H), Image.LANCZOS)); gch = np.array(line.resize((W, H), Image.LANCZOS))
    out = np.stack([r, gch, np.zeros_like(r)], -1)
    Image.fromarray(out, 'RGB').save(os.path.join(OUT, name + '.png'))
    print(name, W, H, 'fill%', round((r > 128).mean() * 100, 2))
