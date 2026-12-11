# 搬运约定

从 motion-prompt 搬一条进来时，按这份约定改，不按原站的 539×208 横卡片直接铺满竖屏。

## 单元函数

```text
cell(ctx, w, h, u, extras)
```

- `ctx` 是 2D 画布。
- `w` 和 `h` 固定是 1080 和 1920。
- `u` 是这一轮的秒数，从 0 到 5，到 5 等于回到 0。
- `extras.video` 是全站共用的那一条口播。原片类自己画它。贴图层不要画它，合成器会先把这一帧铺在下面。

`Cutcipe.pack(id, factory)` 的 `factory` 返回 `{ cells }`。`cells` 的顺序要和 `packs/<id>/meta.json` 的数组顺序一致。

贴图层不要铺满一块不透明底，否则透明导出会把主持人涂掉。原片类用 `CutcipeKit.drawVideo(ctx, extras.video, w, h, { zoom, fx, fy })`。

## 贴图层和原片

- `kind: "overlay"`：合成器先画口播，再调用 cell。导出透明 WebM 时只录 cell。
- `kind: "footage"`：cell 自己画口播，用来做推近、硬切、变速这类改画面的手法。

## 中文安全区

逻辑画面 1080×1920。平台安全区是 x 72–900、y 288–1480。底部 440px、右侧 180px 留给平台按钮。

脸在画面上中部，眼睛大约在 (540, 640)，下巴大约在 y 1000–1100。字和图表放在下巴以下，默认卡片是：

```text
x 120, y 1168, w 760, h 280
```

右缘 880，下缘 1448，都在安全区里面，也不压到脸。爱心和下载数是网页角标，不画进画布，也不进导出。

## meta 字段

每条写在 `packs/<id>/meta.json`：

| 字段 | 作用 |
| --- | --- |
| `id` | 站内编号，例如 `data-venn-diagram` |
| `name.zh` / `name.en` | 中文名和英文名。英文不能有汉字 |
| `group` | 分包 id。数据与图表是 `data` |
| `kind` | `overlay` 或 `footage` |
| `source` | 原条目在 GitHub 上的文件地址。没有就 `null` |
| `orig_id` | 原包里的 slug，例如 `venn-diagram`、`pop-in`。不是全局数字。旧的 24 条没有这个字段，构建时写成 `null` |
| `orig_num` | 原库 `api/v1/catalog.json` 里的全局整数。数据与图表是 217–240，motion 是 1–24，camera 是 25–48，ui 是 49–72，lp 是 73–96，motion2 是 121–144，lp2 是 145–168，camera2 是 169–192，lp3 是 241–264。和 `orig_id` 成对出现 |
| `prompt.zh` / `prompt.en` | 交给剪辑代理的说法。英文不能有汉字 |

另外保留 `index`、`meaning`、`timing`、`specs`。`index` 决定画廊顺序，和 `orig_num` 不是同一套数字。已有口播条目的 `index` 是 1–24，数据与图表是 25–48，motion 从 49 起，motion2 从 72 起，camera 从 96 起，camera2 从 110 起，lp 从 119 起，lp2 从 143 起，lp3 从 167 起，ui 从 191 起，shotcraft 从 215 起，lumreels 从 327 起。构建会拒绝不是 slug 的 `orig_id`。同一 `source` 里的 `orig_num` 不能重复。不同来源可以各自从 1 编号。shotcraft 的卡片没有原序号，`orig_num` 写成 `null`。多一个 `scene` 字段：缺省算口播，shotcraft 是「播客」，lumreels 是「竖屏」。

## 示例

下面这条只说明契约。数据与图表的真实单元格在 `packs/data/pack.js`，开头保留了 Shohei Ohtaki 的 MIT 声明。

