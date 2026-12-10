#!/usr/bin/env bash
# Install the cutcipe skills for Claude Code and/or Codex.
#   bash install.sh                 all skills -> ~/.claude/skills and ~/.codex/skills (+ ~/.agents/skills)
#   bash install.sh ktv-captions    one skill
#   TARGET=claude bash install.sh   only Claude Code      TARGET=codex bash install.sh   only Codex
#   LINK=1 bash install.sh          symlink instead of copy (stays in sync with `git pull`)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
SKILLS=("$@"); [ ${#SKILLS[@]} -eq 0 ] && SKILLS=($(ls "$ROOT/skills"))
DESTS=()
case "${TARGET:-all}" in
  claude) DESTS=("$HOME/.claude/skills") ;;
  codex)  DESTS=("${CODEX_HOME:-$HOME/.codex}/skills" "$HOME/.agents/skills") ;;
  *)      DESTS=("$HOME/.claude/skills" "${CODEX_HOME:-$HOME/.codex}/skills" "$HOME/.agents/skills") ;;
esac
for d in "${DESTS[@]}"; do
  mkdir -p "$d"
  for s in "${SKILLS[@]}"; do
    [ -f "$ROOT/skills/$s/SKILL.md" ] || { echo "no such skill: $s"; exit 1; }
    rm -rf "$d/$s"
    if [ "${LINK:-0}" = 1 ]; then ln -s "$ROOT/skills/$s" "$d/$s"; else cp -R "$ROOT/skills/$s" "$d/$s"; fi
    chmod +x "$d/$s/scripts/"*.sh 2>/dev/null || true
  done
  echo "installed ${SKILLS[*]} -> $d"
done
command -v ffmpeg >/dev/null || echo "note: video-editing workflows require ffmpeg (macOS: brew install ffmpeg)"
