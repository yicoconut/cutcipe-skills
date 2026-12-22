# 视频播客与多机位

## 选定时间轴

- 先用 ffprobe 查看帧率、分辨率、流起点和时长。选一条连续主音轨。优先用视频原声或同步外录混音。不同平台发布版可能有不同片头、广告和内部删改，不能仅按节目标题复用秒数。
- 在工作目录新建一份 PCM 主音轨。只取片段时在输入前加 -ss 和 -t。视频容器时间戳或声画起点不一致时先核实源片口型并做时间戳归一。以下示例使用 SKILL.md 中的 SK 和 PY。
```bash
ffmpeg -n -i A.mp4 -map 0:a:0 -vn -c:a pcm_s24le master.wav
"$PY" "$SK/scripts/transcribe.py" master.wav --language zh --outdir asr
"$PY" "$SK/scripts/rough_cut.py" master.wav --transcript asr/transcript.json --outdir audio --content-spec edit.json --wav-master --room-tone 0
```
- 确定性剪辑加 --exact --no-fillers，并把 --gap-trigger 设为大于片长的秒数。视频优先在停顿、反打或变景处剪。长底噪会让末帧停留，建议 --room-tone 0。需要自动清理可省略 --content-spec。仅切机位时可以直接用原混音，省略 cuts 和 edited_audio 两项。
- 调用 scripts/video_cut.py。相对输入路径均相对 JSON 所在目录，输出目录必须是新路径。正常输出 cut.mp4（H.264/AAC）、timeline.json（每段的源时间、机位、画幅、成片帧号）、check.json（时长和帧数）。不修改素材。

## 手动选机或自动切机

把以下示例按真实素材写成 plan.json。shots 的 at 用未剪主音轨秒数，第一项为 0。即使区间被删除，该区间发生的切机也会影响下一段保留内容。帧率按原素材填写，23.976 素材用 23.976023976023978。
```json
{
  "master": "master.wav", "cuts": "audio/cuts.json", "edited_audio": "audio/mix.wav",
  "size": [1920,1080], "fps": 25,
  "cameras": {"A":{"file":"A.mp4"}, "B":{"file":"B.mov"}, "wide":{"file":"wide.mp4","offset":1.4}},
  "shots": [{"at":0,"view":"wide"},{"at":3.5,"view":"A"},{"at":8.2,"view":"B"}]
}
```
- 默认对每路相机参考声音与 master 做 7 个窗口的归一化波形互相关。需要共享可辨认声音，能匹配至少 3 个窗口。offset 表示机位文件秒数减主音轨秒数。无声音、过短或参考信号不可靠时按拍板等实证显式填写 offset。时间差在片中变化超过 35 毫秒时分段重对齐或改用视频原声。拒绝盲填固定偏移。机位仅需覆盖它实际使用的时间段。
- 分轨跟随发言人时删掉 shots，填入 `"mics":{"A":"host.wav","B":"guest.wav"},"opening":"wide","hold":1.5`。每路独立话筒与主音轨对齐、等长并预先匹配电平。按 200 毫秒窗连续两次领先至少 5 dB 且高于 −45 dBFS 才切，hold 是最短驻留秒数。静音和抢话默认保持原镜头。串音、笑声和音量失衡会误触发，先审阅自动切机清单。可用 timeline.json 里的 shots 替换 mics 并微调。只有混音时根据转写、画面和对话人工编排 shots。
- 单一成片仅用 A。需要虚拟特写时加 `"views":{"normal":{"camera":"A"},"close":{"camera":"A","crop":[0.125,0.02,0.75,0.75]}}`，shots 的 view 改用 normal、close。crop 依次是左、上、宽、高占比，按输出长宽比居中填充。避免切掉字幕、额头和手势，保留有意义的反应。
```bash
"$PY" "$SK/scripts/video_cut.py" plan.json inspect --plan-only
"$PY" "$SK/scripts/video_cut.py" plan.json render
```
- 成片只使用一条连续主混音，切机时不切换话筒。按全局帧号量化，避免逐段舍入累积。检查首尾、长段中部和每处剪点相邻帧，复核口型、单帧闪切、裁字和接话。时长一致不能单独证明口型同步。长节目分章处理以控制内存与磁盘占用。

## 可选声波与进度条

给 plan.json 增加顶层字段 `"overlay":{"waveform":true,"progress":true,"accent":"FFDA55"}`，渲染时保留 cut.mp4，另生成 presentation.mp4。两个开关可独立使用，省略的开关为关闭。accent 是六位 RGB 主色。用最终剪辑后的音轨生成声波，画面中央对应当前时刻，两侧显示邻近语音。顶部横条依据全片帧数推进，最后一帧填满。声波位于底边上方约 6.5% 画面高度，字幕需留出底部约 11% 的空白。

若已有带 AAC 音轨的恒定帧率成片，可单独套用双层模板：
```bash
"$PY" "$SK/scripts/podcast_overlay.py" cut.mp4 presentation.mp4 --accent FFDA55
```
加 --no-waveform 只保留进度条，加 --no-progress 只保留声波。脚本复制原音轨，不覆盖已有输出。抽查首帧、中段、尾帧以及说话和停顿，确认进度、波形和字幕位置。
