---
name: neon-video-hud
description: 将本地街拍、旅行和日常实拍剪成英文开放世界游戏 HUD 视频。先看素材并给截图时间轴，支持多片合剪、跟随导航、实景标记、任务进度、按键选择、来电和原创音效，交付成片与可编辑事件。
---

# 霓虹游戏 HUD 剪辑 · V3

## 先选镜和确认

1. 给原片编号 A、B、C，查画幅、帧率、色彩和声轨。先按 [截图时间轴工作流](references/review.md) 通看，长片用 [V3 工具](references/gameplay.md) 的 `scout.py` 排出候选片段。回看候选的前后动作和原声，单独检查安静、暗光和一闪而过的目标。找到动作开始、目标可辨、结果出现这三个源时刻。保留转身、抬头、进门、对话句尾及脚步衔接。
2. 先给用户一份按出场顺序排列的「时间｜标题｜画面截图与动作｜英文屏显文案」时间轴。标明每条素材与源时码，有剪辑计划时附成片时码。多条素材先推荐合剪或分开，说明用途和顺序，等用户确认。每个预定成片给 3 个英文首帧标题供选择。组合与标题可一次确认，沿用已经选定的内容。其余文案和选择结果直接列出。用户指定逐条确认时按其要求。
3. 以实际动作设计一条能完成的主线。前瞻开场可用清楚的地标与 **Landmark Found**，回到起点后出现 **Mission Accepted**。主线和支线分开计数，奖励只在实拍结果明确时结算。选项放在动作之前，确认后立刻接对应动作。来电或短信可以作为虚构任务提示，方案中标明。按现场情况取舍组件，金额、时间和精确距离需有依据。

## 编辑与输出

- 新项目默认创建 `"profile":"v3"`。布局、跟踪、原声音效、连续任务及存档见 [V3 参数与示例](references/gameplay.md)。旧项目按 [基础事件与命令](references/rendering.md) 原样打开。多片合剪先制作统一工作源，记录各片源时码映射。
- 默认 **1.1×**，保持原声音高。选择默认同步定格音画 **3.2 秒**，先阅读、再移动焦点、最后约 **0.4 秒**确认。原声优先，独立音效可关闭。常驻真实底图和现金。原地扫视仅更新方向，跳镜重定位，定格同步停住。位置用画面估计时在交付中注明。
- 优先使用 `edit.shots` 指定已审阅的源镜头，或用 `edit.cut_windows` 限定自动删减。用 `edit.protect` 保护完整动作。画面内跟踪标记在遮挡、离画、硬切时结束或重定位。叙事提示完全可读的空档严格 **少于 5 秒**，包含淡入淡出及首尾，常驻元素不参与。连击收集共用一个计数器。
- 先执行 `scripts/render_project.py events.json --plan`，再用 `scripts/preview_game.py` 预览实拍叠层，检查人物、招牌、地图、字幕和选项避让。对照已确认的时间轴处理偏差，按需向用户展示。用户确认多片方案和标题后用同一渲染入口输出。
- 回看成片的切前切后、目标跟踪、选项阅读／焦点／确认／恢复、任务与结算。检查原声衔接、音效音量、时长、声画同步和完整解码。按指定位置交付 MP4、可改的事件 JSON、实拍截图及工程依赖。跨集存档按用户的系列范围单独读写。

## 存档玩家 · 续集起点

用户说“继承 Hollywood Checkpoints 存档”时，使用 [本集玩家存档](assets/saves/hollywood-checkpoints.json)。该存档记录了已完成的 3 个地标、Star Collector 成就、300 XP 和 $1,797。新系列默认从新玩家开始。若用户提供了更近的存档，优先使用用户提供的文件。

从技能根目录执行下列命令。把 next.json 换成下一集的事件文件。使用同一份初始存档进行计划、预览和渲染。下一集用新的任务和输出文件名。

```bash
python3 scripts/render_project.py next.json --load-state assets/saves/hollywood-checkpoints.json --plan
python3 scripts/preview_game.py next.json --load-state assets/saves/hollywood-checkpoints.json --output preview-next
python3 scripts/render_project.py next.json --load-state assets/saves/hollywood-checkpoints.json --save-state next-player-state.json
```