```javascript
Cutcipe.pack('data', function () {
  // overlay：不要铺满 1080×1920 的不透明底。
  // 图放在下巴以下。u 用 0–5 秒。
  function sample(ctx, w, h, u) {
    var card = { x: 120, y: 1168, w: 760, h: 280 };
    var appear = Math.max(0, Math.min(1, (u - 0.3) / 0.6));
    ctx.save();
    ctx.globalAlpha = appear;
    CutcipeKit.rr(ctx, card.x, card.y, card.w, card.h, 28);
    ctx.fillStyle = '#FFFDF6';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111111';
    ctx.stroke();
    ctx.fillStyle = '#0047AB';
    ctx.font = '700 48px ' + (window.CUTCIPE_LANG === 'en'
      ? '"Bricolage Grotesque", sans-serif'
      : '"Smiley Sans", "Bricolage Grotesque", sans-serif');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(window.CUTCIPE_LANG === 'en' ? 'Hook' : '钩子', card.x + card.w / 2, card.y + card.h / 2);
    ctx.restore();
  }

  return { cells: [sample] };
});
```

对应的 meta：

```json
{
  "id": "data-example",
  "index": 49,
  "group": "data",
  "kind": "overlay",
  "orig_id": null,
  "name": { "zh": "示例图", "en": "Example chart" },
  "meaning": { "zh": "卡片在下巴以下。", "en": "A card below the chin." },
  "prompt": { "zh": "在口播下方放一张示例图。", "en": "Place an example chart under the talking head." },
  "timing": { "zh": "0.3 秒后出现。", "en": "Appears after 0.3s." },
  "specs": [{ "zh": "不挡脸。", "en": "Stays off the face." }],
  "source": null
}
```

## 这一包怎么改的

原图是 539×208、4.7 秒。这里把原函数先画在卡片内部，再把 4.7 秒线性拉到 5 秒。配色改成钴蓝 `#0047AB` 和米色 `#FFFDF6`。画布上的日文样例换成一条口播话题，英文模式只留拉丁字母。

24 条都能叠在一条无声口播上，没有跳过。它们不依赖第二条素材，也不依赖声音。

## motion

规格原文在 `specs/motion.json`。视差 `parallax`（`orig_num` 16）不搬：样片是一整层画面，拆不出远近层。

四条转场的 A 用样片约 2 秒那一帧（0–2 秒这一段的结尾），B 用样片 3–5 秒正在播放的画面。液态贴纸先在离屏画布上模糊 9px，液态转场按半分辨率折合 7px，再用 alpha 阈值：小于 112 变透明，大于 144 变不透明。打字机只留逐字字幕条，没有网页输入框和发送按钮。原来的缓动对比改成关键词飞入，曲线是 cubic-bezier(.86, 0, .14, 1)，飞入 0.6 秒，停留 1.2 秒。

## motion2

规格原文在 `specs/motion2.json`。原序号 121–144，24 条都搬了，没有 `portable=false`。中文画在 Noto Sans SC 可变字体上（OFL，只收录这一包用到的字）。往返循环去掉了播放条，字重渐变去掉了滑杆和字重数字。

转场时长落在 0.4–1 秒，A 取同一段样片约 1.0 秒的帧，B 取约 3.5 秒的帧。分屏另外用 0.5 秒、2.5 秒（人脸放大 1.3）和 4.5 秒。万花筒总长 0.95 秒，定格动画 2.4 秒。

## camera

规格原文在 `specs/camera.json`。原序号 25–48。搬了 14 条，跳过 10 条：跟拍、环绕、升镜头、滑动变焦、移焦、FPV、延时、匹配剪辑、J 型剪辑、L 型剪辑。滑动变焦和移焦要人像和背景分开，这套引擎还没有人像分割。

转场的 A、B 都是同一段样片的两个时间点。慢动作把播放压到 0.5×，相邻两帧用 `globalAlpha` 交叉淡化。荷兰角用 12°，放大到刚好盖住竖屏四角。等宽读数用 Noto Sans Mono，不用 Menlo。中文和 motion2 共用一份 Noto Sans SC 子集。

## camera2

规格原文在 `specs/camera2.json`。原序号 169–192。搬了 9 条。跳过 15 条：升降、移动延时、长镜头、背后跟拍、固定镜头、穿越、仰拍、俯拍、过肩、鸟瞰、深焦、定场、切出、交叉剪辑、子弹时间。长镜头和固定镜头是拍法，不是动效。深焦要人像和背景分开，引擎没有人像分割。切出和交叉剪辑要另一段画面。

