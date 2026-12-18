---
name: paksi-deliver
description: Final render and delivery of a PAKSI post. Use once a RADAR, FOKUS, SEMAK FAKTA or KUPAS has passed paksi-audit, or when the user says "render", "finish", "export", "deliver" or "send me the video". Renders 1080p no-music (or the song the user named), finishes to -14 LUFS at 48 kHz, builds the dated output folder with one deliverable (the no-music 10 MB file, since 13 Dis 2026), verifies everything, sends the files, logs the post and offers to post Threads and IG through Buffer.
---

# PAKSI deliver

Prerequisite: paksi-audit has passed and Fable has OK'd the closing question (user, 13 Dis 2026). If not, run paksi-audit first.

**Effort:** first call, `set_session_effort {session_id: "self", effort: "medium"}`: render, finish and folder work are mechanical. Same rules as paksi-pitch.

## 1. Pick the version
- **Default (user, 13 Dis 2026: "just render no music 10mb version only"):** deliver only `PAKSI_<slug>_nomusic_10mb.mp4` (1080p, under 10 MB). The full-size finished file stays in `_raw/` as the master. No phonk version, no IG carousel, no `_mobile` copies. The user adds a trending sound in-app on TikTok.
- **The user named a song:** deliver only that music version in 1080p and skip `_nomusic` unless asked. Use the latest song named.
  - Check the song log in memory `feedback-song-rotation.md`: no repeat within 3 or 4 videos. Point out a repeat once; use it if they insist.
  - Copy the file to `studio/public/shared/music/user/<slug>.mp3`, log it in `licenses.json` as user-supplied, and beat-sync the drops (`tools/beatmap.py`).
  - Name the song in the caption ("Lagu: …").
- Never rip songs. CC phonk only when asked, with the CC BY credit in `caption_tiktok_ig_phonk.txt`.
- **SFX:** every new post sets `kit: {style, seed}` (`lib/sfxKit.ts`), 32 Tactical and Stealth sounds only. Tactical for security, crime, war and world stories; Stealth for money, politics, courts, investigations and victims. `seed` is the post's number in `_video-log.md`. Cues use the job names dive, hit, type, pin, tick, cut (old core names map; `rain` and other ambience throw). Log it in the Hero SFX column as `kit stealth 112`. Old films have no kit and stay as they are. Beyond the kit, call ElevenLabs (`tools/sfx.mjs`) only when nothing fits, and ask first.

## 2. Render and finish
Run from `studio/`. Long renders go in the background.
```bash
npx remotion render <CompId> out/PAKSI_<slug>_nomusic_raw.mp4 --codec h264 --crf 16 --gl=angle --concurrency=3 --timeout=120000 --props '<props>'
NO_MOBILE=1 ../tools/finish.sh out/PAKSI_<slug>_nomusic_raw.mp4 out/PAKSI_<slug>_nomusic.mp4
```
- State dives (`state_tex.py dive`, relief or night): render with `--concurrency=2`. At 3, the GPU can run out of memory and the map goes blank white (the engine now throws "WebGL context lost"). After every RADAR render, scan for blank-map frames; it must print 0:
  `ffmpeg -i out/PAKSI_<slug>_nomusic_raw.mp4 -vf "crop=40:400:0:500,signalstats,metadata=print:key=lavfi.signalstats.YAVG" -f null - 2>&1 | grep -o "YAVG=[0-9.]*" | awk -F= '$2>170' | wc -l`
  This is a map-only strip at the left edge: cards start at x 70, so a white card doesn't count. A blank map read 183 there.
- Props: RADAR comps default to `{noMusic: true}`. Silent films take `{"fps":60,"noMusic":true}`. For a music version, drop `noMusic` and name the files without `_nomusic`.
- Don't use `tools/nomusic.sh` as it stands: it moves a `_mobile` file that `NO_MOBILE=1` never makes.
- The finish output must show integrated loudness of about -14 LUFS and `aac,48000`. Anything else means don't send.

## 3. Cover PNG
- RADAR: `npx remotion still <Name>CoverStill out/<folder>/PAKSI_<slug>_cover.png` when the story has a cover Still. Otherwise use `node ../tools/stills.mjs <CompId> <tmpdir> 0.15`.
- FOKUS and KUPAS: the 0.5 s cover at 0.2 s, via `stills.mjs`.
- Tell the user to pick frame 0 in TikTok's cover picker.

## 4. Captions (in the film folder, e.g. `src/films/radar/<slug>/`)
Already audited by paksi-audit through `the house writing-style rules`.
- **`post.txt`** (TikTok and IG, 2,200 characters max):
  - a hook line with the search phrase;
  - 3 to 5 short prose paragraphs, attribution inline ("kata Bernama"), 2 bracket citations max, openers and lengths varied (paksi-audit §6);
  - the closing question, the exact line from the screen;
  - "Sumber:" with one bare URL per line;
  - a credits or ilustrasi line;
  - hashtags: #Paksi, then 1 series tag and 1 topic tag, then the topic words.
- **`post_short.txt`** (Threads, 500 characters max): 2 short paragraphs, the question, and the series and topic hashtags.
- Credit lines use commas, not "·" or slashes (e.g. "Lambang dan bendera: Wikimedia Commons, domain awam").

