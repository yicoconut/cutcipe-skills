# Minecraft · 像素探险 HUD 2.0.0

打开 [18 秒动效样片](examples/preview.mp4)。取自本次用户提供的标题与菜单参考，用程序重绘界面和角色。沿用 pixel-video-hud 2.0 的剧情、状态、音效与确认流程。此包是视频模板，未接入游戏或在线服务。未包含游戏场景图片。原脚本的 MIT 许可见 LICENSE，参考图中的标志与角色权益归其权利人。

## 在本地使用

把解压后的 minecraft 目录放到项目的 .agents/skills/ 目录，启动新的 Codex 会话，选择 $minecraft。先看预览，然后发视频。确认角色、标题和原声后，审阅按源片时码列出的卡点表，再确认制作。

## 复现样片

使用 Python 3.11 或更高版本、Pillow 10.1+、NumPy、FFmpeg 及 ffprobe。中文字体默认读取 Noto Sans CJK 或苹方，可用 --font 指定字体路径。在本目录运行，使用新的输出路径。

```sh
ffmpeg -n -f lavfi -i "color=c=0xE6E8EB:s=1600x900:r=30:d=18" -pix_fmt yuv420p -c:v libx264 -preset ultrafast -qp 0 neutral.mp4
python3 scripts/synthesize_arcade_score.py template/params.example.json audio
python3 scripts/render_hud.py neutral.mp4 template/params.example.json sample.mp4 --score audio/score-and-cues.wav --preview
```

## 调整视频

复制 [时轴](template/params.example.json) 并结合[工作流](template/workflow.md)调整。新的时轴与原片等长，按秒填写。示例在 2.92 秒高亮、3.50 秒按下、3.83 秒加载、5.50 秒进入 HUD、11.10 秒调查、11.37 秒收录、15 秒结算。更改时间后同步调整配乐与提示音。保留片尾号角需要 3 秒。

- title 控制标题。Minecraft 使用石质立体字，其他名称使用描边字。splash 适用短英文标语，空字符串隐藏。
- character 控制显示名。使用 --avatar 传入 128×128 透明 PNG 或 GIF 可替换角色。
- labels.menu 数组依次控制 Play、Realms、Marketplace、Settings、Quit、Profile。按钮文字保持简短。
- 使用原片替换 neutral.mp4，移除 --preview 即使用无损视频编码。合成器支持 16:9 恒定帧率、有限范围 4:2:0 的 BT.709 SDR 8 位或 BT.2020 HLG 10 位素材。检查原声及画面参数后再交付。

样片为灰底示范。正式合成只叠加透明图层。示例的剧情与对白需要按原片重写。
