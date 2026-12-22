---
name: podcast-edit
description: 中英文视频播客、音频播客和访谈粗剪。支持视频音画同步、按主时间线删停顿和重说、多机位对齐、按时间码或独立麦克风切换镜头、虚拟近景、双语逐词高亮字幕、人物身份卡、金句特写、音频声波、播放进度条、MP4 成片和可审阅剪点。适用于 multicam podcast editing 和 interview cleanup。
license: MIT
---

# 播客剪辑

基于 [Kdd233/podcast-edit-skill](https://github.com/Kdd233/podcast-edit-skill) 1.0.2（4dadf7b），保留 LICENSE。Cutcipe 1.1.0 适配 Codex。用本地 SenseVoice、系统 FFmpeg，默认不联网。视频任务先读 [视频和多机位操作](references/video.md)，按视频时间轴转写、剪辑，再输出同步 MP4 和切换记录。区分原始独立机位、已导播的单路成片和裁切形成的虚拟景别。混音不做说话人分离，不把单路视频描述成多台物理相机。

## Cutcipe 播客模板

用户选择本模板、要求双语成片或直接把访谈发到已选模板时，先读 [双语工作流](template/workflow.md)。识别主语言与画幅，核对素材、人物、镜头和依赖。先生成干净的同步剪后母版，再按实际发音制作 #002 逐词高亮、双语译文、人物卡、金句轻推镜、顶部进度与底部声波。没有可靠信息时省略相应卡片并说明。保留原声。用户只要求粗剪、音频或单项效果时按指定范围处理。

## 操作

用本 Skill 所在目录作为 SK，脚本路径相对于 SK。新建独立输出目录 JOB，保留源文件。音频推荐 WAV、MP3。视频混音在 rough_cut.py 加 --wav-master，保留 mix.wav。若 soundfile 读取失败，先用 ffmpeg -n 转为独立 PCM WAV。全长立体声渲染占用内存较多，长文件先做短样。

```bash
SK="${SK:-$HOME/.codex/skills/podcast-edit}"
if [ ! -f "$SK/SKILL.md" ]; then SK="$PWD/.agents/skills/podcast-edit"; fi
PY="${PY:-$HOME/.local/share/podcast-edit/venv/bin/python}"
if [ ! -x "$PY" ]; then PY=python3; fi
"$PY" "$SK/scripts/transcribe.py" "$AUDIO" --language en --outdir "$JOB/asr"
"$PY" "$SK/scripts/rough_cut.py" "$AUDIO" --transcript "$JOB/asr/transcript.json" --outdir "$JOB/auto"
```

1. 中文用 --language zh，英文用 en。先核对文字稿.txt 和 transcript.json。时间戳是估计值，特别检查抢话、笑声和短回应。仅在任务允许时把稿件交给模型分析。无需上传录音、调用付费服务或外发文件。
2. 默认压缩超过 1.3 秒且能量低的停顿，目标保留 0.45 秒。英文仅筛独立 um/uh 等，中文筛孤立语气词。接话密集时加 --no-fillers。播出成品可能零命中，如实报告。不要为凑删减量剪掉观点。
3. 根据用户剪辑意图，列出候选时间段、理由和风险。语义删减在授权范围内做可撤销预览，拿不准的保留并标明。把选定区间写成 content_spec.json 数组，单位为原音秒数，例如
```json
[{"label":"A01","start":18.52,"end":21.65,"note":"口误后重说，保留更正版本"}]
```
4. 用同一音频和转写，在新目录复剪。默认在边界附近找低能量点。已逐个核定的时间码才用 --exact。内容接缝补 0.35 秒房间底噪，快节奏问答可加 --room-tone 0.12。相隔不足 0.25 秒的剪点可能合并。只执行已核定区间时同时指定 --no-fillers 和大于全片时长的 --gap-trigger。
```bash
"$PY" "$SK/scripts/rough_cut.py" "$AUDIO" --transcript "$JOB/asr/transcript.json" --outdir "$JOB/review" --content-spec "$JOB/content_spec.json"
```
5. 每次渲染用新目录。检查 cuts.json 的 a、b（源区间）、join_sec（成品衔接时间）及剪辑报告.md。复转写成品或每个接缝试听，核对前后语义、是否吞字。用 ffprobe 检查时长和音轨。分别说明自动命中和编辑选择，区分机器检查与人耳确认。直接返回本地链接。
6. 用户提供改写过的中文删除线稿时，可用 scripts/align_article.py --help 查看参数。其输出只作候选，逐块用原文校验边界。

## 视频声波和进度条

需要底部声波或顶部进度时，按 [视频和多机位操作](references/video.md) 的 overlay 配置渲染。已有成片可直接运行 scripts/podcast_overlay.py，无需重新转写、切镜或剪音频。默认金黄与米白配色，交付带效果的版本并留存干净母版。

## 本地 A/B 试听

渲染后可运行 `"$PY" "$SK/scripts/review.py" "$AUDIO" "$MP3" --title "节目名"`。剪辑目录需含 cuts.json。用浏览器打开同目录的对比试听.html，可逐处切换原音和剪后。页面用相对路径引用音频，移动时保留相对位置。

指定区间可带 type 字段。默认 content 用于语义删减，pause 用于静音，filler 用于语气词。后两类只做交叉淡化，不插入额外底噪。英文快速对话中紧贴上下文的语气词通常保留，复听后再决定。
