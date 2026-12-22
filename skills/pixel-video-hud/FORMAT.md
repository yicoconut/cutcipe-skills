# 剧情探险时间表

从 examples/story.json 复制一份，所有动作时间均为相对片头的秒数。示例中没有真实对白，逐字独白是拟写的游戏文案。脚本负责校验、配乐、叠加和导出，镜头理解和口播分析由调用本技能的助手完成。

- title 为开场标题，留空时自动使用 EARTH ONLINE，character 为玩家名，language 为 zh 或 en。语言选项切换内置标签，剧情文字由助手按语言撰写。
- opening.press、end、loading_end 分别是按键、加载开始、进入游戏。递增且在第一条事件前。本例在 2.6 秒进入剧情，长片可适当延长。
- source_audio 为 keep 或 mute。audio.style 为 explore、brisk 或 narration，分别偏向探索、快节奏或口播。music 与 effects 为 0 至 1 的增益。cuts 填额外镜头切换时码。每个事件也自动成为乐句节点，临近 0.3 秒的节点合并乐句，提示音保留准确时刻。长空白段自动补充乐句。原声较强时整体配乐和提示音自动降低。
- initialXp 和 xpGoal 对应初始经验与经验上限。hearts 是每次加一颗心的时码，hunger 是扣除一份食物的时码，各最多十项。armor 为护甲数量。route 为 1 至 5 个短地名，随进度推进。游戏数值是创作设定。
- events 按 at 严格递增。每行填写 type、title、evidence、mood、experience、dialogue（一至两行短句）。对白要能在下个节点前读完。拟写独白不得作为真实口播。duration 控制卡片最长显示时长，后一个事件会接替前一个。设置 sfx 为 false 可关闭该行主提示音。
- quest 含唯一 questId、total 和可选 detail。progress 沿用 questId，current 逐步增加且小于 total。complete 完成同一条主线。可以有多段主线，同一时刻只跟踪一条。experience 或 achievement 可独立触发。xp 填本次正整数增量。缺少完成证据时保留未完成状态。
- pickup 的 icon 选 map、flower、pack、experience 或 compass，count 默认 1。同名同图标堆叠，最多五种。剧情中的 investigate 填调查对象，confirm_at 和 collect_at 依次代表按键和收录，均在当前卡片内。调查事件在收录时才更新进度与本次经验。
- 可逐行指定 card_position 和 dialogue_position 数组 [x,y]，分别移动 560×170 的提示卡和 566×155 的对白。逻辑宽度为 900 × 宽高比，限制在 1080 至 1920 并取整，高度按同一比例计算。横版 16:9 为 1600×900。调节后检查边界、主体和其他 HUD 元素。
