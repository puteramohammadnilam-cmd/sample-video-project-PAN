---
name: feedback-roundup-5s-per-country
description: "Multi-country roundups hold each country ~5 s (seal + title + paragraph together); viewers pause to read; don't time cards at 3 words/s"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 42575578-5f40-407b-aff2-9838ad417fb5
  modified: 2026-11-12T01:01:35.287Z
---

On 12 Nov 2026 the 12-country RADAR DUNIA roundup came out at 248 s because each card was timed at 3 words/s after a separate 2.7 s seal beat. The user replied: "wtf each u just stay around 5 seconds jelah bro to give viewers to read haha".

**Why:** a roundup is a pause-and-read format, and every country at ~15–20 s made it drag. Five seconds each keeps the flow, and viewers who want the paragraph pause the video.

**How to apply:**
- For roundups with many stops, each country holds about 5 s. The seal goes upper left on its own land, and the card (n/N + country, title, paragraph, source) sits right under it, both on screen at once.
- Template: `stories_dunia12.tsx`, with HOLD_S 5, the camera pose solved so the seal lands at SEAL_AT, and a gradient scrim under the card only. 12 stops ran about 105 s.
- This overrides [[feedback-reading-time]] for roundup cards only. Single-story RADARs still use the reading-time rule.
- Moves stay at least 2.5 s. 2.4 exactly tripped the slow-camera rule on float rounding.

Related: [[paksi-radar-dunia-roundup]] [[feedback-calm-intro]]
