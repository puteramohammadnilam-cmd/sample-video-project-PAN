---
name: ref-kln-statements
description: "Finding a Wisma Putra line: kln.gov.my home lists dated press items (some link to BH/Bernama); web-fetch and curl fail TLS there, the built-in browser reads it; travel-advisory page is stale"
metadata:
  node_type: memory
  type: reference
  originSessionId: b786852a-d5c2-4fa5-9dba-a12568ae0414
  modified: 2026-11-15T14:19:29.114Z
---

Found 15 Nov 2026 while building RADAR Bahrain, Riyadh disasar. Two research agents and a news search said "no Wisma Putra statement"; the line was on the KLN home page all along.

- **Read it with the built-in browser** (`preview_start` url `https://www.kln.gov.my/web/guest/home`, then `get_page_text`). WebFetch agents fail with "unable to verify the first certificate"; `curl -k` was blocked by the auto-mode classifier, so don't try it. Claude in Chrome also works when connected.
- The home page block "PRESS RELEASES / MFA NEWS" lists dated items; some are links out to news (BH on 14 Nov). The item link opens a new tab the pane blocks, so read the hrefs with `javascript_tool` and `navigate` to them.
- The home page also carries the **MFA Emergency Helpline**: +603 8000 8000 (office hours), +603 8887 4570 (duty officer, after hours), dutyofficer@kln.gov.my.
- `/web/guest/travel-advisory` was stale (only 7 Jul 2026 items on 15 Nov), so "no advisory listed" there does not mean none was issued. Check social media and news for advisories too.
- Written Dewan Rakyat answers (posted on the Parliament site at night, reported by BH next morning) often hold the Malaysia numbers: registered Malaysians per country and the contingency plan. Say "jawapan bertulis Dewan Rakyat, <date>", and say when it pre-dates the event.

Related: [[feedback-decision-context]] [[paksi-radar-posts]] [[paksi-news-scan-sources]]
