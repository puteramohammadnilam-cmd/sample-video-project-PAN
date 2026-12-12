---
name: feedback-summary-styles
description: "Closing summary for new RADARs (1 Nov 2026) - 4 styles (log, map, known, panel) picked by story detail and chained when useful; replaces the paper RINGKASAN card"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 7dea4f51-5a88-4440-980a-13d029c7f9e5
  modified: 2026-11-01T18:29:14.988Z
---

User, 1 Nov 2026, after seeing 4 summary designs on their phone: "i think all should implement depends on the detail of the story. sometimes we need to put all style so people can understand better."

**DEFAULT from 2 Nov 2026** (user: "ok now will implement automatic in the future"):
- Every new RADAR closes with `summary`.
- I pick the beat chain myself, without asking.
- A RADAR gets 1 or 2 beats so it stays at 28 s or under. A full chain goes only to detail-heavy stories or FOKUS.
- The closing question still needs the user's OK ([[feedback-closing-question]]).
- Full-stack template: `makeDemo` in `demo/missionDemo.tsx`.

**Why:** different stories carry different detail (times, places, confirmed vs unknown). One fixed card loses it, and chaining styles helps viewers understand.

**How to apply (new RADARs):** use `Story.summary = {beats, ask, credit, contoh?}` (`films/radar/summary/`). The paper card is now optional.
- Pick each beat by what the story has:
  - `log`: there is a time order.
  - `map`: facts sit at different places. Use real lat/lon; the engine projects them and checks the frame.
  - `known`: something is confirmed and something is still unknown. It's the best last beat.
  - `panel`: plain APA / SIAPA / BILA / BERAPA; the calm-tone default.
- The question goes on the last beat only.
- Duration per beat = max(animation `minSOf`, words/3 + 0.6).
- Sources go in `credit`.
- Chains add length (night demo: 3 beats ≈ 20 s, total 34 s, over the 28 s RADAR guide). Use a full chain only when the detail needs it, or for FOKUS.
- `summaryRule` enforces order, counts, ask, durations and in-frame map places.

Built by parallel agents ([[feedback-parallel-agents]]). Phone-size previews: `studio/out/_mockups/summary/`. Related: [[paksi-mission-briefing]], [[feedback-reading-time]], [[feedback-closing-question]].

**scale (2 Nov 2026):** fifth beat kind, `summary/Scale.tsx`: amounts on one rail drawn to true scale (pay, prices, fares), leaders tie rows to their true spot. First used on stories_gajikilang.tsx.
