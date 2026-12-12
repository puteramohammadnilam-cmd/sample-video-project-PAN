# Stitch AWS terrarium tiles -> heights grid JSON + baked hillshade JPG + river path along the valley floor.
import sys, math, json, heapq
import numpy as np
from PIL import Image
tiles, out_json, out_img = sys.argv[1], sys.argv[2], sys.argv[3]
Z, X0, X1, Y0, Y1 = 12, 3017, 3022, 1710, 1715
rows = []
for y in range(Y0, Y1 + 1):
    rows.append(np.concatenate([np.asarray(Image.open(f'{tiles}/12_{x}_{y}.png').convert('RGB'), dtype=np.float64) for x in range(X0, X1 + 1)], axis=1))
rgb = np.concatenate(rows, axis=0)
H = rgb[..., 0] * 256 + rgb[..., 1] + rgb[..., 2] / 256 - 32768  # metres
N0 = H.shape[0]
n = 2 ** Z
lon = lambda px: (X0 + px / 256) / n * 360 - 180
lat = lambda py: math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (Y0 + py / 256) / n))))
def to_px(la, lo):
    x = ((lo + 180) / 360 * n - X0) * 256
    y = ((1 - math.log(math.tan(math.radians(la)) + 1 / math.cos(math.radians(la))) / math.pi) / 2 * n - Y0) * 256
    return x, y
W_km = (lon(N0) - lon(0)) * 111.32 * math.cos(math.radians(28.25))
H_km = (lat(0) - lat(N0)) * 110.57
print('bounds', lat(0), lat(N0), lon(0), lon(N0), 'km', round(W_km, 1), round(H_km, 1), 'h', H.min(), H.max())
# --- hillshade (sun from NW) + hypsometric dark tint
cell = W_km * 1000 / N0
gy, gx = np.gradient(H, cell)
slope = np.arctan(np.hypot(gx, gy))
aspect = np.arctan2(-gx, gy)
az, alt = math.radians(315), math.radians(32)
shade = np.clip(np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect), 0, 1)
e = np.clip((H - 1000) / 5500, 0, 1)
snow = np.clip((H - 4700) / 700, 0, 1)
base = np.stack([0.10 + 0.05 * e, 0.095 + 0.05 * e, 0.09 + 0.055 * e], -1)  # warm near-black, lifts with height
col = base * (0.25 + 1.35 * shade[..., None])
col = col * (1 - snow[..., None]) + (np.array([0.78, 0.8, 0.84]) * (0.35 + 0.75 * shade[..., None])) * snow[..., None]
Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(out_img, quality=88)
# --- river: least-cost path through waypoints on a downsampled grid (cost rises steeply with height above local min)
G = 384
f = N0 // G
Hs = H[: G * f, : G * f].reshape(G, f, G, f).mean(axis=(1, 3))
def path(a, b):
    lo = Hs.min()
    cost = ((Hs - lo) / 100.0) ** 3 + 0.05
    dist = np.full(Hs.shape, np.inf); prev = {}
    dist[a] = 0; pq = [(0, a)]
    while pq:
        d, (i, j) = heapq.heappop(pq)
        if (i, j) == b: break
        if d > dist[i, j]: continue
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                if di == dj == 0: continue
                ii, jj = i + di, j + dj
                if 0 <= ii < G and 0 <= jj < G:
                    nd = d + cost[ii, jj] * math.hypot(di, dj)
                    if nd < dist[ii, jj]:
                        dist[ii, jj] = nd; prev[(ii, jj)] = (i, j); heapq.heappush(pq, (nd, (ii, jj)))
    p = [b]
    while p[-1] != a: p.append(prev[p[-1]])
    return p[::-1]
def g(la, lo):
    x, y = to_px(la, lo); return (int(y / f), int(x / f))
WP = [(28.294, 85.552), (28.2772, 85.3786), (28.1617, 85.3449), (28.075, 85.262)]  # avalanche (ERCC map, ~5,150 m), Rasuwagadhi, Syabrubesi, Trishuli downstream
river = []
for a, b in zip(WP, WP[1:]):
    seg = path(g(*a), g(*b)); river += seg if not river else seg[1:]
uv = [[round((j + 0.5) / G, 4), round((i + 0.5) / G, 4)] for i, j in river]
# smooth a little
sm = [uv[0]] + [[round(sum(q[k] for q in uv[max(0, i - 2): i + 3]) / len(uv[max(0, i - 2): i + 3]), 4) for k in (0, 1)] for i in range(1, len(uv) - 1)] + [uv[-1]]
def uvp(la, lo):
    x, y = to_px(la, lo); return [round(x / N0, 4), round(y / N0, 4)]
MARKS = {'avalanche': WP[0], 'rasuwagadhi': (28.2772, 85.3786), 'timure': (28.2560, 85.3760), 'syabrubesi': (28.1617, 85.3449)}
def along(la, lo):
    u, v = uvp(la, lo)
    i = min(range(len(sm)), key=lambda k: (sm[k][0] - u) ** 2 + (sm[k][1] - v) ** 2)
    return round(i / (len(sm) - 1), 4)
x0, y0 = to_px(*WP[0]); print('avalanche cell height', H[int(y0), int(x0)])
GR = 384  # must divide the 1536 px mosaic
r = N0 // GR
Hg = H[: GR * r, : GR * r].reshape(GR, r, GR, r).mean(axis=(1, 3))
json.dump({'n': GR, 'wKm': round(W_km, 2), 'hKm': round(H_km, 2), 'min': int(Hg.min()), 'max': int(Hg.max()), 'h': [int(v) for v in Hg.flatten()],
           'river': sm, 'marks': {k: uvp(*v) for k, v in MARKS.items()}, 'along': {k: along(*v) for k, v in MARKS.items()}}, open(out_json, 'w'), separators=(',', ':'))
print('river pts', len(sm), 'json grid', GR)
