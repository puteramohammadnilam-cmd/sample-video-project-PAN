---
name: ref-vparty-data
description: "V-Party expert scores (V-Dem) put Malaysian and foreign parties on one scale; use for any party comparison; 2018 snapshot, read with pyreadr"
metadata:
  node_type: memory
  type: reference
  originSessionId: 72168d63-8997-4a13-a7cc-82503e461536
  modified: 2026-11-05T04:20:17.279Z
---

V-Party v2 from V-Dem Institute: `github.com/vdeminstitute/vdemdata/blob/master/data/vparty.RData`, codebook `v-dem.net/documents/6/vparty_codebook_v2.pdf`. Read with `~/.paksi-venv/bin/python -I` and pyreadr.

Useful columns: `v2parelig` (lower = invokes religion more), `v2pariglef` (higher = economically right), `v2palgbt` (higher = more support), `v2paculsup` (lower = promotes one group's cultural superiority).

Malaysia ends in 2018, with 3 coders per party. It has PAS, Amanah, UMNO, Bersatu, PKR, DAP, MCA, MIC, but no BN coalition values, PSM or MUDA. Finding on 5 Nov 2026: the six parties barely differ on economy, and Amanah sits next to PAS on religion. Our gut placement had both wrong.

Related: [[feedback-analogy-ideology]] [[paksi-party-table]]
