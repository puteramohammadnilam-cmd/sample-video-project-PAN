---
name: feedback-edisi-khas-closing
description: Edisi Khas series parts close with "Bahagian <topik> selesai." + "Ikuti kami untuk segmen yang seterusnya." — no question, no part count (19 Nov 2026)
metadata:
  type: feedback
---

Each part of a multi-part FOKUS Edisi Khas (first: Belanjawan Johor 2027, part = Bantuan Kasih Johor) ends with two lines: "Bahagian <topik> selesai." (amber tick, topic words amber), then "Ikuti kami untuk segmen yang seterusnya." No closing question, and never a part count or empty placeholder tabs ("BAHAGIAN 1 DARIPADA BEBERAPA" + two dashed boxes was rejected).

**Why:** user, 19 Nov 2026: "just close it like Ikuti kami untuk segmen yang seterusnya", then on seeing two empty squares: put "Bahagian Bantuan Kasih Johor selesai" "so we are not being too terikat". The number of parts stays open.

**How to apply:** template studio/src/films/bkj/SceneClose.tsx (CLOSING.done + doneHot as single words, Reveal matches word by word). Captions say "Bahagian <topik> dalam Edisi Khas <series> selesai. Ikuti kami untuk segmen yang seterusnya." Skip the closing-question approval for these parts. Standalone posts still follow [[feedback-closing-question]]. Research: research/fokus_bkj2027_facts.md.
