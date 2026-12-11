# Cutcipe 剪辑配方

竖屏口播效果预览。把手法叠在同一条 9:16 口播上，方便对照脸、安全区和台词。

线上 https://motion.cutcipe.com 仍是 24 条那一版（`dbf55a4`）。当前仓库是 377 条：原来的 24 条，数据与图表 24 条，motion 里能叠到口播上的 23 条，motion2 的 24 条，camera 里能叠到口播上的 14 条，camera2 里能叠到口播上的 9 条，lp 的 24 条，lp2 的 24 条，lp3 的 24 条，ui 的 24 条，video-shotcraft 里能叠到播客场景的 112 条，再加上 LumReels 里能留住口播的 51 条（风格 37 条，剪辑 14 条）。视差没有搬。camera、camera2、shotcraft 和 LumReels 里标了不搬的镜头没有搬。这次没有部署。

## 这一版有什么

- 舞台是 9:16，逻辑分辨率 1080×1920，30fps，循环 5 秒。
- 两种手法：`overlay` 贴图层画在画面上方，导出可以带透明；`footage` 原片处理会自己画主持人画面，例如推近、硬切、变速。
- 画廊和详情共用一个 `<video>`，用 `drawImage` 画进可见的画布，不是每张卡片各解一次。
- 安全区开关画出中文平台常用范围：x 72–900、y 288–1480。字和贴纸默认放在下巴以下，不挡脸。安全区虚线只在预览里，不进导出。
- 详情可以导出 5 秒透明 WebM（贴图层）和成片（贴图或原片合成）。
- 卡片和详情右下角有下载数和爱心数。静态文件里全是 0。爱心记在这台浏览器的 localStorage 里，下载在导出成功后才在本地加一。

## 本地预览

```bash
npm run build
npm run dev
```

打开 http://127.0.0.1:8765 。开发服务器会响应 HTTP Range。Chrome 只有在能 Range 请求样片时才会跳转时间；变速详情和成片导出都依赖这个。

默认中文。英文用右上角，或打开 `?lang=en`。英文界面、画布和复制出去的提示词都不含汉字。

## 样片和台词

- 画面：`assets/samples/presenter.mp4`（5 秒，1080×1920，30fps，无声）
- 台词：`assets/samples/script.json`。中文是一条口播钩子，英文是对应的说法。换台词只改这个文件。

效果的进出跟这几句对齐：开头标题、句中的字、关键词「放大 / POP」、结尾关注。

## 安全区

中文预设把平台按钮留在底部 440px 和右侧 180px。关键图形落在 x 72–900、y 288–1480 里面，字再往下，放在下巴以下的一条里（大约 y 1216–1452）。右下角的爱心和下载是站点界面，叠在预览上，不是效果的一部分。

## 导出

详情里：

- **导出透明层**：只画贴图层，WebM / VP9，带 alpha。原片类按钮不可用，因为那一层自己包含画面。
- **导出成片**：样片加效果，浏览器支持时用 MP4，否则用 WebM。大约 5 秒。

透明通道：桌面版 Chromium（Chrome、Edge）能写出带 alpha 的 VP9 WebM（`alpha_mode=1`）。Firefox 通常会丢掉透明。Safari 不能可靠地导出带 alpha 的 WebM。

## 计数

`api/v1/stats.json` 给出每个 id 的 `downloads` 和 `likes`，现在全是 0，构建时不会编造数字。页面只通过 `assets/stats.js` 读取和增加：

- `fetchStats()` 拉这份 JSON。以后可以换成 Cloudflare Worker 读 D1，路径保持不变。
- `sendDelta()` 现在是空操作。Worker 接上之后，在这里 POST `{ id, field, delta }`。
- 爱心状态在 `localStorage` 的 `cutcipe-likes`。显示的爱心数是文件里的数，加上这台浏览器有没有点过。
- 下载数在导出文件成功后，记到 `cutcipe-downloads`。显示的是文件里的数加上这台浏览器导出的次数。

## 11 个分包

| # | id | 中文 | English | 这一版 |
| --- | --- | --- | --- | --- |
| 1 | caption | 字幕样式 | Caption styles | 29 |
| 2 | keyword | 花字与关键词强调 | Keyword emphasis | 32 |
| 3 | titlebar | 标题条与人名条 | Title and name bars | 19 |
| 4 | transition | 转场 | Transitions | 58 |
| 5 | camera | 推拉、缩放与运镜 | Zoom and camera moves | 17 |
| 6 | sticker | 贴纸、箭头与指示 | Stickers and pointers | 36 |
| 7 | data | 数据与图表 | Data and charts | 43，其中 29 条来自 motion-prompt |
| 8 | points | 要点卡与列表 | Key-point cards and lists | 65 |
| 9 | layout | 画中画、分屏与画面框 | PiP, split screen and frames | 36 |
| 10 | beat | 节奏与音效可视化 | Beat and sound visuals | 18 |
| 11 | cta | 开场、结尾与关注引导 | Intros, outros and follow CTAs | 24 |

