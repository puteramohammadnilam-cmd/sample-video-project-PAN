---
name: feedback-disk-recheck
description: "On ENOSPC, re-run df and carry on; never stop and wait for the user to free space"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 356ff9f2-8f42-44d4-9944-c6ae9672176c
  modified: 2026-12-04T02:33:09.303Z
---

On 4 Dec 2026 a stills bundle hit ENOSPC and I stopped to ask the user to free space. The user said: "there's always space". A re-check showed 6.6 GB free. The space had been full only for a moment, while a bundle was copying (each Remotion bundle copies about 3 GB of public/).

**Why:** stopping cost the user time before a noon post. The full disk was a passing peak, not the real state.

**How to apply:**
- On ENOSPC, remove my own leftover `remotion-webpack-bundle-*` in $TMPDIR, run `df -h /System/Volumes/Data` and retry.
- Only ask the user if free space stays under about 4 GB after that.
- Never run two bundles (stills, render or IG) at the same time.

Related: [[paksi-assets-wiped]]

**4 Dec 2026, under ~3 GB free:** bundling copies public/ (3.2 GB). Build a slim hard-linked copy (no extra disk): skip *.mp4/*.mov/*.webm/_src, other stories' public/radar/<slug> dirs and top-level film dirs; then `PUBLIC_DIR=<slim> node tools/stills.mjs …` and `npx remotion render … --public-dir=<slim>` (~390 MB bundle). Disk can still drop to ~100 MB from outside work (macOS update snapshot): then ask the user to free space.

**7 Dis 2026:** two of my own stills bundles (3.3 GB and 2.0 GB) filled the disk and even Bash could not start. I freed them via the Terminal panel (run_in_terminal). I checked that the other remotion bundle belonged to a running a side project render (its public/ was empty) and left it alone. Now use `studio/bundle_once.mjs` (bundle once, stills or renders, deletes the bundle in `finally`).
