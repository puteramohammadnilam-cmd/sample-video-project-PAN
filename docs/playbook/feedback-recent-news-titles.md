---
name: feedback-recent-news-titles
description: "\"Recent news\" ask = default last 24 h, unposted, titles only, in 3 views: by category, then RADAR vs FOKUS, with viral marks (format locked 14 Nov 2026)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 71ff2a87-32d7-47d3-9d2c-9684a7dd72b4
  modified: 2026-11-13T22:52:50.247Z
---

When the user asks for recent news / newsworthy topics in the PAKSI project, default to the last 24 hours up to now, drop anything already posted (check studio/out, _video-log.md, [[paksi-content-queue]], [[paksi-radar-posts]]), and reply with titles only, one line each.

**Why:** user said 12 Nov 2026 "just the titles, so it's faster for me to make choices", and asked for this to be the default. On 14 Nov 2026 the user asked for "list by categories, then by radar and fokus, then mark which have potential to get viral", got that layout, and said "update this method as a default way of me asking news".

**How to apply (default layout since 14 Nov 2026):**
1. One opening line: scan window (dates and time), sources used, "headlines only, not fact-checked", and any source that failed to load.
2. Legend for the marks: 🔥🔥 high viral potential, 🔥 medium, no mark = low.
3. **By category**: one numbered list running straight through all categories (Politik / PRN, Jenayah / Keselamatan, Pendidikan, Kesihatan, Ekonomi / Tech, Banjir / Cuaca, Dunia, Sukan / Ringan; add or drop categories to fit the day). One line per title with the key number or place. Tag follow-ups in brackets ("follow-up to Kepong, 12 Nov") and cautions (3R official-only, minor, single source). Viral mark sits in front of the title.
4. **By format**: the same numbers regrouped under RADAR and FOKUS, each with its mark and a reason of a few words (named place, parent outrage, travel disruption, repeats 6 Nov). Fold world items into one RADAR DUNIA roundup line. Timed items say when ("only after tonight's count").
5. Judge viral potential with: worry the viewer already has, named place, same day, crime with a victim, travel disruption, viral-claim check; legal process, defence hardware and repeats of yesterday score low.
6. No full pitch. It comes from [[feedback-full-pitch-text]] only after the user picks a number. The end-of-turn box asks which title to pitch.

Scan method that worked (about 1 min): three web-fetch agents in one message over the section pages in [[paksi-news-scan-sources]] (FMT nation + Star latest; Kosmo + Sinar terkini; Al Jazeera + SAYS), each asked for dated headlines only. Star "latest" was all world wire on 14 Nov, so local coverage came from FMT, Kosmo and Sinar. Freshness check still runs silently ([[feedback-topic-freshness]]). The same steps are in the paksi-pitch skill ([[paksi-skills]]).
