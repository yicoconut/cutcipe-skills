# EARTH ONLINE · 像素探险 HUD 3.0

安装 [pixel-video-hud](https://github.com/yicoconut/cutcipe-skills/tree/main/skills/pixel-video-hud)，在已选中技能的对话中先看 18 秒动效。

> 直接把视频发给我就好，无需输入指令。我会根据画面和口播拆解场景，帮你制作一场像素冒险游戏。
>
> **开场标题**　建议使用《EARTH ONLINE》，也可以自定义。

1. 确认角色、开场标题及是否保留原声。合成画面保留原片，纯色底仅用于动效展示。
2. 助手读完画面和口播后生成带时间码的确认卡，列出角色对白、任务目标、调查、收录、奖励和音乐节点。拟写对白与真实口播分开标注。
3. 从 params.example.json 复制一份 plan.json。示例对应虚构的 18 秒花市剧情。按实际动作重写所有节点，移除或调整示例中居中的 card_position，避开人脸、动作与字幕。字段说明见技能目录 FORMAT.md。
4. 确认时间表后，在技能目录用 Python 3.11+、Pillow、NumPy 和 FFmpeg 执行 python scripts/render.py 原片.mp4 plan.json out。检查小样和混音后交付 MP4、可编辑时间表、节点清单与配乐。详见技能目录 README.md。
