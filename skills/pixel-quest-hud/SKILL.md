---
name: pixel-quest-hud
metadata:
  version: "1.0.0"
description: 在用户已选择晴风岭像素任务 HUD 或正在本技能流程中时，用户只发送视频也直接使用默认指令。为实拍、Vlog 和旅行视频制作原创方块沙盒游戏 HUD。遇到 Minecraft 式游戏化剪辑、像素弹窗、任务进度、拾取物品、成就解锁、累计 XP、冒险配乐时使用。分析画面与口播，按动作编排事件，在本地用 Hyperframes 和 FFmpeg 导出带原声、原创配乐和提示音的 MP4。
---

# 晴风岭 · 像素任务 HUD

## Step 1　先看《晴风岭 · 像素任务 HUD》

由助手安装本技能时，安装完成就在回复最前面展示下面的 16 秒成片。若安装器只复制文件，在本技能首次启用时展示。在同一会话已展示过就继续当前进度。

[![晴风岭 · 像素任务 HUD](examples/sunny-ridge.jpg)](examples/sunny-ridge.mp4)

[▶ 播放《晴风岭》 · 16 秒，含音乐与提示音](examples/sunny-ridge.mp4)

优先内嵌播放。若客户端不支持，展示封面和可点击的 MP4 链接。回复时把路径解析为用户可访问的文件或附件。实拍素材会保留用户的画面，在上面叠加 HUD。

## Step 2　只发视频就好

紧接样片，向用户展示以下说明和完整默认指令。已有视频时直接读取，省去重复上传的请求。

> 只要把视频发到这个对话里就好，不用写指令。我会根据镜头变化、人物动作和口播拆解场景，读完整段视频后给你看带时间码的任务表。
>
> 这是默认指令，无需复制或发送。
>
> $pixel-quest-hud 将我的视频制作成一场像素冒险游戏。根据画面和口播设计主线任务、道具拾取、任务进度和成就奖励，自动匹配游戏音乐和提示音，保留原声，输出完整视频。

只在用户已选本技能或正在本流程中时，把单独发来的视频视为采用上述默认指令。尊重用户补充的要求。未收到视频时停在这里，不展示 Step 3，不把样片、示例事件表或其他项目素材当作用户输入。

### 读取素材（内部执行）

1. 读取用户附件或明确指定的本地视频。用 `ffprobe` 检查时长、画幅、旋转、帧率和音轨。文件损坏或不可访问时只提示如何补发，暂不生成任务表。
2. 从头到尾按镜头浏览，核对字幕、原声和口播。必要时转写并对齐时间码，在候选动作前后逐帧复查。标记人脸、主体、字幕和平台控件区域。无口播时依据画面和环境声，无音轨时依据画面。无法听取的内容要说明，不编造台词。
3. 把目标出现、动作发生、结果可见的时刻分别记下来。事件只使用能从素材或用户说明确认的事实，未完成的目标不提前结算。

## Step 3　按你的镜头拆解任务

仅在读完用户素材后，向用户展示一份实际的场景表，每行写出「时间段｜画面或口播依据｜主线、拾取或进度｜奖励与声音」。简述选择的配乐模式、原声处理和避让位置。按实际动作安排事件，不强行凑齐类别。按项目约定完成方案和预览确认，不要求用户重发指令。

### 编排任务与奖励

从 [完整事件表](examples/events.json) 复制一份到用户的工程工作区。示例匹配 16 秒《晴风岭》，所有事件时间和奖励均为示例。根据实际内容重新填写。先读 [视觉规范](DESIGN.md)。

- 每个事件用 `at` 标明画面触发点，单位秒，从零开始。`title` 是短标题，`evidence` 记录动作或口播依据，仅用于审稿。`detail` 可补充目标或结果。
- `duration` 包含入场、展示与退场，最短 0.9 秒，结尾须在视频范围内。任务领取和进度事件的时长控制补充文字，任务牌持续到下次变化。未完成的任务会追踪至片尾。
- `position` 控制弹窗，可选 `top-left`、`top-right`、`bottom-left`、`bottom-right`。横屏优先右上。任务牌与背包自有固定区域，重叠检查仅针对弹窗轨道。相邻弹窗冲突时精简或缩短文案，保留触发时刻。
- 新表使用对象格式，`events` 是数组。`initialXp` 默认 0，事件的 `xp` 为本次增加的正整数，经验条按全片累计上限向上取整到 50 的倍数。相同收获只计一次。XP 数值是游戏化设定。
- 旧版三类事件数组沿用独立提示卡及原声音轨。启用新版时把旧数组放进 `events`，再按需补充任务编号、进度和奖励。

