# 晴风岭 · 像素任务 HUD

[![点击观看《晴风岭》](examples/sunny-ridge.jpg)](examples/sunny-ridge.mp4)

[▶ 播放 16 秒样片，听听拾取和登顶的声音](examples/sunny-ridge.mp4)

## 只发视频就好

在已选中本技能的对话中直接发视频，无需输入指令。我会沿着画面和口播拆解场景，读完整段素材后再展示带时间码的任务表。实拍会保留原画面与原声。

**默认指令，无需复制**

> $pixel-quest-hud 将我的视频制作成一场像素冒险游戏。根据画面和口播设计主线任务、道具拾取、任务进度和成就奖励，自动匹配游戏音乐和提示音，保留原声，输出完整视频。

## 本地安装

让剪辑助手安装这个目录，安装完成后按 [SKILL.md](SKILL.md) 先展示样片和默认说明，等待视频。也可以把完整目录放入项目的 `.agents/skills/pixel-quest-hud/`（Codex）或 `.claude/skills/pixel-quest-hud/`（Claude Code）。仅复制文件的安装器不会主动发起对话，重新打开项目后选择本技能即可。

渲染需要 Node.js 22.2+、FFmpeg、ffprobe 和 Chrome 或 Chromium，首次构建需联网下载依赖。示例使用原创像素动画和配乐。[查看可编辑事件表](examples/events.json)。