名称修正：Smash cut 是硬切，Punch-in zoom 是推近放大，Speed ramp 是变速。甩镜放在转场，不放在口播粗剪。

换成更适合单条无声口播的条目：

- J-cut、L-cut 是两条素材的声音先后，一条无声样片表现不了，改成开头标题条和人名条。
- Match cut 需要前后两个能对上的镜头，改成箭头指示。
- 原来的静音删除没有可删的声音，改成按台词设计的声浪条，不是从这条样片里测出来的波形。
- Push 改成要点列表。
- 变焦转场和推近放大重复，改成上下分屏。
- Spin 改成结尾的关注引导。

`source` 是公开释义页。找不到就写 `null`，不编链接。

## 怎么加一条

1. 在 `packs/taxonomy.json` 里确认分包。空包可以先没有目录。
2. 在 `packs/<id>/meta.json` 增加一条。英文的 `name`、`meaning`、`prompt`、`timing`、`specs` 不能有汉字。

```json
{
  "id": "caption-example",
  "index": 49,
  "kind": "overlay",
  "name": { "zh": "示例字幕", "en": "Example captions" },
  "meaning": { "zh": "这一条在做什么。", "en": "What this move is." },
  "prompt": { "zh": "怎么跟剪辑代理说。", "en": "How to ask an editing agent for it." },
  "timing": { "zh": "相对台词的时间。", "en": "Timing against the sample lines." },
  "specs": [{ "zh": "一条规格。", "en": "One spec." }],
  "group": "caption",
  "orig_id": null,
  "source": null
}
```

`kind` 用 `overlay` 或 `footage`。需要在详情里做变速时加 `"timeMap": "ramp"`。

3. 在 `packs/<id>/pack.js` 里用 `Cutcipe.pack` 注册，`cells` 的顺序和 meta 里的顺序一致。函数是 `cell(ctx, 1080, 1920, u, extras)`。`u` 是 0 到 5 秒。贴图层不要铺不透明底。原片类用 `CutcipeKit.drawVideo(ctx, extras.video, w, h, { zoom, fx, fy })` 画样片。字用 `CutcipeKit.script()` 和 `lineAt(u)`，这样英文模式不会画出汉字。

4. `npm run build`。它会重写 `assets/catalog.js`，并在 `api/v1/stats.json` 里给新 id 补上 0。已有的计数会保留。

复制出去的提示词会带上类型、9:16 1080×1920 30fps、安全区，以及相对台词的时间。

## 结构

播放循环沿用 [motion-prompt](https://github.com/showheyohtaki/motion-prompt)（MIT License © 2026 Shohei Ohtaki）：一个 `requestAnimationFrame`，再用 IntersectionObserver 只画看得见的卡片。静止偏好时停在 2 秒那一帧。

中文用本地得意黑（Smiley Sans，OFL，atelierAnchor），拉丁字母用 Bricolage Grotesque。

`assets/agent-bridge.js` 留着本机回调的位置，默认关闭，没有接到界面上。

## 许可证

MIT。数据与图表改编自 motion-prompt（MIT License © 2026 Shohei Ohtaki）。全文、署名和没有复制的字体、图片，写在 `THIRD-PARTY-NOTICES.md`。搬运时的单元约定写在 `PORTING.md`。

页脚英文是：Based on motion-prompt by Shohei Ohtaki, MIT; video-shotcraft by Vincentwei1021, Apache-2.0; and LumReels by Lumtek, MIT。

---

## About this folder (English)

This folder is the **Cutcipe motion library**: a catalog of video-editing motion presets (captions, keyword emphasis, transitions, camera moves, stickers, data charts, key-point cards, PiP/split screens, beat visuals, intros/outros) previewed on a 9:16 talking-head sample, with ready-to-copy prompts for editing agents. It holds 377 presets across three scenes: 口播 (talking head), 播客 (podcast) and 竖屏 (vertical).

- Live site: https://motion.cutcipe.com
- Build the catalog: `npm run build`
- Local preview: `npm run dev` (http://127.0.0.1:8765)
- Verify: `node tools/verify.js` (needs the `playwright` dev dependency and a running preview server)

### Third-party sources

| Source | License | Copyright | License / notice files |
| --- | --- | --- | --- |
| [motion-prompt](https://github.com/showheyohtaki/motion-prompt) | MIT | © 2026 Shohei Ohtaki | `LICENSE-THIRD-PARTY`, `THIRD-PARTY-NOTICES.md` |
| [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Apache-2.0 | Vincentwei1021 | `docs/shotcraft.LICENSE.txt`, `docs/shotcraft.NOTICE.md` |
| [LumReels](https://github.com/lumtekvn/lumreels) | MIT | Lumtek | `docs/lumreels.LICENSE.txt`, `docs/lumreels.NOTICE.md` |

Bundled fonts are under the SIL Open Font License; see `assets/fonts/OFL*.txt`.
