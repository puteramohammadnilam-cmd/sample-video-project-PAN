---
name: paksi-radar-lite
description: "RADAR LITE BERITA format (user, 7 Dis 2026): Netwatch fly-in, orbit country (state: dive + orbit), title + one paragraph shown by sentence, second-beat stat at a pin, no question, citations only; v3 + SIARAN bulletin version (LAPORAN RINGKASAN / TAMAT SIARAN) awaiting user pick"
metadata:
  node_type: memory
  type: project
  originSessionId: 36ef3372-f89f-4a73-9e80-6c01cbfbc260
  modified: 2026-12-06T16:12:57.599Z
---

On 6–7 Dis 2026 the user asked for a format named RADAR LITE BERITA. It works "exactly like Netwatch Global but zoomed in a bit and rolled around the territory of the country", and a state story zooms in to the state. It shows the title and a brief summary when intel is limited, ends with NO question, and shows no "illustration" disclaimers, only citations.

Built: template studio/src/films/radar/stories_lite.tsx (liteNegara, liteNegeri), entry src/index.lite.tsx. Samples are in research/radar_lite_2026-12-07/.

Engine:
- `Story.lite` makes summaryRule require an EMPTY ask and a src on every panel or known fact.
- LITE_DIM keeps the map bright under the summary.
- SeriesLabel has the series 'RADAR LITE'.

Shape:
- **Fly-in:** the camera falls from space at frame 0 (26000 km, head −40) and lands tilted at 3 s.
- **Orbit:** the heading sweeps about 90° and tilt goes 30→44.
- **State stories:** there is no Malaysia seal (a pass-through). The camera dives into the state 5–8 s, the state patch fades in mid-dive (Patch show), then the state seal, then pins (~11 s).
- **Panel:** it sits low (summary lift −330) so the orbit stays visible above it.
- **Length:** about 21 s.

Fable fixes applied:
- "boleh dikaitkan" wording.
- The date stamp is the report date.
- Places that are not on the map are left out of the panel.
- The data time is the panel title.

Generated pictures: the LITE samples use only maps, real emblems, pins and sourced facts, so nothing needs a label. Do not put an unlabelled generated image in as if it were a real photo (see [[feedback-no-ai-wording]]).

Open (engine, nice-to-have):
- Source chips and the bottom source line are about 16 px.
- The RADAR LITE tag covers Sabah from 3 to 7 s.

**Update 7 Dis (user):** the ending is a TITLE + ONE full summary PARAGRAPH (Netwatch caption style), not the row panel. Engine: lite allows no summary; brief up to LITE_BRIEF_MAX 60 words, typed at LITE_WPS 7; text block at LITE_TEXT_TOP 800; story length = title + paragraph read at 3 w/s + 3 s sources. stories_lite.tsx rewritten that way. The render was stopped by the user ("stop for now, wait") before frames were checked.

**v2 delivered 7 Dis:** research/radar_lite_2026-12-07/RADAR_LITE_v2_*.mp4 (L1 23.7 s, L2 23.1 s).
- The lite map layer rides up LITE_MAP_SHIFT 200 px, so the land sits between the date row and the text. 420 and 380 pushed the pins into the date row.
- Country orbit about 40° (a 90° sweep swung the peninsula out of the band); alt ~8600→7200.
- State view at PRK.alt*1.25.
- Malaysia seal in the sea at 2.6, 106.2.

**v3 delivered 7 Dis (Fable review of v2 scored 6/10, "nothing new after ~9 s"):** research/radar_lite_2026-12-07/RADAR_LITE_v3_*.mp4 (L1 14.9 s, L2 16.4 s).
- **Paragraph:** shown whole sentence by sentence (engine liteBlocks: first at 2.4 s, the next once the one before is read at 3.2 w/s), no typing. LITE_PARA_PX 36, max ~5 lines (LITE_BRIEF_MAX 40). Length = liteDur(brief). Trim extra facts to the tag or caption.
- **Title:** 72 px, 3 lines of ~20 characters, letter-spacing −0.01em. The attribution moves to the tag.
- **Sources:** 26 px, wrap at spaces only. Keep them short, e.g. "freemalaysiatoday.com, 3 Dis 2026".
- **Layout:** text top LITE_TEXT_TOP 920; map shift LITE_MAP_SHIFT 110.
- **Tag:** chips at 1.2–1.8 s and parks top-left under the date.
- **Opening:** starts closer (alt 18000) and lands at 2.5 s; Malaysia is lit by about 1 s.
- **Second beat:** liteStat (films/radar/liteStat.tsx), a stamped stat box beside a pin mid-story. It is either a rolling count [51, 133] or a string such as "2015–2018". Pin subs are 30 px. A neighbour pin's label goes on the other side so the box clears it.
- **State seal:** lands 0.4 s after the state is lit.
- **L2 timing:** dive at 4.5–7 s; dur = max(liteDur, stat + 5.5) so the count holds before the sources.

**SIARAN 7 Dis (user idea: "nuclear launch announcement", modern warfare vibe).**
- **v1 rejected** by the user: "intern work". It used separate black cards before and after the story, Saira Stencil, hazard stripes, RGB split on everything, and a TV switch-off.
- **v2, rebuilt to Fable's spec (`Story.bulletin: {topic, src, titleAt?, dive?}`, films/radar/bulletin.tsx):**
  - The announcement plays OVER the live map at 2.6–4.5 s, after the landing and before the title. The map is dimmed (saturate 0.35, brightness 0.55) with a scrim band.
  - Layout: amber corner brackets, a mono kicker ("PAKSI // RADAR LITE" and "SUMBER: …"), a hairline, "LAPORAN RINGKASAN" in Barlow Condensed 600 54 px with 0.28em tracking (decoded A–Z), then the topic in Barlow Condensed 700 at ~150 px in amber, slammed in with a mask and blur.
  - Glitch is a 2–4 frame event on big type only.
  - The title enters at titleAt: 5.0 national, 6.8 after a state dive.
  - The last END_S 1.6 s shows "TAMAT SIARAN" plus "IKUTI @paksinews" (36 px) over the dimmed map, with a hard cut to black and a 2 px amber line.
  - dur = liteDur(brief, liteStart(s)) + END_S. The series tag fades during the announcement.
- **Fable review:** 7/10 before its MUST fixes; all applied.
- **Samples:** research/radar_lite_2026-12-07/RADAR_LITE_SIARAN_v2_*.mp4 (L1 21.1 s, L2 24.4 s).
- **Files:** the static grain inflates file size, so send phone re-encodes (crf 22, level 4.2).

**Status:** awaiting the user's verdict on SIARAN v2.

Related: [[paksi-hook-lab]] [[paksi-short-edition]] [[feedback-calm-intro]] [[feedback-closing-question]] [[feedback-emblems-flags-default]] [[feedback-fable-review]]
