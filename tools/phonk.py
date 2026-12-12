#!/usr/bin/env python3
"""Phonk version of a delivered PAKSI post, for Instagram and Threads.

  python3 tools/phonk.py <out-folder> --mood dark|calm [--track N] [--offset S]

Mixes one of the CC phonk tracks in studio/public/shared/music under the finished
*_nomusic.mp4 (SFX duck the music), finishes to -14 LUFS / 48 kHz and writes
  PAKSI_<slug>_phonk.mp4, caption_tiktok_ig_phonk.txt, caption_threads_phonk.txt (credit added).
Rotation: skips the last 4 tracks in studio/out/_phonk-log.tsv. Free tracks only, no ElevenLabs.
"""
import json, os, subprocess, sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MUSIC = ROOT / "studio/public/shared/music"
LICENSES = ROOT / "studio/public/shared/assets/licenses.json"
LOG = ROOT / "studio/out/_phonk-log.tsv"
VENV_PY = Path.home() / ".paksi-venv/bin/python"
MOODS = {  # by ear: dark = hard drums for crime, war, security; calm = atmospheric for money, politics, courts
    "dark": [1, 5, 6, 9],
    "calm": [2, 3, 4, 7, 8],
}
RECENT = 4
MUSIC_GAIN = 0.35  # bed under the SFX before loudness finish
COVER_S = 0.5      # first drop lands as the cover card ends
FADE_S = 1.5


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"{cmd[0]} failed: {r.stderr.strip()[-600:]}")
    return r.stdout


def track_file(n):
    files = sorted(MUSIC.glob(f"phonk_{n:02d}_*"))
    pick = next((f for f in files if f.suffix == ".mp3"), files[0] if files else None)
    if not pick:
        sys.exit(f"no phonk track {n:02d} in {MUSIC}")
    return pick


def recent_tracks():
    if not LOG.exists():
        return []
    return [int(l.split("\t")[1]) for l in LOG.read_text().splitlines()[-RECENT:] if "\t" in l]


def pick_track(mood):
    recent = recent_tracks()
    pool = [n for n in MOODS[mood] if n not in recent] or [n for n in MOODS[mood] if n != (recent or [0])[-1]]
    used = {n: i for i, n in enumerate(recent)}  # least recently used first
    return sorted(pool, key=lambda n: used.get(n, -1))[0]


def first_drop(track):
    """Seconds of the track's first loudness drop, via tools/beatmap.py; 0 if unavailable."""
    if not VENV_PY.exists():
        return 0.0
    slug = f"_phonk_probe_{track.stem}"
    out = ROOT / f"studio/public/beats/{slug}.json"
    r = subprocess.run([str(VENV_PY), "-I", str(ROOT / "tools/beatmap.py"), str(track),
                        "--start", "0", "--dur", "60", "--slug", slug], capture_output=True, text=True)
    if r.returncode or not out.exists():
        print(f"beatmap failed, starting track at 0: {r.stderr.strip()[-200:]}")
        return 0.0
    drops = json.loads(out.read_text()).get("drops", [])
    out.unlink()
    return float(drops[0]["t"]) if drops else 0.0


def credit(track):
    lic = json.loads(LICENSES.read_text())
    entry = lic.get(f"music/{track.name}") or next(
        (v for k, v in lic.items() if k.startswith(f"music/{track.stem.rsplit('.', 1)[0]}")), None)
    if not entry:
        sys.exit(f"{track.name} missing from licenses.json; never post an uncredited track")
    short = f"Muzik: {entry['author']}, {entry['license']}"
    return entry["credit"], short


def main(a):
    if not a or "--mood" not in a:
        sys.exit(__doc__)
    folder = Path(a[0]).resolve()
    mood = a[a.index("--mood") + 1]
    if mood not in MOODS:
        sys.exit(f"--mood must be one of {', '.join(MOODS)}")
    vids = sorted(folder.glob("*_nomusic.mp4"))
    if len(vids) != 1:
        sys.exit(f"need exactly one *_nomusic.mp4 in {folder}")
    src = vids[0]
    n = int(a[a.index("--track") + 1]) if "--track" in a else pick_track(mood)
    track = track_file(n)
    offset = float(a[a.index("--offset") + 1]) if "--offset" in a else max(0.0, first_drop(track) - COVER_S)
    dur = float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)]))

    slug = src.name.removesuffix("_nomusic.mp4")
    raw = folder / "_raw" / f"{slug}_phonk_raw.mov"  # PCM audio so finish.sh measures an uncompressed mix
    out = folder / f"{slug}_phonk.mp4"
    raw.parent.mkdir(exist_ok=True)
    fx = (f"[1:a]atrim=start={offset:.3f},asetpts=PTS-STARTPTS,volume={MUSIC_GAIN}[m];"
          "[0:a]asplit[v][sc];"
          "[m][sc]sidechaincompress=threshold=0.05:ratio=4:attack=5:release=300[md];"
          f"[v][md]amix=inputs=2:duration=first:normalize=0,afade=t=out:st={dur - FADE_S:.3f}:d={FADE_S}[a]")
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(src), "-i", str(track),
         "-filter_complex", fx, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "pcm_s16le",
         str(raw)])
    r = subprocess.run(["zsh", str(ROOT / "tools/finish.sh"), str(raw), str(out)],
                       capture_output=True, text=True, env={**os.environ, "NO_MOBILE": "1"})
    if r.returncode:
        sys.exit(f"finish.sh failed: {r.stderr.strip()[-600:]}")
    print(r.stdout.strip())

    long_credit, short_credit = credit(track)
    for name, line, limit in (("caption_tiktok_ig", long_credit, 2200), ("caption_threads", short_credit, 500)):
        text = (folder / f"{name}.txt").read_text().strip() + f"\n\n{line}\n"
        (folder / f"{name}_phonk.txt").write_text(text)
        if len(text.strip()) > limit:
            print(f"WARN {name}_phonk.txt is {len(text.strip())} chars > {limit}; shorten before posting")

    with LOG.open("a") as f:
        f.write(f"{date.today()}\t{n}\t{track.name}\t{mood}\t{offset:.2f}\t{folder.name}\n")
    print(f"phonk #{n:02d} {track.name} from {offset:.2f}s ({mood}) -> {out.name}")


if __name__ == "__main__":
    main(sys.argv[1:])
