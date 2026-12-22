# 工作流与效果参数 · 2.1.0

## 本机环境

macOS、Apple Vision、Xcode Command Line Tools（clang）、Python 3、FFmpeg 和 ffprobe。依赖列在 scripts/requirements.txt，使用当前有依赖的 Python。系统字体为 Impact 和苹方，未随包分发。默认不联网、不调用收费模型。自动分类每次在输出目录的临时文件夹编译 labels.m，分析完成后删除该次临时副本。

## 流程

1. 每条视频按明显的镜头切换拆段，抽帧以本机 Vision 标签选择场景。没有高分标签则进入 flow。模式分数是样本平均值与峰值加权，不能解释为分类准确率。
2. 约 24 帧/秒以下的低分辨率分析流用于定位动作。计算光流并扣除全局平移，估算局部运动时间和位置。对原片按索引取帧。镜头太短、移动太少或没有候选时跳过。
3. 按动作强度和时间分布选段，去掉等待。合并多个场景时默认最多 12 个高光，单一场景通常最多 6 个。原先的横版拳击模式最多 9 拳。多个机位不做跨机位语义去重。游戏分数、充能和升级仅按入选片段演出。
4. 源视频可变帧率时建议先转为固定帧率。成片为 30 fps H.264 + 48 kHz AAC。默认跟随第一条素材横竖方向，分别输出 1920×1080 或 1080×1920。不同画幅用背景虚化保留完整主体。默认将非拳击素材原声低音量变速混入原创节拍，不适于必须连续保留原话的任务。专用拳击回放版替换原声。
5. 每次输出 gamecut.mp4、cover.jpg、check.jpg 和 edit.json。源帧和事件均从 0 计。src_in 与 src_out 包含首尾，output_out 不含尾帧。output_hit 除以 30 得出成片时间，x/y 是原画面的相对坐标。专用拳击数据在 analysis 和 hits，其他模式在 clips 和 hits。

## 自动匹配与限制

| 参数 | 检测依据 | 效果 |
|---|---|---|
| boxing | 拳击标签，横屏侧拍时匹配暗色沙袋侧缘亮度和拳套进入。其他机位用局部动作峰值 | 专用版冲击环、第三击暴击、漫画回放。通用版按动作高光加打击效果 |
| court | 球类与运动标签，检测橙红球体轮廓在画面中的低点。无可靠轨迹时仅用运动峰值 | 落点波纹、火花和连击。无法判定进球或真实得分 |
| kitchen | 砧板、备菜或食材与刀具，找局部下行和减速 | 刀光、经验宝石、刀工升级。对应动作段，非精确切片计数 |
| pet | 犬猫标签与可用的动物框，框内运动峰值 | 冲刺尾迹、脚印和音阶。动作快慢不代表实际速度 |
| keyboard | 笔记本或键盘标签与局部运动簇 | 充能电路、键音和经验。不会识别按键内容 |
| flow | 其他素材的运动高光 | 宝石拾取和轻提示音 |

固定机位、清楚露出的主体效果最好。运动模糊、快速摇镜、复杂背景和连续变焦可能导致错判。场景与动作是启发式匹配。模板含高反差帧、缩放和少量震屏。

## 可选参数

- --scene auto 为默认，其余值见表。手动模式仍自动选择动作时刻，但不使用系统场景分类或宠物框。
- --aspect auto、portrait 或 landscape。--side left、right 或 auto 控制横屏沙袋侧边，默认自动。
- --limit 1 到 12 限制高光数量。--no-ambient 只保留合成配乐与音效。
- assets/presets.json 定义效果名称、颜色、结算词和效果选择，scripts/arcade.py 绘制动作反馈，scripts/music.py 合成声音。横屏专用拳击路径复用 detect.py、plan.py、render.py、fx.py 和 audiofx.py。

## 首次使用

无需媒体参数时 `python3 -B scripts/gamecut.py` 仅用 Python 标准库显示默认提示词和15 秒样片。样片中有短促闪切和震屏。[素材来源](preview-sources.md)

自动剪辑默认从 [模板参数](../template/params.example.json) 读取设置，支持 `--template` 选择自定义参数文件。命令行选项优先，见 [模板用法](../template/workflow.md)。如缺少依赖，在已有的独立 Python 环境运行 `python3 -m pip install -r scripts/requirements.txt`。先确认 ffmpeg、ffprobe 和 clang 可用。
