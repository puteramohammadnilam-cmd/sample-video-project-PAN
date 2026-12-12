---
name: feedback-audio-48k
description: Delivered films must have 48 kHz AAC audio — ffmpeg loudnorm without -ar left them at 96 kHz and the user heard no sound (10 Oct 2026)
metadata:
  type: feedback
---

On 10 Oct 2026 the user asked "where is the sound" about the BUDI95 film. The audio was there, at -14 LUFS, but it was 96 kHz AAC. ffmpeg's loudnorm upsamples internally, and that sample rate is played silently by some phone and app players. Every film delivered up to then had the same problem, so all files in `studio/out` were re-encoded to 48 kHz.

**Why:** a silent video is a failed delivery, even when the mix is fine.

**How to apply:**
- Finish every render with `tools/finish.sh <raw.mp4> <out.mp4>`. It runs a two-pass loudnorm to -14 LUFS, outputs 48 kHz AAC with faststart, and makes the `_mobile` copy.
- After finishing, check with ffprobe that the sample rate is 48000 before sending.

Related: [[paksi-silent-film-format]] [[feedback-house-style-cukai]]
- Sparse SFX-only mixes (no music, 6 Nov 2026 Susu Bayi) measure about -30 LUFS with peaks near -9 dBTP and LRA above 11, so finish.sh's loudnorm falls back to dynamic mode and stops at about -15.8 LUFS. Fix: `-af "volume=<gain>dB,alimiter=limit=0.84:attack=3:release=60:level=false" -ar 48000 -c:a aac -b:a 192k -movflags +faststart`, then measure with ebur128 and nudge the gain until I reads -14 to -14.5.

**11 Nov 2026, sparse SFX-only mix (RADAR scambp):** finish.sh stopped at -15.6 LUFS because peaks sat ~19 dB above loudness (linear loudnorm can't lift it without clipping). Raising cue volumes didn't help (peaks rise too). What worked: pre-limit to a WAV (`volume=17dB,alimiter=limit=0.63:attack=1:release=80:level=false`, pcm_s24le), mux it with the raw video into an .mkv, then run the normal `NO_MOBILE=1 tools/finish.sh` on that: -14.5 LUFS, peak -0.9 dB, length unchanged. Doing limiter + linear loudnorm in one ffmpeg call overshot to +2 dBFS; avoid that.

**Sparse-SFX lift, 15 Nov 2026 (RADAR Gua Musang, finish.sh left -15.4 LUFS):** ffmpeg's native `aac` encoder put true-peak overs of +1.5 to +4.8 dBFS on a limited signal (readings jumped between tries). Fix that worked: decode to PCM, `volume=3.0dB,alimiter=limit=0.63:level=false:attack=0.5:release=20` on the wav (measured -14.3 LUFS, TP -1.4 on PCM), then mux with `-c:v copy -c:a aac_at -b:a 256k -ar 48000` → -14.4 LUFS, TP -1.4. In zsh write `${L}` before `:level`, or `:l` is eaten as a modifier.

**Update 19 Nov 2026:** finish.sh's linear loudnorm can land 1 to 3 dB under -14 LUFS when an official speech clip carries hot peaks (BKJ -15.1, PKJ -16.7). Fix after finish: `ffmpeg -i in.mp4 -c:v copy -af "volume=<gain>dB,alimiter=limit=0.84:level=false" -ar 48000 -c:a aac -b:a 192k out.mp4`, then re-measure with ebur128 (PKJ reached -14.4). Single-pass dynamic loudnorm alone only got -15.7.

**20 Nov 2026:** finish.sh's printed LUFS can read lower than ffmpeg ebur128 on the finished file (DUNIA: finish said -14.9, a +0.9 dB lift measured -12.8). Never lift by the finish number: measure the finished mp4 with `ffmpeg -i f -af ebur128 -f null -` first, adjust, measure again (target -14.0 ±0.3).

**24 Nov 2026 (FOKUS pelajar motosikal):** a film with no speech or music (only sparse kit SFX) came out of finish.sh at -16.6 LUFS; volume + alimiter only reached -15.1 with a peak over 0 dBFS, and loudnorm alone reached -15.6. What worked: `-c:v copy -af "acompressor=threshold=-26dB:ratio=4:attack=3:release=150:makeup=5,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 192k -ar 48000` → -14.0 LUFS, peak -1.3 dBFS. Always read the finish.sh LUFS line before moving on.

**27 Nov 2026 (FOKUS Tahun 1):** a sparse tick-only SFX track finishes at about -20 LUFS (loudnorm linear stops at the peaks). A slow limiter only reached -17.6. What worked: `volume=15dB,alimiter=limit=0.84:attack=0.5:release=20:level=false`, re-encode AAC at 48 kHz, which gave -14.1 LUFS with a -0.7 dBFS peak. Measure with `ebur128=peak=true` after every finish.
- Same day, RADAR JS-SEZ: the finish left -16.6 LUFS, and a +12 dB lift overshot to -10.6, so the lift needed depends on the track. Step the gain up from about +3 dB and measure each try. `limit=0.7:attack=0.1:release=30` kept AAC peaks under 0 dBFS (+4.2 dB gave -14.5 LUFS). For the 10 MB copy, take the audio from the finished no-music file at 160k: 128k AAC overshot to +0.1 dBFS.

**1 Dis 2026 (FOKUS Rekod Jenayah, kit-only SFX, 103 s):** finish.sh, the limiter-then-finish, and the 24 Nov acompressor+loudnorm recipe all stopped at -17.7 to -18.0 LUFS. What worked: PCM lift `volume=26dB,alimiter=limit=0.7:attack=0.5:release=20:level=false` to pcm_s24le wav, mux `-c:v copy -c:a aac_at -b:a 256k -ar 48000` → -14.0 LUFS, peak -1.4. +24 dB at limit 0.84 gave -14.4 but +0.2 dBFS peak. Very sparse stealth-kit films need +20 to +26 dB: step from +20.

**Peaky mixes (4 Dec 2026, El Nino FOKUS):** when the raw mix is about -27 LUFS with -9 dBFS peaks, finish.sh's linear loudnorm can't reach -14 within TP -1.5. It falls back to dynamic mode and leaves sample spikes up to +6.5 dBFS (one at 2.9 s). Fix: `acompressor=threshold=0.03:ratio=6:attack=3:release=120:makeup=4,volume=~10.6dB,alimiter=limit=0.62:attack=1:release=80:level=false`, then measure with `ebur128=peak=true` until I is about -14 and the true peak is below -0.5.

**7 Dis 2026 (MH370):** finish.sh and phonk.py can leave TRUE PEAK above 0 dBFS on SFX-only mixes (finish +4.5, phonk +3.5) even when LUFS looks right. Always measure `ebur128=peak=true`; fix by limiting at 192 kHz into a WAV (`aresample=192000,volume=…,alimiter=limit=0.6,aresample=48000` → pcm), then AAC, then mux with -c copy. One-pass in-mp4 limiting still overshot.

**8 Dis 2026 (Hadi RADAR):** a sparse sounds-only mix (raw -35 LUFS, LRA 16) makes finish.sh's loudnorm fall to dynamic mode and stop at -17 LUFS. Fix that worked: separate audio (wav), `volume=22dB,alimiter=limit=0.4,volume=5.1dB,alimiter=limit=0.62` (attack 0.5, release 30, level=false), AAC 192k 48 kHz, mux with `-c copy` → -14.7 LUFS, TP -1.1. Muxing inside the same ffmpeg call as the filter gave +4 dBFS overshoot; always encode audio alone first. Also: an opening ping at vol 0.3 sat 5 dB above all other cues.
