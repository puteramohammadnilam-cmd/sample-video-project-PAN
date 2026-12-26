"""Johor outline for the mini-model demo: pixel contour of the state mask + Pontian's pixel. usage: stylelab_johor.py <states dir> <emblem_shapes.json> <out.json>"""
import json, math, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

ST, SHAPES, OUT = sys.argv[1:4]
m = np.asarray(Image.open(f'{ST}/johor_mask.png').convert('L')) > 40
m = nd.binary_fill_holes(m)
lab, n = nd.label(m)
m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1)))  # mainland only
m = nd.gaussian_filter(m.astype(float), 3) > 0.5
# Moore boundary walk
ys, xs = np.nonzero(m)
start = (ys[0], xs[0])
D = [(0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1), (-1, 0), (-1, 1)]
p, d, path = start, 0, []
while True:
    path.append(p)
    for k in range(8):
        e = (d + 6 + k) % 8
        q = (p[0] + D[e][0], p[1] + D[e][1])
        if m[q]:
            p, d = q, e
            break
    if p == start and len(path) > 10:
        break
pts = [(int(x), int(y)) for y, x in path[::9]]
# georeference: the outline's lat/lon box against the mask box (mercator y)
ring = max(json.load(open(SHAPES))['Johor'], key=len)
merc = lambda la: math.degrees(math.log(math.tan(math.pi / 4 + math.radians(la) / 2)))
la, lo = [r[0] for r in ring], [r[1] for r in ring]
X = lambda v: xs.min() + (v - min(lo)) / (max(lo) - min(lo)) * (xs.max() - xs.min())
Y = lambda v: ys.min() + (merc(max(la)) - merc(v)) / (merc(max(la)) - merc(min(la))) * (ys.max() - ys.min())
out = {'w': m.shape[1], 'h': m.shape[0], 'ring': pts, 'pontian': [X(103.3896), Y(1.4866)]}
json.dump(out, open(OUT, 'w'))
print(len(pts), out['pontian'], 'box', xs.min(), xs.max(), ys.min(), ys.max())
