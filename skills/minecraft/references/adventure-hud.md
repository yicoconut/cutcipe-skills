# 冒险版 HUD 和场景配乐

## 布局与节奏

- Play 按下时起开场音。菜单退场后约 2 秒为加载页，动态角色仍在画面中。加载条分格推进，100% 稍作停留，再亮起 HUD。加载叠在下一段实拍上时可保留总时长。
- 游戏开始后左上保留两行心情、体验。用半透明黑底、白色像素字和方角做复古街机效果。心情是角色的游戏状态。右上用暖黄色像素小标题和白色正文，亮背景上加深色描边。显示 3–6 秒，间隔 1–3 秒。依照可见画面编排领取任务、沿途发现、探索提示、达成与收获。
- [空心](../assets/adventure/heart-empty.png)、[红心](../assets/adventure/heart-full.png)、[空食物](../assets/adventure/ration-empty.png)和[满食物](../assets/adventure/ration-full.png)都是透明 PNG。默认 10 颗空心，按确认节点从左至右补齐。食物默认由 10 格从右至左扣格。空态沿用满态外形，黑色描边、内部透明。把数字、节奏和终值写进当前项目卡点表。体验 XP 条跟体验提示同步更新。

## 连贯配乐与换速

先读已确认的视频卡点，再写一段覆盖全片的生成提示词。写清总时长、主旋律、开机声、Play、加载完成、主要切镜、补心和尾奏的时间。把下方音色规格放进一个提示词，交付一首拥有引子、展开和收尾的连续器乐曲。

- 开机声作引子，随后用安静的主旋律预告。Play 触发 1.5 秒 160 BPM 亮点。主和弦的低音与脉冲延续到加载完成，M1 从加载尾声自然展开。
- 以同一旋律与循环相位从 M1 叠入加强声部。衔接 180 BPM 时，在上一段末尾铺入下一段的音色，用约两拍的速度过渡和共同音承接强拍。指定 10 秒时，将 180 BPM 的 Lo-fi 首拍落在全片 00:10.00。
- 画面切换用配器、疏密或点缀承接。循环底层持拍行进。对任务、发现、抬头、经验与心形变化加轻重有别的提示音。前景提示出现时可略收底乐，连贯保留低音或节拍。
- 最后 3 秒的胜利号角从正在进行的旋律接出。用片尾前约两拍带回 160 BPM，低音保持解决方向，最终停在同一调性的持续主和弦。
- 输出前连续试听 Play 到加载结束、主循环入点前后、尾奏前后。检查短音后的持续声部、换速前后的拍位、M1 到加强版的循环相位以及号角的收束。发现断层时先修共同音和声部交接，再调节音量。

## 音色规格

**Play 开场音，1.5 秒**

> 8-bit chiptune intro sting, NES-style, 160 BPM, C major, fast ascending square-wave arpeggio resolving to a bright tonic hit, triangle bass accent, tiny noise-channel sparkle, 1.5 seconds, punchy, no vocals, no reverb.

**M1 和加强版，160 BPM，C 大调**

先完成可循环的 M1。需要更有能量时，基于同一段音频或可编辑旋律继续改编，说 “make it more energetic, add harmony and kick”。

> Same as M1 but fuller. Add a second square-wave harmony a third above, kick on beats 1 and 3, and doubled noise percussion. Keep the same melody, 160 BPM, C major and loop phase. More dynamic energy, loopable, no vocals.

**正片 Lo-fi，180 BPM**

> Warm playful lo-fi instrumental in C major, 180 BPM, 4/4, swung eighths, short staccato mallet and pluck phrases, soft bass, light percussion, lively and energetic, seamless eight-bar loop, no vocals.

使用项目确认的入点。指定 10 秒时，从全片 00:10.00 接入。使用切镜与提示的时码调节声部、级别和提示音，循环本身保持 8 小节。

**胜利号角，最后 3 秒**

> 8-bit victory fanfare, NES-style, 160 BPM, C major, short ascending melody finishing on a held tonic chord, triangle bass, noise cymbal crash at the end, 3 seconds, triumphant, no vocals.

## 可重复生成的音轨

使用 [合成脚本](../scripts/synthesize_arcade_score.py)导出可编辑芯片音、循环和号角素材，需要 Python 3 和 NumPy。连贯版按整曲提示词制作，使用这些素材时按上方节拍与共同音规则衔接。

```sh
python3 scripts/synthesize_arcade_score.py 项目卡点.json 配乐输出目录
```

项目 JSON 提供 `source_duration_seconds`、`opening.press` 及 `music`。在 `music` 写入 `m1_start`、`m1_full_start`、`lofi_start`、`fanfare_start`、按时码递增的 `lofi_scene_gains`（数组元素为 `[时码, 增益]`）和 `sfx`（元素含 `at` 与 `notes`，每个音为 `[偏移秒, MIDI 音高, 持续秒]`）。给 Play 留 1.5 秒，给胜利号角留满 3 秒。脚本还会输出按视频时码排列的 `score.wav` 和 `score-and-cues.wav`，用作初步试听。两版 M1、8 小节 Lo-fi、Play 开场音和胜利号角各有独立 WAV，可按整曲的旋律和过渡方案继续编配。
