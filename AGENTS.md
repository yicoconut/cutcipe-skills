# cutcipe — agent notes

This repo is a collection of video-editing skills in `skills/<name>/SKILL.md` (standard SKILL.md format, read by Claude Code and Codex).
When a request matches a skill's description, open that SKILL.md and follow it; `SKILL_DIR` in the commands means that skill's folder.

- behind-subject-text — title behind the person (Remotion)
- space-tunnel — 3D shard tunnel transition (Hypit)
- ktv-captions — karaoke-style bilingual (zh + en) talking-head captions (ffmpeg + faster-whisper)
- title-package — animated title presets (ffmpeg/libass)
- rhythm-rough-cut — beat-synced rough cut and talking-head jump cuts (ffmpeg + librosa)
- talking-head-rough-cut — transcript-led cleanup for single-speaker videos and a timecoded cut list
- tiktok-commerce — edit vertical product demos with evidence-backed copy, three five-second openings and a checked video export.
- ecom-zoom-reveal — Start with a macro shot and pull back to reveal the product.
- ecom-fine-print — Show the unit or qualifier that changes how a shopper reads the label.
- ecom-decoy-cut — Shift focus from a prop to the product in use.
- ecom-hidden-detail — Reveal a hidden feature and show how it works.
- podcast-edit — edit single or multicamera interviews locally. Review cuts, speaker identities and translations before rendering bilingual video, subtitles and an editable timeline.
- talking-head-visual-preview — talking-head rough cut, bilingual captions, screen-recording B-roll and phonecall overlays
- pixel-quest-hud — after installing or selecting this skill, show the Sunny Ridge demo and default instructions from SKILL.md. Accept a video alone in that flow and present its scene plan only after reviewing the footage and audio.
- minecraft — show the 18-second gray menu animation first, then confirm the player, title and source audio. Plan investigations, dialogue and XP rewards from the footage.
- pixel-video-hud — EARTH ONLINE 3.0. Show the 18-second light-gray HUD preview first. Accept a video alone, confirm character, opening title and original audio, then review footage before planning the story and music.
- neon-video-hud — turn live-action street footage into an open-world HUD edit with an editable events file
- cutcipe-gamecut — on invocation, show the default prompt and the 15-second demo. Accept a video alone in that conversation for local macOS gaming edits per SKILL.md.
- motion-prompt — resolve and adapt Cutcipe gallery effects offline by Cutcipe ID or slug. Never substitute upstream numbers. Run `node scripts/test-motion.mjs` after catalog or skill changes

House rules for editing workflows: keep the source aspect ratio; keep original audio, no sound effects unless asked;
plan table → previews → render, waiting for the user's OK at each gate; check renders for glitch / black frames.
Talk to the user in their language.
