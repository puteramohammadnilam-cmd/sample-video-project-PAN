---
name: feedback-topic-approval-first
description: "Always show the topic pitch and wait for the user's pick before building, even when they say \"insert it right now\""
metadata:
  node_type: memory
  type: feedback
  originSessionId: 18e6af30-57a3-4ef8-988d-9e73ee7ed231
  modified: 2026-10-23T01:10:00.050Z
---

On 23 Oct 2026 the user asked "what's next best breaking news can go viral with 3d elements insert it right now". Claude picked the Pontian Singapore-waste story on its own and started building the 3D set. The user stopped it: "u know right i want to see topic first?"

**Why:** the user owns the editorial choice. Words like "right now" or "go" are about speed once a topic is chosen, not permission to skip the pick.

**How to apply:** for any "what's next / new story" request, scan the news, write the full pitch in the message ([[feedback-full-pitch-text]], [[feedback-pitch-by-format]], with freshness and overlap notes first per [[feedback-topic-freshness]]), and stop for the user's pick. Research agents can run in the background while you wait, but don't write story or 3D code until the user picks.
