[![Cutcipe. One take, three edits. Compare bilingual captions, animated sound bars and a key-point list on the same video.](docs/demos/one-take.gif)](https://cutcipe.com/?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=hero)

# Cutcipe · AI video editing skills for creators

Edit video locally with **Codex or Claude Code**. Add bilingual captions, place a title behind a moving subject or turn a night walk into a game.

**[Browse templates ↗](https://cutcipe.com/?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=browse)** · [Try the demo](#try-the-demo) · [All skills](#choose-a-skill) · [Español](#español) · [中文](#中文说明)

## Try the demo

Choose a look from the clip above. A **skill** teaches your AI tool how to edit. A **template** gives it a specific look to recreate. Install `motion-prompt` once to look up all 377 effects offline.

[**#003** Bilingual captions](https://cutcipe.com/templates/bilingual-captions?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=captions) · [**#023** Sound bars](https://cutcipe.com/templates/beat-bars?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=bars) · [**#021** Key-point list](https://cutcipe.com/templates/list-points?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=points)

**1. Open a project in Codex or Claude Code.** Paste this into the chat.

```text
Install only motion-prompt from https://github.com/yicoconut/cutcipe-skills
in this project. Check for Node.js 18+ and ask before replacing any files.
Look up Cutcipe #003 and tell me its name.
```

You should see **Bilingual captions**. If the skill doesn't appear, reopen your project.

<details>
<summary><b>Prefer the terminal?</b> Choose one install command</summary>

Run from your project folder with Node.js 18+ and npm installed. Use an empty destination. Back up any local edits before updating.

**Codex**

```bash
npx --yes degit@3.10.1 yicoconut/cutcipe-skills/skills/motion-prompt#main .agents/skills/motion-prompt
```

**Claude Code**

```bash
npx --yes degit@3.10.1 yicoconut/cutcipe-skills/skills/motion-prompt#main .claude/skills/motion-prompt
```

</details>

**2. Try the sample.** Download the [silent clip](motion-library/assets/samples/presenter.mp4?raw=true) and [timed script](motion-library/assets/samples/script.json?raw=true) to the same project, or use those files in your local clone. Paste this next.

```text
Use Cutcipe #003 on presenter.mp4. Read en.lines in script.json for timing.
Put each English line above its Spanish translation from the sub field.
Keep the original framing. Show me the timing plan and wait for approval.
Then preview the first two lines before exporting anything.
```

Check that “Cut the filler first.” appears above “Corta el relleno.” as the second line fades in at 1.45 seconds. The sample uses scripted timing. For your own video, follow the full speech and keep the original audio.

**Want to combine looks?** Pick effects with **+** in [Recipe Builder on Cutcipe](https://cutcipe.com/recipe-builder?lang=en&utm_source=github&utm_medium=readme&utm_campaign=first100&utm_content=builder_demo) and generate one editing prompt. **Each account gets 10 free uses** across all templates and Recipe Builder. Copying a full prompt, copying a complete recipe or downloading a template uses one credit each time, including repeats. Previews and Skill installation are always free. [See plans](https://cutcipe.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=plans).

## Two more edits to try

| [A title behind a person](https://cutcipe.com/templates/text-behind-subject?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=skyline) | [Hollywood After Dark](https://cutcipe.com/templates/gaming-hud?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=hollywood) |
|:---|:---|
| [![The subject walks in front of a Griffith Observatory title on the horizon.](docs/demos/skyline.gif)](https://cutcipe.com/templates/text-behind-subject?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=skyline_demo) | [![A night walk through Hollywood with a game minimap and mission overlays.](docs/demos/hollywood.gif)](https://cutcipe.com/templates/gaming-hud?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=hollywood_demo) |
| [`behind-subject-text`](skills/behind-subject-text/SKILL.md) | [`neon-video-hud`](skills/neon-video-hud/SKILL.md) · macOS |
| “Place GRIFFITH OBSERVATORY on the horizon in `hike.mp4`. Keep me in front of the letters as I walk.” | “Add a minimap to `night.mp4`. Start a new mission when I cross the street. Keep the street audio.” |

## Choose a skill

Pick one skill for the job. Each name opens its setup instructions.

| Skill | What you can do | Main requirements |
|:---|:---|:---|
| [`motion-prompt`](skills/motion-prompt/SKILL.md) | Find an effect by number or URL and adapt its prompt and Canvas code. | Node 18+ · offline after install |
| [`talking-head-rough-cut`](skills/talking-head-rough-cut/SKILL.md) | Review a timestamped list of pauses, fillers and repeated takes before cutting. | Timestamped transcript or audio review · FFmpeg for optional MP4 rendering |
| [`tiktok-commerce`](skills/tiktok-commerce/SKILL.md) | Edit vertical product videos. Compare three five-second openings, check product claims against the footage, then export the selected cut. |
| [`ecom-zoom-reveal`](skills/ecom-zoom-reveal/SKILL.md) | Start with a macro shot and pull back to reveal the product. [Preview](https://cutcipe.com/templates/ecom-zoom-reveal) | Python · FFmpeg · [dependencies](skills/ecom-zoom-reveal/requirements.txt) |
| [`ecom-fine-print`](skills/ecom-fine-print/SKILL.md) | Show the unit or qualifier that changes how a shopper reads the label. [Preview](https://cutcipe.com/templates/ecom-fine-print) | Python · FFmpeg · [dependencies](skills/ecom-fine-print/requirements.txt) |
| [`ecom-decoy-cut`](skills/ecom-decoy-cut/SKILL.md) | Shift focus from a prop to the product in use. [Preview](https://cutcipe.com/templates/ecom-decoy-cut) | Python · FFmpeg · [dependencies](skills/ecom-decoy-cut/requirements.txt) |
| [`ecom-hidden-detail`](skills/ecom-hidden-detail/SKILL.md) | Reveal a hidden feature and show how it works. [Preview](https://cutcipe.com/templates/ecom-hidden-detail) | Python · FFmpeg · [dependencies](skills/ecom-hidden-detail/requirements.txt) |
| [`podcast-edit`](skills/podcast-edit/SKILL.md) | Edit a video podcast with word highlights, bilingual captions and speaker titles. Review the cuts before exporting MP4 and SRT. [macOS setup](skills/podcast-edit/references/video.md) |
| [`talking-head-visual-preview`](skills/talking-head-visual-preview/SKILL.md) | Preview a talking head with bilingual captions and screen recordings. | FFmpeg · Python · Pillow · NumPy · OpenCV |
| [`ktv-captions`](skills/ktv-captions/SKILL.md) | Highlight Chinese words in time with speech, with English below. Export ASS or SRT. | FFmpeg · faster-whisper |
| [`rhythm-rough-cut`](skills/rhythm-rough-cut/SKILL.md) | Cut clips to music and save an editable decision list. | FFmpeg · librosa |
| [`title-package`](skills/title-package/SKILL.md) | Add a film title, chapter card, location or lower third. | FFmpeg |
| [`behind-subject-text`](skills/behind-subject-text/SKILL.md) | Place an animated title behind a moving person. | FFmpeg · Python · Node (Remotion) |
| [`space-tunnel`](skills/space-tunnel/SKILL.md) | Build a 3D tunnel of shards that move on the beat. | FFmpeg · Python · Node (Hypit) · Chrome |
| [`neon-video-hud`](skills/neon-video-hud/SKILL.md) | Add missions, a moving minimap and XP to street footage. | macOS · Python 3.11+ · Pillow · FFmpeg |
| [`pixel-quest-hud`](skills/pixel-quest-hud/) | [Watch Sunny Ridge](skills/pixel-quest-hud/examples/sunny-ridge.mp4), then send a video for a timed quest, pickups, XP, music and cues. | Node.js 22.2+ · FFmpeg · Chrome or Chromium |
| [`minecraft`](skills/minecraft/) | [Preview the Minecraft menu](skills/minecraft/examples/preview.mp4), then add a waving player, loading screen, investigations and XP to a video. | Python 3.11+ · Pillow · NumPy · FFmpeg |
| [`pixel-video-hud`](skills/pixel-video-hud/) | [Preview EARTH ONLINE](skills/pixel-video-hud/examples/preview.mp4) and add quests, dialogue, items and a timed score to your video. | Python 3.11+ · Pillow · NumPy · FFmpeg |

**When editing your footage**, ask the agent to inspect the shots and show a timecoded plan. Approve the cuts first, then review three frames or a short motion preview. Check framing, sound and transitions before accepting the final export.

<details>
<summary><b>Install multiple skills or keep them in sync</b></summary>

The [installer](install.sh) replaces existing folders with matching names, even in link mode. **Back up your changes first.** Clone the repository, then choose one of the options below.

```bash
git clone https://github.com/yicoconut/cutcipe-skills
cd cutcipe-skills
```

| Scope | Run one command |
|:---|:---|
| Two skills | `bash install.sh motion-prompt talking-head-rough-cut` |
| All twelve skills | `bash install.sh` |
| Claude Code only | `TARGET=claude bash install.sh` |
| Codex only | `TARGET=codex bash install.sh` |
| Symlink all skills | `LINK=1 bash install.sh` |

By default the installer writes to `~/.claude/skills`, `~/.codex/skills` (or `$CODEX_HOME/skills`) and `~/.agents/skills`. With `LINK=1`, keep the clone in place and run `git pull` there to update.

For a single project, copy a folder from `skills/` into `.claude/skills/` or `.agents/skills/`. For a Claude interface that supports skill uploads, zip that skill folder and upload it in the Skills settings.

Many video workflows need FFmpeg with libass and Python 3.10+. `neon-video-hud`, `minecraft` and `pixel-video-hud` need Python 3.11+. `pixel-quest-hud` uses Node.js 22.2+, FFmpeg and Chrome or Chromium. For `behind-subject-text` and `space-tunnel`, use Node.js 18+ and run the skill’s `scripts/setup.sh` once. Check the linked skill for its full requirements.

[Installation guide](https://cutcipe.com/docs?utm_source=github&utm_medium=readme&utm_campaign=skills_en&utm_content=install) · [Workflow for agents](AGENTS.md)

</details>

## Español

**Prueba los subtítulos bilingües.** Instala la habilidad una vez y elige una plantilla para cada vídeo. Abre tu proyecto en Codex o Claude Code y pega este mensaje.

```text
Instala solo motion-prompt desde https://github.com/yicoconut/cutcipe-skills
en este proyecto. Comprueba que tengo Node.js 18 o superior.
Pídeme permiso antes de sobrescribir archivos. Busca el efecto #003.
Para mi vídeo, coloca el original en inglés y la traducción al español debajo.
Respeta la duración de cada frase. Muéstrame el plan y espera mi aprobación.
```

[Ver plantillas](https://cutcipe.com/es/?utm_source=github&utm_medium=readme&utm_campaign=skills_es&utm_content=library) · [Guía de instalación](https://cutcipe.com/es/docs?utm_source=github&utm_medium=readme&utm_campaign=skills_es&utm_content=install) · [Descargar el vídeo de ejemplo](motion-library/assets/samples/presenter.mp4?raw=true)

## 中文说明

**Skill 是装给 AI 的剪辑工具，模板是这次视频想用的效果。** 在 Codex 或 Claude Code 里打开项目，直接发给它下面这段话。

```text
请从 https://github.com/yicoconut/cutcipe-skills 只给当前项目安装 motion-prompt。
先检查 Node.js 版本是否达到 18，遇到同名文件先问我。查找 #003 双语字幕。
根据整段口播逐句安排字幕，保留原声和画幅。先给我看时间表，等我确认后再做预览。
```

[浏览模板](https://cutcipe.com/?lang=zh&utm_source=github&utm_medium=readme&utm_campaign=skills_zh&utm_content=library) · [示例视频](motion-library/assets/samples/presenter.mp4?raw=true) · [时间码和示例文案](motion-library/assets/samples/script.json?raw=true)

<details>
<summary><b>查看全部 Skill 和安装说明</b></summary>

| Skill | 用途 |
|---|---|
| `behind-subject-text` 人物背后的字幕 | 抠出人物，标题放在人物身后：落在地平线 / 沿山脊 / 沿天际线 |
| `space-tunnel` 空间隧道 | 对准人物 / 月亮 / 尽头的 3D 碎片隧道，踩拍搭建、闪回、揭幕 |
| `ktv-captions` KTV 口播字幕 | 中文逐字扫色 + 英文翻译，烧录或导出 .ass / .srt |
| `title-package` 标题包装 | 电影片名、章节卡、地点标签、打字机、合拢、砸字、人名条 |
| `rhythm-rough-cut` 节奏粗剪 | 素材打分 + 按音乐节拍卡点，输出可改的剪辑表；口播一键去停顿 |
| `talking-head-rough-cut` 口播粗剪 | 去口癖、重复录制和长停顿，保留自然呼吸，先提供带时间码的剪辑清单 |
| [`tiktok-commerce` TikTok 电商短视频](skills/tiktok-commerce/SKILL.md) | 核对商品信息，按目标买家的疑问比较三种前五秒开场，再剪辑并导出竖屏成片。 |
| [`ecom-zoom-reveal` 局部反转 · 猜错了](skills/ecom-zoom-reveal/SKILL.md) | 微距开场，拉远揭晓商品。 [预览](https://cutcipe.com/templates/ecom-zoom-reveal?lang=zh) |
| [`ecom-fine-print` 规格反转 · 看清单位](skills/ecom-fine-print/SKILL.md) | 放大包装上的单位或限定语，讲清规格。 [预览](https://cutcipe.com/templates/ecom-fine-print?lang=zh) |
| [`ecom-decoy-cut` 主角反转 · 猜错商品](skills/ecom-decoy-cut/SKILL.md) | 从抢眼的道具切到真正使用的商品。 [预览](https://cutcipe.com/templates/ecom-decoy-cut?lang=zh) |
| [`ecom-hidden-detail` 卖点反转 · 还有一层](skills/ecom-hidden-detail/SKILL.md) | 打开隐藏结构，展示卖点和实际用途。 [预览](https://cutcipe.com/templates/ecom-hidden-detail?lang=zh) |
| [`podcast-edit` 双语访谈 · 视频播客剪辑](skills/podcast-edit/SKILL.md) | 对齐访谈机位、核对剪点和翻译，生成带逐词高亮、人物卡和声波的双语视频及 SRT 字幕。 |
| `talking-head-visual-preview` 口播剪辑与画面预览 | 粗剪、双语字幕和操作录屏 B-roll，内含 phonecall 模板与两轮确认流程 |
| [`pixel-quest-hud` 晴风岭 · 像素任务 HUD](skills/pixel-quest-hud/) | [先看样片](skills/pixel-quest-hud/examples/sunny-ridge.mp4)，再直接发视频。读完画面和口播后按场景编排任务、道具、奖励和音乐，保留原声。 |
| [`minecraft` Minecraft · 像素探险 HUD 2.0](skills/minecraft/) | [先看 18 秒菜单动效](skills/minecraft/examples/preview.mp4)，再发视频。确认角色、标题和原声后，按镜头安排调查收录、逐字对白、XP 和配乐 |
| [`pixel-video-hud` EARTH ONLINE · 像素探险 HUD 3.0](skills/pixel-video-hud/) | [先看 18 秒动效](skills/pixel-video-hud/examples/preview.mp4)，再发视频。确认角色、开场标题和原声后，按镜头与口播设计剧情、奖励和配乐 |
| `neon-video-hud` 霓虹游戏 HUD | 给实拍加动态地图、任务和 XP，交付成片及可编辑的事件文件 |
| `motion-prompt` 动效参考 | 按 Cutcipe 编号或网址查找动效、提示词和绘制代码，跟随实际素材时长 |

安装脚本会替换同名文件夹，请先备份改动。克隆仓库后，在根目录执行 `bash install.sh` 可同时为 Claude Code 和 Codex 安装全部 Skill。只安装一个时，运行 `bash install.sh <英文标识>`。

</details>

<details>
<summary><b>Maintainers · 新增 Skill 与动效验收</b></summary>

新增 Skill 时，在 `skills/<英文标识>/` 创建 `SKILL.md`，将脚本和参考文件放在同一目录，并同步更新上方清单。

单独安装 `skills/motion-prompt` 就能离线查询。示例命令在仓库根目录执行。

```sh
node skills/motion-prompt/scripts/motion-prompt.mjs get 003 --lang zh
node skills/motion-prompt/scripts/motion-prompt.mjs prompt 215
node scripts/test-motion.mjs
```

维护者请保留已有动效的编号和英文标识。主站构建产物提供已修正时长的中英文提示词和[场景清单](catalog/motion-scenes.json)，本仓库的 `motion-library` 提供绘制代码和许可。新增动效后，指定主站本地仓库路径，按以下顺序生成快照、核对并提交。请勿手改生成的两个 `references/cutcipe*` 文件。

```sh
node scripts/cutcipe-motion.mjs --write --site ../cutcipe
node scripts/test-motion.mjs --site ../cutcipe
```

验收会在空项目中独立安装 Skill，逐项核对编号、英文标识、场景、绘制函数、中英文提示词和规格。另加 `--browser` 可用本机 Playwright 和 Chrome 对每个绘制函数试画三帧。正式发布前还需在主站复核预览和复制功能。

</details>

## License

MIT. Fonts downloaded by setup scripts are SIL OFL. Hypit and Remotion keep their own licenses (Remotion requires a company license for some commercial uses).

Motion Prompt is by Shohei Ohtaki. The complete upstream skill directory was imported at commit `258f5f35016d1e2104aac9201f24df7a521cbe52` with its MIT license. The default catalog now comes from Cutcipe. Use `--upstream` to access the separate original catalog. The generated Canvas bundle includes complete notices for Motion Prompt, LumReels (MIT) and video-shotcraft (Apache-2.0). [Source](https://github.com/showheyohtaki/motion-prompt/tree/258f5f35016d1e2104aac9201f24df7a521cbe52/skills/motion-prompt) · [Upstream MIT license](skills/motion-prompt/LICENSE)

Podcast editing adapts [Kdd233/podcast-edit-skill](https://github.com/Kdd233/podcast-edit-skill). See the [original license](skills/podcast-edit/LICENSE) and [motion license](skills/podcast-edit/references/MOTION-LICENSE.txt).

The talking-head rough-cut reference adapts the *Agent Video Editor* recipe by kmilo93sd. [Reference and source](skills/talking-head-rough-cut/references/talking-head.md) · [Upstream MIT license](skills/talking-head-rough-cut/LICENSE)

Map data in the Hollywood After Dark preview © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
