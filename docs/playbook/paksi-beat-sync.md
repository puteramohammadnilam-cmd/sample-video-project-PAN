---
name: paksi-beat-sync
description: "Beat-sync for _nomusic exports (16 Oct 2026) — tools/beatmap.py maps the TikTok sound from the segment start; opt-in `beats: {map}` in RADAR Story and FOKUS/KUPAS SilentConfig puts cuts, stamps and card entries on the beat; user adds the same sound in-app from that start"
metadata:
  node_type: memory
  type: project
  originSessionId: 253c25f0-043f-4976-8814-0c23389d034d
  modified: 2026-10-16T12:44:30.784Z
---

Built 16 Oct 2026 so the cuts in a `_nomusic` export land on the beat of the sound the user adds in TikTok later ([[paksi-trending-sound]]); the song is never baked in.

**Workflow (every beat-synced post):**
1. User names the song (file in ~/Downloads) and where the TikTok segment starts (e.g. 0:23.4). No start yet: map the whole song and suggest one where the biggest drop hits the key moment (song time of the drop minus the video time of the stamp/reveal).
2. `~/.paksi-venv/bin/python -I tools/beatmap.py "<song>" --start 23.4 --slug <slug> --clicks studio/public/beats/<slug>_clicks.wav`
   → `studio/public/beats/<slug>.json`: bpm, beats, downbeats, hits, drops; all times from video t=0.
   - Check line: `grid_fit_ms` ≤ 20 and `tracker_disagrees` ≤ 0.2, else it warns. Then try `--free` (tempo drift), `--bar-at <s>` (wrong beat one), `--meter 3` (waltz), `--bpm-hint` (half/double tempo). `--selftest` checks the tool.
3. Set `beats: {map: '<slug>'}` on the film (below). Optional `start` = a different segment start in the same song (times shift; only works for starts after the map's own start, since earlier beats are not in the map).
4. Render `_nomusic` with no song, `tools/finish.sh` (48 kHz, [[feedback-audio-48k]]). In the delivery, tell the user: song + exact start to set in TikTok.
5. User adds the same sound in-app from that start.

**RADAR (`Story.beats`, films/radar/Radar.tsx):** the story keeps its own clock; a piecewise-linear time warp moves anchors onto the music and everything between follows (overlays, cards, SFX cues stay in sync).
- Anchors, in priority order: camera keys that start a dive (next key ≥1.5x closer) → nearest bar line ±0.6 s; `hits`; `impact` cues (stamps); slam badges (landing = window start + 0.25 s); photo/card from and to → nearest beat ±0.2 s.
- An anchor is skipped if the speed between anchors leaves 0.8–1.25x or a camera move would break the slow-camera rule ([[feedback-slower-camera]]). So design the story near the beat grid; the engine only fine-tunes. Put the drop on the stamp by choosing the segment start.
- Works with or without `motion: 'grammar'`.

**FOKUS/KUPAS (`SilentConfig.beats`, components/silent/SilentFilm.tsx, needs `motion: 'grammar'`, else it throws):**
- Each line start after the first moves to the nearest beat within ±0.25 s; reveal lines, slides and chapter starts prefer a bar line or (reveal) the drop within ±0.5 s.
- Reading time: no line ends up more than 0.25 s shorter than scripted (lines may get longer). The total stays the same, so the Root registration (`silentTimeline(lines, FPS, cover).total`) does not change. A cover at the start counts as lead time.
- Line durations still come from the script; set them near the beat grid (bar = 60/bpm × 4 s) if a slide must land on a bar line.

**Check:** `studio/src/lib/beats.check.ts` (asserts both engines' rules on the demos and prints where each anchor/line landed). Run from studio/: `npx esbuild src/lib/beats.check.ts --bundle --platform=node --log-level=error --outfile=/tmp/bc.cjs && node /tmp/bc.cjs`. Copy its pattern for a new film to see what snapped before rendering.

**Demos (mockups, not for posting), `studio/out/_mockups/beat_engines/`:** song versions (`_song`) and nomusic + click track (`_nomusic_clicks`), NOMIX (Slowed).
- `RadarSawitFahmiBeats` (`stories_sawit_beats.tsx`, map `nomix_sawit`, start 0:22.568): dive key 3.4 → 3.21 bar line, stamp 7.9 on the drop, card 12.4 → 12.58.
- `GrammarEngineBeatDemo` (`EngineBeatDemo.tsx`, map `nomix_engine`, start 0:10.968): reveal line on the drop at 19.5 s, slides and chapter start on beats.
- Older single-comp demo: `films/beatdemo` (comp `BeatDemo`, `studio/out/_mockups/beat_sync/`).
- Regression after wiring (16 Oct): NajibBelumPulang 6 s 38.1 dB, RadarPasirGudang 8 s 35.3 dB vs published mp4; typecheck clean.

**Known limits:**
- Sync depends on the user's in-app start matching ours (>~40 ms off is visible). A TikTok sound is often a pre-cut clip, not the full song, so the start must be measured in the same audio.
- Beat one = biggest drop ≥ 6 dB, else the strongest kick phase.
- Grid verified 5.8 ms from attacks; song cut with ffmpeg like TikTok vs click track −8.7 ms (under one frame).

Related: [[paksi-motion-grammar]] [[paksi-short-edition]] [[feedback-user-supplied-songs]] [[feedback-song-rotation]] [[feedback-nomusic-reuse-sfx]]
