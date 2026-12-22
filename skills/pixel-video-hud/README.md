# EARTH ONLINE · 像素探险 HUD

[![播放 EARTH ONLINE](examples/cover.jpg)](examples/preview.mp4)

[▶ 播放 18 秒动效](examples/preview.mp4)

直接把视频发给我就好，无需输入指令。我会根据画面和口播拆解场景，帮你制作一场像素冒险游戏。

**开场标题**　建议使用《EARTH ONLINE》，也可以自定义。

## 本地安装

将 pixel-video-hud 文件夹放到空项目的 .agents/skills/（Codex）或 .claude/skills/（Claude Code），重新打开项目并选中技能。版本 3.0.0。升级前请备份个人改动。仅复制文件无法自动打开对话。

收到视频后确认角色、标题和原声。助手根据画面与口播给出时间表，经确认后按同一组节点制作任务、逐字对白、道具、调查、收录、进度、成就与配乐。提示按键属于成片动效。

## 渲染

需要 Python 3.11+、FFmpeg、ffprobe、中文字体和相应的 H.264、AAC 编码支持。先在虚拟环境安装依赖。

```sh
python -m pip install "Pillow>=10" "numpy>=1.24"
```

以下命令在技能目录内运行。用自己的素材制作时，先按[字段说明](FORMAT.md)基于实际镜头编排 plan.json，再指定一个新输出目录。

```sh
python scripts/render.py source.mp4 plan.json out
```

- 角色可通过 --avatar hero.gif 指定 128×128 透明 GIF 或 PNG。普通照片需要先转制。--font 用于指定中文字体。--audio keep 或 --audio mute 只控制原声，保留时采用自动避让混音。
- 输出 final.mp4、plan.json、nodes.json、score.wav 和透明开场静帧 opening.png，保留原声时另有 mix.wav。请另存源片和角色文件。
- 固定帧率，正向方形像素，画幅宽高比 0.5 至 2.05，支持有限范围 8 位 4:2:0 SDR（BT.709 或无色彩标记）及 10 位 BT.2020 HLG。当前演示仅验证 SDR。可变帧率、Dolby Vision 和未摆正画面需先处理。默认 H.264 重编码，--lossless 可选 SDR 无损编码，HLG 使用无损 HEVC。
- 为复做演示，执行以下命令生成浅灰色测试底板。演示故事完全虚构，正式片使用用户画面。

```sh
ffmpeg -n -f lavfi -i "color=c=0xE6E8EB:s=1600x900:r=30:d=18" -pix_fmt yuv420p -c:v libx264 -preset ultrafast -qp 0 neutral.mp4
python scripts/render.py neutral.mp4 examples/story.json preview-out
```

## 旧项目兼容

新项目使用 scripts/render.py 与 examples/story.json。2.0 的 cues 时间表请继续使用 scripts/render_hud.py。references 中的旧版说明仅供复做历史项目时查阅。
