---
name: feedback-mb-clip-every-part
description: Every budget/speech series part carries the speaker's real live clip: his face when the live shows it, otherwise his audio over the slide (19 Nov 2026)
metadata:
  type: feedback
---

For Edisi Khas parts built from a speech (Belanjawan Johor 2027), each part includes a real clip of the Menteri Besar saying that part's key line: use a cut where his face is on screen if the live video has one; if that passage only shows slides, use his audio over the official slide.

**Why:** user, 19 Nov 2026: "make sure the menteri besar speech with his face put it on live, if cannot, just his audio also can". Also asked to build several parts at once with subagents, double check, and consult Fable on visuals.

**How to apply:** clip agents scan framing (scene detect) and prefer MB-on-camera windows; the clip scene labels "SUARA ..." when it is audio over a slide. Build multi-part batches in parallel (research agent + builder agent per part), Fable reviews all plans in one batch, independent fact check per part, last-frame check (paksi-audit §5). Live: research/media/bkj2027/live.mp4. Related: [[feedback-edisi-khas-closing]] [[paksi-video-clips]] [[feedback-fable-review]] [[feedback-parallel-agents]]
