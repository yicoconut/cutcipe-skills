---
name: ktv-captions
description: KTV 口播字幕（中文 + 英文双语）：自动转写口播，按停顿断句，中文逐字填色（卡拉 OK 扫色）或逐字弹跳，英文翻译在下一行，烧录进视频；也可导出 .ass / 双语 .srt。用户说“KTV 字幕”“口播字幕”“卡拉OK字幕”“中英双语字幕”“逐字高亮字幕”时使用。
---

# KTV 口播字幕（中文 + 英文）

中文一行，念到哪个字哪个字变色；英文翻译在下一行。时间轴来自 Whisper 的逐字时间戳，翻译由你（agent）自己完成，不需要任何翻译 API。

**规则**：成片比例跟原片一致，原声原样保留（`-c:a copy`）；先出 3 张预览帧，确认后再烧录整条。`SKILL_DIR` = 这个 SKILL.md 所在文件夹。

## 0 · 环境（一次）
```bash
pip3 install faster-whisper opencc-python-reimplemented   # opencc 可选：繁体自动转简体
```
需要 ffmpeg（带 libass，Homebrew 版默认带）。第一次转写会自动下载 Whisper 模型（small ≈ 460MB）。

## 1 · 问清楚（已给的不问）
- 样式：`ktv` 白字被暖黄色逐字扫满（经典 KTV）/ `pop` 当前字放大变黄（短视频口播）/ `clean` 灰字逐字变白（克制、纪录片感）。
- 位置：`bottom` 底部 / `middle` 画面中间（竖屏口播常用）。
- 是否要英文行（默认要）；英文语气：口语 / 正式。
- 专有名词、人名、品牌的正确写法（避免识别错）。

## 2 · 转写 + 断句
```bash
python3 $SKILL_DIR/scripts/ktv.py transcribe VIDEO --out work/ktv --lang zh --model small   # 口音重/噪声大用 --model medium
```
得到 `work/ktv/lines.json`：每行 `start/end/zh/en/words`，中文默认每行 ≤14 字（`--max-chars`），在停顿 >0.45 秒或句末标点处断开。

## 3 · 校对 + 翻译（你来做）
逐行打开 `lines.json`：
- 改 `zh` 里的错别字、专有名词；去掉口癖（“那个”“就是”）时同步删掉对应的 `words` 项。
- 填 `en`：意译、口语化、与中文同一行长度相当；不要逐字直译。
- 行太长就拆成两行（拆分 `words`，各自 `start/end` 取首尾词时间）。
只改了 `zh` 文字而没改 `words` 时，脚本会把这一行的时间平均分给每个字，仍然能扫色。

## 4 · 预览 → 等确认
```bash
python3 $SKILL_DIR/scripts/ktv.py render VIDEO work/ktv/lines.json work/ktv/preview.mp4 --style ktv
ffmpeg -ss T -i work/ktv/preview.mp4 -frames:v 1 work/ktv/p1.png    # 取 3 个时刻：一行刚开始、扫到一半、换行处
```
可调：`--scale 1.2`（字号）、`--font "PingFang SC"`、`--en-font "Avenir Next"`、`--fontsdir 字体文件夹`、`--no-en`。

## 5 · 交付
确认后 `render` 输出成片（就是预览那条，参数变了就重跑）。另外可给：
```bash
python3 $SKILL_DIR/scripts/ktv.py ass VIDEO work/ktv/lines.json captions.ass   # 可在剪映 / Premiere / Aegisub 里继续改
python3 $SKILL_DIR/scripts/ktv.py srt work/ktv/lines.json captions.srt          # 平台自带字幕用的双语 srt
```

## 坑
- 竖屏视频自动按宽度算字号；手机拍的带旋转元数据也会正确识别方向。
- Whisper 偶尔输出繁体：装 opencc 自动转换，或在第 3 步手改。
- 背景音乐很响时先分离人声再转写效果更好（如 `demucs --two-stems=vocals`），烧录仍用原视频。
- 字体缺失时 libass 会回退到系统字体：macOS 默认 PingFang SC / Helvetica Neue，Linux 用 Noto Sans CJK。
