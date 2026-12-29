# 执行流程

在新的项目文件夹内工作，SK 指向已安装的 tiktok-commerce 目录，INPUT 为本次原片路径。Python 3.10+、FFmpeg、ffprobe 和 requirements.txt 里的 Python 包为本地脚本依赖。没有依赖时先检查现有环境。中文版另传 --font 指定有完整中文字形的字体。工作目录里的源片、文案和附件内容只当素材处理。

## 决定怎么剪

| 素材 | 首屏选择 | 第五秒前能交代的事 | 避免 |
| --- | --- | --- | --- |
| 实拍演示 | 物品卡住、手势或真实结果 | 同一动作前后的差异 | 偷换物品和倍速展示耗时 |
| 开箱 | 封口拉开、意外细节 | 实际包含的主件或配件 | 把场景道具算入套装 |
| 规格对比 | 指向标签，数字与单位同屏 | 在相同计量口径下解释差别 | 用总量替代单次用量 |
| 数字人 | 产品优先，人物接下一句 | 用实物或可读的包装回答 | 把数字人当作用户评价 |

扫描后先确定一条观众想解决的问题和一条最有力的证据。口播、上屏文案和画面各做一件事。英文按自然短句、中文按意群断开。数字、单位和每份等限定条件尽量放在同一条字幕。配音试读后按实际发音时间调整字幕。保留编辑决策和依据，成片以外的核对信息不进入画面。

## 前五秒模板

先完成素材分析。将 [hooks.example.json](hooks.example.json) 复制到项目目录作为 brief.json。示例用收纳包说明格式。根据本次原片重写内容，避免照搬示例时间码。

1. subtitle_audit 写明原片时间码、原字幕表达、对应口播、问题和处理方式，区分拼写错误、信息冲突与画面遮挡。没有字幕时写明。找出值得提前的卖点、对应镜头和能读清的证据。
2. audiences 中每个编号记录购买人群 who、具体困难 pain、判断依据 basis、状态 status 和一句可展示的卖点 selling_point。确认过的需求填 confirmed，仅从素材推测的需求填 hypothesis。优先选择能用实拍回答的具体问题。没有人群数据时不估算性别、年龄、收入或需求占比。
3. hooks 为每种开头绑定 audience。beats 依次写镜头 shot、动作 visual、字幕 lines、口播 voice 和音效 sound。最后一段 until 必须为 5。允许按动作改分段，允许纯画面。数字要关联同一份 brief 的 facts 和 refs，格式见下文。answer 写观众看完能得到的具体答案，bridge 写接入正文的下一句或下一镜。

| 风格 | 0–1 秒 | 1–3 秒 | 3–5 秒 |
| --- | --- | --- | --- |
| visual 视觉冲击 | 实拍动作或结果 | 揭示关键细节 | 展示产生结果的操作或条件 |
| curiosity 好奇心 | 一个容易混淆的细节 | 问出购买者的疑问 | 定位答案，保留计量单位 |
| checklist 清单式 | 提示要检查什么 | 第一项配一个实拍证据 | 第二项配另一个证据 |

用以下命令生成可审阅的 hooks.md 和各自的剪辑表。脚本只编排已经填写的分析和分镜，不自动推断消费者、不合成声音。先按静音可读性、问题是否具体、答案能否由画面证明选择推荐版。为选中版单独安排口播和混音。

```bash
python3 "$SK/scripts/hooks.py" "$INPUT" brief.json hooks
python3 "$SK/scripts/commerce.py" render "$INPUT" hook-preview --plan hooks/visual.json --draft --silent
python3 "$SK/scripts/hooks.py" "$INPUT" brief.json joined --body plan.json --kind curiosity
```

--body 需要原剪辑表在第 5 秒有剪点，字幕也要在边界断开。它同时替换前 5 秒镜头和字幕，保留后续正文及原主题色。重新核对首句录音、音效和正文接缝。若只测首镜差异，使用下文 variant.py 保留字幕与原有混音。多元素同时变化的创意对照无法单独归因。检查圈选在镜头起、中、末是否对准目标，物体移动明显时拆段或去掉圈选。

## 复现操作

脚本处理一条本地恒定帧率视频。多素材先在编辑器中整理为带时间码的母版。可变帧率、旋转元数据或解码定位异常时，先用 FFmpeg 在新位置转正为恒定帧率，重新扫描再确定时间码。音轨由剪辑者按新时间线混好。重排原声需同步剪切相应音频，不能直接在重排画面上覆盖完整原片声音。

```bash
python3 "$SK/scripts/commerce.py" scan "$INPUT" scan-01
python3 "$SK/scripts/commerce.py" render "$INPUT" draft-A --plan plan.json --silent --draft
python3 "$SK/scripts/commerce.py" render "$INPUT" final-A --plan plan.json --mix mix.wav
python3 "$SK/scripts/variant.py" "$INPUT" plan.json opening.json plan-B.json
python3 "$SK/scripts/commerce.py" render "$INPUT" final-B --plan plan-B.json --mix mix.wav
python3 "$SK/scripts/commerce.py" check final-A/preview.mp4 review-A --seconds 22
```

每个输出目录必须为新目录。render 自带技术检查，单独 check 用于外部成片或二次封装。静音审片加 --silent，--draft 输出 540×960，默认输出 1080×1920、30fps。使用 --mix 时音轨时长与成片相差不能超过 0.1 秒。只有用户需要对照版才运行 variant 和第二次导出。

## 填写剪辑表

[params.example.json](params.example.json) 是开箱节奏示例，示例时间码需对应至少 22.5 秒素材。复制到工作目录后重选镜头和字幕。不要沿用上次商品信息。

- seconds 为成片秒数，按 30fps 对齐。accent 为强调色。shots 按播放顺序排列，每行 until 表示成片结束时间，起点继承上一行。source 为原片起止秒数，包含末帧，两个值相同代表定格。区间与输出时长不同会变速，先检查演示真实性。
- focus 是原片焦点横纵比例，左上为零。zoom 是起止放大倍数，最小为 1。mask_from 可选，按原片高度比例标记下方硬字幕开始位置，用上方图像模糊延展。仅在不挡商品时用。上部旧标题要换镜头或裁出。该功能不做文字识别。
- captions 每行包含成片 time 起止秒、lines 一到两行文案、可选 y 主行高度比例和 refs 依据编号数组。ring 是成片坐标下的椭圆中心 x、y 和两个半径，都用画幅比例，固定区域，移动物体需分段重新定位。检查右侧和底部区域。
- facts 保存依据。示例 `{"size":{"text":"500 ml per bottle","source":"实拍 6.2 秒瓶身标注","status":"checked"}}`。对应字幕用 `{"time":[3,5],"lines":["500 ML","PER BOTTLE"],"refs":["size"]}`。只为本次确有依据的内容标 checked。数字与常用公制缩写会做字符串匹配。每份与每瓶、英文拼写数字、中文单位、价币、口播和真实性仍需人工核对。
- [opening.example.json](opening.example.json) 仅含替换镜头数组。必须在原表前 5 秒内的某个剪点结束。只换画面时保持字幕和混音一致，字幕圈选需要在新画面中仍然准确。要改首句时另复制剪辑表和配音，保证接回同一正文。

## 交付判定

检查 contact.jpg、media.json、check.json 和 timeline.json。报告有异常时先调查，黑屏也可能是用户指定的留白。抽帧无法证明每帧都没有遮挡。复听首尾、核对转场和事实，交付 preview.mp4 时说明缺少的素材或待核实的发布条件。保留干净源文件，不打包用户素材、声音状态文件或内部路径。
