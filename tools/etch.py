"""PAKSI etching filter: turn a real photo into engraving-style line art (white lines on #050505), no AI.

Edges become ink outlines; brightness becomes white hatching (more layers where the photo is lighter), so the subject
stays the real one (credit the source photo as usual, label "ilustrasi daripada foto"). Optional amber on the brightest
specks, used sparingly as the one accent.

usage: /usr/bin/python3 tools/etch.py <in.jpg> <out.png> [width=1080] [amber=0.995] [gain=1.0]
  amber: brightness quantile above which lines turn amber (1 = none); gain: hatch density multiplier.
"""
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

BG = np.array([5, 5, 5], np.float32)
INK = np.array([242, 241, 236], np.float32)
AMBER = np.array([255, 176, 0], np.float32)


def hatch(h, w, angle_deg, spacing, width=1.1):
    """Anti-aliased parallel lines at an angle: 1 on a line, 0 between."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    a = np.radians(angle_deg)
    d = (x * np.cos(a) + y * np.sin(a)) % spacing
    d = np.minimum(d, spacing - d)
    return np.clip(width - d, 0, 1)


def etch(src, dst, width=1080, amber_q=0.995, gain=1.0):
    im = Image.open(src).convert('L')
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    g = np.asarray(im, np.float32) / 255
    g = ndimage.gaussian_filter(g, 1.2)
    # local contrast so dark photos still carry structure
    lo, hi = np.quantile(g, [0.02, 0.98])
    lum = np.clip((g - lo) / max(hi - lo, 1e-3), 0, 1)
    h, w = lum.shape
    # outlines: Sobel magnitude, thresholded and softened
    mag = np.hypot(ndimage.sobel(g, 0), ndimage.sobel(g, 1))
    edge = np.clip((mag - np.quantile(mag, 0.86)) / (np.quantile(mag, 0.985) - np.quantile(mag, 0.86) + 1e-6), 0, 1)
    edge = ndimage.gaussian_filter(edge, 0.6) * 0.95
    # texture mask: hatch only where the photo has structure, so flat sky and water stay black
    mean = ndimage.uniform_filter(g, 15)
    std = np.sqrt(np.clip(ndimage.uniform_filter(g * g, 15) - mean * mean, 0, None))
    tex = np.clip((std - np.quantile(std, 0.35)) / (np.quantile(std, 0.9) - np.quantile(std, 0.35) + 1e-6), 0, 1)
    # hatching: darker, textured parts of the subject get line layers (engraving shading)
    layers = [
        (0.62 * gain, 45, 8.0),
        (0.40 * gain, -45, 8.0),
        (0.22 * gain, 0, 6.0),
    ]
    tone = np.zeros_like(lum)
    for thr, ang, sp in layers:
        m = np.clip((thr - lum) / 0.08, 0, 1) * tex
        tone = np.maximum(tone, hatch(h, w, ang, sp) * m * 0.7)
    # flat bright areas (sky, water): sparse horizontal light streaks only
    flat = np.clip((lum - 0.7) / 0.2, 0, 1) * (1 - tex)
    streak = hatch(h, w, 90, 26, 0.9) * (ndimage.uniform_filter1d(np.random.default_rng(3).random(w).astype(np.float32), 120)[None, :] > 0.5)
    tone = np.maximum(tone, streak * flat * 0.35)
    line = np.clip(np.maximum(edge, tone), 0, 1)
    rgb = BG + (INK - BG) * line[..., None]
    if amber_q < 1:
        hot = g > np.quantile(g, amber_q)
        hot = ndimage.binary_dilation(hot, iterations=2)
        rgb[hot] = BG + (AMBER - BG) * np.maximum(line[hot], 0.6)[..., None]
    Image.fromarray(rgb.astype(np.uint8)).save(dst)
    print(dst, (w, h))


if __name__ == '__main__':
    a = sys.argv[1:]
    etch(a[0], a[1], int(a[2]) if len(a) > 2 else 1080, float(a[3]) if len(a) > 3 else 0.995, float(a[4]) if len(a) > 4 else 1.0)
