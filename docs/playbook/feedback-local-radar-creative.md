---
name: feedback-local-radar-creative
description: Local-only RADAR stories must not be "pan/zoom over empty land" — put the data on the map (3D relief, light columns, money streams, counters, phone lures)
metadata:
  type: feedback
---

On 13 Oct 2026 the user said short RADAR pieces should make simple info feel interesting (like the Korea jets, Sabah exercise, Riyadh), and that local-only stories looked like "just a piece of map land with nothing on it". They challenged Claude to be more creative in design and motion, starting with the Pahang scam trio.

**Why:** the map is only interesting when it carries the story; empty zooms feel like filler.

**How to apply (local RADAR):**
- Tilt and slowly orbit over real 3D relief (`Patch.height` + `reliefKm`, made with `tools/radar_tex.py height`), not a flat top-down view.
- Put the numbers on the map: light columns sized by value (`fx3d.tsx` LightColumn), labels on a tidy top rail with leader lines (no floating labels that collide), a rolling odometer for totals (true carry, exact final figure).
- Show the mechanism with motion: money streams to account nodes with LESAP/DITAHAN stamps; lures as phone mock-ups (TikTok/Facebook/call) labelled "ilustrasi".
- District/state masks (geoBoundaries ADM2 in `research/geo/mys_adm2.geojson`) to light the exact places.
- Check stills of every beat for collisions before the final render.

Related: [[paksi-short-edition]] [[feedback-design-placement]] [[feedback-animate-subject-on-map]] [[feedback-slower-camera]]

**Baseline raised (13 Oct 2026):** after the Pahang scam trio (3D Pahang, light columns, label rail, money streams, odometer, phone lures, beat-synced phonk #8), the user said: "in the future be always like this and more bolder each time."
- Treat that short as the minimum bar for every RADAR; each new one should add at least one new bold idea (new motion, data-viz or design device), not repeat the last.
- Offer the phonk version (approved tracks, drop synced to the key beat) alongside the no-music version, with `caption_tiktok_ig_phonk.txt` carrying the CC BY credit — and paste that caption in the delivery message.
