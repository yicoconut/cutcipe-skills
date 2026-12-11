# lumreels.json / lumreels-edit.json 来源与授权声明（NOTICE）

## 来源

- 项目：LumReels
- 仓库：https://github.com/lumtekvn/lumreels
- 作者 / 版权人：Lumtek（`LICENSE` 首行：Copyright (c) 2026 Lumtek；提交作者 Lumtek <129154525+lumtekvn@users.noreply.github.com>）
- 授权：MIT License（仓库根目录 `LICENSE`）。README 的徽章和 License 一节也写 MIT，两者一致。
- 取用的提交：`a400f553cd34e1c8bbdc6abc31ce76f276b069d0`（2026-12-08 13:24:30 +0700，2026-12-11 浅克隆）
- LICENSE 原文复制件：本目录下 `lumreels.LICENSE.txt`（与上游 `LICENSE` 逐字节相同）；本地源码副本在 `/workspace/lumreels-src/LICENSE`。

`lumreels.json` 是对上游 143 种视频风格的衍生作品，每条对应一种风格。清单来自 `templates/catalog.json`（143 项，编号 001–144，缺 013），与 `templates/guidance/`、`templates/guidance-en/`、`templates/thumbs/` 三处的编号集合逐项一致。`orig_id` 是上游的三位数字编号字符串，`orig_num` 是对应整数。

`lumreels-edit.json` 是额外的一份，对应上游 `edit-styles/` 里的 14 种口播剪辑风格（`orig_id` 为上游风格 id，`orig_num` 为上游 `order` 字段）。它不属于「143 种风格」清单，单独成文件。

## 上游 LICENSE 里附带的说明（原文在 `lumreels.LICENSE.txt` 末尾）

- 仓库自带的 `engine/fonts` 字体按 SIL OFL 1.1 授权。
- HyperFrames（Apache-2.0）、three.js（MIT）、GSAP（GreenSock 标准许可）、MCP SDK、Anthropic SDK、puppeteer-core 通过 npm 安装，不随仓库分发。
- `templates/ref/` 和 `templates/private/` 被 git 忽略，仓库不附带任何参考视频。

此外上游 `THIRD_PARTY_NOTICES.md` 写明：`edit/askeditor/` 是内置的 MIT 代码（AskEditor）；GSAP 使用 GreenSock 的「No Charge」许可（不是 OSI 开源许可）；各风格的指导文件是原创文字描述，缩略图和演示由 LumReels 自己生成。本 spec **不依赖也不包含**上述任何一项。

## 我们做了哪些修改

1. **改写为 canvas 效果 spec。** 上游每种风格是一份越南语（另有英文版）的写作指导文件，描述一个 8 秒左右的全屏 HTML / SVG / WebGL 场景，用 HyperFrames 渲染。我们把每种风格重新改写成 Cutcipe 的 spec（字段：`orig_id, orig_num, zh, en, group, kind, sample_copy, timing, adapt, portable, why, scene`），全部用简体中文，改成 1080×1920 竖屏、30 fps、5 秒数字人口播样片上的叠加或画面处理，并加字段 `"scene": "竖屏"`。
2. **只取风格和实现思路。** `adapt` 只写 canvas 2D 的实现思路（路径、裁剪、混合模式、滤镜、网格采样等）和位置、配色（颜色值是对风格的描述，不涉及素材），没有上游代码，没有 HyperFrames、three.js 或 GSAP 的 API。
3. **字体全部改为 OFL 字体。** 上游自带字体不含中文字形。我们为中文选了 OFL 的 CJK 字体（Noto Sans SC、Noto Serif SC、Ma Shan Zheng、ZCOOL QingKe HuangYou、ZCOOL KuaiLe、ZCOOL XiaoWei 等），拉丁和数字用各风格对应的 OFL 字体，并在每条 `adapt` 里写明。
4. **示例文案是我们为口播样片新写的。** 不保留上游的示例旁白、品牌名和产品名。
5. **106 条标为 portable=false**，原因写在各条的 `why` 里：整屏是插画、三维或着色器场景、不保留口播画面，在单条口播样片上呈现不出来。这些条目的 `adapt` 只用一两句话记录原作长什么样，没有实现方案。

## 我们没有包含的东西

- **没有任何素材。** 不含上游的缩略图、演示视频、示例画面、图片、字体文件、音乐、音效、TTS 语音。
- **没有上游代码。** 不含 `engine/`、`edit/`、`site/`、`templates/` 里的任何代码、HTML 或脚本，不含 `edit/askeditor/`。
- **没有上游的校验或构建工具。** 校验用我们自己写的 Python（见下）。

## 校验

`_lumreels-validate.py`（在 `/workspace/shotcraft-work/validate_lr.py` 也有一份）是我们自己写的 Python 校验：JSON 合法、UTF-8、`orig_id` 唯一、字段齐全、`group` 和 `kind` 取值合法、`scene` 全部为「竖屏」、`portable=false` 必须有 `why`、portable 的条目必须在 `adapt` 里写出 OFL 字体并有安全区说明、没有音频 / 图片 / 字体文件名和引擎专有名词，条数与上游清单（`catalog.json`、`guidance/`、`guidance-en/`）逐项一致且顺序与 `catalog.json` 相同；`lumreels-edit.json` 与 `edit-styles/*.md` 一致。

## MIT 要求的事项

- 保留 MIT 许可证文本和版权声明（`lumreels.LICENSE.txt`）。
- 说明修改（见上）。
