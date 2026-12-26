"""Bake the style-lab pictures (collage cutouts, paper grain, blueprint map). usage: stylelab_bake.py <cutout dir> <bnpullout dir> <rtstambang dir> <out dir>"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from scipy import ndimage as nd

CUT, BN, RTS, OUT = sys.argv[1:5]
rng = np.random.default_rng(7)
AMBER = (255, 176, 0)


def noise(shape, sigma):
    n = nd.gaussian_filter(rng.standard_normal(shape), sigma)
    return n / np.abs(n).max()


def largest(a):
    lab, n = nd.label(a > 128)
    if n < 2:
        return a
    keep = 1 + np.argmax(nd.sum(a > 128, lab, range(1, n + 1)))
    return np.where(lab == keep, a, 0)


def person(name, out, h=1300, drop=()):
    """B&W print of a cutout with a hand-cut white paper border and a rough amber edge. The bottom stays flush."""
    im = Image.open(f'{CUT}/{name}.png').convert('RGBA')
    d = ImageDraw.Draw(im)
    for poly in drop:  # fractions of the picture; removes other people the mask picked up
        d.polygon([(x * im.width, y * im.height) for x, y in poly], fill=(0, 0, 0, 0))
    im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    pad = 60
    big = Image.new('RGBA', (im.width + 2 * pad, h + pad), (0, 0, 0, 0))
    big.paste(im, (pad, pad))
    a = largest(np.asarray(big)[..., 3])
    g = ImageOps.autocontrast(Image.fromarray(np.where(a > 0, np.asarray(big.convert('L')), 128).astype('uint8')), cutoff=1)
    grey = np.asarray(g.filter(ImageFilter.UnsharpMask(3, 80, 2)), float)
    yy, xx = np.mgrid[:grey.shape[0], :grey.shape[1]]
    dots = np.sin((xx + yy) * 0.72) * np.sin((xx - yy) * 0.72)  # light print screen, faces stay readable
    grey = np.clip(grey + dots * 13, 0, 255)
    dist = nd.distance_transform_edt(a < 128)
    n = noise(dist.shape, 9) * 7 + noise(dist.shape, 2.2) * 3
    white = dist < 15 + n
    amber = nd.shift(dist, (3, 6), order=1, mode='nearest') < 27 + 2.1 * n
    rgb = np.zeros((*a.shape, 3))
    rgb[amber] = AMBER
    rgb[white] = (242, 240, 232)
    k = (a / 255.0)[..., None]
    rgb = rgb * (1 - k) + np.stack([grey, grey * 0.985, grey * 0.955], -1) * k
    alpha = nd.gaussian_filter(((amber | white) * 255).astype(float), 0.8)
    Image.fromarray(np.dstack([rgb, alpha]).astype('uint8')).save(f'{OUT}/{out}.png')
    print(out, a.shape[::-1])


person('zahid', 'zahid', drop=[
    [(1, 0), (0.69, 0), (0.685, 0.27), (0.65, 0.37), (0.642, 0.5), (0.636, 0.635), (0.75, 0.685), (0.88, 0.735), (1, 0.79)],
    [(0, 0.815), (0.075, 0.825), (0.15, 0.91), (0.2, 1), (0, 1)]])
person('anwar_suit', 'anwar')

Image.open(f'{BN}/zahid_statement.png').convert('RGB').crop((331, 392, 1590, 676)).save(f'{OUT}/kenyataan.png')

g = 128 + 26 * noise((900, 900), 0.7) + 34 * noise((900, 900), 14)
fib = nd.gaussian_filter(rng.standard_normal((900, 900)), (0.6, 7))
Image.fromarray(np.clip(g + 9 * fib / np.abs(fib).max(), 0, 255).astype('uint8')).save(f'{OUT}/grain.png')

m = Image.open(f'{RTS}/peta.jpg').convert('RGB')
m.save(f'{OUT}/peta.jpg', quality=92)
f = nd.gaussian_filter(np.asarray(m.convert('L'), float), 1.3)
e = np.hypot(nd.sobel(f, 0), nd.sobel(f, 1))
line = np.clip((e - 55) / 190, 0, 1) ** 0.8
coast = nd.gaussian_filter((nd.gaussian_filter(np.asarray(m.convert('L'), float), 7) > 24).astype(float), 2)
shore = np.clip(np.hypot(nd.sobel(coast, 0), nd.sobel(coast, 1)) * 1.6, 0, 1)
al = np.clip(line * 0.62 + shore * 0.25, 0, 1) * 255
Image.fromarray(np.dstack([np.full(al.shape, 255), np.full(al.shape, 190), np.full(al.shape, 70), al]).astype('uint8')).save(f'{OUT}/peta_garis.png')

r = Image.open('studio/public/radar/seasia_malaysia.png').split()[0]  # red channel = Malaysia filled
my = Image.new('RGBA', r.size, (255, 255, 255, 0))
my.putalpha(r)
my.resize((1625, 1117), Image.LANCZOS).save(f'{OUT}/my.png')
