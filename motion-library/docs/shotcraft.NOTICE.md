# shotcraft.json 来源与授权声明（NOTICE）

## 来源

- 项目：video-shotcraft
- 仓库：https://github.com/Vincentwei1021/video-shotcraft
- 作者：Vincentwei1021
- 授权：Apache License 2.0（仓库根目录 `LICENSE`）
- 取用的提交：`24243efc76d8b73f5d21345f3bd077eb68ad7777`（2026-12-11 浅克隆）
- LICENSE 原文复制件：本目录下 `shotcraft.LICENSE.txt`（与上游 `LICENSE` 逐字相同，202 行）；本地源码副本在 `/workspace/shotcraft-src/LICENSE`。

`shotcraft.json` 是对上游 124 张镜头配方卡（`references/shots/<分类>/<卡名>.md`，清单见 `gallery/api/library.json`）的衍生作品。每条的 `orig_id` 就是上游卡片的文件名（slug）。上游没有给卡片编号，所以 `orig_num` 全部为 null。

## 我们做了哪些修改

1. **改写为 canvas 效果 spec。** 上游每张卡是文字描述加参数表，并配有 Remotion（TSX）参考实现，面向 1920×1080 横屏的产品宣传片。我们把每张卡重新改写成 Cutcipe 的 spec（字段：`orig_id, orig_num, zh, en, group, kind, sample_copy, timing, adapt, portable, why, scene`），全部用简体中文，改成 1080×1920 竖屏、30fps、5 秒数字人口播样片上的叠加或画面处理，并加字段 `"scene": "播客"`。
2. **去掉演示和教学内容。** 不保留上游的演示 UI、品牌字标、示例文案和产品页面内容；示例文案 `sample_copy` 是我们为播客口播新写的。
3. **用通用的 canvas 思路描述实现。** 只写 canvas 2D 的实现思路（路径、裁剪、混合模式、滤镜、spring 缓动等），不引用上游 TSX 代码，不带入任何 Remotion 专有 API。
4. **12 张卡标为 portable=false**（依赖 2.5D 页面相机、产品页面或截图、整屏换景、或人像分割），原因写在各条的 `why` 里。

## 我们没有包含的东西

- **没有音频。** 不含上游 `template/public/audio`、`assets/audio` 中的任何音效（来自 Freesound，每个文件的授权各不相同，部分为 CC BY 需要署名）和 BGM（授权记录在上游 `ATTRIBUTION.md`）；spec 里也不依赖任何音效或配乐。
- **没有贴图、截图、预览视频和图片。** 不含上游的 `textures`、截图、`gallery/media` 的动效预览视频、`assets/readme` 的图片、logo 或字体；依赖产品截图的效果，要么用纯色或几何图形占位，要么标 false。
- **没有 Remotion 代码。** 不含上游 `template/`、`demos/` 里的 TSX、组件和依赖。
- **没有上游的校验或构建工具。** 校验用我们自己写的 Python（见下）。

## 关于上游引用的第三方作品

上游 `references/shots/ATTRIBUTION.md` 说明，部分卡片的手法参考了公开发布的产品宣传片和开源项目主页，所有实现都是重写的，该文件也明确「来源登记不等于授权」。我们的 spec 只沿用抽象的动效手法（时序、缓动、编排），不带入这些来源的画面、美术、文案或品牌元素，也不写出它们的品牌名。

## Remotion 的许可

上游模板基于 Remotion，Remotion 有它自己的许可：个人和小团队免费，超过 3 人的公司可能需要购买 Company License（见 https://github.com/remotion-dev/remotion/blob/main/LICENSE.md）。Cutcipe 的引擎是浏览器 canvas（HyperFrames 风格），本 spec 不依赖也不包含 Remotion；如果以后有人直接搬上游的 Remotion 模板或代码，需要另外评估这份许可。

## Apache-2.0 要求的事项

- 保留 Apache-2.0 许可证文本（`shotcraft.LICENSE.txt`）和上述来源说明。
- 说明修改（见「我们做了哪些修改」）。
- 不使用上游作者、项目名或 logo 为 Cutcipe 的产品背书。

## 校验

`/workspace/shotcraft-work/validate.py` 是我们自己写的 Python 校验：JSON 合法、UTF-8、`orig_id` 唯一、`group` 和 `kind` 取值合法、字段齐全、`portable=false` 必须有 `why`、条数和上游清单（`library.json`、`references/shots/*/*.md`、`gallery/source/*.md`、`gallery/llms.txt` 四处）逐项一致，并检查没有出现音频、图片、字体文件名或 Remotion 相关字样。
