---
name: ref-drive-upload
description: "Google Drive upload from here — MCP create_file caps payload at 10,000,000 bytes incl. base64, so raw file ≤ ~7.2 MB; full mp4s need user drag"
metadata:
  node_type: memory
  type: reference
  originSessionId: 1ccf1e9b-117d-4a04-92b1-79a7198cdab1
  modified: 2026-11-15T06:08:48.650Z
---

Google Drive uploads (15 Nov 2026, user asked "upload at google drive, give link"):
- Drive MCP `create_file` with `base64Content: sha256:<hex>:<abs path>`; folders via mimeType `application/vnd.google-apps.folder`; `disableConversionToGoogleType: true` keeps .txt as text.
- Hard cap: request payload 10,000,000 bytes INCLUDING base64 (+33%) → raw file must be ≤ ~7.2 MB. A 9.4 MB file failed with HTTP 400. Chrome `file_upload` also caps at 10 MB.
- Google Drive for desktop is NOT running on the Mac (stale ~/Library/CloudStorage/GoogleDrive-* folder, no app) — copying there does not sync.
- 30 s 1080p RADAR fits at two-pass libx264 ~1.7 Mbps video + copied audio (level 4.2, `-movflags +faststart`), aiming for 7.0 MB in total. These are softer preview copies named `_preview.mp4`, stored in `<out folder>/_drive/`; the full-quality mp4 still goes to the phone via SendUserFile.
- Folders stay private (owner-only links); never switch them to public unasked. See, [[feedback-1080p-only]].
