#!/usr/bin/env python3
"""Sort a finished PAKSI output folder into its three posting packs (user, 22 Nov 2026).

  <folder>/1_NO_MUSIC/   TikTok: *_nomusic.mp4 + caption_tiktok_ig.txt + caption_threads.txt + cover (+ 10mb no-music)
  <folder>/2_MUSIC/      copyright-free music: *_phonk.mp4 + caption_*_phonk.txt + cover (+ 10mb phonk)
  <folder>/3_IG/         IG carousel: slide MP4s (*_igm_N.mp4) + caption_ig.txt + first_comment.txt (+ _preview)
  <folder>/_raw/         untouched

Run LAST, after render, phonk.py and the IG render. Files are moved, never deleted; the cover is copied
into both video packs. Safe to re-run (only loose files in the folder root are moved).
Usage: python3 tools/organize.py studio/out/<folder> [--dry]
"""
import shutil
import sys
from pathlib import Path

PACKS = {
    "1_NO_MUSIC": ["*_nomusic.mp4", "caption_tiktok_ig.txt", "caption_threads.txt", "10mb/*_nomusic_10mb.mp4"],
    "2_MUSIC": ["*_phonk.mp4", "caption_tiktok_ig_phonk.txt", "caption_threads_phonk.txt", "10mb/*_phonk_10mb.mp4"],
    "3_IG": ["*_igm_*.mp4", "caption_ig.txt", "first_comment.txt", "_preview_ig.mp4"],
}
COVER = "*_cover.png"


def plan(folder: Path) -> list[tuple[Path, Path, bool]]:
    """(src, dst, copy?) for every loose file that belongs in a pack."""
    moves = []
    for pack, pats in PACKS.items():
        for pat in pats:
            for src in sorted(folder.glob(pat)):
                moves.append((src, folder / pack / src.name, False))
    for cover in sorted(folder.glob(COVER)):
        moves += [(cover, folder / p / cover.name, True) for p in ("1_NO_MUSIC", "2_MUSIC")]
    return moves


def main(argv: list[str]) -> None:
    if not argv or not Path(argv[0]).is_dir():
        sys.exit(__doc__)
    folder = Path(argv[0]).resolve()
    dry = "--dry" in argv
    moves = plan(folder)
    covers = {s for s, _, c in moves if c}
    for src, dst, copy in moves:
        print(f"{'copy' if copy else 'move'} {src.relative_to(folder)} -> {dst.relative_to(folder)}")
        if dry:
            continue
        dst.parent.mkdir(exist_ok=True)
        if dst.exists():
            sys.exit(f"refusing to overwrite {dst.relative_to(folder)}; move it aside first")
        (shutil.copy2 if copy else shutil.move)(src, dst)
    if not dry:
        for c in covers:  # cover now lives in both packs; keep a root copy out of the way in _raw
            (folder / "_raw").mkdir(exist_ok=True)
            shutil.move(c, folder / "_raw" / c.name)
        tenmb = folder / "10mb"
        if tenmb.is_dir() and not any(tenmb.iterdir()):
            tenmb.rmdir()
    missing = [p for p in PACKS if not (folder / p).is_dir() or not any((folder / p).glob("*.mp4"))]
    print("packs missing a video:", ", ".join(missing) if missing else "none")


if __name__ == "__main__":
    main(sys.argv[1:])