## 5. Output folder: one file (user, 13 Dis 2026)
```
studio/out/<YYYY-MM-DD>_<Radar|Fokus|Kupas>-<Title-With-Hyphens>/
  PAKSI_<slug>_nomusic_10mb.mp4, PAKSI_<slug>_cover.png, caption_tiktok_ig.txt, caption_threads.txt
  _raw/   raw render + full-size finished master (PAKSI_<slug>_nomusic.mp4), experiments
```
- Render, finish to the master, then 2-pass encode the 10 MB file from the master (§6). Skip `tools/phonk.py`, the IG carousel and `tools/organize.py` (it would report the old packs as missing).
- Old three-pack builds (1_NO_MUSIC, 2_MUSIC, 3_IG; 22 Nov to 13 Dis 2026) stay as they are. The carousel kit (`films/igcarousel/kit.tsx`) and `phonk.py` remain for when the user asks for them.
- Re-copy both captions whenever `post.txt` or `post_short.txt` changes.
- On a double-check v2, move v1 into `_v1_ralat/` first.
- Old outputs go to the Trash. Never `rm`.

## 6. Verify before sending
```bash
d="studio/out/<folder>"
for f in "$d"/PAKSI_*.mp4; do echo "$f"; ffprobe -v error -select_streams a -show_entries stream=codec_name,sample_rate -of csv=p=0 "$f"; ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"; done
wc -m "$d"/caption_*.txt
ls "$d" | grep -i mobile && echo "REMOVE _mobile"
python3 -I tools/slop.py "$d"/caption_*.txt studio/src/films/radar/stories_<slug>.tsx $(find studio/src/films/radar/<slug> -name '*.tsx' 2>/dev/null) || echo "FIX slop"
ffprobe -v error -show_entries format_tags -of default=nw=1 "$d"/PAKSI_*.mp4
```
- Audio must read `aac,48000` and the duration must match the comp.
- Captions: 2,200 characters max for TikTok/IG, 500 max for Threads.
- No `_mobile` files. Slop lint shows 0 FAIL; any WARN left is named in the delivery message with the reason.
- File tags show only encoder or "Made with Remotion", nothing personal.
- 10 MB file (the only deliverable since 13 Dis 2026): 2-pass x264 from the finished master to about 9.4 MB: 1080x1920, 30 fps, high@4.2, AAC 128k at 48 kHz, video bitrate = 9.4e6 x 8 / duration - 148 kbps. Must be under 10,000,000 bytes. Memory `feedback-10mb-pair.md`.
- Transition check (19 Nov 2026): pull frames from the FINISHED mp4 (`ffmpeg -ss <t> -frames:v 1`) at every clip exit and element move, not only scene ends. Scene-end stills missed a paper sliding over a fading clip and a clip box covering the kicker. Clips hold their last frame (`<clip>_end.jpg` under the video).

## 7. Send and log
- SendUserFile with the mp4 and the cover (status normal, display render).
- Delivery message in English, containing:
  - the output folder as a clickable markdown link (`[studio/out/<folder>](studio/out/<folder>)`), and reveal it in Finder (`mcp__ccd_host__reveal_path`) when available (user, 23 Nov 2026);
  - the full TikTok/IG caption and the Threads caption, pasted;
  - "Audit done", plus any SECONDARY claims;
  - reading-time flags;
  - any person photo older than 2 years;
  - the frame-0 cover tip;
  - the song note when a song is used.
- Add the post's row to `studio/out/_video-log.md` (bottom of the table, bump the count and date in the header). Fill every column: Date | Format | Title | Hook | mp4 | Hero device ("family: detail") | Cover (A/B/C) | Closing question | Hero SFX (outside the core kit, or "core kit only") | Song. The next pitch and audit read these.
- Update memory `paksi-content-queue.md` (date, title, format, follow-ups to watch), and `feedback-song-rotation.md` if a song was used.

## 8. Offer to post (Threads + IG via Buffer)
- **User, 13 Dis 2026:** "next time ask to post ig as well. if without sound also can". End every delivery with the question "Post to Threads and IG now?" (TikTok stays by hand: the user adds the trending sound).
- On the user's yes for THIS post (a yes never covers the next), run in the background from the project root:
  `python3 tools/post.py studio/out/<folder> --only threads,ig --force-ig`
  With no phonk file, `post.py` posts the no-music 10 MB file (it skips `_raw/`). IG goes out as a Reel shared to feed, with no sound; the user accepted that. Known risk, from 21 Nov 2026: Buffer IG reels got 1–24 views vs 116–535 for app uploads (memory `paksi-ig-numbers.md`); after 24 h read the views and log them there.
- Don't pass `--topic`: a Threads topic made the post fail on 20 Nov 2026.
- The script uploads to the R2 temp bucket, posts through Buffer, waits until `sent`, deletes the temp file and prints each live link. Report the links; if it exits 1, quote its error; if it prints a `--cleanup <key>` line, run that once the post shows as sent.
- Add the links to the post's line in `paksi-content-queue.md`.
- Setup and channel IDs: memory `ref-buffer-posting.md`.

## Detail
Memory in `~/.claude/projects/<project>/memory/`: feedback-1080p-only, feedback-audio-48k, feedback-output-folders, feedback-nomusic-reuse-sfx, feedback-user-supplied-songs, feedback-song-rotation, feedback-house-style-cukai, feedback-cover-frame, feedback-follow-cta, feedback-owner-discreet, paksi-trending-sound, paksi-series-library, paksi-content-queue, ref-buffer-posting.
