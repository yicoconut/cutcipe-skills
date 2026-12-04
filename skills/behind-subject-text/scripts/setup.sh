#!/usr/bin/env bash
# One-time project setup for behind-subject-text.  Usage: bash scripts/setup.sh <work-dir>
# Creates <work-dir> (a Remotion project) with scripts, fonts and dependencies.
set -euo pipefail
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
WORK="${1:-$PWD/behind-text-work}"
command -v ffmpeg >/dev/null || { echo "ffmpeg is required (macOS: brew install ffmpeg)"; exit 1; }
command -v node   >/dev/null || { echo "Node.js 18+ is required"; exit 1; }
pip3 install -q "rembg[cpu]" fonttools brotli opencv-python-headless numpy pillow librosa 2>/dev/null \
  || pip3 install -q --break-system-packages "rembg[cpu]" fonttools brotli opencv-python-headless numpy pillow librosa
mkdir -p "$WORK" && cp -R "$SKILL/template/." "$WORK/"
mkdir -p "$WORK/scripts" "$WORK/fonts_src" "$WORK/public/fonts"
cp "$SKILL/scripts/"*.py "$WORK/scripts/"
cd "$WORK"
npm install --no-audit --no-fund @fontsource/playfair-display@5 >/dev/null && npm install --no-audit --no-fund >/dev/null
cp node_modules/@fontsource/playfair-display/files/playfair-display-latin-900-normal.woff2 public/fonts/title.woff2
# Chinese fonts (SIL OFL): Noto Serif SC Black = "classic", jf open-huninn = "rounded"
[ -f fonts_src/NotoSerifSC-Black.otf ] || curl -fsSL -o fonts_src/NotoSerifSC-Black.otf \
  https://raw.githubusercontent.com/notofonts/noto-cjk/main/Serif/OTF/SimplifiedChinese/NotoSerifCJKsc-Black.otf || echo "(classic font download failed — serif/rounded still work)"
[ -f fonts_src/jf-openhuninn.ttf ] || curl -fsSL -o fonts_src/jf-openhuninn.ttf \
  https://github.com/justfont/open-huninn-font/releases/download/v2.1/jf-openhuninn-2.1.ttf || echo "(rounded font download failed)"
echo "Ready: $WORK"
