---
name: feedback-push-creative-each-film
description: "User wants every PAKSI film to push the visual style further (bold upgrades first); the STR & SARA \"Evidence Lab\" film (10 Oct 2026) is the current benchmark"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-09T22:59:20.000Z
---

On 10 Oct 2026 the user said the STR & SARA film (`studio/src/films/sara/`, "Evidence Lab" look) was "very very impressive, what i have expected". They asked that, from time to time, films be more bold and creative in direction rather than repeating previous videos, and that ideas for improvements and upgrades come first.

The Evidence Lab look:
- a lab stage backdrop (`Lab.tsx`: perspective floor grid, light beams, dust);
- floating CSS-3D glass screens for official clips, with HUD, source timecode and reflection;
- a document laser scan with detection boxes, and a card flip between years;
- a split-flap board;
- a real WebGL scene (`@remotion/three`, rendered with `--gl=angle`, RoomEnvironment PMREM for metal);
- glass HUD panels, a live comment feed with blurred names, and a browser-window screenshot.

**Why:** the user wants the channel to keep levelling up, not settle into a template.

**How to apply:**
- For each new film, before building, propose 2–4 concrete upgrades or new directions that fit the topic, such as new 3D scenes, new transitions, new evidence devices or new sound design. Lead with them, then build the boldest one that is feasible.
- When the user answers proposals with "do it all" (10 Oct 2026, Bajet RM461.8b film), build every proposed idea in one film. That film used: terminal cold open, receipt printer, 3D money river, 3D treemap city fly-through, and a ledger backdrop.
- Reuse the proven engine and components (`components/lab/*`, `components/three/Stage.tsx`), but don't clone the last film's scene list.
- Facts and asset rules still come first ([[paksi-asset-rules]]).
- The cukai structure stays the narrative spine ([[feedback-house-style-cukai]]).
- Every film still gets the 0.5 s cover ([[feedback-cover-frame]]) and a caption.
- Use `tools/stills.mjs <comp> <dir> <secs>` to check frames before the full render.

Related: [[paksi-brand-palette]] [[paksi-video-clips]]
