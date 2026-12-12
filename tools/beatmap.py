"""Beat map of a song so PAKSI cuts and stamps land on the beat of a sound the user adds in TikTok later.

The user names the song and where the TikTok segment starts; every time in the JSON is relative to that start
(t=0 is the first frame of the video). The whole song is analysed so the tracker has context before the segment.

usage: ~/.paksi-venv/bin/python -I tools/beatmap.py <song.mp3|m4a|wav> [--start S] [--dur 60] [--meter 4]
           [--slug NAME] [--bpm-hint B] [--clicks clicks.wav] [--mix mix.wav]
       ~/.paksi-venv/bin/python -I tools/beatmap.py --selftest
Writes studio/public/beats/<slug>.json: {source, start, dur, bpm, beats[], downbeats[], hits[{t,s}], drops[{t,gain}]}
  beats/downbeats: seconds; hits: strongest onsets (s = 0..1); drops: beats where loudness jumps (gain in dB).
--clicks writes a click track alone (48 kHz): high click on bar lines, low click on beats, thump on drops.
--mix writes the same clicks over the song segment, for checking by ear.
"""
import argparse, json, re, subprocess, sys, tempfile, wave
from pathlib import Path

import numpy as np
import librosa
from scipy.ndimage import maximum_filter1d

SR = 22050
HOP = 256  # 11.6 ms per analysis frame, finer than one 60 fps video frame
FINE_HOP = 64  # 2.9 ms, for placing beats on the attack
OUT_SR = 48000
ROOT = Path(__file__).resolve().parent.parent
BEATS_DIR = ROOT / 'studio' / 'public' / 'beats'


def decode(path, sr):
    """Mono float32 samples via ffmpeg (handles mp3, m4a, wav alike)."""
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    y = np.frombuffer(raw, dtype=np.float32)
    if y.size < sr:
        sys.exit(f'beatmap: {path} decoded to under 1 s of audio')
    return y


def track(y, bpm_hint):
    env = librosa.onset.onset_strength(y=y, sr=SR, hop_length=HOP)
    tempo, frames = librosa.beat.beat_track(onset_envelope=env, sr=SR, hop_length=HOP, start_bpm=bpm_hint or 120.0,
                                            trim=False)  # keep beats in quiet intros, TikTok segments often start there
    fine = librosa.onset.onset_strength(y=y, sr=SR, hop_length=FINE_HOP, n_fft=512)
    beats = librosa.frames_to_time(frames, sr=SR, hop_length=HOP)
    return env, fine, beats + attack_offset(fine, beats)  # the tracker lands a frame or two after the real attack


def attack_offset(fine, beats, win=0.05):
    """Median offset (s) from each beat to the strongest fine-envelope attack within +-win."""
    fps, w = SR / FINE_HOP, int(win * SR / FINE_HOP)
    offs = [(int(np.argmax(fine[i - w:i + w + 1])) - w) / fps
            for i in (int(round(b * fps)) for b in beats) if w <= i < len(fine) - w]
    return float(np.median(offs)) if offs else 0.0


def fit_grid(fine, raw, t0, t1):
    """Constant-tempo grid (period, first beat) that best fits the attacks in [t0, t1]. Produced songs (and their
    slowed edits) keep one tempo, so a fitted grid beats per-beat tracking, which wobbles in build-ups and can slip a
    beat. ponytail: a live drummer drifts; check grid_fit_ms in the output and use --free if it is high."""
    seg = raw[(raw >= t0) & (raw < t1)]
    if len(seg) < 4:
        sys.exit('beatmap: fewer than 4 beats in the segment, nothing to fit')
    fps, env = SR / FINE_HOP, maximum_filter1d(fine, 5)  # +-2 bins (6 ms) of tolerance
    p0, best = float(np.median(np.diff(seg))), (-1.0, 0.0, 0.0)
    for p in p0 * np.linspace(0.97, 1.03, 301):
        phases = np.arange(0, p, 1 / fps)
        grid = t0 + phases[:, None] + p * np.arange(max(1, int((t1 - t0) / p)))[None, :]
        score = env[np.clip(np.round(grid * fps).astype(int), 0, len(env) - 1)].mean(1)
        k = int(np.argmax(score))
        if score[k] > best[0]:
            best = (float(score[k]), float(p), float(t0 + phases[k]))
    _, p, first = best
    return p, first + p * np.arange(int((t1 - first) / p) + 1)


def grid_fit(raw, grid, p):
    """Median distance (ms) from tracked beats to the grid, and the share of tracked beats a quarter beat off it."""
    raw = raw[(raw >= grid[0] - p / 2) & (raw <= grid[-1] + p / 2)]
    d = np.array([np.min(np.abs(grid - b)) for b in raw]) if len(raw) else np.array([0.0])
    return round(float(np.median(d)) * 1000, 1), round(float(np.mean(d > p / 4)), 2)


