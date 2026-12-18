---
name: paksi-deliver
description: Final render and delivery of a PAKSI post. Use once a RADAR, FOKUS, SEMAK FAKTA or KUPAS has passed paksi-audit, or when the user says "render", "finish", "export", "deliver" or "send me the video". Renders 1080p no-music (or the song the user named), finishes to -14 LUFS at 48 kHz, builds the dated output folder as three packs (1_NO_MUSIC for TikTok, 2_MUSIC with copyright-free music, 3_IG the PAKSI motion carousel) sorted by tools/organize.py, verifies everything, sends the files, logs the post and offers to post Threads through Buffer (IG is posted by hand).
---

# PAKSI deliver

Prerequisite: paksi-audit has passed and the user has OK'd the closing question. If not, run paksi-audit first.

**Effort:** first call, `set_session_effort {session_id: "self", effort: "medium"}`: render, finish and folder work are mechanical. Same rules as paksi-pitch.

## 1. Pick the version
- **Default:** `_nomusic` only, 1080p. The user adds a trending sound in-app. No `_mobile` copies.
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

## 5. Output folder: three packs (user, 22 Nov 2026)
Every post ships three ways, each in its own subfolder so nothing gets mixed up when the user opens the folder:
```
studio/out/<YYYY-MM-DD>_<Radar|Fokus|Kupas>-<Title-With-Hyphens>/
  1_NO_MUSIC/   PAKSI_<slug>_nomusic.mp4 (+ _10mb), cover, caption_tiktok_ig.txt, caption_threads.txt   → TikTok (user adds trending sound)
  2_MUSIC/      PAKSI_<slug>_phonk.mp4 (+ _10mb), cover, caption_*_phonk.txt (with the CC credit)          → copyright-free music version (Threads via Buffer)
  3_IG/         PAKSI_<slug>_igm_1..N.mp4, caption_ig.txt, first_comment.txt, _preview_ig.mp4               → PAKSI IG format (motion carousel, posted by hand)
  _raw/         raw renders, experiments
```
- Build everything into the folder root as before (render, `tools/phonk.py`, 10 MB pair, IG render), then run **`python3 tools/organize.py studio/out/<folder>`** as the last step. It moves the files into the packs, copies the cover into 1 and 2, and reports any pack still missing a video. If `phonk.py` has to be re-run later, run it on the root again and re-run `organize.py`.
- **3_IG, the PAKSI IG format (locked 22 Nov 2026, Harimau Sungai Siput is the reference):** a 4:5 carousel (1080x1350) of 6–8 video slides, each with its own motion. Kit `studio/src/films/igcarousel/kit.tsx`, reference slides `harimau.tsx`, entry `src/index.igharimau.tsx`. For a new story, copy `harimau.tsx` → `<slug>.tsx` and `src/index.ig<slug>.tsx` (ls first), and pull any moving map or b-roll from the film into `public/ig/<slug>/`. Render each slide with `npx remotion render src/index.ig<slug>.tsx Ig<Slug>N <folder>/PAKSI_<slug>_igm_N.mp4 --codec h264 --crf 18 --audio-codec aac`.
  - Slide order: cover (moving map + hook, promises the useful slide) → what happened, by date → disahkan / kenyataan sahaja / belum disahkan board → evidence (real photo) → who is affected (one hero figure) → the useful slide to save (advice, number, what to do) → closing question + Follow + sources.
  - Motion rules (Fable): the kicker and headline are static from frame 0; only things below the headline move, and motion ends by ~2.6 s; slide length = words ÷ 3 w/s (the loop must not wipe text being read); figures appear whole (no counter from 0, no partial wipe); no typing text, no looping pulse or bob; smallest text 26 px; each slide's kicker names the story; slides are silent (the user adds an IG library sound).
  - No Codex illustration on stories with real deaths or real victims (it reads as the real scene). Real map, real photo, real document only.
  - `caption_ig.txt`: short and search-first, keeping "dipercayai"/"belum disahkan" where the film has them, 3–5 topic hashtags + #Paksi. Sources and photo credits go in `first_comment.txt`.
  - Fable checks the slide plan and then the stills, as for the film.
- Re-copy both captions whenever `post.txt` or `post_short.txt` changes, or after a re-render.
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
- 10 MB pair (user, 20 Nov 2026): also deliver `<folder>/10mb/PAKSI_<slug>_nomusic_10mb.mp4` and `PAKSI_<slug>_phonk_10mb.mp4`. Make the phonk mix first with `tools/phonk.py` (§8; pick the track per topic with `--track`, no repeats in a batch), top up anything under -14.6 LUFS, then 2-pass x264 to about 9.4 MB: 1080x1920, 30 fps, high@4.2, AAC 128k at 48 kHz. Both files must be under 10,000,000 bytes. Memory `feedback-10mb-pair.md`.
- Transition check (19 Nov 2026): pull frames from the FINISHED mp4 (`ffmpeg -ss <t> -frames:v 1`) at every clip exit and element move, not only scene ends. Scene-end stills missed a paper sliding over a fading clip and a clip box covering the kicker. Clips hold their last frame (`<clip>_end.jpg` under the video).

