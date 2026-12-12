---
name: feedback-no-ai-tells
description: "User doesn't want PAKSI work to read as Claude or AI made; captions and on-screen copy follow the the house writing-style rules, and each film varies its look"
metadata:
  node_type: memory
  type: feedback
  originSessionId: dd853dff-eaf7-4384-a410-7208d8cc500e
  modified: 2026-10-25T12:53:09.634Z
---

On 14 Oct 2026 the editor said, half joking, that they'd like people not to recognise the work as Claude or Opus work.

**Why:** an obvious AI or template feel costs trust and reach for a news page.

**How to apply:**
- Load the `the house writing-style rules` skill for captions and on-screen copy, and follow it:
  - casual, direct, human Malay
  - short paragraphs
  - no em dashes, en dashes or hyphens used as connectors
  - no "·" or "→" decoration, no slash shortcuts
  - no bullet lists in TikTok captions
  - no emoji
  - no "bukan X, tapi Y" reframes
  - no mic-drop endings
- Drop the "13//OKT//2026 |" stamp from caption text. It stays on screen as the brand stamp.
- Keep the RADAR brand recognisable, but give each short its own hero device so it doesn't look like a template. Examples: X-ray scan, 3D OSM city blocks, split-flap board.
- Honesty limits:
  - keep "ilustrasi" labels and source credits
  - don't claim "no AI used"
  - if a video ever contains realistic AI-generated imagery or voice, TikTok's AI label is still required (RADAR maps and graphics don't need it)

**Anti-slop kit (25 Oct 2026, user asked for all five):**
- `tools/slop.py` lints captions and on-screen strings (FAIL = banned tell, WARN = structure). It runs in paksi-audit §6 and the paksi-deliver verify block. Add any new tell the user spots to `BANNED` the same day.
- `studio/out/_video-log.md` has sameness columns (hero device family, cover, closing question, hero SFX, song) with rules in its header. Pitch and audit check the last 5 rows. The data showed every RADAR used the same whoosh, type, ping and impact kit, and 3 of the last 5 were 3D dioramas.
- Real-artifact gate: every post shows at least one piece of real-world material.
- Visual-slop checklist in audit §4, plus a "slop sniff" subagent on every double check.
- Caption shape: inline attribution, 2 bracket citations max, varied openers and lengths.

Related: [[paksi-short-edition]] [[feedback-house-style-cukai]] [[feedback-reply-in-english]] [[paksi-skills]]