def kick_phase(y, beats, meter):
    """Which beat of each bar is beat one: the phase whose beats carry the most low-end (kick) attack.
    ponytail: assumes the kick marks beat one (true for pop, phonk, EDM); a song that breaks this needs --bar-at."""
    mel = librosa.feature.melspectrogram(y=y, sr=SR, hop_length=HOP, n_mels=64, fmax=8000)
    low = librosa.onset.onset_strength(S=librosa.power_to_db(mel[:6]), sr=SR, hop_length=HOP)  # kick and bass (< ~230 Hz)
    idx = np.clip(librosa.time_to_frames(beats, sr=SR, hop_length=HOP), 0, len(low) - 1)
    win = [low[max(0, i - 2):i + 3].max() for i in idx]
    return int(np.argmax([np.mean(win[p::meter]) if len(win[p::meter]) else 0 for p in range(meter)]))


def bar_phase(y, beats, drops, meter, bar_at):
    """Beat one: a manual --bar-at wins, then the biggest drop (drops land on bar one), then the kick."""
    big = [d for d in drops if d[0] >= 6.0]
    anchor = bar_at if bar_at is not None else (max(big)[1] if big else None)
    if anchor is None:
        return kick_phase(y, beats, meter)
    return int(np.argmin(np.abs(beats - anchor))) % meter


def find_drops(y, beats, top=6, min_gap=4.0, min_gain=4.0):
    """Beats where the next second is much louder than the two before it (the drop / the band coming in)."""
    rms = librosa.feature.rms(y=y, hop_length=HOP)[0]
    db = librosa.amplitude_to_db(rms + 1e-6)
    fps = SR / HOP
    found = []
    for b in beats:
        i = int(b * fps)
        if i < 2 * fps:  # no full 'before' window yet; the song's first note is not a drop
            continue
        before, after = db[max(0, i - int(2 * fps)):max(1, i - int(0.25 * fps))], db[i:i + int(fps)]
        if before.size and after.size:
            found.append((float(np.mean(after) - np.mean(before)), float(b)))
    picked = []
    for gain, t in sorted(found, reverse=True):
        if gain >= min_gain and all(abs(t - p[1]) >= min_gap for p in picked):
            picked.append((gain, t))
    return sorted(picked[:top], key=lambda p: p[1])


def strong_hits(env, pct=90, min_gap=0.2):
    """Onset peaks in the top (100 - pct)% of attack strength, at least min_gap apart."""
    frames = librosa.onset.onset_detect(onset_envelope=env, sr=SR, hop_length=HOP)
    if not len(frames):
        return []
    floor, peak = np.percentile(env[frames], pct), env[frames].max()
    hits, last = [], -1.0
    for f in frames:
        t = float(librosa.frames_to_time(f, sr=SR, hop_length=HOP))
        if env[f] >= floor and t - last >= min_gap:
            hits.append((t, float(env[f] / peak)))
            last = t
    return hits


def analyse(path, start=0.0, dur=60.0, meter=4, bpm_hint=None, bar_at=None, free=False):
    y = decode(path, SR)
    env, fine, raw = track(y, bpm_hint)
    t1 = min(start + dur, len(y) / SR)
    if free:
        beats = raw[(raw >= start - 1e-6) & (raw < t1)]
        p = float(np.median(np.diff(beats)))
    else:
        p, beats = fit_grid(fine, raw, start, t1)
    drops = find_drops(y, beats)
    phase = bar_phase(y, beats, drops, meter, None if bar_at is None else start + bar_at)
    fit_ms, off = grid_fit(raw, beats, p)
    r = lambda t: round(float(t) - start, 4)
    keep = lambda t: start - 1e-6 <= t < t1
    return {
        'source': Path(path).name, 'start': start, 'dur': round(t1 - start, 3), 'bpm': round(60 / p, 2),
        'meter': meter,
        'beats': [r(t) for t in beats],
        'downbeats': [r(t) for t in beats[phase::meter]],
        'hits': [{'t': r(t), 's': round(s, 3)} for t, s in strong_hits(env) if keep(t)],
        'drops': [{'t': r(t), 'gain': round(g, 1)} for g, t in drops],
        # ear-free check: median ms from librosa's own beats to ours, and the share of its beats that disagree
        'check': {'grid_fit_ms': fit_ms, 'tracker_disagrees': off, 'mode': 'free' if free else 'grid'},
    }


def tone(freq, dur, sr, decay):
    t = np.arange(int(dur * sr)) / sr
    return np.sin(2 * np.pi * freq * t) * np.exp(-decay * t)


def click_track(m, length, sr):
    out = np.zeros(int(length * sr))
    def put(t, sig, gain):
        i = int(round(t * sr))
        if 0 <= i < out.size:
            seg = sig[:out.size - i]
            out[i:i + seg.size] += gain * seg
    downs = set(m['downbeats'])
    for t in m['beats']:
        put(t, tone(1600 if t in downs else 1000, 0.05, sr, 90), 0.7 if t in downs else 0.45)
    for d in m['drops']:
        put(d['t'], tone(55, 0.35, sr, 9), 0.9)
    return out


def write_wav(path, x, sr):
    pcm = (np.clip(x, -1, 1) * 32767).astype('<i2')
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())


