#!/bin/bash
# One image via Codex CLI signed in with ChatGPT (uses the ChatGPT plan, no API key).
# Usage: tools/codex_img.sh "prompt" out.png [ref.png ...]
# ~70 s per image. Codex also keeps a copy in ~/.codex/generated_images/.
set -euo pipefail
CODEX=/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex
[ $# -ge 2 ] || { echo "usage: $0 \"prompt\" out.png [ref.png ...]" >&2; exit 1; }
prompt=$1
dir=$(cd "$(dirname "$2")" && pwd); out="$dir/$(basename "$2")"; shift 2
refs=(); for r in "$@"; do refs+=(-i "$r"); done
log=$(mktemp)
# prompt goes in on stdin: -i takes many values and would swallow a positional prompt
echo "Generate one image with your image generation tool${refs[*]:+, using the attached image(s) as reference}: $prompt. Copy the generated PNG to $out. Reply with only the path." \
  | "$CODEX" exec --skip-git-repo-check -s workspace-write -C "$dir" ${refs[@]+"${refs[@]}"} - >"$log" 2>&1 || true
[ -s "$out" ] || { echo "no image at $out; codex log:" >&2; tail -20 "$log" >&2; exit 1; }
rm -f "$log"; echo "$out"
