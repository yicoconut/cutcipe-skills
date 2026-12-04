# cutcipe-skills ✂️ — video-editing skills for Claude Code & Codex

**cut + recipe.** Five editing skills an AI coding agent can run end to end on your own footage: it looks at the shots, proposes an edit plan, shows previews, and renders only after you approve. Every skill keeps the source aspect ratio and original audio by default.

| Skill | What it does | Needs |
|---|---|---|
| [`behind-subject-text`](skills/behind-subject-text/SKILL.md) | Cuts out the person and puts a title **behind** them — letters drop onto the horizon, wrap a ridge, or ride a city skyline | ffmpeg · Python · Node (Remotion) |
| [`space-tunnel`](skills/space-tunnel/SKILL.md) | 3D shard tunnel aimed at the subject/moon/vanishing point: floor strips, portal, wall & ceiling shards fly in on the beat, flashes, ring/pixel reveal | ffmpeg · Python · Node (Hypit) · Chrome |
| [`ktv-captions`](skills/ktv-captions/SKILL.md) | Karaoke-style talking-head captions: Chinese line fills word by word, English translation underneath; burn in or export .ass/.srt | ffmpeg · faster-whisper |
| [`title-package`](skills/title-package/SKILL.md) | 7 animated title presets — cinema, chapter, location, typewriter, split, stamp, lower third — burned with libass | ffmpeg |
| [`rhythm-rough-cut`](skills/rhythm-rough-cut/SKILL.md) | Scores raw clips, cuts them on the music's beats into an editable EDL, renders; one-command jump-cut for talking heads | ffmpeg · librosa |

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

## Workflow every skill follows
1. Ask only what's missing (file, start, length, text, style, audio).
2. Analyse the footage and **look at the contact sheet**.
3. Propose a plan as a table — time | shot | effect | motion description — and wait.
4. Render 3 preview frames (or a short preview for motion-heavy effects) and wait.
5. Render, check for glitch/black frames, deliver.

Skills chain well: `rhythm-rough-cut` → `title-package` / `behind-subject-text` / `space-tunnel` → `ktv-captions`.

## Requirements
ffmpeg with libass (Homebrew's default build has it), Python 3.10+. Node 18+ for `behind-subject-text` and `space-tunnel` (each has `scripts/setup.sh` that builds its project once).

---

## 中文说明

**cutcipe = cut + recipe（剪辑配方）**。5 个让 AI（Claude Code / Codex）在你本机素材上从头剪到尾的 skill：先拆镜头、给方案表，再出预览，确认后才渲染。默认保持原片比例、保留原声、不加音效。

| Skill | 用途 |
|---|---|
| `behind-subject-text` 人物背后的字幕 | 抠出人物，标题放在人物身后：落在地平线 / 沿山脊 / 沿天际线 |
| `space-tunnel` 空间隧道 | 对准人物 / 月亮 / 尽头的 3D 碎片隧道，踩拍搭建、闪回、揭幕 |
| `ktv-captions` KTV 口播字幕 | 中文逐字扫色 + 英文翻译，烧录或导出 .ass / .srt |
| `title-package` 标题包装 | 电影片名、章节卡、地点标签、打字机、合拢、砸字、人名条 |
| `rhythm-rough-cut` 节奏粗剪 | 素材打分 + 按音乐节拍卡点，输出可改的剪辑表；口播一键去停顿 |

安装：`git clone` 后运行 `bash install.sh`，Claude Code 和 Codex 会同时装好。

## License
MIT. Fonts downloaded by setup scripts are SIL OFL. Hypit and Remotion keep their own licenses (Remotion requires a company license for some commercial uses).
