---
name: feedback-10mb-pair
description: "since 20 Nov 2026 every delivered post also gets two 1080p files under 10 MB, no-music and its own phonk mix"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 0580f7e1-bd2e-463c-9ecf-5a35573b3bff
  modified: 2026-11-20T03:40:10.277Z
---

User, 20 Nov 2026 (Edisi Khas batch 2): "give me 1080p below 10mb size ... the 1080p have 2 type ok. no music and the customised music". Each post also gets `<folder>/10mb/PAKSI_<slug>_nomusic_10mb.mp4` and `PAKSI_<slug>_phonk_10mb.mp4`. The phonk mix comes from `tools/phonk.py` with one track picked per video by topic, no repeats in a batch.

**Why:** small files the user can move to the phone and post anywhere; the full-size files stay for TikTok and archive.

**How to apply:** after the full renders, run phonk.py per folder (`--track N` to match the topic: gym phonk for sport, house for money, synthwave for politics, atmospheric for health, soft CC0 for religion). Top up any mix under -14.6 LUFS with volume plus `alimiter=limit=0.84`. Then encode both with 2-pass x264 to about 9.4 MB: 1080x1920, 30 fps, high@4.2, AAC 128k at 48 kHz. Send the two 10 MB files plus the cover. Related: [[feedback-1080p-only]],, [[feedback-song-rotation]], [[ref-drive-upload]].
