---
name: ref-agc-law-text
description: Where official Malaysian law text comes from for on-screen document zooms (AGC LOM portal; Akta 574 is English only)
metadata:
  type: reference
---

Official Act text for document-zoom beats: Attorney General's Chambers portal lom.agc.gov.my (checked 6 Nov 2026).
- Penal Code (Akta 574) reprint "As at 4 July 2023" is English only; AGC publishes no Malay Kanun Keseksaan PDF (BM field empty, "Not available in this portal"). Local copy: research/assets/akta574/akta574_en.pdf, s.380 on PDF page 200.
- Direct PDF URLs return HTTP 500 without a portal session. 12 Dis 2026: open principal.php?type=updated in the built-in browser, type the act number in the table search, read the row's processFile.php?token=… links (BM + EN PDF); plain `curl -A Mozilla/5.0` on that token URL worked with no cookie. Akta 586 BM reprint (1 Dis 2015) local: research/assets/akta586/akta586_bm.pdf, s.38 on PDF pp. 40-41, s.117 general penalty p.105.
- Crop with PyMuPDF (`/usr/bin/python3`, no -I: fitz lives in the user site); pdftoppm/pdftotext are not installed. `page.search_for()` gives the highlight boxes.
- Label crops with the reprint ("PENAL CODE (AKTA 574), CETAKAN SEMULA 2023"); never present a law firm's Malay translation as official.

Related: [[feedback-fact-audit]] [[feedback-review-lessons]]
