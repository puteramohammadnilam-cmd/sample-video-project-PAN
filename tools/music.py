"""Quiet bed for PAKSI films: one piano-like chord at 128 BPM, struck softly once per bar.
Usage: python3 -I tools/music.py <seconds> <out.wav> [seed]"""
import sys, wave
import numpy as np
from scipy.signal import lfilter

SR = 44100
BPM = 128
BAR = 4 * 60 / BPM
CHORD_HZ = [146.83, 220.00, 277.18, 329.63, 440.00]  # D3 A3 C#4 E4 A4: Dmaj9 without the third doubled

def piano(freq, dur, vel):
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for h in range(1, 7):
        f = freq * h * (1 + 0.0004 * h * h)  # slight string inharmonicity
        decay = 1.6 + 0.9 * h
        out += (0.55 ** (h - 1)) * np.sin(2 * np.pi * f * t) * np.exp(-decay * t)
    attack = np.minimum(1, t / 0.012)
    return vel * out * attack

def main():
    seconds, path = float(sys.argv[1]), sys.argv[2]
    rng = np.random.default_rng(int(sys.argv[3]) if len(sys.argv) > 3 else 7)
    n = int((seconds + 4) * SR)
    mix = np.zeros(n)
    bar = 0
    while bar * BAR < seconds + 2:
        start = int(bar * BAR * SR)
        vel = 0.7 + 0.2 * rng.random()
        for i, f in enumerate(CHORD_HZ):
            note = piano(f, 4.0, vel * (0.9 - 0.08 * i))
            s = start + int(i * 0.018 * SR * rng.random())  # tiny human roll
            seg = note[: max(0, min(len(note), n - s))]
            mix[s : s + len(seg)] += seg
        if bar % 2 == 1:  # a soft high A on the offbeat every other bar
            s = start + int(2.5 * 60 / BPM * SR)
            note = piano(880.0, 3.0, 0.25 * vel)
            seg = note[: max(0, min(len(note), n - s))]
            mix[s : s + len(seg)] += seg
        bar += 1
    # gentle one-pole low-pass for warmth
    a = np.exp(-2 * np.pi * 2800 / SR)
    y = lfilter([1 - a], [1, -a], mix)
    y = y[: int(seconds * SR)]
    fade = int(3 * SR)
    y[:int(1.5 * SR)] *= np.linspace(0, 1, int(1.5 * SR))
    y[-fade:] *= np.linspace(1, 0, fade)
    y = 0.5 * y / (np.max(np.abs(y)) + 1e-9)
    stereo = np.stack([y, np.roll(y, int(0.011 * SR))], axis=1)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((stereo * 32767).astype("<i2").tobytes())
    print(f"wrote {path} {seconds:.1f}s")

main()
