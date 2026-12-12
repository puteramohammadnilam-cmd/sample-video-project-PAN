---
name: paksi-asset-rules
description: "Rules for real photos/logos in PAKSI videos — Wikimedia free-licence only, no news-agency photos, no Jata Negara, no AI faces of real people"
metadata:
  node_type: memory
  type: project
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-09T13:15:19.773Z
---

The user wants real photos and logos (e.g. the PM) in PAKSI films (agreed 9 Oct 2026). Rules:
- **Photos:** Wikimedia Commons with a free licence (public domain or CC BY / BY-SA) only. Show the credit line on screen. Record each file in `studio/public/shared/assets/licenses.json`.
- **Never use:** Bernama, NST, The Star, Getty or AFP photos (copyrighted, takedown risk); the Jata Negara (Akta Lambang dan Nama 1963); AI-generated faces of real people.
- **Agency logos usually contain the Jata Negara.** The DOSM portal logo does, so it was deleted. Use a typographic source tag in house style instead.
- **News headlines:** don't screenshot (ads and pop-ups, low resolution). Rebuild as a clipping card in house style with the exact headline text and an "OUTLET · date" label.
- **Party logos:** election coverage only, and all parties treated the same.

**Update (9 Oct 2026, haze film):** the user wants real material in every film ("anything real that can attach, put it") and **takes over the legal decisions for logos and screenshots**: "tell me which ones, let me handle the legals". So:
- Use screenshots of headlines and official portals (e.g. APIMS). Crop out agency photos and the Jata Negara.
- Use official-looking portraits of public figures from Commons (public domain or CC).
- List any logos you'd use (e.g. KPM and JAS, which contain the Jata Negara) and wait for the user's clearance.
- Assets live in `studio/public/shared/assets/` and are logged in `licenses.json`. `components/Cards.tsx` has PhotoCard, ScreenshotCard and ClipCard.

**Update (12 Oct 2026) — supersedes the asking rules above:** the user said "any pictures, logos just put. let me handle the legal things. without these, the video is not feel complete."
- Put pictures and logos in every video without asking: national emblems, flags, agency/ministry/company/party logos, official portraits, place photos, screenshots.
- The user carries the legal decision. Claude still: credits every asset on screen or in the caption, logs it in `licenses.json`, prefers a free-licence or official source when one is just as good, and lists the higher-risk items (agency news photos, logos containing the Jata Negara, trademarks) in one line of the delivery message so the user can pull them.
- Malaysia's country badge still defaults to the Jalur Gemilang (better-looking); a ministry logo with the Jata Negara may now be used where it fits, flagged in the delivery note.
- Unchanged: no AI-generated faces of real people; images must show what the label says (no stand-ins presented as the real thing — label file/other-country photos as such).

**Why:** the user wants every video to feel complete and real; legal risk is their call.
**How to apply:** source and place assets as part of every build; see [[feedback-design-placement]] for how to place them. Use the greyscale/silver treatment unless colour carries meaning.

Related: [[paksi-brand-palette]]
