---
name: space-tunnel
description: 空间隧道 / 3D 碎片隧道转场（shard tunnel）：按画面焦点（人物、月亮、建筑、道路尽头）搭真透视隧道——地板条、入口、墙顶碎片旋转飞入，踩拍推进，闪回，一圈圈或像素环揭幕；人物轮廓始终压在蒙版上。用户说“空间隧道”“碎片隧道”“隧道转场”“Insta360 那种碎片”时使用。
---

# 空间隧道（3D 碎片隧道）

隧道的消失点对准画面焦点（人物 / 月亮 / 建筑 / 路的尽头）。用视频本身的画面当贴图，搭出有真实透视的隧道：
1. 地板条由近到远铺开。
2. 远处的入口打开。
3. 墙面和顶部碎片从四周旋转飞入。
4. 镜头持续往里推，每拍轻推一下。
5. 中间插全画面闪回，最后揭幕回到完整画面。

抠出的人物层和隧道使用同一个推镜，所以人物轮廓始终压在黑色蒙版上面。

**规则**
- 成片比例跟原片一致，原声保留，不加音效。
- 三道确认关：剪辑方案 → 节拍提示词表 → 预览。
- **切镜头后不出现整屏黑**：先给完整画面，再随碎片搭建渐隐（`full_fades`）。只有用户明确要“从黑屏开始”才从纯黑起。
- `SKILL_DIR` 是这个 SKILL.md 所在的文件夹。

## 0 · 第一次使用：准备环境
```bash
bash $SKILL_DIR/scripts/setup.sh work/tunnel   # Hypit 工程 + 隧道组件 + 补丁 + 启动运行环境（需要 Chrome）
```

## 1 · 拆镜头，找焦点
```bash
cd work/tunnel
python3 scripts/fx.py cut SRC assets/tunnel_src.mp4 --start S --duration D        # 统一成 30fps
python3 scripts/analyze_layout.py assets/tunnel_src.mp4 --out .                  # 切镜头、人物透明层、每个镜头的焦点
python3 scripts/show_layout.py assets/tunnel_src.mp4 layout.json layout_check.jpg # 画出焦点和分区，亲自看一遍
```
**人工校对 `layout.json`**：
- 把短于 10 帧的碎镜头并掉。
- 远景里人物小：焦点对准人物。
- 近景：焦点放在人物对侧开阔处的尽头。
- 画面里有月亮或标志物：可以对准它。

夜景数值容易骗人，比如左上角的亮点可能是穹顶不是月亮，一定要看图确认。

## 2 · 三种空间 × 节奏，给用户选（可以分段混搭）
| 版本 | 空间构图 | 节奏 | 空隙 | 揭幕 |
|---|---|---|---|---|
| V1 纵深穿越 | 由近到远铺透视地板条 → 在焦点处打开入口 → 墙面、顶部碎片从四周旋转飞入 | 4 拍 4 波，匀速往前推，每拍轻推 | 约 35% | pixel 像素环 |
| V2 聚焦收拢 | 先锁定焦点（人物 → 月亮 → 剪影），碎片从画面四周往焦点收拢，入口最后出现 | 2 拍 2 波，推得慢、更沉稳 | 约 45% | rings 一圈圈 |
| V3 节拍碎裂 | 每拍搭一段纵深，越推越快 | 8 拍 8 波，重拍强推，每 4 拍闪一次 | 约 28% | burst 冲过镜头 |

要快速出三个版本对比时，一条命令套用某个版本的参数：
```bash
python3 scripts/plan_rhythm.py layout.json --audio SRC --offset S --order floor-first --waves 4 --gap 0.35 --reveal pixel   # V1
#   V2: --order outside-in --waves 2 --gap 0.45 --reveal rings --dolly 380
#   V3: --order beats --waves 8 --gap 0.28 --reveal burst --beat-kick 110 --dolly 800
```

## 3 · 写“画面剪辑提示词表”（按节拍）→ 等确认
时间点用节拍点和切镜点，单位是秒。表格：**时间 | 节拍/画面变化 | 画面内容（提示词）| 空间/节奏参数**。

| 时间 | 节拍/画面变化 | 画面内容（提示词） |
|---|---|---|
| 2.80s | 切进隧道段 | 完整画面，她站在路上 |
| 3.34s | 第 1 拍 | 隧道尽头的入口在她身上打开，画面开始随搭建渐隐 |
| 3.95s | 第 2 拍 | 透视地板条由近到远铺开 |
| 4.57s | 第 3 拍 | 墙面碎片从左右两侧旋转飞入 |
| 5.18s | 第 4 拍 | 顶部碎片落位，隧道成形，往里推 |
| 5.87s | 切镜头 | 完整画面 → 碎片从四周往月亮收拢（2 拍 2 波） |
| 7.90s | 闪回 | 闪一下 + 推一下，尽头落到她的剪影 |
| 9.87s | 揭幕 | 一圈一圈由内向外打开，约 1 秒回到完整画面 |

写之前先核对：提示词里说的东西那一刻真的在画面里吗？不在就说明，并给替代方案。

确认后把表格写成 `cue.json`，格式见 `template/cue.example.json`：
```bash
python3 scripts/cue_to_layout.py cue.json layout.json --audio SRC   # 提示词表 → 组件参数，并打印 reveal-at
python3 scripts/make_svml.py --reveal-at <打印出的值> --seed 31 && hypit check tunnel.svml
```

## 4 · 预览 → 等确认
隧道的节奏只看静帧判断不了：
1. 直接渲染这一段（约 2 分钟），配上原声，导出 1280 宽的预览视频。
2. 按提示词表的每个节拍点截图，拼成带时间和说明的关键帧对照图。
3. 用户要改，就改 `cue.json` / `layout.json`，只重出这一段。

## 5 · 渲染、拼接、检查
```bash
hypit build tunnel.svrun --runtime hypit.runtime.json --follow
rm -f out.mp4 && hypit get <bld_id> --output final.video --to out.mp4
python3 scripts/fx.py finalize final.mp4 --parts before.mp4 out.mp4 after.mp4 --audio SRC --max-mb 28
python3 scripts/fx.py check final.mp4 --sheet check.jpg
```
最后逐帧算亮度，确认切镜头附近没有整屏黑。

## 坑
- **改了组件之后**：要改包的版本号，再执行 `hypit runtime down && hypit runtime up`。
- **`hypit get`**：不会覆盖已有文件，先删旧文件。
- **构建失败**：JS 里重复声明变量会导致失败，原因看 `hypit inspect <bld>` 里的 Reason。
- **透明视频报 `expected 16 source frames, decoded N`**：重新运行 `python3 $SKILL_DIR/scripts/patch_hypit.py work/tunnel`，再重启运行环境。每次 `npm install` 后都要重打补丁。
- **人物重影**：人物层必须和隧道用同一个推镜变换，否则会重影。
- **地板条太暗**：夜景路面做的地板条会很暗，组件已经提亮了地板纹理。仍然暗的话，让这一段的完整画面渐隐得晚一些。
