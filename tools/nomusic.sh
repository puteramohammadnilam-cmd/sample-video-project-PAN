#!/usr/bin/env bash
# Music-free export (SFX + official clips only) for adding a trending sound in-app on TikTok/IG.
# usage: tools/nomusic.sh <CompositionId> <slug> <out-folder-name>
set -e
comp=$1; slug=$2; dir=$3
[[ -n "$comp" && -n "$slug" && -n "$dir" ]] || { echo "usage: $0 <CompositionId> <slug> <out-folder>"; exit 1; }
cd "$(dirname "$0")/../studio"
npx remotion render "$comp" "out/PAKSI_${slug}_nomusic_raw.mp4" --codec h264 --crf 16 --gl=angle --concurrency=3 --timeout=120000 --props '{"fps":60,"noMusic":true}'
../tools/finish.sh "out/PAKSI_${slug}_nomusic_raw.mp4" "out/PAKSI_${slug}_nomusic.mp4"
mv "out/PAKSI_${slug}_nomusic.mp4" "out/PAKSI_${slug}_nomusic_mobile.mp4" "out/$dir/"
mv "out/PAKSI_${slug}_nomusic_raw.mp4" "out/$dir/_raw/"
