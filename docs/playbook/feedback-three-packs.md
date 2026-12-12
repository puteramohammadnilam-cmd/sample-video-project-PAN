---
name: feedback-three-packs
description: Since 22 Nov 2026 every post ships as 3 packs in subfolders, 1_NO_MUSIC (TikTok), 2_MUSIC (copyright-free), 3_IG (PAKSI motion carousel), sorted by tools/organize.py
metadata:
  type: feedback
---

User, 22 Nov 2026: "keep this as ig paksi format. so we have tiktok and ig of it's own format. next time have 3 types of content ... 1 with no music, 1 with no copyright music, 1 with ig format, put it under a folder to avoid confusion".

- `1_NO_MUSIC/`: nomusic mp4 (+10 MB), cover, TikTok + Threads captions. For TikTok; the user adds a trending sound.
- `2_MUSIC/`: phonk mp4 (+10 MB), cover, captions with the CC credit. For Threads through Buffer.
- `3_IG/`: the PAKSI IG format, a motion carousel of 4:5 video slides with caption_ig + first_comment. The user posts it by hand.
- Build into the root, then run `python3 tools/organize.py <folder>` last. post.py finds videos inside the packs.

**Why:** TikTok and IG now each have their own format. Loose files in one folder caused confusion.
**How to apply:** every delivery builds all 3 packs (paksi-deliver §5). The IG kit and motion rules are in the skill; the reference build is the Harimau Sungai Siput folder (organized 22 Nov). Related:, [[feedback-10mb-pair]], [[feedback-output-folders]],.
