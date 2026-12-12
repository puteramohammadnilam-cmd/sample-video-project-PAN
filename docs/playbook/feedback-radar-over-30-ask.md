---
name: feedback-radar-over-30-ask
description: "RADAR may run past 30 s when the topic or content needs the time for viewers to understand (15 Nov 2026, replaces the ask-first rule of 14 Nov); never clip words to force 30 s, never pad"
metadata:
  node_type: memory
  type: feedback
  originSessionId: d35b832f-b960-4f19-91ee-1f444097670e
  modified: 2026-11-15T14:36:46.156Z
---

A RADAR may run longer than 30 s when the topic or content needs the time for viewers to understand it. User said on 15 Nov 2026: "remember that radar if the topic or content need more time or duration for the video, can do it for the viewers to understand better". This replaces the 14 Nov 2026 rule (Hospital Pasir Gudang 56% pick: "if need more than 30 to properly explain the audience to avoid confusion can just ask me next time").

**Why:** the user would rather ship a clear, longer RADAR than a confusing 30 s one ([[feedback-reading-time]], [[feedback-review-lessons]], [[feedback-long-term-mission]]). 30 s stays the default because longer RADARs lose watch ratio and followers ().

**How to apply:** Draft the script first, count words vs seconds (≤3 w/s). If a clear version fits in ≤30 s, build that; do not pad. If clarity needs more, build at the needed length without stopping to ask (user confirmed 15 Nov 2026 when asked "Should I still ask before a RADAR goes past 30 s?": "No, just build"). Say the planned length and what the extra seconds buy in the pitch, and report the final length at delivery. Extra seconds go to explanation (the why, each number, full sentences), not to a longer intro or more effects. Do not clip words or drop the "why" to force 30 s. `lengthRule` (studio/src/films/radar/lengthRule.ts) still flags anything over 30 s: treat the flag as a prompt to confirm the length is earned, not as a block.
