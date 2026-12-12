---
name: ref-page-screenshot
description: "How to grab a sharp screenshot of an official web page for a real-artifact beat (headless Edge works; Remotion's headless shell hangs)"
metadata:
  node_type: memory
  type: reference
  originSessionId: f5f4302e-340e-4c2c-b878-d5c92cdecdc5
  modified: 2026-11-08T13:45:32.364Z
---

For real-artifact cards (8 Nov 2026, MetMalaysia warning): `"/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=900,1400 --user-data-dir=<scratch>/edgeprof --screenshot=<out.png> "file://<saved page>.html"` (save the page with curl first; wrap with `perl -e 'alarm 50; exec @ARGV'` since there is no `timeout`). No Google Chrome on this Mac; Remotion's chrome-headless-shell ignores `--screenshot` and hangs.

- Crop with PIL at the 2x scale; never keep the Jata Negara (MetMalaysia pages carry it top-left).
- Small text at full card width is unreadable on a phone: re-compose the key lines (title + one line) into a tight card at about 26 px or larger, label it TANGKAPAN SKRIN <site>.
- met.gov.my warning text is real HTML at met.gov.my/data/IWR30007.html (WebFetch agents wrongly reported it image-only); criteria at met.gov.my/ramalan/hujan-lebat/.

Related: [[feedback-fact-audit]] [[paksi-asset-rules]]

**Phone-width trick (14 Nov 2026, Nvidia press release):** a 1000 px wide desktop screenshot gave 11 px body text on a full-width card. Re-shoot the saved page at `--window-size=520,900` (still scale 2): the site switches to its mobile layout, body text lands at about 26 px on an 848 px card, and the highlight can sit on whole lines. Strip `<script>` tags, add `<base href>` and hide `#onetrust-consent-sdk` in the saved HTML first, or the cookie banner covers the title. Find text rows for highlight boxes by scanning dark-pixel bands with PIL instead of guessing.
