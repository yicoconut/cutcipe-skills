# Cutcipe · 游戏化自动剪辑 2.1.0

安装同版本的 cutcipe-gamecut，选中并发送默认提示词，先看五场景混剪和切菜开场的实拍样片。接着在同一对话上传视频即可。也可以首次就附视频，系统在同一轮开始剪辑。预览可用普通播放器打开。自动剪辑需要 macOS Vision、Xcode 命令行工具、Python 3、FFmpeg 和 Skill 的 scripts/requirements.txt 依赖。

想调整效果时复制同目录的 params.example.json，在 Skill 目录运行下方命令。替换三个路径，输出选择空目录。

~~~bash
python3 -B scripts/gamecut.py "/path/to/input.mp4" --template "/path/to/params.example.json" -o "/path/to/new-output"
~~~

- scene 默认为 auto，按镜头识别。可指定 boxing 拳击、kitchen 切菜、keyboard 打字、court 运球、pet 宠物或 flow 通用高光。
- aspect 为 auto 跟随首段，也可选 portrait 竖屏或 landscape 横屏。side 影响横屏沙袋位置，支持 auto、left 和 right。
- limit 为 null 时自动选点，也可以传 1 到 12 的整数。ambient 默认 true，低音量混入环境声。横屏专用拳击模式替换原声。
- 成片 gamecut.mp4 配有合成音效和节拍。另存封面、动作检查图及 edit.json。经验值是演出效果，不表示真实得分。样片含短促闪切和震屏。
