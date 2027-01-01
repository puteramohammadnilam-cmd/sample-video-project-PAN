"""Regenerate the Esri imagery using the project's satellite tile cache.

Run with Python 3, Pillow and numpy. The numbered overlays are frozen separately
in geography.json so no live boundary API is required on the editing machine.
"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parents[5]
sys.path.insert(0, str(ROOT / 'tools'))
from sat_tex import merc, tile

OUTPUT = ROOT / 'studio/public/radar/airperakv2'


def image(name, box, size, zoom):
    west, south, east, north = box
    left, top = merc(west, north, zoom)
    right, bottom = merc(east, south, zoom)
    x0, y0 = int(left), int(top)
    jobs = [(x, y) for x in range(x0, int(right)+1) for y in range(y0, int(bottom)+1)]
    mosaic = Image.new('RGB', (256 * (int(right)+1-x0), 256 * (int(bottom)+1-y0)))
    with ThreadPoolExecutor(8) as pool:
        for (x, y), chip in zip(jobs, pool.map(lambda pt: tile('esri', zoom, *pt), jobs)):
            mosaic.paste(chip, (256 * (x-x0), 256 * (y-y0)))

    # Inverse Mercator, one quadrilateral per strip to remove latitude distortion.
    def project(i):
        return 256 * (merc(west, north + (south-north)*i/size, zoom)[1] - y0)
    l, r = 256 * (left-x0), 256 * (right-x0)
    strips = []
    for y in range(0, size, 16):
        a, b = project(y), project(y+16)
        strips.append(((0, y, size, y+16), (l, a, l, b, r, b, r, a)))
    eq = mosaic.transform((size, size), Image.Transform.MESH, strips, Image.Resampling.BICUBIC)
    # Slightly desaturated; retain the river against the green landscape.
    eq = ImageEnhance.Color(eq).enhance(0.75)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    eq.save(OUTPUT / name, quality=94, subsampling=0)
    print(name, size, len(jobs), 'tiles')


if __name__ == '__main__':
    image('north.jpg', [99.95,4.7,101.1,5.85], 3328, 12)
    image('muda.jpg', [100.32, 5.48, 100.49, 5.65], 3712, 15)