滚转以人脸为轴转满一圈，预先放大到约 2.76 倍，竖屏四角在 360° 里都盖住。主观镜头只有走路起伏和一行 POV 字幕，没有取景框，也没有 REC。淡出黑场和圈出都是同一段样片的 A、全黑、B，黑场上不放字。变形剪切用交叉溶解加 4px 模糊近似，画布没有光流。

## lp

规格原文在 `specs/lp.json`。原序号 73–96。24 条都标了可搬，也全部搬了。光标、吸附按钮、涟漪、滚动和弹窗都按规格收成了口播叠层：手指贴纸代替光标，列表和骨架屏落在下巴以下。

这包的脸部范围按 x 300–780、y 400–900。多层视差标题卡如果放在 y 300–600 会压到脸，所以整张卡下移到 y 980。常驻话题条和进度条留在 y 296 附近，在脸的上方。滚动字幕带放在 y 1020。笑脸和评分条放到下巴以下的左侧，小心在右下，躲开头发。福利弹窗的压暗从 y 1040 起，不盖到嘴。

全屏的两条不在说话时把脸盖死。加载百分比开场先把人物缩到约一半，百分比和进度条画在缩小后的身体下面，跑完再放大回来。色幕擦除时橙色幕从左滑过，幕上留着缩小的人物，幕完全盖住时在同一条样片的两个时间点之间硬切。样片只有 5 秒，规格里的 0:06、0:10、0:19、0:24 对不上，A 用约 1.0 秒，B 用约 3.5 秒。

前后对比的左半边是同一帧去色，没有第三方照片。画框缓推和骨架出图也只用这条样片的裁切。光晕只画在左右 180px 和 y 1500 以下，脸部那一块不铺渐变。福利弹窗的压暗从 y 960 开始。列表追加的行距是 100px，一次加 3 行，所以上移 300px，不用原网页的 156px。中文用 Noto Sans SC 子集，拉丁用 Bricolage Grotesque。

## lp2

规格原文在 `specs/lp2.json`。原序号 145–168。24 条都标了可搬，也全部搬了。输入框、校验条和按钮都收成了口播叠层：提示词打字、错句变对句、生成中变成完成。

脸部仍按 x 300–780、y 400–900。时间线、堆叠卡、目录、聚光和热点都放在 y 960 以下。章节换色只铺左右 72px 和 y 1520 以下，不染到脸上。话题条在 y 296。小图扩成全屏之前，人物先收进左下角的小窗，脸留在小窗里，色块铺满全屏，盖住原来的脸部位置。共享元素放大的封面停在下巴以下，不把大图铺到 y 300–780，也不再叠一个重复的人像。灯箱的暗层从 y 1040 起。波浪分界在 y 980 上下，脸在波峰之上。氛围底条只画 y 1480–1920，用自制色块，不用实拍。

时间线原规格大约 12 秒，压进这 5 秒样片。共享元素规格里的 0:07 和 0:22 超出样片，大图用约 3.5 秒的帧。逐字点亮按句内均匀推进，这条样片没有字级时间戳。中文继续用同一份 Noto Sans SC 子集。

## lp3

规格原文在 `specs/lp3.json`。原序号 241–264。24 条都标了可搬，也全部搬了。没有一条只是网页控件：分步图、旋转罐、素材墙、人名条、片尾、封面流、图标条、全息卡、刮卡、滑卡、翻牌、筛选重排、放大镜和几条转场，都按口播叠层来画。

脸部仍按 x 300–780、y 400–900。步骤、产品、分屏、人名条、封面、图标、卡片和翻牌都放在 y 960 以下。焦散水光只画 y 1480–1920。树影光斑只落在脸框外面，脸上不加光。没有 36 张产品照片，旋转用一只自制易拉罐逐帧扭过去。图标条是自制几何符号，不放第三方标志。封面也是色块，不是现成书封。

规格里超过 5 秒的时间点都折进这条样片：烟雾、长虹玻璃和网点的 A/B 用约 1.0 秒和 3.5 秒。片尾卡要露出底部 440px，人物缩到大约 0.74 并上移，脸留在画面里。翻牌用 Noto Sans Mono。中文仍用同一份 Noto Sans SC 子集。烟雾转场会把整幅画面画进贴图层，这段的透明导出在烟雾盖住时是不透明的。

## ui

规格原文在 `specs/ui.json`。原序号 49–72。24 条都标了可搬，也全部搬了。弹窗、抽屉、上滑卡、折叠、下拉、气泡、标签、轮播、开关、柱状图、胶囊、滑块、步进、页码、菜单、话题条、分栏、步骤、骨架、转圈、角标和空状态，都收成下巴以下的口播叠层，不是整页网站控件。

脸部仍按 x 300–780、y 400–900。卡片、抽屉、上滑、列表和图表都放在 y 960 以下。暗层从 y 1040 起，不压到嘴。路径话题条在 y 296，停在脸的上方。转圈只做一块 300×200 的胶囊，不做全屏白遮罩。轮播、分栏封面和空状态盒子都是自制色块和线稿，不用第三方标志，也不用实拍。

规格里的点击大多在 1 秒附近。为了在 5 秒样片里让动作先出现，第一下提前到大约 0.6–0.7 秒，后面的节拍仍按原间隔排开。中文仍用同一份 Noto Sans SC 子集。

## shotcraft

规格原文在 `specs/shotcraft.json`，只保留 `portable` 为 true 的 112 条。没有原序号，`orig_num` 是 `null`，`orig_id` 仍是 slug，目录 id 是 `sc-` 加 slug。`scene` 写成「播客」。画廊上方多一排剪辑场景：全部、口播、播客。没有 `scene` 的旧卡片算口播。效果组仍是原来的 11 个，场景是另一条筛选。

112 条都搬了。跳过的 12 条是规格里标了不搬的：`basic-3d-scene`、`card-flock-tumble`、`cursor-flyover`、`dataviz-landscape-open`、`depth-layer-moves`、`graze-face-tour`、`neon-frame-orbit-drop`、`overhead-camera-moves`、`page-waterfall-wall`、`space-camera-moves`、`steep-tilt-glide`、`terminal-3d`。原因都是这条单人口播和平面画布做不出页面透视、实拍分区或人物分割。

叠层画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。暗层从 y 1040 起。原片类（运镜、转场、分屏）会动到人，这是画面本身。主题切换的 B 面用 3–5 秒定格再加一层冷色。文字遮罩和穿窗转场分开画。环绕标题和 3D 转盘也分开画。打字节奏、波形和节拍硬切用写死的时间表，不读音频。

中文仍用 Noto Sans SC 子集，英文用 Bricolage。没有 Remotion 代码，没有第三方标志、音频或贴图。许可证在 `docs/shotcraft.LICENSE.txt`，修改说明在 `docs/shotcraft.NOTICE.md`。

## lumreels

规格原文在 `specs/lumreels.json`（37 条）和 `specs/lumreels-edit.json`（14 条），只保留 `portable` 为 true 的条目。`scene` 是「竖屏」。画廊的剪辑场景多了这一档，和全部、口播、播客排在一起。效果组仍是原来的 11 个。

51 条都搬了。跳过的 106 条是整屏插画、三维或着色器，会把口播换掉。边界上的 029、052、040、080、143 维持不搬。022、043、100、103、115 即使原场景没了，手法还能落在样片上，所以留着。没有另开「整屏风格」这一组。

叠层避开脸部 x 300–780、y 400–900。原片类（取景框、热成像、网点、点云、金句虚化）会处理整幅画面，人还在里面。中文按每条 `adapt` 里点名的 OFL 字体：Noto Sans SC、Noto Serif SC、Ma Shan Zheng、ZCOOL QingKe HuangYou、ZCOOL KuaiLe、ZCOOL XiaoWei。拉丁用同条点名的 OFL 字体，缺字时回到 Bricolage Grotesque。没有 GSAP，没有音乐和上游贴图。许可证在 `docs/lumreels.LICENSE.txt`，修改说明在 `docs/lumreels.NOTICE.md`。
