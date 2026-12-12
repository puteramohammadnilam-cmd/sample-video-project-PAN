---
name: feedback-reading-time
description: Every on-screen text block must stay up long enough to read (~3 words/s on a phone); check before rendering, lengthen the video rather than cut readability
metadata:
  type: feedback
---

On 12 Oct 2026 the user asked whether the RADAR texts could be read before they disappeared. Measured: the 33-word summary got ~5 s (needs ~11 s) and the evidence card's bottom line showed for only 0.7 s. Given the choice, the user picked **lengthening the video to 24 s and keeping all the text** over trimming text.

**Why:** text that vanishes before it can be read wastes the research and frustrates viewers; the user values the information density.

**How to apply:**
- Before rendering, tabulate each text block: words, seconds fully on screen, needed seconds at ~3 words/s. Flag anything short in the delivery message.
- Card bottom line ("band") on screen ≥ 2.5 s; summary ≥ ~6 s after typing ends.
- If it doesn't fit, extend the story (`dur` in the RADAR `Story`) before cutting text, unless the user says otherwise.

Related: [[paksi-short-edition]] [[feedback-slower-camera]]
