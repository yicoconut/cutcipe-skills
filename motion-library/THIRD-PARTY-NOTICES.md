# Third-party notices

数据与图表这一包改编自 [motion-prompt](https://github.com/showheyohtaki/motion-prompt) 的 `packs/diagram`。播客场景改编自 [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)（Apache-2.0，Vincentwei1021）。竖屏场景改编自 [LumReels](https://github.com/lumtekvn/lumreels)（MIT，Lumtek）。页脚同时写这三处来源。

LumReels 的许可证原文在 `docs/lumreels.LICENSE.txt`，修改说明在 `docs/lumreels.NOTICE.md`。没有带入 GSAP、HyperFrames、three.js、音乐、缩略图或上游字体文件。中文用各条规格里点名的 OFL 字体子集。

video-shotcraft 的许可证原文在 `docs/shotcraft.LICENSE.txt`，修改说明在 `docs/shotcraft.NOTICE.md`。没有带入 Remotion 代码、音频、贴图、截图或上游字体。画布上的图形都是重画的。

没有从那个仓库复制字体文件、图片，也没有复制示例页里的外部帖子。图全部用画布重画。本站的得意黑（Smiley Sans）来自 @fontsource/smiley-sans，许可证是 SIL Open Font License，不是从 motion-prompt 来的。

## motion-prompt

Adapted from `packs/diagram/pack.js` (items #217–#240).

https://github.com/showheyohtaki/motion-prompt

```
MIT License

Copyright (c) 2026 Shohei Ohtaki

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

motion-prompt 自己的第三方声明里写到，它的技能文档大纲、命令行和静态数据文件布局参考了 Lucian UX/UI Prompt，但没有收录 Lucian 的组件、样式或脚本。本仓库没有复制那些文档、命令行、数据文件或 Lucian 的组件。下面按原文收录它要求保留的许可声明。

## Lucian UX/UI Prompt

The idea of pairing a gallery of live elements with an agent skill, and the general outline of the skill
documentation (a command table, a workflow, rules and troubleshooting), the CLI's command set
(search / list / get / info, its exit codes and its three environment variables) and the layout of the static
data files (`api/v1/<lang>/catalog.tsv`, `e/<id>.txt`) follow
[Lucian UX/UI Prompt](https://lucianlabs.dev/uxui-prompt/) and its skill
[Seokwoooo/lucian-uxui](https://github.com/Seokwoooo/lucian-uxui), as stated by motion-prompt.
No Lucian element, style or script is included in this repository. Its license notice is reproduced here in acknowledgment:

> MIT License
>
> Copyright (c) 2026 Seokwoooo
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
> associated documentation files (the "Software"), to deal in the Software without restriction, including
> without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
> following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial
> portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
> LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
> EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
> IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR
> THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Posts and tools named by motion-prompt

motion-prompt 的示例页用 X 的官方嵌入展示别人的帖子。那些帖子不属于 MIT。本仓库没有复制帖子、图片或嵌入脚本。

motion-prompt 在生成示例时使用 Playwright（Apache-2.0）和 ffmpeg。那两样工具不是它仓库里的文件。本站本地校验也用 Playwright，由 `npm install` 安装，没有把浏览器二进制放进仓库。
