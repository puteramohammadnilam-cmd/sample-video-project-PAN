---
name: feedback-fast-research
description: "Research must be fast — time-boxed (~10–15 min), narrow scope, parallel small agents, file written incrementally; user found a 70+ min research wait unacceptable (13 Oct 2026)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 3c0c1031-2a5e-4451-bf4e-622a062ec43c
  modified: 2026-10-13T08:03:23.582Z
---

On 13 Oct 2026, a single research agent for a side project episode 2 (Lee Chong Wei) ran for more than 70 minutes. The user said: "make sure the research dont take this long. what a crazy time long to wait." Episode 1's research took about 25 minutes, which was also slow.

**Why:** the user waits on research before approving hooks and facts, and long waits stall the whole pipeline.

**How to apply:**
- **Time-box:** every research agent gets a hard budget of about 10–15 minutes and about 25 tool calls. The prompt must say "stop and write the file when the budget is reached".
- **Scope to the edit only:**
  - 6–8 on-screen facts
  - the dossier fields
  - one motto
  - 2–3 photo leads
  - 5 footage URLs

  No exhaustive empire maps or deep background.
- **Parallelise:** split the work into 2–3 small agents run in one message:
  - facts and dossier
  - motto and photos
  - footage links
- **Search mode:** use "standard" by default; switch to "extended" only for a specific stubborn fact.
- **Write as you go:** append findings to the file as they are found, so partial results are usable.
- **Check in:** if an agent passes about 20 minutes, message it to wrap up. Don't wait silently.
- **Overlap:** while facts research runs, start footage and photo work in parallel.

Related:
