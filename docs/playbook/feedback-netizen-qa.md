---
name: feedback-netizen-qa
description: "Before rendering a FOKUS (esp. money/markets), run a netizen Q&A pass, i.e. list the viewers' likely questions, answer each with parallel research agents, change the story to fit; user 16 Nov 2026 \"this is not a simple narrative\""
metadata:
  node_type: memory
  type: feedback
  originSessionId: 406a9106-f0b9-4853-a653-55914cfc1387
  modified: 2026-11-16T01:01:05.672Z
---

On 16 Nov 2026, after two rounds on the FOKUS KWSP dan Nvidia, the user stopped the render: "try to become the netizen, ask questions and then try to find the answers by checking the facts. deploy sub agents… this is not a simple narratives". The pass changed the film. Nvidia's 6–13 Nov fall turned out to be Nvidia-only, since chip peers rose that week. The 13F history showed KWSP has held Nvidia since 2017, and that the purchase price is not disclosed. The "18 Nov House briefing" was found to be unconfirmed.

**Why:** the audience comments with "betul ke?", "rugi ke?" and "sebab apa?" (). A one-line narrative looks naive when the first comment answers it better.

**How to apply:**
1. For every FOKUS, and any RADAR on money, markets or probes, write 10–15 questions in the viewers' own words before the final render. Save them in `research/<slug>_netizen_qa.md`.
2. Split the questions into 3 clusters (for example market, our money, probe and Malaysia). Send one Sonnet agent per cluster, time-boxed at about 12 minutes ([[feedback-fast-research]]). Do the primary-data pulls myself (SEC 13F, Nasdaq prices).
3. Verify each answer that will go on screen with a second source. Mark the rest "caption only" or "don't claim".
4. Show the user the Q&A table and the proposed story changes, and wait for a go before rendering.

Related: [[feedback-fact-audit]] [[feedback-double-check-routine]] [[ref-epf-13f]]
