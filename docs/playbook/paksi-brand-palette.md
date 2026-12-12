---
name: paksi-brand-palette
description: "PAKSI primary colours locked 9 Oct 2026 — amber #FFB000 on near-black #050505 with off-white #F2F1EC; use in every future film"
metadata:
  node_type: memory
  type: project
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-09T09:37:09.757Z
---

On 9 Oct 2026, after the gaji minimum film, the user said the colours used there become the primary ones for every future PAKSI film, for a consistent tone. This replaces the earlier one-accent-per-film rule (e.g. the F1 film's red).

- Accent: **#FFB000** amber. Use it for highlights, key numbers, stamps, the logo's right arm and chapter numbers.
- Background: **#050505**. Ink: **#F2F1EC**. Greys: #8C8C88 (mid), #3A3A37 (muted bars), #2A2A28 (lines).
- Text on amber boxes: #050505.
- Code: `BRAND` in `studio/src/lib/theme.ts`.

**Why:** brand recognition across videos.
**How to apply:** new films import `BRAND.accent`. Don't introduce a second accent colour. Photos get a greyscale treatment so they sit inside the palette.

Related: [[paksi-silent-film-format]] [[paksi-asset-rules]]
