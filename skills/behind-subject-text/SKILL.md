---
name: behind-subject-text
description: 人物背后的字幕/大字（text behind subject）：抠出人物，把标题放在人物身后——字母踩拍掉落压在地平线、沿山脊/屋顶轮廓排字、夜景天际线排字，配宽银幕开场。用户说“人物背后的字”“字在人后面”“背后大字”“text behind person”时使用。
---

# 人物背后的字幕

把视频里的人物抠出来，标题文字放在人物和背景之间：人物身体挡住部分字母，字像真的立在场景里。

**规则**
- 成片比例跟原片一致，原声保留，不加音效（用户要求才加）。
- 先给方案，再出预览图，用户确认后才渲染整段。
- `SKILL_DIR` 是这个 SKILL.md 所在的文件夹，命令里的脚本都在 `$SKILL_DIR/scripts/`。

## 0 · 第一次使用：准备环境
```bash
bash $SKILL_DIR/scripts/setup.sh work/title     # Remotion 工程 + 抠像依赖 + 字体（需要 ffmpeg、Node 18+、Python 3.10+）
```

## 1 · 先问清楚（一次问完，用户已经说过的不再问）
- 用哪个文件，从第几秒开始，要多长，是否变速。
- 标题写什么。用户也可以“看完画面再定”，这时第 2 步给 2–3 个备选。
- 字体三选一：`serif` 英文粗衬线（杂志 / 电影片名感）/ `classic` 中文经典衬线 / `rounded` 中文圆体。
- 声音：原声 / 静音。

没回答的项用默认值：serif、原声、原速，并告诉用户。

## 2 · 看画面，选排版
```bash
python3 $SKILL_DIR/scripts/analyze_shots.py SRC --start S --duration D --out work/plan   # shots.json + shots_sheet.jpg
```
**一定要亲自看 `shots_sheet.jpg`**，判断每个镜头适合哪种排版：

| 排版 | 适合的画面 | 动起来是什么样 |
|---|---|---|
| `line` | 人物大、天空 / 地平线干净 | 字母踩拍弹簧掉落，压在地平线上，人物身体挡住中间几个字母 |
| `ridge` | 山脊、屋顶（天空比地面亮） | 字母逐个滑到轮廓线上，随坡度倾斜，逐帧跟随镜头晃动 |
| `skyline` | 夜景城市（灯光比天空亮） | 字母落在楼群上方，横摇时跟着天际线起伏，结束前淡出 |

给用户的方案用一张表：**时间 | 镜头画面 | 排版 | 动态描述**，每行写明依据（人物大小、地平线位置、轮廓）。等用户确认。

## 3 · 制作
```bash
cd work/title
python3 scripts/prepare.py SRC --start S --duration D --title "TEXT" --font serif --maxw 1920 --out public   # 抽帧 + 抠人物；没有人物加 --skip-matte
python3 scripts/title_layout.py --spec spec.json    # 每个镜头一种排版 line / ridge / skyline，算出每帧字母位置
```
`spec.json` 示例（`from` 是该镜头起始**帧号**，30fps）：
```json
{"title": "GRIFFITH OBSERVATORY",
 "shots": [{"from": 0,  "mode": "line",    "width": 0.6, "baseline": 0.53},
           {"from": 81, "mode": "ridge",   "x0": 0.55, "x1": 0.98, "lift": 0.35},
           {"from": 0,  "mode": "skyline", "x0": 0.12, "x1": 0.88, "scale": 0.55, "lift": -0.02}]}
```
`line`：`width` 占画面宽，`baseline` 基线高度（贴近地平线 / 肩部）。`ridge` / `skyline`：`x0`–`x1` 沿轮廓的范围，`lift` 字离轮廓的距离（占字号），`scale` 字号缩放。
`src/config.json` 可调参数：
- `titleFrom`、`stagger`：可以是小数，字母要在下一次切镜头前落定。
- `openBand`、`openFullFrom`、`openFullTo`：宽银幕开场。
- `bars:false`、`fgDir:null`、`endFade`、`titleFadeOutAt`。

## 4 · 预览 → 等确认
```bash
npx remotion still src/index.ts BehindTitle out/p1.png --frame=N    # 出 3 张：字母落定、切镜头后、结尾
```

## 5 · 渲染、调色、检查
```bash
npx remotion render src/index.ts BehindTitle out/seg.mp4 --codec=h264 --crf=12 --concurrency=1
python3 scripts/fx.py finalize final.mp4 --parts out/seg.mp4 --audio SRC --audio-start S --max-mb 28   # 统一调色 + 原声 + 体积上限
python3 scripts/fx.py check final.mp4 --sheet check.jpg     # 孤立花屏帧必须为 0
```

## 坑
- Remotion 里不要用 mix-blend、全屏 filter、SVG 颗粒，会出平铺状的花屏帧。调色统一交给 `fx.py finalize`（ffmpeg）。
- 抠像用 `u2net_human_seg`。BiRefNet 在 8GB 内存下会爆。
- 切镜头的地方，抠像不要做时间平滑，否则会有残影。
- 夜景城市镜头的地平线要手动改到天际线。
- 中文字体会按标题内容自动子集化，换标题后要重跑 `prepare.py`。
