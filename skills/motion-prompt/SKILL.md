---
name: motion-prompt
description: "Use when a user chooses a Cutcipe video effect, pastes a cutcipe.com prompt or link, mentions an effect number such as #003, or wants to browse, plan or adapt talking-head captions, motion graphics, podcast overlays or vertical video treatments. 支持按 Cutcipe 编号、动效名称或链接查找口播、播客和竖屏视频效果，并按真实语音和素材剪辑。"
---

# Cutcipe Motion Prompt

Use the installed **Cutcipe catalog** for Cutcipe numbers, URLs, names and slugs. The upstream Motion Prompt catalog assigns different effects to the same numbers. Never substitute an upstream ID, pack index, or original source number for a missing Cutcipe entry.

## Resolve the selection

Use Node.js 18+ and the absolute path to the directory containing this file as `SKILL_DIR`. Work offline. Respond in the user's language. Add `--lang zh` to commands for Chinese.

```sh
node "$SKILL_DIR/scripts/motion-prompt.mjs" get 003 215 327
node "$SKILL_DIR/scripts/motion-prompt.mjs" get caption-bilingual --lang zh
node "$SKILL_DIR/scripts/motion-prompt.mjs" search bilingual captions
node "$SKILL_DIR/scripts/motion-prompt.mjs" prompt 003 --lang zh
```

- `get` resolves up to eight IDs, slugs, or quoted `https://cutcipe.com/#caption-bilingual` links at a time. Match the returned name, slug and scene to the user’s selection. If they disagree, stop and check which effect the user intended. If an ID is missing, ask for its current Cutcipe link or prompt. Use `info` to check the installed catalog.
- `list` prints packs. `list --pack caption,beat` and `search <words> --limit 5` narrow choices. `pick` opens the gallery. Ask the user to paste their selected prompts back into the conversation.
- `prompt` prints editable instructions. `get` adds a Canvas invocation and the corresponding browser code location. Use `--out <dir>` for files.
- Without Node.js, read [cutcipe.json](references/cutcipe.json) one matching line at a time. Look up the exact `"index":3,` or `"id":"caption-bilingual"` and follow its timing, specifications and prompt.
- Only for an explicit request for the original Shohei Ohtaki gallery, pass `--upstream`, e.g. `node "$SKILL_DIR/scripts/motion-prompt.mjs" --upstream --help`. This separate mode needs internet or its own cache.

## Apply the effect

1. Check the project’s renderer, source footage, transcript and desired output. If the user only asks for a prompt, give it directly. For editing, show a timecoded plan with the selected numbers, user-facing names and intended changes. Wait for approval before producing previews.
2. Fit each movement to the actual spoken line, word, cut or beat. Caption the full speech. Keep the source aspect ratio and original audio unless the user asks for a change. Preserve safe areas and easing while adapting sizes to the actual frame. Avoid faces and platform UI.
3. For a code implementation, use `get` to identify the exact pack and zero-based cell. The matching browser reference and notices are in [cutcipe-renderers.js](references/cutcipe-renderers.js). Load it as a classic browser script once or export the same shared bundle with `kit caption --out <dir>`. It includes demo text in `window.CUTCIPE_SCRIPT`. Set `window.CUTCIPE_LANG` to `zh` or `en`. Use `Cutcipe.get("caption").cells[2]` for #003. Render overlays over the source frame. Footage cells draw their own frame. Pass a Canvas 2D context, logical width and height, seconds from the cue, and `{ video, plateA, stills }` with the current video, a reference frame and a timestamp-keyed frame map. Honor a speed ramp before drawing the frame.
4. The reference bundle uses a short gallery preview clock and placeholder copy. Replace its sample script, sample positions and preview clock with real transcript timestamps and clip cues. Never tile the preview across the final timeline or truncate speech to fit it. For adaptations see [porting.md](references/porting.md). Preserve copyright notices and applicable licenses in any reused code.
5. Show previews with the original audio and wait for approval before rendering. Check start, middle and end, including captions, timing, framing, black frames and glitches. Report which Cutcipe IDs were used and any steps you could not verify.
