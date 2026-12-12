---
name: feedback-check-story-filename
description: "Before writing a new films/radar/stories_<slug>.tsx, check the slug is unused; 11 Nov 2026 I overwrote the posted Iskandar scam story (stories_scamjb.tsx) and had to recover it from the webpack cache"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 5162a83c-bfa3-4ba3-afae-df33e1be79dd
  modified: 2026-11-11T13:43:45.071Z
---

On 11 Nov 2026 I wrote the Batu Pahat scam RADAR to `studio/src/films/radar/stories_scamjb.tsx`. That name already held the 18 Oct Iskandar Puteri scam-centre RADAR (`RadarScamIskandar`, still registered in Root.tsx), and the Write overwrote it. No git repo, no backup.

**Recovery that worked:** `studio/node_modules/.cache/webpack/remotion-production-4.0.534/<hash>/*.pack` holds source-map `sourcesContent` strings for every bundled module. Byte-grep the newest packs for a unique line (`export const RadarScam...`), walk to the enclosing JSON string, `json.loads` it, and write it back. 8 identical copies came out at 16,250 chars.

**Why:** story slugs are short and reused often (scam, banjir, najib...), and Root.tsx imports old stories, so a clash silently replaces a posted film's source.

**How to apply:**
- Before writing a new story or a new `public/radar/<slug>/` folder, run `ls studio/src/films/radar/stories_<slug>.tsx studio/src/films/radar/<slug>` and pick a slug that is unused, e.g. place + topic (`scambp`, `babi`, `siber`).
- If the Write result says "updated" rather than "created" for a file you meant to create, stop and recover the old file at once.

Related: [[paksi-assets-wiped]] [[paksi-short-edition]]
