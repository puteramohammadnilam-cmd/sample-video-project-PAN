---
name: paksi-video-clips
description: "How to pull official speech clips (e.g. PM in Dewan Rakyat) into PAKSI films — yt-dlp on Python 3.12 + Node runtime, captions + Whisper for word timings"
metadata:
  node_type: memory
  type: reference
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-09T16:20:13.884Z
---

The user wants real footage in PAKSI films and asked Claude to download clips itself (10 Oct 2026, tax film). The working recipe:

- **yt-dlp:** a venv on `/opt/homebrew/bin/python3.12`; the system Python is 3.9, which is too old for current yt-dlp. YouTube needs `--js-runtimes node:$(which node)`.
  - The venv lives at `~/.paksi-venv` (built 12 Oct 2026 from `tools/requirements.txt`; yt-dlp 2026.08.19, faster-whisper 1.2.1). Use `~/.paksi-venv/bin/yt-dlp` and `~/.paksi-venv/bin/python -I tools/words.py <clip>`.
  - If it is missing, rebuild: `/opt/homebrew/bin/python3.12 -m venv ~/.paksi-venv && ~/.paksi-venv/bin/pip install -r tools/requirements.txt`.
  - Whisper models are cached in `~/.cache/huggingface`.
  - Helpers live in `tools/`: `flatvtt.py` (flattens auto-captions), `words.py` (Whisper word timings, silence-snapped, medium model by default), `sheet.py` (contact sheet of stills), `pdfpage.py` and `pdftext.py`.
- **Sources:** the PM's official channel and the Kementerian Komunikasi channel. Budget 2027 speech: `x6WwKWo0Lr8`.
- **Find the moment:** download the auto captions only (`--skip-download --write-auto-subs --sub-langs ms-orig`), search the text, then fetch only that range with `--download-sections "*HH:MM:SS-HH:MM:SS"`. Retry on HTTP 429.
- **Verify the words:** use faster-whisper (small, `language="ms"`, `word_timestamps=True`). Pass numpy samples, because faster-whisper's PyAV decode breaks. Never subtitle a word that the captions and Whisper disagree on; drop the clip instead (the "kucing/kupu-kupu" bit was dropped).
- **Prepare:** re-encode clips with `-g 15` and loudnorm -16. Play them via `OffthreadVideo` `trimBefore` inside `Sequence`, in a 16:9 amber card with karaoke subtitles (`films/cukai/ClipViz.tsx`). Duck the music, and keep SFX at 0.3 or lower under speech.
- **Official PDFs:** render with pypdfium2 at 3×. Find highlight boxes with `textpage.search` (`films/cukai/DocViz.tsx` DocZoom).

Related: [[paksi-asset-rules]] [[paksi-silent-film-format]]

- **Cut only inside pauses (10 Oct 2026; the user caught clipped words in the LCS film).** Whisper start times hide long spoken numbers: "2027" lasts about 1.5 s ("dua ribu dua puluh tujuh"), so a cut just after the start time still clips it.
  - Pick in and out points from `silencedetect=noise=-32dB:d=0.18` gaps on the source.
  - Add 30–40 ms audio fades.
  - Check the head and tail of each clip with `volumedetect`: the last 0.12 s should be below about -32 dB.
  - Re-time the subtitles on the final clip file with silence-snapped word starts (`tools/words.py`).

- **Noisy doorstop clips (14 Oct 2026, Anwar haze clip, Astro AWANI S6i77mct6dA):** Whisper medium heard "tidak ada" where the captions and Bernama had "kalau ada" (meaning flips). Fixes that worked:
  - re-run Whisper on a tight cut of just the quote; the tight medium pass agreed with the captions on all but one word;
  - when a word still disagrees, skip karaoke and show a static quote card with the agreed wording (checked against the agency's printed quote), swapping text at the jump cut;
  - add a 0.8 s freeze tail (`tpad=stop_mode=clone`) so the screen doesn't go black before the line ends.

- **Same-day parliament clips (26 Oct 2026, nafkah RADAR):** a just-ended YouTube live (post_live) has no captions yet and `--download-sections` fails (only the visionos client sees it; other clients say "live event has ended"). Download the whole stream with `-N 16 -f 136` (720p, ~170 MB in about a minute) and audio `-f 140`, then find the moment with faster-whisper base split into 4 parallel chunks (`cpu_threads=2` each). A still-running live (`--live-from-start` + sections) fails with "cannot be partially downloaded". Whisper word starts can lead the real onset by ~0.4 s: place cuts from a 20 ms RMS scan. The studio runs at 60 fps: use `FPS` from lib/theme in any `Sequence` timing.

- **Fresh Parliament streams (3 Nov 2026, FOKUS Paip):** on the day, the official PARLIMEN MALAYSIA stream is post_live: no captions, and `--download-sections` returns a stub. Full audio (`-f 140`) works but took 30 min for 186 MB. Faster route: split it into 20-minute chunks and run Whisper base in 4 parallel processes to find the answer, then pull the video from a broadcaster's copy, where sections work (Astro AWANI `HtwJwnBETEU`-style 'Sesi Pagi' VODs, `-f 136+140`, about 170 KB/s). Offsets differ between copies, so re-time the words on the file you actually cut. In zsh, quote `-o 'x.%(ext)s'`, and avoid `echo ====`.
- **Read the source yourself:** today's reports missed much of the answer. The recording had 'diluluskan tanpa tender', the RM8b as a loan repayment under the guarantee, and 'kaedahnya' lines no English report carried.

**11 Nov 2026 (FOKUS Umur 16, Parlimen YouTube tEHhaQkxDh0):** yt-dlp `--download-sections` snaps the start to a keyframe, so the cut file can begin seconds before the asked time (first cut ~7 s off). Re-run Whisper word timings on the final clip file itself (`tools/words.py`), never reuse timings from the full-audio pass. Disputed words: run tight Whisper passes in ms, en and auto on the few seconds around them. Hansard PDF (`parlimen.gov.my/files/hindex/pdf/DR-<ddmmyyyy>.pdf`) returns HTTP 200 with a 23-byte "File does not exist" body until published (days to weeks): check size, not status. mcmc.gov.my blocks headless Edge (Cloudflare; do not bypass) but plain curl fetches its PDFs; render PDF pages with highlights as the real artifact and show page wording as a labelled quote card ("LAMAN MCMC ... DIBACA <date>").
