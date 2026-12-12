#!/usr/bin/env bash
# One-time setup for a Linux box (Codex cloud default image, WSL on Windows, Ubuntu VM).
# Codex cloud: paste `bash tools/setup_linux.sh` as the environment's setup script.
# Internet is on during setup; the agent phase may run offline after it.
set -euo pipefail
cd "$(dirname "$0")/.."

SUDO=$([ "$(id -u)" = 0 ] && echo "" || echo "sudo")
if command -v apt-get >/dev/null; then
  $SUDO apt-get update -qq
  # ffmpeg for finish.sh/phonk.py; the rest are Chrome headless shell libs (Remotion docs, Linux deps)
  $SUDO apt-get install -y -qq ffmpeg python3-pip \
    libnss3 libdbus-1-3 libatk1.0-0 libgbm-dev libasound2t64 libxrandr2 libxkbcommon-dev \
    libxfixes3 libxcomposite1 libxdamage1 libatk-bridge2.0-0 libpango-1.0-0 libcairo2 libcups2 \
    || $SUDO apt-get install -y -qq ffmpeg python3-pip libnss3 libdbus-1-3 libatk1.0-0 libgbm-dev \
       libasound2 libxrandr2 libxkbcommon-dev libxfixes3 libxcomposite1 libxdamage1 \
       libatk-bridge2.0-0 libpango-1.0-0 libcairo2 libcups2
fi

# Python libs used by the map/texture tools (numpy, Pillow, PyMuPDF)
python3 -m pip install -q --user numpy pillow pymupdf 2>/dev/null \
  || python3 -m pip install -q --break-system-packages numpy pillow pymupdf

cd studio
npm ci --no-audit --no-fund
npx remotion browser ensure   # downloads Chrome headless shell now, while internet is on

echo "setup done: render with --gl=swangle on Linux (no GPU), see AGENTS.md"