## 7. Send and log
- SendUserFile with the mp4 and the cover (status normal, display render).
- Delivery message in English, containing:
  - the output folder as a clickable markdown link (`[studio/out/<folder>](studio/out/<folder>)`) plus links to `1_NO_MUSIC`, `2_MUSIC` and `3_IG`, and reveal it in Finder (`mcp__ccd_host__reveal_path`) when available (user, 23 Nov 2026);
  - the full TikTok/IG caption and the Threads caption, pasted;
  - "Audit done", plus any SECONDARY claims;
  - reading-time flags;
  - any person photo older than 2 years;
  - the frame-0 cover tip;
  - the song note when a song is used.
- Add the post's row to `studio/out/_video-log.md` (bottom of the table, bump the count and date in the header). Fill every column: Date | Format | Title | Hook | mp4 | Hero device ("family: detail") | Cover (A/B/C) | Closing question | Hero SFX (outside the core kit, or "core kit only") | Song. The next pitch and audit read these.
- Update memory `paksi-content-queue.md` (date, title, format, follow-ups to watch), and `feedback-song-rotation.md` if a song was used.

## 8. Offer to post (Instagram + Threads via Buffer)
- **IG goes by hand (since 21 Nov 2026).** Buffer-sent IG reels got 1–24 views; app uploads got 116–535. `post.py` defaults to Threads only and refuses `--only ig` without `--force-ig`. The user posts the `3_IG/` carousel in the IG app: select all slide MP4s in order, add an IG library sound, paste `caption_ig.txt`, post, then paste `first_comment.txt` as the first comment. Space IG posts ≥3 h apart, 2–3 a day max. After 24 h, read the views from /paksinews/ and log them in memory `paksi-ig-numbers.md` against the Buffer baseline (1–24).
- End the delivery turn with the wrap_up question "Post to Threads now?" (IG: the user posts `3_IG/` by hand). Don't pass `--topic`: a Threads topic made the Threads post fail on 20 Nov 2026 (the same post sent fine without it).
- Post only on the user's yes for this post. A yes for one post never covers the next.
- **IG and Threads get a phonk version (user, 20 Nov 2026).** Before posting, run
  `python3 tools/phonk.py studio/out/<folder> --mood dark|calm`
  (dark = crime, war, security, same as the Tactical kit; calm = money, politics, courts, victims, same as Stealth). It mixes a free CC phonk track from `studio/public/shared/music` under the SFX, starts the track so its first drop lands as the cover ends, finishes to -14 LUFS at 48 kHz, writes `PAKSI_<slug>_phonk.mp4` plus `caption_*_phonk.txt` with the music credit, and logs the track in `studio/out/_phonk-log.tsv` (skips the last 4). `post.py` then picks the phonk files automatically.
  - Music sources, in order: (1) recycle the 9 CC tracks already in the folder; (2) a new free track (CC0 or CC BY from Freesound or Wikimedia Commons), added to `licenses.json` with its credit first; (3) ElevenLabs music only when nothing fits AND more than half the monthly credits remain; ask first and state the cost. Never downloaded commercial songs on API posts.
  - Name the track in the post offer. If `phonk.py` warns a caption is over its limit (the Threads credit can push it past 500), trim the Threads caption text, not the credit.
- Run in the background from the project root:
  `python3 tools/post.py studio/out/<folder> --only threads`
  The script uploads to the R2 temp bucket, posts through Buffer (IG as a Reel shared to feed), waits until `sent`, deletes the temp file and prints each live link.
- TikTok stays manual by default: the user adds the trending sound in the app. Add `tiktok` to `--only` only when the user asks. If TikTok is posted this way, it carries the same phonk version.
- Report the IG and Threads links. If the script exits 1, quote its error. If it prints a `--cleanup <key>` line, run that once the post shows as sent.
- Add the links to the post's line in `paksi-content-queue.md`.
- Setup and channel IDs: memory `ref-buffer-posting.md`.

## Detail
Memory in `~/.claude/projects/<project>/memory/`: feedback-1080p-only, feedback-audio-48k, feedback-output-folders, feedback-nomusic-reuse-sfx, feedback-user-supplied-songs, feedback-song-rotation, feedback-house-style-cukai, feedback-cover-frame, feedback-follow-cta, feedback-owner-discreet, paksi-trending-sound, paksi-series-library, paksi-content-queue, ref-buffer-posting.
