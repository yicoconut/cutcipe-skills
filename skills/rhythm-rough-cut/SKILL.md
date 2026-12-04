---
name: rhythm-rough-cut
description: 视频节奏粗剪：给素材打分（清晰、曝光、运动、抖动），按音乐 BPM 和能量把镜头卡在节拍上，输出可编辑的剪辑表（EDL）和成片；口播素材可一键去停顿（jump cut）。用户说“粗剪”“卡点”“踩点剪辑”“按音乐节奏剪”“把素材剪成 X 秒”“去掉口播停顿”时使用。
---

# 视频节奏粗剪

把一堆原始素材，按音乐节拍自动排成一条有节奏的粗剪。先出剪辑表给用户看，确认了再渲染。剪辑表是普通的 JSON，可以手改后重新渲染。

**规则**
- 成片比例跟**第一段素材**一致：别的素材会自动缩放并裁切填满画面，不加黑边。
- 不加音效；没指定音乐时用素材原声。
- 先出剪辑表和镜头图，用户确认后再渲染。
- `SKILL_DIR` 是这个 SKILL.md 所在的文件夹。

## 0 · 环境（一次）
```bash
pip3 install numpy pillow librosa    # 还需要 ffmpeg
```

## 1 · 问清楚（已给的不问）
- 素材文件（可以多段），成片长度。
- 音乐：用哪首、从第几秒开始。不给就用素材原声的节拍。
- 节奏：
  - `auto`：按音乐能量变化，安静处 4 拍一切，副歌 1 拍一切（默认）。
  - 固定 1 / 2 / 4 拍一切。
- 顺序：
  - `source`：按拍摄先后讲故事（默认）。
  - `energy`：动作强的镜头配响的段落。
- 不想要的片段，比如手抖、路人、黑屏。
- 口播素材：只去停顿，还是也要卡音乐。

## 2 · 分析素材
```bash
python3 $SKILL_DIR/scripts/roughcut.py analyze 素材/*.mp4 --out work/rc --music song.mp3 --music-start 12
```
- 输出 `analysis.json`：每个镜头每 0.5 秒的清晰度、亮度、运动、抖动打分；音乐的 BPM、节拍、强拍、每拍能量。
- 输出 `footage_sheet.jpg`：所有镜头的缩略图，编号 C 段 S 镜。
- **亲自看 `footage_sheet.jpg`**：把废镜头（失焦、遮挡、黑屏、隐私画面）记下来，下一步用 `--avoid` 排除。

## 3 · 出剪辑表 → 等确认
```bash
python3 $SKILL_DIR/scripts/roughcut.py plan work/rc --length 30 --beats-per-cut auto --order source --avoid "a.mp4:12-15,b.mp4:0-2"
```
输出 `edl.json` 和 `plan_sheet.jpg`（每一刀一张缩略图，标着时间）。

把剪辑表整理成给用户看的表格：**时间 | 镜头 | 原片入点–出点 | 为什么放这（节拍 / 能量 / 画面）**，并给 2–3 个可选的调整方向，比如：
- A 跟拍叙事：`source`，`auto`。
- B 高能卡点：`energy`，副歌 1 拍一切。
- C 慢节奏氛围：4 拍一切，`--min-shot 1.5`。

用户要换某个镜头，直接改 `edl.json` 里那一刀的 `clip` / `in` / `out`，保持时长不变。

## 4 · 渲染
```bash
python3 $SKILL_DIR/scripts/roughcut.py render work/rc/edl.json out/rough.mp4 --audio music   # music / source / mix（原声压到 35% 垫在音乐下）
```
- 渲染后抽帧拼图看一遍，确认没有黑帧、没有跳错的镜头。
- 后续可以接其他 skill：标题包装（title-package）、KTV 字幕（ktv-captions）、人物背后的字（behind-subject-text）、空间隧道（space-tunnel）。

## 口播去停顿（jump cut）
```bash
python3 $SKILL_DIR/scripts/roughcut.py talk talk.mp4 out/talk_tight.mp4 --min-silence 0.45 --pad 0.08 --noise -35 --edl work/talk_edl.json
```
- 环境吵的话把 `--noise` 调高到 -30；切得太碎的话把 `--min-silence` 调大到 0.6。
- 接下来通常接 ktv-captions，对去停顿后的视频重新转写字幕。

## 坑
- 慢放只对 ≥50fps 的素材好看；粗剪默认统一输出 30fps。
- 节拍检测对没有鼓点的纯氛围乐不准。这时用 `--mode story --story-shot 2.5`，按固定时长切。
- 素材很多的时候，先用 `analyze_shots.py` 单独看某一段，再决定要不要放进粗剪。
