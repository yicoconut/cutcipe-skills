# cutcipe-skills ✂️ — video-editing skills for Claude Code & Codex

**Cut + recipe.** Skills for editing your footage, plus Motion Prompt for finding and adapting effects. The editing skills preserve the source aspect ratio and original audio by default.

| Skill | What it does | Needs |
|---|---|---|
| [`behind-subject-text`](skills/behind-subject-text/SKILL.md) | Cuts out the person and puts a title **behind** them — letters drop onto the horizon, wrap a ridge, or ride a city skyline | ffmpeg · Python · Node (Remotion) |
| [`space-tunnel`](skills/space-tunnel/SKILL.md) | 3D shard tunnel aimed at the subject/moon/vanishing point: floor strips, portal, wall & ceiling shards fly in on the beat, flashes, ring/pixel reveal | ffmpeg · Python · Node (Hypit) · Chrome |
| [`ktv-captions`](skills/ktv-captions/SKILL.md) | Karaoke-style talking-head captions: Chinese line fills word by word, English translation underneath; burn in or export .ass/.srt | ffmpeg · faster-whisper |
| [`title-package`](skills/title-package/SKILL.md) | 7 animated title presets — cinema, chapter, location, typewriter, split, stamp, lower third — burned with libass | ffmpeg |
| [`rhythm-rough-cut`](skills/rhythm-rough-cut/SKILL.md) | Scores raw clips, cuts them on the music's beats into an editable EDL, renders; one-command jump-cut for talking heads | ffmpeg · librosa |
| [`talking-head-rough-cut`](skills/talking-head-rough-cut/SKILL.md) | Clean up fillers, repeated takes, and long pauses, with a timecoded cut list for review | Timestamped transcript or audio review · FFmpeg for optional MP4 rendering |
| [`talking-head-visual-preview`](skills/talking-head-visual-preview/SKILL.md) | Rough-cut a talking head, add bilingual captions and screen-recording B-roll, and preview the phonecall layout | FFmpeg · Python · Pillow · NumPy · OpenCV |
| [`neon-video-hud`](skills/neon-video-hud/SKILL.md) | Turn live-action street footage into an open-world HUD edit with a moving minimap, missions and XP | macOS · Python 3.11+ · Pillow · FFmpeg |
| [`motion-prompt`](skills/motion-prompt/SKILL.md) | Browse motion graphics, camera moves and transitions by number, then adapt selected examples to your project | Node 18+ · internet access for the upstream gallery |

## Install

```bash
git clone https://github.com/yicoconut/cutcipe-skills && cd cutcipe-skills
bash install.sh                       # all skills → ~/.claude/skills, ~/.codex/skills, ~/.agents/skills
bash install.sh ktv-captions          # just one
TARGET=claude bash install.sh         # Claude Code only   (TARGET=codex for Codex only)
LINK=1 bash install.sh                # symlink, so `git pull` updates the installed skills
```
Per-project instead: copy `skills/<name>` into `<project>/.claude/skills/` (Claude Code) or `<project>/.agents/skills/` (Codex).
Claude.ai / Claude desktop: zip a skill folder and upload it under Settings → Capabilities → Skills.

Then just ask, e.g. *“用 ktv-captions 给 talk.mp4 加中英 KTV 字幕”*, *“rough-cut these clips to 30 s on the beat of song.mp3”*, *“做一个人物背后的字：GRIFFITH OBSERVATORY”*.

## Video-editing workflow
1. Ask only what's missing (file, start, length, text, style, audio).
2. Analyse the footage and **look at the contact sheet**.
3. Propose a plan as a table — time | shot | effect | motion description — and wait.
4. Render 3 preview frames (or a short preview for motion-heavy effects) and wait.
5. Render, check for glitch/black frames, deliver.

Skills chain well: `rhythm-rough-cut` → `title-package` / `behind-subject-text` / `space-tunnel` → `ktv-captions`.

## Requirements
The editing skills use ffmpeg with libass (Homebrew's default build has it) and Python 3.10+. Node 18+ is needed for `behind-subject-text` and `space-tunnel` (each has `scripts/setup.sh` that builds its project once), and for `motion-prompt`.

---

## 中文说明

**cutcipe = cut + recipe（剪辑配方）**。这里有剪辑和动效参考 Skill。剪辑 Skill 在本机素材上先给方案、再出预览，确认后渲染。默认保持原片比例和原声。

| Skill | 用途 |
|---|---|
| `behind-subject-text` 人物背后的字幕 | 抠出人物，标题放在人物身后：落在地平线 / 沿山脊 / 沿天际线 |
| `space-tunnel` 空间隧道 | 对准人物 / 月亮 / 尽头的 3D 碎片隧道，踩拍搭建、闪回、揭幕 |
| `ktv-captions` KTV 口播字幕 | 中文逐字扫色 + 英文翻译，烧录或导出 .ass / .srt |
| `title-package` 标题包装 | 电影片名、章节卡、地点标签、打字机、合拢、砸字、人名条 |
| `rhythm-rough-cut` 节奏粗剪 | 素材打分 + 按音乐节拍卡点，输出可改的剪辑表；口播一键去停顿 |
| `talking-head-rough-cut` 口播粗剪 | 去口癖、重复录制和长停顿，保留自然呼吸，先提供带时间码的剪辑清单 |
| `talking-head-visual-preview` 口播剪辑与画面预览 | 粗剪、双语字幕和操作录屏 B-roll，内含 phonecall 模板与两轮确认流程 |
| `neon-video-hud` 霓虹游戏 HUD | 给实拍加动态地图、任务和 XP，交付成片及可编辑的事件文件 |
| `motion-prompt` 动效参考 | 按编号查找上游动效、运镜、转场和界面效果，将选中的示例应用到自己的项目 |

安装：`git clone` 后运行 `bash install.sh`，Claude Code 和 Codex 会同时装好。

新增 Skill 时，在 `skills/<英文标识>/` 创建一份 `SKILL.md`，并把它用到的脚本或参考文件放在同一目录。安装单个 Skill 时运行 `bash install.sh <英文标识>`。

Cutcipe Motion 网页的口播、游戏模板、播客和粗剪分类读取发布时的场景清单。新增或调整网页分类时，更新该清单里的 Skill 标识和动效 ID，再发布网页。[场景清单](catalog/motion-scenes.json)

## License
MIT. Fonts downloaded by setup scripts are SIL OFL. Hypit and Remotion keep their own licenses (Remotion requires a company license for some commercial uses).

Motion Prompt is by Shohei Ohtaki. The complete upstream skill directory was imported at commit `258f5f35016d1e2104aac9201f24df7a521cbe52` with its MIT license. The skill reads examples from the upstream catalog. [Source](https://github.com/showheyohtaki/motion-prompt/tree/258f5f35016d1e2104aac9201f24df7a521cbe52/skills/motion-prompt) · [Upstream MIT license](skills/motion-prompt/LICENSE)

The talking-head rough-cut reference adapts the *Agent Video Editor* recipe by kmilo93sd. [Reference and source](skills/talking-head-rough-cut/references/talking-head.md) · [Upstream MIT license](skills/talking-head-rough-cut/LICENSE)
