# 事件格式与命令

macOS 本地需要 Python 3.11+、Pillow、FFmpeg、ffprobe。渲染入口输出 10-bit SDR BT.709 的 MP4。源画面为 HDR 或需要特殊色彩处理时，先选择保色流程，再复用此技能的事件和节奏逻辑。

## 从正文到交付

```bash
python3 /path/to/neon-video-hud/scripts/render_project.py events.json --plan
python3 /path/to/neon-video-hud/scripts/render_project.py events.json --body-only --output body.mp4
# 将用户选中的文字填入 opening.title 后执行
python3 /path/to/neon-video-hud/scripts/render_project.py events.json --reuse-body body.mp4 --screenshots screenshots
```

- `--plan` 报告成片和正文时间、开场是否待确认、保留区间与最长叙事空档。确认切点没有打断一句原声或关键动作。需要微调时重新计划。
- `--body-only` 生成正文和旁边的 `body.mp4.json` 校验文件。正文不会包含未确认的标题。保持两份文件在一起。重用前会校验配置、源文件、地图／头像和正文文件。
- 用户已经选好标题时可直接渲染，省略 `--reuse-body`。指定 `--cover-only` 可单独生成首帧。输出 MP4、首帧和截图默认拒绝覆盖已有文件；重新导出时用 `--output`、`--cover` 或新的截图目录。
- 若无需拼贴首帧，省略整个 `opening` 对象。原有正文命令 `scripts/render_hud.py events.json --plan` 继续可用。

## events.json

顶层 `source`、`output` 可填写相对 events.json 的路径。默认 `speed: 1.1`。以下示例使用三个源时刻做开场拼贴，标题由用户选定后填入。

```json
{
  "source": "street.mp4",
  "output": "street-hud.mp4",
  "opening": {
    "title": null,
    "frames": [25.2, 1.1, 13.7],
    "duration": 2.0,
    "audio_source_time": 25.2,
    "minimap_time": 25.2,
    "landmark": {"title": "Landmark Found", "detail": "The diner"}
  },
  "cash": {"balance": 1797},
  "events": [
    {"id": "mission", "type": "mission", "source_time": 0.7,
     "title": "Chase the Neon", "detail": "Find the diner."},
    {"id": "choice", "type": "dialogue", "source_time": 18.0,
     "title": "Choose an action", "options": ["Keep walking", "Look at the sign"],
     "selected_option": 1, "evidence": "The camera continues along the sidewalk."},
    {"id": "xp", "type": "xp", "source_time": 26.0,
     "amount": 150, "detail": "Diner sign spotted."}
  ]
}
```

`opening.title` 接受一个字符串或一至两行文字。 `frames` 接受一个实拍静帧或三个拼贴时刻，第一帧为主画面。`hero_focus` 在 0 到 1 之间指定主画面裁切的水平焦点。无定位传入时，地图标记使用第一帧的源时刻。

各事件记录唯一 `id`、`type`、`source_time` 和可选 `evidence`。 `duration` 是成片的显示秒数，其它卡片默认 3 秒，定格默认 3.2 秒。 `position` 可用 `top-left`、`top-right`、`bottom-left`、`bottom-right`。对话和来电默认右下，其它通知默认左上。脚本给左下地图和右上现金预留位置。 `label` 覆盖默认英文栏目名。

| `type` | 文案与可选字段 |
| --- | --- |
| `mission`、`achievement`、`waypoint` | `title`、可选 `detail` |
| `dialogue` | `title`、可选 `detail`、2–4 个 `options`，`selected_option` 从 1 开始。默认按 `duration` 定格。 |
| `street_event` | `title`、可选 `detail`。可加 `options` 与 `selected_option`，需停顿时设 `freeze: true`。 |
| `incoming_call` | 来电人 `title`、可选角色 `detail`、可选相对路径 `portrait`。默认显示 Answer / Decline，可用 `options` 改。 |
| `collectible` | `title`、可选 `detail`，`count` 与 `total` 同时填时显示进度。 |
| `xp` | 整数 `amount`，可选 `detail` 和 `show_total`。 |

## 动态小地图

与 `events` 并列写入 `minimap`。优先使用可授权复用的真实地图，保留可读署名。使用 OpenStreetMap XML 数据时可本地绘制 `scripts/osm_tile.py streets.osm assets/streets.png`，并附 [数据署名与许可](https://www.openstreetmap.org/copyright)。真实街道底图上的玩家位置仍可由画面估计。

```json
{
  "tile": "assets/streets.png",
  "title": "The diner",
  "label": "WALKING ROUTE",
  "caption": "HOLLYWOOD",
  "attribution": "© OpenStreetMap contributors",
  "size": 1.24,
  "route": [[0.23, 0.73], [0.58, 0.73], [0.58, 0.58]],
  "destination": [0.58, 0.58],
  "player": [
    {"source_time": 0.0, "x": 0.23, "y": 0.73, "segment": "walk", "heading": 90},
    {"source_time": 15.2, "x": 0.58, "y": 0.73, "segment": "walk", "heading": 0},
    {"source_time": 18.0, "x": 0.58, "y": 0.73, "segment": "walk", "heading": 0},
    {"source_time": 25.2, "x": 0.58, "y": 0.58, "segment": "walk", "heading": 0}
  ]
}
```

`x`、`y` 归一化，左上为 0,0。只有相同 `segment` 的关键帧做位置插值。停步写相同坐标，非连续切点换名字和新坐标，`visible: false` 暂时隐藏标记。定格帧自动沿用暂停时的地图位置。 `size` 是版式比例，默认 1.24。

现金顶层 `"cash": {"balance": 1797}` 按美元格式显示。可选 `currency_symbol`。两种常驻 HUD 都不改变剪辑的最长叙事空档。

## 动作保护、可删窗口与选择确认

位于顶层的 `edit` 可省略。数值是当前源文件的秒数。多原片合剪先按确认的顺序建立统一工作源，保留原片时码映射。

```json
{
  "edit": {
    "protect": [[13.9, 16.1], [21.2, 22.0]],
    "cut_windows": [[6.0, 12.8], [16.6, 19.1]]
  }
}
```

- `protect` 保护抬头、转身、靠近与结果等动作。 `cut_windows` 列可删的重复走路、扫视或空档，范围里素材按需要删减。两者重叠时优先保护动作，正在显示叙事事件的窗口也受保护。省略 `cut_windows` 时可从其它非保护空档删减。计划无法压到 5 秒以内时，先检查是否遗漏有依据的事件、时码或可剪窗口。
- `--plan` 的 `cuts` 给出每个正文硬切的成片时刻和切前／切后源时刻。对照截图和原声确定实际顺接。修改 `edit` 会使缓存正文校验失效。
- 在定格选择事件上用 `confirm_at` 设定从定格开始到高亮确认的秒数。默认 3.2 秒定格的确认点约为 2.8 秒。选项先以未确认状态出现，确认后短暂高亮，最后恢复实际动作。确认点须在定格内并给前后各留至少两帧。
- `--screenshots` 输出卡片中点，还在 `checks/` 抽取硬切前后和选择的阅读、确认、恢复画面。检查切前与切后的行进方向、动作结果、地图和原声。
