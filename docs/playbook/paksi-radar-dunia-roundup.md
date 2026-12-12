---
name: paksi-radar-dunia-roundup
description: RADAR DUNIA roundup format (24 Okt 2026): 3 world stories with a Malaysia link in one take; ends on the user's sign-off, no question; country seals at every stop
metadata:
  type: project
---

On 24 Okt 2026 the user asked for world news "related to Malaysia" combined into one RADAR, chose creative direction "one take, one planet", and set the ending.

**Format (stories_dunia.tsx, comp RadarDunia):**
- One continuous camera flight between 3 stops (e.g. Taiwan, Iran, Indonesia), then up over Malaysia where three amber lines arrive at once with a "3 BERITA, 3 KAITAN MALAYSIA" stamp.
- Each stop: a "n/3 Country" tag top-left, a real map event (typhoon spiral, pulse rings, smoke columns from real data), a bottom chip with the news, then an amber chip with the Malaysia link.
- Words live in the Story `top` layer (never blurred); map-bound effects in `overlay` (blur with the camera).
- Every country gets its seal (`Seal` in ui.tsx: silver emblem in a ring of its flag colours, on its own land; Malaysia uses the Jalur Gemilang). The user reminded: "the emblem of each country please show it as well, dont forget". A second country in a line (e.g. the US on a Trump quote) gets an `EmblemChip` in the chip.
- Recap card (3 rows, one per country), then the sign-off instead of a closing question: "BERITA DUNIA DALAM 1 MINIT / Berkaitan Malaysia. / SELESAI" (user's words). Caption ends with the same line.
- Current build: v3 (stories_dunia3.tsx, comp RadarDuniaV3). Reuse its pieces: dated storm track from official centre positions, FIRMS whole-country grid (firms_idn.json), two-row HelpChip (both governments' lines).
- Never draw consequences that aren't reported (no haze arrows without a wind statement, no tanker implying a supply cut).

Related: [[feedback-emblems-flags-default]] [[paksi-short-edition]] [[feedback-closing-question]]

**12-story card variant (12 Nov 2026, user's design):** `stories_dunia12.tsx` (comp RadarDunia12). Each stop: fly (2.6 s, or two 2.5 s legs over a 16,000 km key for long hops), the country's seal on a still map for 2.7 s (calm rule), then a card over a 0.8 scrim: emblem chip + "n/12" + country, the news title (sans 54), one paragraph (35 px, ≤ ~35 words), source line, emblem chips with labels for second countries, amber KAITAN MALAYSIA tag where the story reaches Malaysia. Card top y 470 (clears the tall-stage tag chip), text block fixed below. v1 timed cards at 3 words/s (248 s); the user asked for ~5 s per country, so v2 holds each stop 5 s with seal and card together (~105 s), see [[feedback-roundup-5s-per-country]]. Sign-off "12 berita dunia, Rabu 11 Nov. Selesai." with a country chip list. Regional relief patches for sharp stops: `radar_tex.py relief` (z7 zf 8 typical) into public/radar/dunia12/.
