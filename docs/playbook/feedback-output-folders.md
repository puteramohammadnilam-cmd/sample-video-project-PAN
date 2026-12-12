---
name: feedback-output-folders
description: "PAKSI deliverables go in per-video folders under studio/out (date_Title), each with the mp4s, the cover, both captions and a _raw subfolder"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-11T12:03:47.248Z
---

On 11 Oct 2026 the user asked for studio/out to be organised into subfolders, one per video.

**Layout:**
```
studio/out/<YYYY-MM-DD>_<Title-With-Hyphens>/
  PAKSI_<slug>_mobile.mp4   ← the file to post
  PAKSI_<slug>_nomusic_mobile.mp4 ← same, no music bed (add a trending sound in-app)
  PAKSI_<slug>.mp4          ← full quality
  PAKSI_<slug>_cover.png
  caption_tiktok_ig.txt     ← copy of src/films/<slug>/post.txt
  caption_threads.txt       ← copy of src/films/<slug>/post_short.txt
  _raw/PAKSI_<slug>_raw.mp4
```

**Why:** the user keeps only current videos and wants each one self-contained and ready to post. On the same day they had all the older outputs moved to the Trash (folder `PAKSI_out_lama_2026-10-11`).

**How to apply:**
- After `tools/finish.sh` (which writes to the studio/out root), move the outputs into the film's dated folder.
- Copy both captions in. Re-copy them whenever post.txt or post_short.txt changes, or a re-render overwrites the files.
- When removing old outputs, move them to the Trash; never `rm`.

Related: [[feedback-house-style-cukai]] [[feedback-audio-48k]]

**Update 12 Oct 2026:** music versions are no longer made; only the `_nomusic` files go in the folder ([[feedback-nomusic-reuse-sfx]]).

**Update 22 Nov 2026:** the folder now splits into three packs, 1_NO_MUSIC / 2_MUSIC / 3_IG, plus _raw. See [[feedback-three-packs]].

**Update 23 Nov 2026:** user asked to clear room; all 84 output folders before 23 Nov plus _stills, _compare, _wip, _renderlogs and render logs were permanently deleted (user picked permanent over Trash, since Trash frees no space on the same drive). Old mp4s no longer exist; any re-edit of an older post needs a re-render from studio/src. _video-log.md and _phonk-log.tsv kept.

**Folder link in every delivery (user, 23 Nov 2026: "next time pls give me link location folder"):** every delivery message gives the output folder as a clickable markdown link (path relative to the project root, e.g. [studio/out/<folder>](studio/out/<folder>)) plus links to each pack (1_NO_MUSIC, 2_MUSIC, 3_IG), and reveals it in Finder (mcp__ccd_host__reveal_path) when that tool is available. A bare backtick path is not enough.
