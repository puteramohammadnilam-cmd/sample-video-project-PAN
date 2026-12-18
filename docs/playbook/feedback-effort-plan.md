---
name: feedback-effort-plan
description: Token plan since 18 Dis 2026 — skills set session effort per phase: pitch/recent news high, build medium, audit high, deliver medium
metadata:
  type: feedback
---

Each PAKSI skill sets this session's effort itself with `set_session_effort {session_id: "self"}` as its first call:
- paksi-pitch (incl. "recent news" titles list): **high**
- build, after the user's pick: **medium** (template reuse; tsc, slop.py, stills catch mechanical errors). Stay high for a new engine component, an engine bug or 3R wording.
- paksi-audit: **high**
- paksi-deliver: **medium**

**Why:** user wants to save tokens on 2D videos without losing quality (18 Dis 2026). Judgement steps (freshness, facts, device choice) need high; a wrong fact costs a re-render, which wipes the saving.

**How to apply:** the user naming an effort for a post wins over the plan. Raising effort may show an app prompt; that is expected. Codex/cloud runs have no such tool: skip. See [[paksi-skills]].
