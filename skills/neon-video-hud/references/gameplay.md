# V3 交互、选镜和导航

沿用 [基础字段与渲染入口](rendering.md)，顶层加 `"profile": "v3"`。macOS 本地需 Python 3.11+、Pillow、NumPy、FFmpeg 与 ffprobe。自动筛选和光流另用 OpenCV。编辑事件始终用工作源秒数，显示长度和定格内的时间用成片秒数。脚本均在技能根目录的 scripts 下。

## 看动作和确定剪辑

```bash
python3 scripts/scout.py street.mp4 --window 3 --output candidates.json
python3 scripts/scout.py street.mp4 --track 12.1 14.7 0.55 0.38 --output sign.json
```

第一条以清晰度、动态和镜头收稳程度对重叠窗口排序，`inspect_at` 为建议查看时刻。按时间回看候选并补看原声，结合行为 25%、目标 20%、结果 20%、清晰稳定 15%、任务相关 10%、声音 10% 作选镜参考。画面分数只作初筛。人物或目标需由看过实拍的人或模型指出。第二条从已核对的一帧追踪目标，依次传入起止秒和归一化中心 x、y。复制返回的 points 到 markers。检查首、中、尾和遮挡处，`lost` 为真时在丢失后重新选点，分成两段。标记随真实画面移动，超过 max_gap 秒的跟踪间隔隐藏，默认 0.35。

优先由动作决定 `edit.shots`，格式为按时间递增的若干 [开始, 结束] 源片段。手选镜头和自动删减窗口二选一。前者需完整覆盖事件和 `protect`，后者由剪辑器压缩空档。按运动方向、视线、构图和音频断点复查。快速收集用单个 `pickups`，连续改数值。短暂出现的招牌可加小标记，持续时间足够时才写名称。硬切处不要插值跨场景。

## 用一个状态驱动任务

下例用于 13 秒有声实拍，按实际源时长和镜头改写。地图、标记和封面按下节与基础文档补入。

```json
{
  "profile": "v3",
  "source": "street.mp4",
  "output": "street-game.mp4",
  "speed": 1.1,
  "cash": {"balance": 1797},
  "sound": {"gain": 0.55},
  "player": {"level": 1, "xp": 0, "health": 100, "stamina": 90},
  "edit": {"shots": [[0, 5.5], [6.4, 13]], "protect": [[7, 9]]},
  "events": [
    {"id":"start","type":"mission","title":"After Hours","source_time":0.4,
     "duration":2.4,"goal":1,"objective":"Find the diner."},
    {"id":"choose","type":"dialogue","source_time":4.2,"title":"The diner",
     "options":["Keep walking","Look around"],"focus_option":2,"selected_option":1,
     "move_at":1.7,"confirm_at":2.8,"evidence":"The camera moves forward after the sign appears."},
    {"id":"found","type":"checkpoint","source_time":7.5,"duration":1.9,"title":"The diner"},
    {"id":"reward","type":"xp","source_time":10,"duration":2.4,"amount":150,"complete":true}
  ]
}
```

- `mission.goal` 记录主线目标数。每个 `checkpoint` 计一次，也可在 photo、xp 等事件上用 `checkpoint` 指定地点，最后一个目标可以与结算同帧。完成前校验目标总数和重复地点。任务外单独发 XP 时省略 complete。用 `objective` 写当下操作指示，用 `presentation:"prompt"` 将短提示放在底部中央。读取 `--plan` 的 state_after 核对状态。
- `collectible.pickups` 为连续的 `{"source_time": 5.3, "title": "First star"}` 数组，首条与事件同起点，每项至少 0.65 秒，按真实可读时长再调整。总时长覆盖最后一项。连击内不插入定格。普通事件扣除进出动画后至少可读 0.85 秒，长句延长或拆分。
- `dialogue` 可选 2–4 项，`focus_option` 为初始焦点，`selected_option` 为最终确认，两者均从 1 起。需要确认反馈的 `street_event` 带 options 和 `freeze:true`。`incoming_call` 默认定格并给 Answer / Decline 两项，`message` 显示联系人 title 与短消息 detail。两者可加 portrait。虚构联络人用 `fictional:true` 标记，采用预设的符合后续实拍的选择。MP4 呈现模拟操作。
- `photo` 触发快门和闪白，`area`、`item`、`achievement` 分别登记地区、背包物品和成就，`chapter` 用手写体标示地点和时间跳转。`transaction.delta_cents` 是带符号整数，-850 表示花费 8.50。余额按分累计。事件可写 health、stamina 更新状态条，范围 0–100。累计 XP 每过 xp_per_level 升一级，默认 1000。
- 音效与原声分轨合成。全局 sound.gain 为 0–1，0 关闭，单事件 `sound:false` 可略过提示音。保持原声优先，听感检查时注意人声句首和句尾。

## 地图与跟踪

```bash
python3 scripts/osm_tile.py district.osm navigation.png --navigation
```

导航底图需在完整路线四周留转动余量，使用同一边界归一化全部关键点。保留 OpenStreetMap 署名和工程中的许可链接。基础地图配置另加以下可选项。stops.index 是 route 中从 0 开始的点序号。转向朝上适合无字底图，已有文字的静态底图建议 rotate 为 false。地区街名用 streets 单独绘制。室内或无法定位的片段可用 visible 控制。

```json
{
  "rotate": true, "zoom": 1.12,
  "stops": [{"source_time":0,"index":1},{"source_time":9.3,"index":2}],
  "streets": [{"source_time":0,"name":"Highland Ave"}],
  "places": [{"symbol":"D","xy":[0.52,0.4]}]
}
```

顶层示例 `"markers":[{"title":"Diner","points":[[8.1,0.55,0.42],[8.3,0.53,0.43]]}]`。每个目标的追踪在结束或离画时终止。用户可手动修正关键点。

## 预览、导出和跨集

```bash
python3 scripts/render_project.py events.json --plan
python3 scripts/preview_game.py events.json --output preview
python3 scripts/render_project.py events.json --screenshots stills --save-state episode1.json
python3 scripts/preview_game.py next.json --load-state episode1.json --output preview2
python3 scripts/render_project.py next.json --load-state episode1.json --save-state episode2.json
```

预览用原片和计划事件估算构图。检查同一位置重叠、字幕可读性、脸部遮挡和导出后的真实画面。导入的存档作为初始玩家状态，最终存档仅随成功的完整渲染写入，重新渲染同一集使用同一份初始存档。归档时保留工作源、素材映射、底图、头像和 JSON 的相对关系。
