#!/usr/bin/env bash
# Finish a rendered film for posting: two-pass loudness to -14 LUFS, 48 kHz AAC, faststart, plus a phone copy under 30 MB.
# usage: tools/finish.sh studio/out/NAME_raw.mp4 studio/out/NAME.mp4   (NO_MOBILE=1 skips the phone copy)
# Note: ffmpeg's loudnorm upsamples to 192 kHz internally; without -ar 48000 the AAC comes out at 96 kHz,
# which some phone players and apps play silently.
set -e
raw="$1"; out="$2"
[[ -f "$raw" && -n "$out" ]] || { echo "usage: $0 <raw.mp4> <out.mp4>"; exit 1; }
m=$(ffmpeg -hide_banner -i "$raw" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { echo "$m" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
ln="loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true"
ffmpeg -hide_banner -loglevel error -y -i "$raw" -c:v copy -af "$ln" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$out"
[[ -n "$NO_MOBILE" ]] || ffmpeg -hide_banner -loglevel error -y -i "$out" -c:v libx264 -crf 24 -preset slow -c:a copy -movflags +faststart "${out%.mp4}_mobile.mp4"
ffmpeg -hide_banner -i "$out" -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1
ffprobe -v error -select_streams a -show_entries stream=codec_name,sample_rate -of csv=p=0 "$out"
ls -la "$out"