def selftest():
    """Synthetic 120 BPM groove (first beat at 0.37 s): hats only for 8 bars, then kick+snare+bass drop."""
    sr, bpm, first, n_beats, drop_beat = 44100, 120.0, 0.37, 64, 32
    beat_t = first + np.arange(n_beats) * 60 / bpm
    x = np.zeros(int((beat_t[-1] + 2) * sr))
    def put(t, sig, g):
        i = int(t * sr); x[i:i + sig.size] += g * sig[:x.size - i]
    rng = np.random.default_rng(1)
    hat = rng.standard_normal(int(0.03 * sr)) * np.exp(-np.arange(int(0.03 * sr)) / sr * 200)
    for k, t in enumerate(beat_t):
        put(t, hat, 0.15); put(t + 0.25, hat, 0.1)
        if k >= drop_beat:
            if k % 4 == 0: put(t, tone(55, 0.4, sr, 8), 0.9)
            if k % 4 == 2: put(t + 0.25, tone(55, 0.3, sr, 10), 0.5)  # kick on "3 and", so beat one stays strongest
            if k % 2 == 1: put(t, rng.standard_normal(int(0.12 * sr)) * np.exp(-np.arange(int(0.12 * sr)) / sr * 30), 0.35)
            put(t, tone(110, 0.45, sr, 3), 0.25)
    with tempfile.TemporaryDirectory() as d:
        p = Path(d) / 'synth.wav'
        write_wav(p, x / np.abs(x).max() * 0.9, sr)
        m = analyse(p, start=2.0, dur=40)
    truth = beat_t - 2.0
    near = lambda a, ts, tol: min(abs(a - t) for t in ts) <= tol
    assert abs(m['bpm'] - bpm) < 1.5, m['bpm']
    assert m['beats'][0] < 1.0, 'quiet intro trimmed'
    # trim=False extrapolates a beat or two past the song's end; only beats over music are checked
    music = lambda ts: [t for t in ts if t < truth[-1] + 0.1]
    assert all(near(b, truth, 0.015) for b in music(m['beats'])), 'beats off grid'
    assert all(near(d, truth[0::4], 0.015) for d in music(m['downbeats'])), 'downbeat phase wrong'
    assert m['drops'] and abs(m['drops'][0]['t'] - truth[drop_beat]) < 0.1, m['drops']
    print('selftest ok:', m['bpm'], 'bpm, drop at', m['drops'][0]['t'], 's (truth', round(truth[drop_beat], 3), ')',
          m['check'])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('song', nargs='?')
    ap.add_argument('--start', type=float, default=0.0, help='TikTok segment start in the song (s)')
    ap.add_argument('--dur', type=float, default=60.0, help='how much of the segment to map (s)')
    ap.add_argument('--meter', type=int, default=4, help='beats per bar')
    ap.add_argument('--bpm-hint', type=float, help='nudge the tracker, e.g. for slowed songs')
    ap.add_argument('--bar-at', type=float, help='a time (s, in the segment) that is beat one, if the guess is wrong')
    ap.add_argument('--free', action='store_true', help="keep the tracker's own beats instead of a constant-tempo grid")
    ap.add_argument('--slug', help='output name (default: song file name)')
    ap.add_argument('--clicks', help='write a click track wav (48 kHz)')
    ap.add_argument('--mix', help='write song segment + clicks wav (48 kHz)')
    ap.add_argument('--selftest', action='store_true')
    a = ap.parse_args()
    if a.selftest:
        return selftest()
    if not a.song or not Path(a.song).is_file():
        ap.error('song file not found')
    if a.start < 0 or a.dur <= 0 or a.meter < 1:
        ap.error('--start must be >= 0, --dur > 0, --meter >= 1')
    m = analyse(a.song, a.start, a.dur, a.meter, a.bpm_hint, a.bar_at, a.free)
    slug = a.slug or re.sub(r'[^a-z0-9]+', '_', Path(a.song).stem.lower()).strip('_')
    BEATS_DIR.mkdir(parents=True, exist_ok=True)
    out = BEATS_DIR / f'{slug}.json'
    out.write_text(json.dumps(m, indent=1))
    print(f"{out.relative_to(ROOT)}: {m['bpm']} bpm, {len(m['beats'])} beats, {len(m['downbeats'])} bars, "
          f"drops {[d['t'] for d in m['drops']]}, check {m['check']}")
    if m['check']['grid_fit_ms'] > 20 or m['check']['tracker_disagrees'] > 0.2:
        print('beatmap: WARNING beats do not sit cleanly on one tempo here; check the --mix by ear or try --free')
    if a.clicks or a.mix:
        clicks = click_track(m, a.dur, OUT_SR)
        if a.clicks:
            write_wav(a.clicks, clicks, OUT_SR)
        if a.mix:
            song = decode(a.song, OUT_SR)[int(a.start * OUT_SR):int((a.start + a.dur) * OUT_SR)]
            n = min(song.size, clicks.size)
            write_wav(a.mix, 0.6 * song[:n] / (np.abs(song[:n]).max() + 1e-9) + clicks[:n], OUT_SR)


if __name__ == '__main__':
    main()
