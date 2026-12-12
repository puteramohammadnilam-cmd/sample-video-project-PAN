#!/bin/bash
# usage: ig_music.sh <3_IG dir> <slug> <track> <start_s> [lufs=-14]  -> <dir>/with_music/*_music.mp4, one continuous bed
set -euo pipefail
dir="$1"; slug="$2"; T="$3"; st="$4"; L="${5:--14}"; S="$(mktemp -d)"
cd "$dir"; mkdir -p with_music
total=0; for v in PAKSI_${slug}_igm_*.mp4; do total=$(python3 -c "print($total+$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v))"); done
fo=$(python3 -c "print($total-2.5)")
ffmpeg -y -v error -ss "$st" -t "$total" -i "$T" -af "afade=t=in:d=1,afade=t=out:st=$fo:d=2.5,aresample=48000" -ac 2 "$S/bed_raw.wav"
read I TP LRA TH OFF < <(ffmpeg -v info -i "$S/bed_raw.wav" -af loudnorm=I=$L:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p' | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")
ffmpeg -y -v error -i "$S/bed_raw.wav" -af "loudnorm=I=$L:TP=-1.5:LRA=11:measured_I=$I:measured_TP=$TP:measured_LRA=$LRA:measured_thresh=$TH:offset=$OFF:linear=true,aresample=48000" -ar 48000 "$S/bed.wav"
off=0
n=$(ls PAKSI_${slug}_igm_*.mp4 | wc -l | tr -d " ")  # slide count from the files (was fixed at 7)
for i in $(seq 1 $n); do
  v=PAKSI_${slug}_igm_$i.mp4
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v)
  ffmpeg -y -v error -i $v -ss $off -t $d -i "$S/bed.wav" -map 0:v -map 1:a -c:v copy \
    -af "afade=t=in:d=0.015,afade=t=out:st=$(python3 -c "print($d-0.015)"):d=0.015" \
    -c:a aac -b:a 192k -ar 48000 -movflags +faststart with_music/PAKSI_${slug}_igm_${i}_music.mp4
  off=$(python3 -c "print($off+$d)")
done
for f in with_music/*.mp4; do echo "$f $(ffprobe -v error -show_entries stream=codec_type,sample_rate,duration -of csv=p=0 $f | tr '\n' ' ')"; done
ffmpeg -v info -i "$S/bed.wav" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:)" | tail -2
