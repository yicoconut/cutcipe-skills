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
if [[ "$#" == 1 && "$1" == minecraft ]]; then
  printf '\n▶ Minecraft · 像素探险 HUD（18 秒）  %s\n' "${DESTS[0]}/minecraft/examples/preview.mp4"
  printf '%s\n' '直接把视频发给我就好，无需输入指令。我会根据画面和口播拆解场景，帮你制作一场像素冒险游戏。' '开场标题默认使用《Minecraft》，也可以自定义。'
fi
if [[ "$#" == 1 && "$1" == pixel-video-hud ]]; then
  printf '\n▶ EARTH ONLINE · 像素探险 HUD（18 秒）  %s\n' "${DESTS[0]}/pixel-video-hud/examples/preview.mp4"
  printf '%s\n' '直接把视频发给我就好，无需输入指令。我会根据画面和口播拆解场景，帮你制作一场像素冒险游戏。' '开场标题　建议使用《EARTH ONLINE》，也可以自定义。'
fi
if [[ "$#" == 1 && "$1" == pixel-quest-hud ]]; then
  demo="${DESTS[0]}/pixel-quest-hud/examples/sunny-ridge.mp4"
  printf '\n▶ 晴风岭 · 像素任务 HUD（16 秒）  %s\n' "$demo"
  printf '%s\n' '在已选择本技能的对话里只发视频即可。我会按镜头和口播拆解场景，读完整段视频后展示任务表。' '默认指令，无需复制或发送'
  sed -n 's/^> \(\$pixel-quest-hud .*\)$/\1/p' "${DESTS[0]}/pixel-quest-hud/README.md"
fi
command -v ffmpeg >/dev/null || echo "note: video-editing workflows require ffmpeg (macOS: brew install ffmpeg)"
