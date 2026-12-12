---
name: feedback-topic-freshness
description: "When proposing PAKSI topics, check what was already posted and lead with overlap/freshness notes; don't re-propose a topic whose post is still circulating"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-10T07:54:14.058Z
---

On 10 Oct 2026 the user rejected a haze-school-closure idea. Their earlier jerebu post (the IPU 180 rule) was already going viral, and they don't want the same topic sitting on their page for too long. They also asked that this kind of key information (overlap with past posts, how fresh the news is) not be buried at the bottom of a pitch.

**Why:** posting the same topic again dilutes the page and competes with a post that is already performing.

**How to apply:**
- Before pitching, check which topics PAKSI already posted (`studio/out/PAKSI_*`, `research/*_facts.md`).
- Skip any topic that overlaps a recent post, especially one that is still circulating, unless the user asks for a follow-up.
- In each pitch, put the overlap and freshness note first (for example "Baru: … (8 Okt)" or "Bertindih dengan post jerebu"), not as a trailing caveat.
- Prefer the latest development. If the angle is older than a few days, say so up front.

Related: [[feedback-push-creative-each-film]] [[feedback-house-style-cukai]]

**Missed overlap, 31 Okt 2026:** pitched the Puchong chicken raid without flagging the 22 Okt RADAR "Ayam Pasar Pudu" (halal chicken, 9 days earlier) because the check only listed the last 25 folders in studio/out. Freshness check = `grep -i '<topic words>' studio/out/_video-log.md` over the WHOLE log (e.g. ayam, halal, JAKIM), not `ls | tail`.

**16 Nov 2026 miss:** the titles list offered "Gebeng 1,300 MW data centre + electricity bill" without flagging FOKUS Pusat Data (10 Nov) and FOKUS AFA bill (12 Nov); found only after the user picked it, then asked (user chose a RADAR follow-up). Grep the log for topic synonyms too (pusat data / data centre / datacentre, bil elektrik / tarif / AFA, halal / sembelih / logo) before marking a title fresh.
