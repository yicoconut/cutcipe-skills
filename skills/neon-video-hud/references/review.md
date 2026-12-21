# 截图时间轴工作流

## 素材与方案

- 每条原片先记文件名、编号、时长、画幅、原声来源和可确认地点。先抽约 5–8 帧看每条原片；再细查转向、抬头、目标入镜、确认动作前后的连续画面。看关键处的原声，判断句子或脚步是否可切。
- 合剪前给每条素材一个用途，例如起点、路线推进、靠近地标或结果。列出建议顺序、衔接处和成片数量。素材明显不同地点或叙事独立时可以推荐分别出片。多素材先收用户的组合与顺序确认。
- 如果确认合剪，制作临时统一源文件，记录每段原片编号与到拼接后时间的映射。片段已是相同规格时可无损拼接；规格不同时先决定统一画幅和色彩，再按确认的顺序拼接。把地理跳点、动作断点和来源映射写入剪辑计划。分开出片时每条各用一份 events.json。
- 每条任务串起目标、动作、确认和反馈。只有可见事实进入地标或完成奖励；虚构来电作为游戏叙事，保留实际环境声。用截图确认画面角落有足够留白。

## 给用户看的截图时间轴

聊天内贴简短的 **时间｜标题｜画面｜屏显文案** 表，并链接截图时间轴。时间优先用「素材编号 + 原片时间」，有最终剪辑计划时可附成片时间。把跨镜头动作的前后两帧都列出来。英文标题候选单列，屏显文案逐条给出。

```bash
python3 /path/to/neon-video-hud/scripts/review_timeline.py review.json --output timeline.html
```

输出为可离线打开的单个 HTML，截图已内嵌。省略 `timeline` 可先抽取原片总览，默认每条 6 帧。检查后补入实际事件行再生成供用户确认的版本。

```json
{
  "name": "街拍 HUD 截图时间轴",
  "clips": [
    {"id": "A", "source": "clip-a.mp4", "label": "街道起点"},
    {"id": "B", "source": "clip-b.mp4", "label": "霓虹招牌"}
  ],
  "assembly": {
    "mode": "combine",
    "order": ["A", "B"],
    "confirmed": false,
    "note": "先建立步行目标，再接招牌画面确认到达。"
  },
  "title_options": ["NEON NIGHT RUN", "HOLLYWOOD AFTER DARK", "WAYPOINT AT NIGHT"],
  "timeline": [
    {"clip": "A", "source_time": 0.8,
     "title": "Mission Accepted", "picture": "镜头开始沿人行道前进。",
     "screen_copy": ["MISSION ACCEPTED", "Chase the Neon", "Find the diner."]},
    {"clip": "B", "source_time": 12.4,
     "title": "Waypoint in Sight", "picture": "餐厅招牌完整可辨。",
     "screen_copy": ["WAYPOINT IN SIGHT", "The diner"]}
  ]
}
```

`mode` 可为 `combine` 或 `separate`。已确认后将 `confirmed` 改为 true。也可给每行加 `output_time`（成片秒数）。文件路径相对 review.json。一次确认可以同时给出「A→B 合剪，标题 2」；素材已明确指定时只确认标题。

合剪后只有统一工作源时，clips 的每项可指定同一个 source，再写各段的 offset_seconds 和 duration_seconds。每一行 source_time 仍为该段本地时码。若已有实际叠层截图，行内用 screenshot 填相对清单的图片路径，截图将随 HTML 内嵌。用 output_time 对应成片事件开始时间。
