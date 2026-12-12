---
name: ref-epf-13f
description: "KWSP/EPF files SEC Form 13F (CIK 1600177) every quarter, the primary dated source for its US stock holdings; fetch and parse recipe, deadlines, caveat wording"
metadata:
  node_type: memory
  type: reference
  originSessionId: 406a9106-f0b9-4853-a653-55914cfc1387
  modified: 2026-11-15T23:42:16.386Z
---

Found 16 Nov 2026 for the FOKUS KWSP dan Nvidia ([[paksi-content-queue]]). Media figures (RM5.6 bil etc.) all trace back to this filing.

- Filing list: `https://data.sec.gov/submissions/CIK0001600177.json` or the EDGAR atom feed `browse-edgar?action=getcompany&CIK=0001600177&type=13F&output=atom` (curl with a generic User-Agent like "PaksiResearch research@example.invalid"). Info table XML sits in `/Archives/edgar/data/1600177/<accession-no-dashes>/EPF13F<YYYY>Q<n>.xml`; parse `infoTable` rows (value is US$ to the nearest dollar). Script + XML copies: research/fokus_kwsp_nvidia_src/.
- Real-artifact screenshots: the SEC renders `xslForm13F_X02/<file>.xml`; headless Edge at scale 3, then splice title + header + chosen rows (label "BARIS DAN LAJUR DIPILIH OLEH PAKSI").
- Deadlines: 45 days after quarter end, weekend/holiday rolls forward; the SEC 13F FAQ (sec.gov/divisions/investment/13ffaq) lists exact dates (3Q 2026 = 16 Nov 2026, 4Q 2026 = 16 Feb 2027). EPF filed Q1 and Q2 2026 on day 42-43.
- Caveat on screen: 13F lists only US-listed stocks EPF reports itself, not all its overseas investment. A quarter's filing shows holdings at quarter end, so it lags events.
- KWAP and Khazanah: not checked for 13F filings yet.
