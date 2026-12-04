---
name: title-package
description: 标题包装 / 片头字幕动画：电影片名（字距收拢+模糊转清晰）、章节卡、地点标签、打字机、左右合拢、重拍砸字、人名条（lower third），按时间轴烧录进视频，只依赖 ffmpeg。用户说“标题包装”“片头标题”“花字”“章节标题”“地点字幕”“人名条”“title card”时使用。
---

# 标题包装

7 种动态标题预设，用一份 `spec.json` 排时间轴，ffmpeg（libass）直接烧录，不需要 Node / AE。

**规则**：成片比例跟原片一致，原声保留；先给方案表 + 3 张预览帧，确认后渲染。`SKILL_DIR` = 这个 SKILL.md 所在文件夹。

## 预设
| 预设 | 适合 | 动起来是什么样 | 字段 |
|---|---|---|---|
| `cinema` | 开场片名、地点大标题 | 字母从很宽的字距、模糊状态慢慢收拢变清晰，副标题随后淡入 | text, sub |
| `chapter` | 分段 / vlog 章节 | 大号描边数字 → 一根竖线画出来 → 标题和英文副标题从旁边滑入 | num, text, sub |
| `location` | 到达新地点 | 一根色条擦出，地名从色条里滑出来，下方小字坐标/日期 | text, sub |
| `typewriter` | 内心独白、时间戳 | 一个字一个字打出，结尾方块光标闪烁 | text, sub |
| `split` | 两段式金句、中英对照 | 两行从左右两侧滑入合拢（第二行斜体强调色） | text, sub |
| `stamp` | 重拍、笑点、“到了！” | 粗字从 160% 带模糊砸下来，回弹 + 一帧色偏残影 | text, sub |
| `lower3` | 人物介绍、采访 | 半透明底框从左长出来，名字 + 身份 | text, sub |

## 1 · 看画面，定方案
- 先看素材（抽帧或总览图），找：开场空镜、新地点出现、动作重拍、人物正脸。
- 给用户一张表：**时间 | 画面 | 预设 | 文案 | 动态描述**，每行说清为什么放这里（画面留白在哪、人物在哪一侧——标题放在人物对侧/天空/地面留白处，别压脸）。
- 文案没定时给 2–3 个备选（中英都可以）。等用户确认。

## 2 · 写 spec.json
```json
{"items": [
  {"preset": "cinema",   "text": "GRIFFITH OBSERVATORY", "sub": "LOS ANGELES · 2026", "start": 0.2, "dur": 3.0},
  {"preset": "location", "text": "格里菲斯天文台", "sub": "34.1184° N  118.3004° W", "start": 3.3, "dur": 2.4},
  {"preset": "chapter",  "num": "01", "text": "上山看夜景", "sub": "THE CLIMB", "start": 5.8, "dur": 2.0},
  {"preset": "stamp",    "text": "到了！", "start": 11.7, "dur": 1.2, "pos": "upper"}
]}
```
每项可选：`pos`（center / lower / upper / lower-left / upper-left）、`x`/`y`（0–1，覆盖 pos）、`size`（倍数）、`color`、`accent`（"#RRGGBB"，默认白 + 暖金 #F2C14E）、`font`、`sub_font`。
字体默认自动选：中文衬线 Songti SC / 中文黑体 PingFang SC / 英文衬线 Didot / 英文无衬线 Helvetica Neue（Linux 回退 Noto / DejaVu）。

## 3 · 预览 → 等确认
```bash
python3 $SKILL_DIR/scripts/titles.py render VIDEO spec.json out/titled.mp4 --preview 1.5,4.2,6.9
```
每个时间点输出一张 `titled_preview_<t>.png`。时间点取每个标题“完全展开”的时刻（start + 0.7·dur 左右）。

## 4 · 渲染
```bash
python3 $SKILL_DIR/scripts/titles.py render VIDEO spec.json out/titled.mp4      # 同时生成 out/titled.ass
python3 $SKILL_DIR/scripts/titles.py presets                                     # 列出预设
```
要在剪映 / Premiere 里继续改：用 `titles.py ass VIDEO spec.json titles.ass` 只导出字幕文件。
和其他 skill 叠加时（比如 KTV 字幕 + 标题），按顺序烧录：先标题，再字幕；或把两个 .ass 都传给 ffmpeg：`-vf "subtitles=a.ass,subtitles=b.ass"`。

## 坑
- 标题不要压在人脸和 KTV 字幕区域（底部 15%）。
- `cinema` 的英文全大写更像片名；中文标题字数 ≤8 最好看。
- 竖屏也能用：字号按短边计算，`lower-left` 会自动贴左下。
