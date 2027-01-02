# 规格反转 · 看清单位 · 五秒竖版

先从标签选择真实数字，容易误解的口径只作问句。第二段沿印刷行移动，第三段框住原文并同时显示数字、单位和限定语，末段回到完整包装。依据不足时用无数字的条件对照。避免夸大剂量、暗示疗效或虚构折扣。

| 时间建议 | 角色 | 示例画面文案 |
| --- | --- | --- |
| 0–1.2 秒 | number | SINGLE SOCK? |
| 1.2–2 秒 | qualifier | CHECK THE PACK |
| 2–3.5 秒 | correction | SOLD IN PAIRS |
| 3.5–5 秒 | context | LEFT + RIGHT |
## 使用

SK 为本 Skill 的安装目录，INPUT 为一条本地恒定帧率视频。在新的工作目录处理。需要 Python 3.10+、requirements.txt 内的包、ffmpeg 和 ffprobe。

1. 用 scan 查看原片全景及前五秒抽帧，再单独核对声音和精确剪点。复制 params.example.json 为 brief.json。示例数据刻意标成 example，先换成实际商品、时间码和证据再将已核对的条目标成 checked。不可只改状态。用原片时间和原文填写 facts，字幕涉及数字时必须用 refs 引用对应条目。脚本只能比较数字和常用单位，限定条件与真实含义需人工核对。
2. 填写购买场景 audience、初始猜测 expectation、实际答案 reality、正文衔接 bridge。四段 beats 顺序沿用示例，第一段必须是问题。第三段开始给出反转，第三、四段各填依据 refs 与 proof。shot.source 是原片起止秒数，包含结尾帧，相同值为定格。until 是成片累计结束秒数。总时长为 5 秒。片段长短不同会变速，勿用变速暗示操作更快。
3. focus 和可选 focus_end 是源画面两端焦点，zoom 是起止倍率，至少 1。可选 mask_from 为下方原字幕起始高度，有遮挡时换镜头。target 是输出画面的左、上、宽、高比例，检查标记是否遮挡或偏移，无需标记可以移除。坐标均按 0 到 1 表示。lines 允许一到两行，y 为主行中心高度比例。中文另加 --font 传入本地中文字体。
4. voice 和 sound 用于配音与混音安排，脚本不会朗读。按节奏制作成片等长混音。只有静音审片时传 --silent。下方第一条 render 用于草稿，第二条用于高清成片。

```bash
python3 "$SK/scripts/commerce.py" scan "$INPUT" scan01
python3 "$SK/scripts/reveal.py" "$INPUT" brief.json draft01 --draft --silent
python3 "$SK/scripts/reveal.py" "$INPUT" brief.json final01 --mix mix.wav
```

如需接回已有 tiktok-commerce 时间线，加 --body timeline.json。第五秒须是镜头边界，字幕不能跨越该位置，混音长度改为整片时长。只导出时间线可将 --mix mix.wav 换为 --plan-only。所有输出目录均应为新目录。检查 check.json、contact.jpg 和 preview.mp4。封面从答案帧截取，单条、合集均保持 9:16。多版对照时沿用第五秒以后的剪辑、字幕和声音。