| 事件 | 字段和触发规则 | 默认展示 |
| --- | --- | --- |
| `quest` | 明确目标时填写唯一的 `questId` 和正整数 `total`。每次追踪一条主线。省略两者时显示独立任务卡。 | 2.6 秒 |
| `progress` | 沿用 `questId`，`current` 为已完成的步数，严格递增且小于总步数。标题显示该步行动。 | 1.6 秒 |
| `pickup` | 拾取瞬间入槽，`title` 作为物品名。`icon` 可取 map、flower、compass、pack、experience，默认 pack。`count` 默认 1。同名同图标堆叠，单片最多五种。 | 1.8 秒 |
| `complete` | 沿用 `questId`，自动填满进度。标题作为成就名，`detail` 指明完成条件。 | 2.8 秒 |
| `achievement` | 独立成就，例如镜头或口播确认的首次尝试。 | 2.8 秒 |
| `experience` | 记录新体验或学到的技能，可附加 XP。 | 2.4 秒 |

### 音乐与原声

脚本在本地合成原创乐句和动作音效。根据视频挑选 `audio.mode`。三种模式共用《晴风岭》的主题，速度、节奏密度和音量有变化。长片每八小节循环一次和声。需要延续系列风格时沿用同一模式。

| 模式 | 建议场景 | 速度 | 音乐 / 提示音 |
| --- | --- | --- | --- |
| `explore` | 旅行、自然、日常探索。任务期间增加木琴音型，成就时短暂留白。 | 92 BPM | 0.70 / 0.80 |
| `narration` | 讲解、采访。稀疏键盘音和铺底和弦，让出人声空间。 | 76 BPM | 0.32 / 0.42 |
| `brisk` | 快剪、挑战。增加低音节拍。 | 116 BPM | 0.72 / 0.80 |

- `audio.music` 和 `audio.effects` 为可选的 0–1 线性增益，显式值优先。比如 `"audio": {"mode":"narration","music":0.24,"effects":0.38}`。保留已有背景音乐时把 `music` 设为 0。两者都为 0 时直接使用源音轨。
- 以 `at` 对齐领取、拾取、进度、成就和体验音。同一帧有多个事件时，可对次要事件设 `"sfx":false`。有原声时用侧链压缩给配乐让位，触发依据为原声音量，环境声和已有音乐也会触发。混音末端限峰。
- 脚本生成 `assets/hud-mix.wav`。每次修改时间、模式或音量后重新构建。试听对话、安静段、密集事件和结尾，确认原声清楚、提示音准确。

## Step 4　生成与检查

现成的 HTML 模板放在 `assets/hud.html`。使用 Node.js 22.2+（内置 zlib.crc32）、FFmpeg（含 ffprobe）、Chrome 或 Chromium。以下命令从工作目录运行，把 `SKILL` 改成这个技能目录的绝对路径。每段视频使用独立的 `PROJECT`。

```bash
SKILL=/absolute/path/pixel-quest-hud
SOURCE=/absolute/path/footage.mov
EVENTS=/absolute/path/events.json
PROJECT=./hud-project

npx --yes hyperframes@0.10.30 init "$PROJECT" --example blank --non-interactive
npm install --prefix "$PROJECT" --no-save --no-package-lock \
  gsap@3.14.2 @fontsource-variable/noto-sans-sc@5.3.2 @fontsource/ibm-plex-mono@5.3.2
mkdir -p "$PROJECT/assets"
ffmpeg -n -i "$SOURCE" -map 0:V:0 -map '0:a:0?' \
  -vf "scale='trunc(iw*sar/2)*2':'trunc(ih/2)*2',setsar=1" \
  -c:v libvpx-vp9 -crf 19 -b:v 0 -deadline good -cpu-used 4 -row-mt 1 -pix_fmt yuv420p \
  -c:a libopus -b:a 160k "$PROJECT/assets/source.webm"
node "$SKILL/scripts/build.mjs" "$PROJECT" "$EVENTS"
```

更新文案、卡点和位置时，重跑 `build.mjs` 即可。该脚本从代理片读取画幅和时长，把字体和动画库写入项目素材目录，并生成项目的 `index.html`。Hyperframes 会使用合成混音或直接播放原声。无音轨素材可以直接使用。

在项目目录执行这些检查。`check --at` 可指定卡片完全出现的时刻，逐张查看。打开预览前按当前环境的预览方式确认服务地址。

```bash
cd "$PROJECT"
npx --yes hyperframes@0.10.30 check --samples 15
npx --yes hyperframes@0.10.30 render --quality draft --fps 30 --output draft.mp4
npx --yes hyperframes@0.10.30 render --quality high --fps 30 --output final.mp4
```

从草稿抽查每次入场、完整显示、追踪变化和结算，确认遮挡、道具数量、奖励总数和提示音。用 ffprobe 核对成片时长、画幅、音轨。原片为 24 或 60 fps 时按交付要求调整 `--fps`。当项目包含多张卡片及背包状态，Hyperframes 可能提示 `timeline_track_too_dense`。检查各轨道和代表帧，确保没有布局错误。

## Step 5　交付与复用

交付最终 MP4、实际使用的 `events.json` 和可编辑工程。说明使用的音频模式、画幅、帧率、奖励设定和需要核实的剧情。下一支片使用独立工程，沿用视觉与音乐配置，按新镜头重建时间表。
