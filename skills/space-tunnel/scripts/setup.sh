#!/usr/bin/env bash
# One-time project setup for space-tunnel.  Usage: bash scripts/setup.sh <work-dir>
# Creates <work-dir> (a Hypit project with the 3D shard-tunnel component), installs, patches and starts the runtime.
set -euo pipefail
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
WORK="${1:-$PWD/tunnel-work}"
command -v ffmpeg >/dev/null || { echo "ffmpeg is required (macOS: brew install ffmpeg)"; exit 1; }
command -v node   >/dev/null || { echo "Node.js 18+ is required"; exit 1; }
pip3 install -q "rembg[cpu]" opencv-python-headless librosa numpy pillow 2>/dev/null \
  || pip3 install -q --break-system-packages "rembg[cpu]" opencv-python-headless librosa numpy pillow
npm ls -g @hypit/hypit >/dev/null 2>&1 || npm install -g @hypit/hypit
mkdir -p "$WORK" && cp -R "$SKILL/template/." "$WORK/"
mkdir -p "$WORK/scripts" "$WORK/assets"
cp "$SKILL/scripts/"*.py "$WORK/scripts/"
(cd "$WORK" && npm install --no-audit --no-fund >/dev/null)
python3 "$SKILL/scripts/patch_hypit.py" "$WORK"
CHROME=""
for c in "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "/Applications/Chromium.app/Contents/MacOS/Chromium" \
         /usr/bin/google-chrome /usr/bin/chromium /usr/bin/chromium-browser; do
  [ -x "$c" ] && CHROME="$c" && break
done
[ -n "$CHROME" ] && python3 - "$WORK/hypit.runtime.json" "$CHROME" <<'PY'
import json, sys
p, c = sys.argv[1], sys.argv[2]; j = json.load(open(p))
j["endpoints"]["html.local"]["config"]["chromePath"] = c; json.dump(j, open(p, "w"), indent=2)
PY
[ -z "$CHROME" ] && echo "Chrome not found: set endpoints.html.local.config.chromePath in hypit.runtime.json"
(cd "$WORK" && hypit runtime up --runtime hypit.runtime.json)
echo "Ready: $WORK"
