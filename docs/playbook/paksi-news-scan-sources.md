---
name: paksi-news-scan-sources
description: "Which news pages work for a pitch scan; generic WebSearch \"breaking news\" queries return SEO junk, WebFetch on section pages gives dated headlines"
metadata:
  node_type: memory
  type: reference
  originSessionId: 71692db7-4755-4e65-b9fb-44b2e50ad4f2
  modified: 2026-11-03T06:17:12.555Z
---

Checked 3 Nov 2026 during a pitch scan.

**Work with WebFetch (dated headlines, newest first):**
- https://www.freemalaysiatoday.com/category/nation/
- https://www.thestar.com.my/news/latest
- https://www.kosmo.com.my/terkini/
- https://www.sinarharian.com.my/terkini
- https://www.aljazeera.com/news/

**Fail with WebFetch:** malaymail.com (403), bernama.com (connection refused), bbc.com (blocked), astroawani.com (refused), nst.com.my/news/nation and hmetro.com.my/mutakhir (no headlines in page). Their article pages can still appear in WebSearch results.

**WebSearch:** generic "Malaysia breaking news <date>" queries return SEO spam. Use it for one named topic, not for the scan. allowed_domains with astroawani.com errors the whole query.

Related: [[paksi-skills]] [[feedback-fast-research]]

**Added 4 Nov 2026:** says.com/my/news works (dates in image names). hmetro.com.my/terkini 404, bharian.com.my/berita/nasional 403. Official gold series: `curl -H 'Accept: application/vnd.BNM.API.v1+json' https://api.bnm.gov.my/public/kijang-emas/year/2026/month/11` (Kijang Emas daily buy and sell per oz). Studio's comment page shows only the newest comments, and the content list exposes links for the latest posts only.

**Added 5 Nov 2026:** BNM official data: `curl -H 'Accept: application/vnd.BNM.API.v1+json' https://api.bnm.gov.my/public/exchange-rate/USD/year/2026/month/11` (daily 11:30 buy and sell, per currency). `/public/opr` lags: on 5 Nov it still ended at 3 Sep, so count decisions from bnm.gov.my/monetary-stability/opr-decisions. FAQ on floating-rate loans: bnm.gov.my/monetary-stability. Outlets count holds differently: Kosmo's 'kesembilan' includes the cut meeting.

**Parliament (5 Nov 2026), plain curl only, the web-fetch agent fails on its certificate:** Hansard `https://www.parlimen.gov.my/files/hindex/pdf/DR-DDMMYYYY.pdf` (read with pypdfium2), sitting dates `https://www.parlimen.gov.my/takwim-dewan-rakyat.html?uweb=dr&`, bills `https://www.parlimen.gov.my/bills-dewan-rakyat.html?uweb=dr&lang=en`. KiniTV carries the Parlimen feed on YouTube for word-timed clips.

**Added 7 Nov 2026:** JKM InfoBencana (flood evacuees, per PPS, live): landing https://infobencanajkmv2.jkm.gov.my/landing/ (browser shows 'Dikemaskini' stamp + state totals); JSON with curl + header 'Referer: https://infobencanajkmv2.jkm.gov.my/landing/': api/data-dashboard-table-pps.php?a=0&b=0&seasonmain_id=221&seasonnegeri_id= (rows: mangsa, keluarga, bayi), api/pusat-buka.php?a=0&b=0 (lat/lon + disaster type). infobencana.jkm.gov.my (v1) does not load. Bernama article pages open via WebSearch hits (bernama.com/en/general/news.php?id=...).

**16 Nov 2026 (RADAR Prabowo minta maaf):** asmc.asean.org/home text includes a LEGEND of every alert level ("Alert Level 0 | End of Dry Season..."), which a research agent reported as the current status. Quote only the dated outlook paragraphs. For any leader's speech, pull the official video (Setpres YouTube @SekretariatPresiden, works with yt-dlp; presidenri.go.id is behind Cloudflare) and transcribe: Reuters and the Setpres text both left out Prabowo's "It is not our fault" line.

**Added 16 Nov 2026:** kosmo.com.my/terkini page 1 reached back only ~1.5 h (12:03 to 13:25 on a Monday); ask the agent to follow its next page for a 24 h scan. FMT/Star/Al Jazeera/SAYS lists show no clock times (FMT date in URL, Star "Xm ago", SAYS date in image file name).
