"""Bake the pictures for style-lab demos 4 to 7 (newsprint halftones, comic panels). usage: stylelab_bake2.py <news dir> <comic dir> <rtstambang dir> <out dir>"""
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageOps
from scipy import ndimage as nd

NEWS, COMIC, RTS, OUT = sys.argv[1:5]
rng = np.random.default_rng(3)


def halftone(src, out, w, h, crop=None, cell=7.0, gain=1.0):
    """Grey photo printed as ink dots on newsprint: 45 degree screen, dot size follows the tone; transparent paper, black ink."""
    im = Image.open(src).convert('L')
    if crop:
        im = im.crop([round(v * (im.width if i % 2 == 0 else im.height)) for i, v in enumerate(crop)])
    im = ImageOps.fit(ImageOps.autocontrast(im, cutoff=1), (w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(4, 120, 2))
    g = np.clip(np.asarray(im, float) / 255 * gain, 0, 1)
    yy, xx = np.mgrid[:h, :w]
    a, b = (xx + yy) * np.pi / cell / np.sqrt(2), (xx - yy) * np.pi / cell / np.sqrt(2)
    screen = 0.5 + 0.25 * (np.cos(a * 2) + np.cos(b * 2))
    ink = 1 / (1 + np.exp(-((1 - g) - screen * 0.86 - 0.05) * 14))
    ink = 0.72 * ink + 0.28 * (1 - g)  # keep some continuous tone so faces and rails stay readable
    ink *= 0.93 + 0.07 * nd.gaussian_filter(rng.standard_normal((h, w)), 1.2)
    rgba = np.zeros((h, w, 4), 'uint8')
    rgba[..., :3] = (28, 24, 20)
    rgba[..., 3] = np.clip(ink * 255, 0, 255)
    Image.fromarray(rgba).save(f'{OUT}/{out}.png')


halftone(f'{NEWS}/strait1879.jpg', 'n_1879', 1100, 760, (0.187, 0.235, 0.915, 0.945), gain=1.12)
halftone(f'{NEWS}/jb1920.jpg', 'n_1920', 1100, 640)
halftone(f'{NEWS}/cause1945.jpg', 'n_1945', 1240, 920, (0.0, 0.03, 0.985, 0.97))
halftone(f'{RTS}/pagar_rtso.jpg', 'n_rts', 1100, 700, gain=1.1)

# newsprint sheet: warm yellowed fibre paper, darker towards the edges, a faint fold
H, W = 1400, 1080
n = sum(nd.gaussian_filter(rng.standard_normal((H, W)), s) * k for s, k in ((0.7, 5), (3, 16), (40, 420)))
sheet = np.array([222, 205, 166], float)[None, None] + n[..., None] * np.array([1, 1.02, 1.12])
sheet[690:693] *= 0.94
Image.fromarray(np.clip(sheet, 0, 255).astype('uint8')).save(f'{OUT}/kertas.jpg', quality=88)

for name, size, crop in (('yacht2', 1500, None), ('panel', 900, None), ('radio', 900, (0.2, 0.0, 1, 1)), ('ship', 1000, None), ('meet', 1500, None), ('crew', 1500, None)):
    im = Image.open(f'{COMIC}/{name}.png').convert('RGB')
    if crop:
        im = im.crop([round(v * (im.width if i % 2 == 0 else im.height)) for i, v in enumerate(crop)])
    im.resize((size, round(im.height * size / im.width)), Image.LANCZOS).save(f'{OUT}/k_{name}.jpg', quality=90)
    print(name, im.size)
