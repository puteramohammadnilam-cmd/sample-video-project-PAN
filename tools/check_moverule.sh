#!/bin/sh
# Self-checks for RADAR engine rules: no-empty-move (studio/src/films/radar/moveRule.check.ts), map HD (mapHd.check.ts) and
# true-scale dive relief (relief.check.ts) and the closing summary (summary.check.ts) and the sound kit (sfxKit.check.ts),
# the length cap (lengthRule.check.ts) and the slop lint (tools/slop.py --self-check).
set -e
cd "$(dirname "$0")/../studio"
out="${TMPDIR:-/tmp}/paksi_rule_check.cjs"
for c in moveRule mapHd relief summary sfxKit lengthRule; do
  npx esbuild src/films/radar/$c.check.ts --bundle --platform=node --format=cjs --outfile="$out" --log-level=error \
    --loader:.png=file --loader:.jpg=file --loader:.mp3=file --loader:.wav=file
  node "$out"
done
python3 -I ../tools/slop.py --self-check
