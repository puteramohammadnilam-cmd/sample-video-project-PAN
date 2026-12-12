---
name: feedback-user-supplied-songs
description: User may hand Claude a song file from ~/Downloads for a RADAR music version; use it (beat-synced), keep the _nomusic export too
metadata:
  type: feedback
---

On 13 Oct 2026 the user asked mid-build to use "Skins (Slowed + Reverb)" (MAS short) and "The Godfather Waltz (Main Title)" (Imigresen Perak short), both MP3s they put in ~/Downloads.

**Why:** they pick the mood/trend track themselves; the legal call on music is theirs, like assets ([[paksi-asset-rules]]).

**How to apply:**
- Copy the file to `studio/public/shared/music/user/<slug>.mp3`, log it in `licenses.json` as user-supplied, and build a `Story.music` variant (`Radar<Name><Song>`).
- Analyse it first (envelope + kick/onset times with ~/.paksi-venv numpy) and set `start` so the drop or a strong phrase lands on the camera landing / key hits; put hits on its bar lines.
- Still deliver the `_nomusic` export alongside ([[feedback-nomusic-reuse-sfx]]), and name the song in that version's caption. Mention once that a baked-in commercial song can be muted on TikTok/IG.
- Never rip songs from YouTube/TikTok yourself; only use files the user supplies or CC tracks ([[paksi-trending-sound]]).

**Update 14 Oct 2026 (sekolah buka RADAR):** the user swapped songs mid-build ("Legend Struct" then "DESIRE (Slowed)") and said "dont make no music video. just 1080p with the music i asked".
- When the user names a song for a piece, deliver only that music version in 1080p. Skip `_nomusic` unless they ask for it.
- Use the latest song named.
- Log the song in licenses.json as user-supplied, and name it in the caption ("Lagu: …").

See [[feedback-1080p-only]].
