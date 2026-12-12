---
name: paksi-orbit-open
description: ORBIT "Mapped" reveal for state stories (6 Nov 2026, user's reference): whole Malaysia outlined with flag chip, then the state filled with emblem, flag, name box and yellow note; seal style 'orbit'
metadata:
  type: project
---

User, 6 Nov 2026 (Scam Sarawak RADAR), sent an ORBIT "Mapped: How NATO Grew" frame and asked that "the map zoom transition can see the whole malaysia first and highlight the state".

**Built (opt-in, old films untouched):**
- `SealSpec.style: 'orbit'` + `tag` (films/radar/territory.tsx): land filled flat in its flag colour, light border drawing on, bare silver emblem, chip under it (small flag, white MONO name box, yellow `tag` note). The engine clamps emblem plus chip clear of the text block.
- Whole-Malaysia view: `{lat: 6.9, lon: 109.8, alt: 11000, tilt: 0}` puts Perlis to Tawau under the full series tag. A story overlay draws the Malaysia outline (`shapeOf('Malaysia')`, white glow, faint fill) plus a Jalur Gemilang chip in the Strait under Johor, then the state seal from 1.0 s (calm rule: seal ≥2.6 s on a still camera).
- Zoom to `stateView(<state>)` over 3.3 s. Fade the sharp `statePatch` in only in the last 0.5 s of the zoom (`show` hl key), or its box edge shows mid-zoom. seasia.jpg alone fails mapRule at state view (1.52 > 1.5).
- Tilted globe with a horizon ring was tried and dropped: at any altitude where Malaysia fills the frame the limb sits off screen or under the date and tag.
- Districts as true-area circles at town centres (radius ∝ √cases) with ORBIT chips, not district polygons: geoBoundaries ADM2 for Sarawak is coarse (Miri spans a division) and police districts differ from DOSM districts.

Template: films/radar/stories_scamsarawak.tsx. Not yet confirmed as a default; ask before making every state story open this way.

Related: [[feedback-emblems-flags-default]] [[feedback-state-dive]] [[feedback-calm-intro]]

**Second use, 6 Nov 2026 (stories_copimigresen.tsx):** shared opening now in films/radar/malaysiaLand.tsx (`MY_VIEW`, `MalaysiaLand {out, chipAt}`). For a small state with a dive: Malaysia view → stateView zoom needs a bridge texture (public/radar/peninsula_z9.jpg, Esri z9, box 98.4,0.6,105,7.2, `show` from ~4.6 s) or seasia.jpg fails mapRule below ~1,660 km; the state patch crossfades in on the still state view. Anchors only become edge chips when they leave the TOP of the frame, so a southern anchor (BSI) belongs on the Malaysia view. Mission title card now drops coordinates when `mission.area` is set.
