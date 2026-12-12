---
name: feedback-parallel-agents
description: "User (1 Nov 2026) wants multi-step builds split across parallel agents, model matched to each piece's difficulty, for speed"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 7dea4f51-5a88-4440-980a-13d029c7f9e5
  modified: 2026-11-01T11:14:18.739Z
---

User, mid-build on 1 Nov 2026: "use multiple agents to finish ur job with each of their own difficulty and much faster later on".

**Why:** speed. Long single-thread builds feel slow to them (same root as [[feedback-fast-research]]).

**How to apply:** for any job with 2+ independent pieces, split it into background agents in one message:
- Model by difficulty: Sonnet for code and geometry, Haiku for read-only lookups and simple QA. Keep integration, final review and memory on the main thread.
- Give each agent exact file ownership, so two never write the same file, plus a shared schema when one consumes another's output.
- Time-box each agent to about 15 min and ask for a verified report.
- Do the integration and proof (stills or render) yourself after they land.
