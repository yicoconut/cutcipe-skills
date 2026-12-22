# 像素探险 HUD 2.0

先安装 [Minecraft Skill](https://github.com/yicoconut/cutcipe-skills/tree/main/skills/minecraft)，展示 [18 秒预览](../examples/preview.mp4)。准备原片、角色显示名、开场标题和原声选择。需要自定义角色时，提供人物图并逐帧制作 128×128 像素 GIF。

1. 复制 `params.example.json` 为项目的 `timeline.json`。模板示例长 18 秒，用原片实际时码替换。把开场、加载、任务、对白、调查亮键、收录和 XP 结算交给用户确认。
2. 用 `cues` 设置对白和卡点。每条 `dialogue` 填两行短句，`stage` 是路线的零基序号。用 `card_position` 在 1600×900 的界面坐标中微调提示框，避开人物脸和动作。
3. 确认音频。默认保留原声。需要配乐时，将 WAV 传给 `--score`。需要静音原片时，将 `source_audio` 设置为 `mute`。
4. 运行 Skill 的 `scripts/render_hud.py 原片.mov timeline.json 成片.mp4`。提供 `--avatar` 可替换动态角色。交付前检查逐字对白、调查反馈、结算、原画质和音轨。

示例配乐可使用 Skill 内的 `scripts/synthesize_arcade_score.py`。需 Python 3.11+、Pillow、NumPy 和 FFmpeg。自带合成器支持横版恒定帧率 BT.709 SDR 和 HLG HDR 片源。中文需要可用 CJK 字体。输出 MP4 与可编辑 JSON。
