---
name: feedback-double-check-routine
description: "When the user says \"double check\", run the full routine: re-audit facts against fresh source fetches, every frame and both captions, judge boldness, then build a bolder fixed v2"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 931b7172-7306-40a5-940c-0ae0f95840b9
  modified: 2026-10-15T12:50:57.045Z
---

On 15 Oct 2026 the user first asked "double check ur work, the idea presented, bold? have anything more we can add? dont limit urself" (Laos jet RADAR). Then they said: "follow the same routine like what i did previously for work u done. after this when i say double check, u repeat it."

**Why:** the first double-check caught real errors in a delivered short: a wrong route on a receipt card, two people merged into one, local times without a time zone, and a missing Malaysian side. The user wants that rigour every time, not only when something looks wrong.

**How to apply: "double check" = this routine, unasked-for parts included:**
1. **Re-audit facts.** Re-fetch the primary reports. Check every on-screen string and every caption sentence against the claim table, one line at a time. Look for:
   - merged actors or events;
   - claims that contradict each other or don't add up (seat counts, totals);
   - event date vs article date;
   - missing time zones;
   - claims stated as fact that are really one side's allegation.
2. **Re-check every frame.** Render stills of every beat and look for overlaps, clipping and labels that need a legend. Check reading time (about 3 words/s).
3. **Check balance.** Ask whether the other side's reasons are shown fully (all of the grounds, not just one), and whether any unlabelled illustration could pass as a real document.
4. **Judge boldness.** Name what is generic. Propose stronger devices (real data, real imagery, history or pattern, quotes) and look for missing context that serves the key message.
5. **Build a v2.** Fix everything and add the upgrades without being asked again ("dont limit urself"). Keep v1 in a `_v1_ralat/` subfolder, rewrite both captions, update the claim table, re-render, and deliver.
6. **Report.** List the errors found first, then what's new, then any extras that weren't built and why.

Related: [[feedback-fact-audit]] [[feedback-push-creative-each-film]] [[feedback-design-placement]] [[feedback-reading-time]]
