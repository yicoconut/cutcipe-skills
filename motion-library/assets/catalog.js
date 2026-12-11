// Cutcipe catalog. Generated 2026-12-11T10:11:51.393Z
window.CUTCIPE_CATALOG = [
  {
    "id": "caption-popin",
    "index": 1,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 0,
    "kind": "overlay",
    "group": "caption",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "弹入字幕",
      "en": "Pop-in captions"
    },
    "meaning": {
      "zh": "一句台词里的词依次弹到胸口安全区，带一点过冲，句间留白。",
      "en": "Words in the current line spring into the lower safe zone, one after another, and clear between lines."
    },
    "prompt": {
      "zh": "用弹入字幕。每个词在说出口时从 0 弹到 1，弹簧略过冲，落在胸口以下，不要挡脸。",
      "en": "Use pop-in captions. Spring each word from 0 to 1 as it is spoken, with a small overshoot, below the chin and off the face."
    },
    "timing": {
      "zh": "对齐样片四句：0.15–1.35、1.45–2.55、2.70–3.85、4.00–4.85 秒。气口和循环接缝没有字。",
      "en": "Lock to the four lines at 0.15–1.35, 1.45–2.55, 2.70–3.85 and 4.00–4.85s. Leave the gaps and the loop seam empty."
    },
    "specs": [
      {
        "zh": "词间隔 0.08 秒，弹簧 spring(w=16, d=7)，最大约 1.12 倍",
        "en": "0.08s between words, spring(w=16, d=7), peak about 1.12"
      },
      {
        "zh": "字盒落在 x 96–864，y 1216–1452",
        "en": "Box sits at x 96–864, y 1216–1452"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Kinetic_typography"
  },
  {
    "id": "caption-karaoke",
    "index": 2,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 1,
    "kind": "overlay",
    "group": "caption",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "逐字高亮",
      "en": "Karaoke highlight"
    },
    "meaning": {
      "zh": "整句先摆好，正在说的那个词变成黄色并略放大，已说的是白色，未说的是灰色。",
      "en": "The whole line is set first. The spoken word turns yellow and grows slightly; said words are white, upcoming words are gray."
    },
    "prompt": {
      "zh": "用逐字高亮字幕。未说灰、正在说黄、已说白，高亮跟着这句的进度走。",
      "en": "Use a karaoke highlight. Gray before the word, yellow on the current word, white after it, synced to the line."
    },
    "timing": {
      "zh": "高亮在每一句的 t 到 end 之间匀速扫过词组。",
      "en": "The highlight walks the words evenly from each line start to its end."
    },
    "specs": [
      {
        "zh": "当前词放大到 1.16，颜色 #FFE55C",
        "en": "Current word scales to 1.16 in #FFE55C"
      },
      {
        "zh": "底是深色圆角条，不进入脸部区域",
        "en": "Dark rounded bar, kept off the face"
      }
    ],
    "source": null
  },
  {
    "id": "caption-bilingual",
    "index": 3,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 2,
    "kind": "overlay",
    "group": "caption",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "双语字幕",
      "en": "Bilingual captions"
    },
    "meaning": {
      "zh": "主语言一行，翻译小一号叠在下面，一起从下方淡入。",
      "en": "A primary line with a smaller translation under it. Both fade up together."
    },
    "prompt": {
      "zh": "做双语字幕。中文在上，英文在下，字号大约 1 比 0.62，放在安全区底部。",
      "en": "Make bilingual captions. Primary line on top, translation below at about 0.62 size, in the lower safe zone."
    },
    "timing": {
      "zh": "每句开始 0.18 秒内淡入，句尾淡出。",
      "en": "Fade in over 0.18s at each line and fade out as the line ends."
    },
    "specs": [
      {
        "zh": "主行约 52px，副行约 32px，行距 14px",
        "en": "Primary about 52px, secondary about 32px, 14px gap"
      },
      {
        "zh": "英文界面的副行用西班牙文，避免出现中文",
        "en": "In English mode the second line is Spanish, so the frame stays free of Chinese"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Subtitle_(captioning)"
  },
  {
    "id": "caption-typeon",
    "index": 4,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 3,
    "kind": "overlay",
    "group": "caption",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "打字机字幕",
      "en": "Type-on captions"
    },
    "meaning": {
      "zh": "当前这句像打字一样逐字出现，末尾有一个闪动的光标块。",
      "en": "The current line types on character by character, with a blinking block cursor."
    },
    "prompt": {
      "zh": "用打字机字幕。按这句的时长把字打完，光标在没打完时闪烁。",
      "en": "Use type-on captions. Reveal the line across its duration and blink a cursor until it finishes."
    },
    "timing": {
      "zh": "字速按该句时长均分，句间清空。",
      "en": "Spread the characters across the line duration and clear the gaps."
    },
    "specs": [
      {
        "zh": "光标 0.5 秒闪一次",
        "en": "Cursor blinks every 0.5s"
      },
      {
        "zh": "等宽感用系统无衬线，不是另一套字体文件",
        "en": "System sans, no extra font file"
      }
    ],
    "source": null
  },
  {
    "id": "caption-bounce",
    "index": 5,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 4,
    "kind": "overlay",
    "group": "caption",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "弹跳字幕",
      "en": "Bounce captions"
    },
    "meaning": {
      "zh": "整句字幕在每个词出口时向上弹一下，像跟着重音点头。",
      "en": "The whole caption hops up as each word lands, like a nod on the stress."
    },
    "prompt": {
      "zh": "给字幕加弹跳。每个词开始时整条上跳约 22px，再落回安全区。",
      "en": "Bounce the caption. Hop the whole bar about 22px when each word starts, then settle inside the safe zone."
    },
    "timing": {
      "zh": "弹跳点是每个词的出现时刻，不是均匀节拍器。",
      "en": "Hops are on word starts, not a flat metronome."
    },
    "specs": [
      {
        "zh": "上跳 22px，下落用 easeOut",
        "en": "22px hop, easeOut on the way down"
      },
      {
        "zh": "条本身不越过 y 1180，避免顶到下巴",
        "en": "The bar stays below y 1180 so it does not touch the chin"
      }
    ],
    "source": null
  },
  {
    "id": "keyword-burst",
    "index": 6,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 0,
    "kind": "overlay",
    "group": "keyword",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "关键词爆发",
      "en": "Keyword burst"
    },
    "meaning": {
      "zh": "平时是普通字幕，说到关键词时那个词在字幕条里放大，背后短促迸出几道射线。",
      "en": "A normal caption until the keyword. That word then scales up inside the bar and throws a short burst of rays."
    },
    "prompt": {
      "zh": "关键词用爆发强调。只放大样片里的关键词，射线落在字幕条附近，不要盖到脸上。",
      "en": "Emphasize the keyword with a burst. Scale only that word and keep the rays next to the caption bar, off the face."
    },
    "timing": {
      "zh": "爆发落在第三句，大约 2.7–3.85 秒，关键词在这句后段。",
      "en": "The burst sits on line three, about 2.7–3.85s, with the keyword in the back half of that line."
    },
    "specs": [
      {
        "zh": "关键词峰值 1.45 倍，射线 0.35 秒内消退",
        "en": "Keyword peaks at 1.45x, rays fade within 0.35s"
      },
      {
        "zh": "其余时间显示当前句的普通字幕",
        "en": "Other moments show the current line as a plain caption"
      }
    ],
    "source": null
  },
  {
    "id": "keyword-underline",
    "index": 7,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 1,
    "kind": "overlay",
    "group": "keyword",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "下划线强调",
      "en": "Underline emphasis"
    },
    "meaning": {
      "zh": "一句字幕坐下之后，一条黄色下划线从左扫到右。扫到关键词那句时线更粗。",
      "en": "After a line lands, a yellow underline sweeps left to right. The keyword line gets a thicker stroke."
    },
    "prompt": {
      "zh": "用下划线强调。0.35 秒从左扫到右，关键词那句线宽加倍。",
      "en": "Use an underline sweep. 0.35s left to right, and double the weight on the keyword line."
    },
    "timing": {
      "zh": "每句开始后 0.12 秒起扫，第三句用粗线。",
      "en": "Start the sweep 0.12s into each line. Use the thick stroke on line three."
    },
    "specs": [
      {
        "zh": "普通线宽 8px，强调线宽 16px，颜色 #FFE55C",
        "en": "8px normally, 16px on the keyword line, color #FFE55C"
      },
      {
        "zh": "线在字的下方，仍在安全区内",
        "en": "The stroke sits under the words and inside the safe zone"
      }
    ],
    "source": null
  },
  {
    "id": "keyword-tracking",
    "index": 8,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 2,
    "kind": "overlay",
    "group": "keyword",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "字距展开",
      "en": "Tracking emphasis"
    },
    "meaning": {
      "zh": "当前句从挤在一起的字距展开到正常字距，关键词那句展开得更明显。",
      "en": "The current line opens from tight tracking to normal tracking. The keyword line opens further."
    },
    "prompt": {
      "zh": "用字距展开做强调。入场 0.4 秒从负字距回到 0，不要换字号去假装字距。",
      "en": "Emphasize with tracking. Over 0.4s, open from negative tracking back to 0. Do not fake it by only changing the font size."
    },
    "timing": {
      "zh": "每句开头 0.4 秒完成展开。",
      "en": "Finish the open in the first 0.4s of each line."
    },
    "specs": [
      {
        "zh": "起始字距约 -18px，结束 0",
        "en": "Start near -18px tracking and end at 0"
      },
      {
        "zh": "展开曲线 easeOut",
        "en": "Ease with easeOut"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Letter-spacing"
  },
  {
    "id": "title-hook",
    "index": 9,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 0,
    "kind": "overlay",
    "group": "titlebar",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "开头标题条",
      "en": "Hook title"
    },
    "meaning": {
      "zh": "开场先压一条大标题贴纸，第一句说完就退场，把脸和后面的字幕让出来。",
      "en": "A large title sticker lands at the open and leaves when the first line finishes, so the face and later captions stay clear."
    },
    "prompt": {
      "zh": "开头加一条标题贴纸。用样片的钩子文案，放在胸口安全区，1.5 秒左右退场。",
      "en": "Open with a title sticker. Use the hook line, place it in the lower safe zone, and take it off by about 1.5s."
    },
    "timing": {
      "zh": "0.05 秒弹入，1.25–1.55 秒退出。之后这条图层是空的。",
      "en": "Spring in at 0.05s and leave between 1.25 and 1.55s. The layer is empty after that."
    },
    "specs": [
      {
        "zh": "黄底黑字黑描边，硬投影 8px",
        "en": "Yellow fill, black type, black stroke, 8px hard shadow"
      },
      {
        "zh": "不使用画面上半部，避免压住额头",
        "en": "Stay out of the upper frame so the forehead stays clear"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Title_card"
  },
  {
    "id": "title-lower",
    "index": 10,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 1,
    "kind": "overlay",
    "group": "titlebar",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "人名条",
      "en": "Lower third"
    },
    "meaning": {
      "zh": "左色条加名字和一行身份，从左侧擦入，停在胸口，片尾擦出。",
      "en": "A name and a role line with a color block on the left. It wipes in, holds on the chest, and wipes out."
    },
    "prompt": {
      "zh": "加人名条。名字一行，身份小字一行，左侧钴蓝竖条，从左擦入。",
      "en": "Add a lower third. Name on the first line, role smaller underneath, cobalt bar on the left, wipe in from the left."
    },
    "timing": {
      "zh": "0.35 秒开始擦入，4.35–4.75 秒擦出。",
      "en": "Wipe in from 0.35s and wipe out from 4.35 to 4.75s."
    },
    "specs": [
      {
        "zh": "擦入 0.35 秒，easeInOut",
        "en": "0.35s wipe, easeInOut"
      },
      {
        "zh": "竖条宽 16px，颜色 #0047AB",
        "en": "16px bar in #0047AB"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Lower_third"
  },
  {
    "id": "trans-hard",
    "index": 11,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 0,
    "kind": "footage",
    "group": "transition",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "硬切",
      "en": "Smash cut"
    },
    "meaning": {
      "zh": "在句与句之间突然换成更紧的景别，并闪一帧白，能量直接撞上来。",
      "en": "At the line breaks the frame slams into a tighter crop and a white frame, with no dissolve."
    },
    "prompt": {
      "zh": "用硬切。句点处直接跳到 1.14 倍景别，闪一帧白，不要加叠化。",
      "en": "Use a smash cut. On the line breaks, jump straight to a 1.14 crop and flash one white frame. No dissolve."
    },
    "timing": {
      "zh": "切点在 1.35、2.55、3.85 秒，白闪约 0.06 秒。",
      "en": "Cut at 1.35, 2.55 and 3.85s. The white flash lasts about 0.06s."
    },
    "specs": [
      {
        "zh": "景别在 1.0 和 1.14 之间硬跳",
        "en": "Framing hard-jumps between 1.0 and 1.14"
      },
      {
        "zh": "同一条样片上用景别跳跃来预览，不是两条素材",
        "en": "Previewed as a framing jump on this one clip, not two separate shots"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Smash_cut"
  },
  {
    "id": "trans-jump",
    "index": 12,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 1,
    "kind": "footage",
    "group": "transition",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "跳切",
      "en": "Jump cut"
    },
    "meaning": {
      "zh": "同一个人、同一个机位，景别和位置在句点突然错开一截，像把气口剪掉了。",
      "en": "Same person, same setup. At each line break the crop pops, the way a jump cut looks after a pause is removed."
    },
    "prompt": {
      "zh": "做跳切。不要闪白，只在句点把画面平移大约 40px 并轻微改变缩放。",
      "en": "Make a jump cut. No white flash. At each line break, shift the frame about 40px and nudge the scale."
    },
    "timing": {
      "zh": "错位发生在 1.35、2.55、3.85 秒，并保持到下一刀。",
      "en": "The pop happens at 1.35, 2.55 and 3.85s and holds until the next cut."
    },
    "specs": [
      {
        "zh": "位移大约 ±36px，缩放 1.04 到 1.1",
        "en": "Shift about ±36px, scale between 1.04 and 1.1"
      },
      {
        "zh": "循环起点回到原始景别",
        "en": "The loop starts back on the original framing"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Jump_cut"
  },
  {
    "id": "trans-whip",
    "index": 13,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 2,
    "kind": "footage",
    "group": "transition",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "甩镜",
      "en": "Whip pan"
    },
    "meaning": {
      "zh": "画面横向快速甩出，带几层运动残影，再落回人脸。",
      "en": "The frame whips sideways with a few motion ghosts, then settles back on the face."
    },
    "prompt": {
      "zh": "加一次甩镜。0.28 秒内横向甩过并带回残影，结束时人脸回到原位。",
      "en": "Add one whip pan. Sweep sideways in 0.28s with trailing ghosts and land back on the face."
    },
    "timing": {
      "zh": "甩镜放在 2.40–2.68 秒，正对第三句之前的气口。",
      "en": "The whip sits at 2.40–2.68s, in the gap before line three."
    },
    "specs": [
      {
        "zh": "最大位移约 220px，残影 5 层",
        "en": "Peak travel about 220px, five ghost copies"
      },
      {
        "zh": "接缝处位移为 0",
        "en": "Travel is 0 at the loop seam"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Whip_pan"
  },
  {
    "id": "trans-dissolve",
    "index": 14,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 3,
    "kind": "footage",
    "group": "transition",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "叠化",
      "en": "Cross dissolve"
    },
    "meaning": {
      "zh": "宽景和更紧的景别互相淡入，用来在一条样片上看见叠化，而不是假装有第二条素材。",
      "en": "A wide framing and a tighter framing fade through each other. On one clip this is the honest way to preview a dissolve."
    },
    "prompt": {
      "zh": "用叠化把当前景别过渡到更紧的景别，大约 0.7 秒，两层透明度交叉。",
      "en": "Cross dissolve from the current framing into a tighter one over about 0.7s, with crossing opacity."
    },
    "timing": {
      "zh": "2.20–2.90 秒完成交叉，之后保持紧景别到 4.2 秒再回到宽景。",
      "en": "Cross from 2.20 to 2.90s, hold the tight frame until 4.2s, then return wide."
    },
    "specs": [
      {
        "zh": "紧景别 1.22 倍，对准脸部中心",
        "en": "Tight framing is 1.22x, aimed at the face center"
      },
      {
        "zh": "循环两端都是宽景别",
        "en": "Both ends of the loop are the wide framing"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Dissolve_(filmmaking)"
  },
  {
    "id": "trans-fade",
    "index": 15,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 4,
    "kind": "footage",
    "group": "transition",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "淡入淡出",
      "en": "Fade"
    },
    "meaning": {
      "zh": "画面淡到黑再淡回来，标记一次段落切换。",
      "en": "The picture fades to black and back, marking a section change."
    },
    "prompt": {
      "zh": "做一次淡出到黑再淡入。黑场大约停 0.15 秒，两端都要回到全不透明。",
      "en": "Fade to black and back in. Hold black for about 0.15s, and start and end at full opacity."
    },
    "timing": {
      "zh": "2.15 秒开始淡出，2.55–2.70 秒全黑，3.15 秒回到全亮。",
      "en": "Fade out from 2.15s, hold black 2.55–2.70s, and reach full opacity by 3.15s."
    },
    "specs": [
      {
        "zh": "黑场颜色 #000",
        "en": "Black is #000"
      },
      {
        "zh": "曲线 smoothstep",
        "en": "Curve is smoothstep"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Fade_(filmmaking)"
  },
  {
    "id": "trans-wipe",
    "index": 16,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 5,
    "kind": "footage",
    "group": "transition",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "擦除",
      "en": "Wipe"
    },
    "meaning": {
      "zh": "一条竖边从左往右擦过，擦开后的区域是更紧的景别。",
      "en": "A vertical edge wipes left to right and reveals a tighter framing."
    },
    "prompt": {
      "zh": "用从左到右的擦除。0.55 秒擦完，露出 1.18 倍的景别。",
      "en": "Use a left-to-right wipe. Finish in 0.55s and reveal a 1.18 framing."
    },
    "timing": {
      "zh": "擦除在 2.25–2.80 秒，4.3 秒之后退回。",
      "en": "Wipe during 2.25–2.80s and release after 4.3s."
    },
    "specs": [
      {
        "zh": "边缘带 10px 浅色线，方便看见擦除边界",
        "en": "10px light edge so the wipe boundary stays readable"
      },
      {
        "zh": "循环起点没有擦除",
        "en": "The loop starts with no wipe"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Wipe_(transition)"
  },
  {
    "id": "trans-glitch",
    "index": 17,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 6,
    "kind": "footage",
    "group": "transition",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "故障转场",
      "en": "Glitch"
    },
    "meaning": {
      "zh": "画面被切成横条错位，红蓝通道分开，持续很短，然后恢复。",
      "en": "The frame slices into offset bands with a red and blue split, then snaps back."
    },
    "prompt": {
      "zh": "加一个短故障。横条位移大约 24px，红蓝分离，不超过 0.3 秒。",
      "en": "Add a short glitch. Offset horizontal slices by about 24px, split red and blue, and keep it under 0.3s."
    },
    "timing": {
      "zh": "放在 2.55–2.85 秒，第三句入口。",
      "en": "Place it at 2.55–2.85s, as line three starts."
    },
    "specs": [
      {
        "zh": "8 条横条，位移用正弦，种子固定所以每圈一样",
        "en": "Eight slices, sine offsets, fixed phase so every loop matches"
      },
      {
        "zh": "故障之外是正常画面",
        "en": "Outside the window the frame is clean"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Glitch_art"
  },
  {
    "id": "move-punch",
    "index": 18,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 0,
    "kind": "footage",
    "group": "camera",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "推近放大",
      "en": "Punch-in zoom"
    },
    "meaning": {
      "zh": "说到关键词时镜头推向脸，停一下，再退回全景，人脸中心尽量不动。",
      "en": "On the keyword the frame punches in on the face, holds, then eases back. The face center stays put."
    },
    "prompt": {
      "zh": "做推近放大。以脸为中心放到约 1.6 倍，用弹簧推进，再在下一句前回去。",
      "en": "Punch in on the face to about 1.6x with a spring, then ease back before the next line."
    },
    "timing": {
      "zh": "2.65 秒起推，3.9 秒开始退，4.7 秒回到 1 倍。",
      "en": "Start at 2.65s, ease out from 3.9s, and be back at 1x by 4.7s."
    },
    "specs": [
      {
        "zh": "锚点大约在 x 540、y 640，这是样片的眼睛高度",
        "en": "Anchor near x 540, y 640, the eye line of this clip"
      },
      {
        "zh": "弹簧 spring(w=14, d=6)",
        "en": "Spring spring(w=14, d=6)"
      }
    ],
    "source": null
  },
  {
    "id": "move-ramp",
    "index": 19,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 1,
    "kind": "footage",
    "group": "camera",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": "ramp",
    "name": {
      "zh": "变速",
      "en": "Speed ramp"
    },
    "meaning": {
      "zh": "开头和结尾放慢，中段加快，5 秒时又回到样片开头，方便循环。",
      "en": "Slow at both ends, fast through the middle, and back on the first frame at 5s so it loops."
    },
    "prompt": {
      "zh": "做变速。用先慢后快再慢的曲线重映射这 5 秒，画廊里和其他卡片共用一个画面时钟，打开详情才能看到真正的快慢。",
      "en": "Speed-ramp the 5s clip with a slow-fast-slow curve. The gallery shares one clock, so open the item to see the real remap."
    },
    "timing": {
      "zh": "源时间是 easeInOut 二次曲线。速度在中点大约 2 倍，两端接近 0。",
      "en": "Source time follows an easeInOut quad. Speed is about 2x at the midpoint and near 0 at both ends."
    },
    "specs": [
      {
        "zh": "详情和导出会按曲线跳转样片时间",
        "en": "Detail view and export seek the clip along the curve"
      },
      {
        "zh": "画廊卡片显示速度读数和拖影，避免 24 个画面各解一次视频",
        "en": "Gallery cards show the speed readout and a streak, so one decoder serves every card"
      }
    ],
    "source": null
  },
  {
    "id": "sticker-arrow",
    "index": 20,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 0,
    "kind": "overlay",
    "group": "sticker",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "箭头指示",
      "en": "Arrow pointer"
    },
    "meaning": {
      "zh": "一支粗箭头从安全区下方向上指到胸口，旁边贴着短标签，箭头停在下巴下面。",
      "en": "A thick arrow points up from the lower safe zone toward the chest, with a short label. The tip stops below the chin."
    },
    "prompt": {
      "zh": "加一个箭头贴纸。箭头不要伸进脸部，标签用样片里的短句，轻轻上下浮动。",
      "en": "Add an arrow sticker. Keep the tip off the face, use the short label from the sample script, and let it bob slightly."
    },
    "timing": {
      "zh": "0.3 秒弹入，全程浮动，4.7 秒淡出。",
      "en": "Pop in at 0.3s, bob for the rest, and fade out by 4.7s."
    },
    "specs": [
      {
        "zh": "浮动幅度 10px，周期约 0.8 秒",
        "en": "Bob is 10px over about 0.8s"
      },
      {
        "zh": "箭头尖端不高于 y 1188",
        "en": "The tip stays at or below y 1188"
      }
    ],
    "source": null
  },
  {
    "id": "list-points",
    "index": 21,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 0,
    "kind": "overlay",
    "group": "points",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "要点列表",
      "en": "Key-point list"
    },
    "meaning": {
      "zh": "三条要点贴在胸口安全区，按说话顺序逐条弹入。",
      "en": "Three key points sit in the lower safe zone and pop in as the speech moves forward."
    },
    "prompt": {
      "zh": "加一张要点列表。三条短句，依次弹入，序号用钴蓝圆点。",
      "en": "Add a key-point list. Three short lines, popping in order, with cobalt index dots."
    },
    "timing": {
      "zh": "三条分别在 0.35、1.50、2.75 秒出现，4.65 秒一起淡出。",
      "en": "Rows land at 0.35, 1.50 and 2.75s, then fade together by 4.65s."
    },
    "specs": [
      {
        "zh": "每条高约 70px，间距 8px，总高度留在安全区内",
        "en": "Each row is about 70px with an 8px gap, and the stack stays in the safe zone"
      },
      {
        "zh": "文案来自样片脚本的 points",
        "en": "Copy comes from the sample script points"
      }
    ],
    "source": null
  },
  {
    "id": "frame-split",
    "index": 22,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 0,
    "kind": "footage",
    "group": "layout",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "上下分屏",
      "en": "Split screen"
    },
    "meaning": {
      "zh": "上半留人脸，下半在安全区里放当前这句，平台按钮那一截不放字。",
      "en": "The face stays in the top half. The current line sits in the lower safe zone. The platform strip gets no type."
    },
    "prompt": {
      "zh": "做竖屏上下分屏。人保持在上半，字幕卡片放在 y 1216 以下、1480 以上。",
      "en": "Split the vertical frame. Keep the person on top and put the caption card between y 1216 and 1480."
    },
    "timing": {
      "zh": "卡片跟随四句台词出现，气口时卡片收起。",
      "en": "The card follows the four lines and collapses during the gaps."
    },
    "specs": [
      {
        "zh": "人物区域用 1.12 倍推向眼睛",
        "en": "The person pane is a 1.12 punch toward the eyes"
      },
      {
        "zh": "y 1480 以下只压暗，不放信息",
        "en": "Below y 1480, dim the picture and add no information"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Split_screen_(video_production)"
  },
  {
    "id": "beat-bars",
    "index": 23,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 0,
    "kind": "overlay",
    "group": "beat",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "声浪条",
      "en": "Sound bars"
    },
    "meaning": {
      "zh": "一排声浪跟着设计好的语句能量起伏。样片没有声音，所以这是对齐台词的能量包络，不是从音频里测出来的。",
      "en": "A row of bars follows a designed speech envelope. The clip is silent, so this is timed to the lines, not measured from audio."
    },
    "prompt": {
      "zh": "加声浪条。有台词时抬高，气口时落下。不要假装分析了这条无声样片。",
      "en": "Add sound bars. Rise on the spoken lines and fall in the gaps. Do not pretend this silent clip was analyzed."
    },
    "timing": {
      "zh": "能量包络覆盖四句台词，句内用正弦做出起伏，句间接近静音。",
      "en": "The envelope covers the four lines, with a sine inside each line and near-silence in the gaps."
    },
    "specs": [
      {
        "zh": "12 根条，相位错开，颜色黄到钴蓝",
        "en": "12 bars, offset phase, yellow to cobalt"
      },
      {
        "zh": "整体放在字幕安全带里",
        "en": "The group sits in the caption band"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Music_visualization"
  },
  {
    "id": "cta-follow",
    "index": 24,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 0,
    "kind": "overlay",
    "group": "cta",
    "origId": null,
    "origNum": null,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "关注引导",
      "en": "Follow CTA"
    },
    "meaning": {
      "zh": "最后一句弹出关注贴纸，循环回到开头时贴纸已经消失。",
      "en": "A follow sticker pops on the last line and is gone again when the loop restarts."
    },
    "prompt": {
      "zh": "在结尾加关注引导。用样片的行动句，黄底贴纸，放在安全区底部，不要挡脸。",
      "en": "End with a follow CTA. Use the sample call to action on a yellow sticker in the lower safe zone, off the face."
    },
    "timing": {
      "zh": "3.95 秒弹入，4.85 秒开始淡出，5 秒时完全消失。",
      "en": "Pop in at 3.95s, start fading at 4.85s, and be gone at 5s."
    },
    "specs": [
      {
        "zh": "入场弹簧 spring(w=15, d=6)",
        "en": "Entrance spring spring(w=15, d=6)"
      },
      {
        "zh": "左侧一个钴蓝圆点代替播放头，效果里不用红色",
        "en": "A cobalt dot stands in for the playhead. Effects do not use red"
      }
    ],
    "source": "https://en.wikipedia.org/wiki/Call_to_action_(marketing)"
  },
  {
    "id": "data-venn-diagram",
    "index": 25,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 0,
    "kind": "overlay",
    "group": "data",
    "origId": "venn-diagram",
    "origNum": 217,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "维恩图",
      "en": "Venn diagram"
    },
    "meaning": {
      "zh": "用重叠的圆表示共同点",
      "en": "Overlapping circles that show what is shared"
    },
    "prompt": {
      "zh": "用维恩图比较口播和图文：两个圆，重叠处是钩子。",
      "en": "Compare a talking-head and a post in a Venn diagram. The overlap is the hook."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/217.txt"
  },
  {
    "id": "data-2x2-matrix",
    "index": 26,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 1,
    "kind": "overlay",
    "group": "data",
    "origId": "2x2-matrix",
    "origNum": 218,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "四象限矩阵（2×2）",
      "en": "2x2 matrix"
    },
    "meaning": {
      "zh": "用纵横两条轴分成四块",
      "en": "Two axes that split items into four quadrants"
    },
    "prompt": {
      "zh": "把选题放进四象限，右上角是又好拍又留人的。",
      "en": "Plot topic ideas on a 2x2. Highlight the top-right: easy to shoot, and hard to skip."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/218.txt"
  },
  {
    "id": "data-logic-tree",
    "index": 27,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 2,
    "kind": "overlay",
    "group": "data",
    "origId": "logic-tree",
    "origNum": 219,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "逻辑树",
      "en": "Logic tree (issue tree)"
    },
    "meaning": {
      "zh": "把一个问题按分支拆解",
      "en": "One question broken down into branches"
    },
    "prompt": {
      "zh": "用逻辑树从左往右拆「为什么看不完」，一层分出两层。",
      "en": "Break down why people leave, as a logic tree growing from left to right."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/219.txt"
  },
  {
    "id": "data-pyramid-diagram",
    "index": 28,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 3,
    "kind": "overlay",
    "group": "data",
    "origId": "pyramid-diagram",
    "origNum": 220,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "金字塔图",
      "en": "Pyramid diagram"
    },
    "meaning": {
      "zh": "由下往上叠起的层级",
      "en": "Layers stacked from the base to the top"
    },
    "prompt": {
      "zh": "用金字塔从下往上叠四层：停留、看完、互动、关注。",
      "en": "Stack four layers from the bottom: stay, finish, reply, follow."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/220.txt"
  },
  {
    "id": "data-mind-map",
    "index": 29,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 4,
    "kind": "overlay",
    "group": "data",
    "origId": "mind-map",
    "origNum": 221,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "思维导图",
      "en": "Mind map"
    },
    "meaning": {
      "zh": "从中心向四周发散联想",
      "en": "Ideas branching out from a central topic"
    },
    "prompt": {
      "zh": "中心写「钩子」，两边伸出分支。",
      "en": "Put Hook in the center and branch ideas to both sides."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/221.txt"
  },
  {
    "id": "data-flowchart",
    "index": 30,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 5,
    "kind": "overlay",
    "group": "data",
    "origId": "flowchart",
    "origNum": 222,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "流程图",
      "en": "Flowchart"
    },
    "meaning": {
      "zh": "用菱形分支一步步走完流程",
      "en": "Steps you follow, with diamond-shaped decisions"
    },
    "prompt": {
      "zh": "画剪辑流程：菱形问还拖吗，否就绕回去再剪一刀。",
      "en": "Flow the edit. A diamond asks if it still drags, and No loops back for another cut."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/222.txt"
  },
  {
    "id": "data-cycle-diagram",
    "index": 31,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 6,
    "kind": "overlay",
    "group": "data",
    "origId": "cycle-diagram",
    "origNum": 223,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "循环图",
      "en": "Cycle diagram"
    },
    "meaning": {
      "zh": "箭头连成一圈，循环往复",
      "en": "Arrows in a ring that keeps going round"
    },
    "prompt": {
      "zh": "四步转一圈：写、拍、剪、发。",
      "en": "A four-step cycle: write, shoot, cut, post."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/223.txt"
  },
  {
    "id": "data-fishbone-diagram",
    "index": 32,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 7,
    "kind": "overlay",
    "group": "data",
    "origId": "fishbone-diagram",
    "origNum": 224,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "鱼骨图",
      "en": "Fishbone diagram"
    },
    "meaning": {
      "zh": "以鱼骨的形状列出原因",
      "en": "Causes laid out like the bones of a fish"
    },
    "prompt": {
      "zh": "鱼骨图，鱼头写「掉粉」，骨上是原因。",
      "en": "A fishbone with Drop at the head and causes along the bones."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/224.txt"
  },
  {
    "id": "data-scatter-plot",
    "index": 33,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 8,
    "kind": "overlay",
    "group": "data",
    "origId": "scatter-plot",
    "origNum": 225,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "散点图",
      "en": "Scatter plot"
    },
    "meaning": {
      "zh": "用点的分布看两个数字的关系",
      "en": "Dots that show how two numbers relate"
    },
    "prompt": {
      "zh": "横轴是时长，纵轴是完播，点出一条往上的趋势。",
      "en": "Duration across, completion up, with a rising trend line."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/225.txt"
  },
  {
    "id": "data-bubble-chart",
    "index": 34,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 9,
    "kind": "overlay",
    "group": "data",
    "origId": "bubble-chart",
    "origNum": 226,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "气泡图",
      "en": "Bubble chart"
    },
    "meaning": {
      "zh": "用圆的大小表示第三个数字",
      "en": "Circle size shows a third number"
    },
    "prompt": {
      "zh": "五个选题：横轴难度，纵轴留人，泡泡大小是播放。",
      "en": "Five topics. Difficulty across, retention up, bubble size for views."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/226.txt"
  },
  {
    "id": "data-heatmap",
    "index": 35,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 10,
    "kind": "overlay",
    "group": "data",
    "origId": "heatmap",
    "origNum": 227,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "热力图",
      "en": "Heatmap"
    },
    "meaning": {
      "zh": "用颜色深浅填充表格的格子",
      "en": "Table cells shaded by their value"
    },
    "prompt": {
      "zh": "七天、十二个时段的完播热力，深色是留得住的时候。",
      "en": "Completion by weekday and hour. Darker cells are when people stay."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/227.txt"
  },
  {
    "id": "data-radar-chart",
    "index": 36,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 11,
    "kind": "overlay",
    "group": "data",
    "origId": "radar-chart",
    "origNum": 228,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "雷达图",
      "en": "Radar chart"
    },
    "meaning": {
      "zh": "用蛛网的形状比较多个项目",
      "en": "A spider web that compares several items"
    },
    "prompt": {
      "zh": "六项对比：钩子、节奏、字幕、声音、封面、结尾。自己的一块用蓝色。",
      "en": "Six spokes: hook, pace, captions, sound, cover, ending. Ours is the blue shape."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/228.txt"
  },
  {
    "id": "data-gauge-chart",
    "index": 37,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 12,
    "kind": "overlay",
    "group": "data",
    "origId": "gauge-chart",
    "origNum": 229,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "仪表图",
      "en": "Gauge chart"
    },
    "meaning": {
      "zh": "用半圆表盘和指针显示达成率",
      "en": "A half-circle dial and needle that show progress"
    },
    "prompt": {
      "zh": "本周完播目标，指针摆过去，停在 72%。",
      "en": "This week's completion target. The needle swings past and settles at 72%."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/229.txt"
  },
  {
    "id": "data-combo-chart",
    "index": 38,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 13,
    "kind": "overlay",
    "group": "data",
    "origId": "combo-chart",
    "origNum": 230,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "组合图（柱形图＋折线图）",
      "en": "Combo chart (bar + line)"
    },
    "meaning": {
      "zh": "柱形和折线叠在一张图里（左右两个刻度）",
      "en": "Bars and a line on one chart, with two scales"
    },
    "prompt": {
      "zh": "柱是播放，线是完播率，两套刻度。",
      "en": "Bars for views, a line for completion rate, each with its own scale."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/230.txt"
  },
  {
    "id": "data-pictogram-chart",
    "index": 39,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 14,
    "kind": "overlay",
    "group": "data",
    "origId": "pictogram-chart",
    "origNum": 231,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "象形图（图标阵列）",
      "en": "Pictogram chart (icon array)"
    },
    "meaning": {
      "zh": "用人或物的图标数量表示比例",
      "en": "A count of people or icons that shows a share"
    },
    "prompt": {
      "zh": "十个人里三个人看完，这三个人变成蓝色。",
      "en": "Ten people, three finish. Those three turn blue."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/231.txt"
  },
  {
    "id": "data-100-stacked-bar-chart",
    "index": 40,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 15,
    "kind": "overlay",
    "group": "data",
    "origId": "100-stacked-bar-chart",
    "origNum": 232,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "百分比堆积条形图",
      "en": "100% stacked bar chart"
    },
    "meaning": {
      "zh": "把条按比例分段，比较构成",
      "en": "Bars split by percentage to compare the breakdown"
    },
    "prompt": {
      "zh": "四个年龄段的完播构成，每条都铺满 100%。",
      "en": "Completion mix for four age groups. Each bar totals 100%."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/232.txt"
  },
  {
    "id": "data-gantt-chart",
    "index": 41,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 16,
    "kind": "overlay",
    "group": "data",
    "origId": "gantt-chart",
    "origNum": 233,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "甘特图",
      "en": "Gantt chart"
    },
    "meaning": {
      "zh": "在日期刻度上用横条排出工作期间",
      "en": "Bars on a date scale that show when each task runs"
    },
    "prompt": {
      "zh": "八周做一条系列，五条任务横着排开。",
      "en": "An eight-week series. Five tasks grow as bars."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/233.txt"
  },
  {
    "id": "data-timeline",
    "index": 42,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 17,
    "kind": "overlay",
    "group": "data",
    "origId": "timeline",
    "origNum": 234,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "时间轴",
      "en": "Timeline"
    },
    "meaning": {
      "zh": "在一条线上按时间顺序排列事件",
      "en": "Events in order along one line"
    },
    "prompt": {
      "zh": "一条口播的五拍：开场、钩子、干货、放大、关注。",
      "en": "Five beats on one line: open, hook, tip, pop, follow."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/234.txt"
  },
  {
    "id": "data-funnel-chart",
    "index": 43,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 18,
    "kind": "overlay",
    "group": "data",
    "origId": "funnel-chart",
    "origNum": 235,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "漏斗图",
      "en": "Funnel chart"
    },
    "meaning": {
      "zh": "人数逐级减少的漏斗",
      "en": "Numbers narrowing stage by stage"
    },
    "prompt": {
      "zh": "从看到到关注，四层一条比一条短。",
      "en": "From a view to a follow. Four stages, each shorter than the one above."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/235.txt"
  },
  {
    "id": "data-customer-journey-map",
    "index": 44,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 19,
    "kind": "overlay",
    "group": "data",
    "origId": "customer-journey-map",
    "origNum": 236,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "客户旅程地图",
      "en": "Customer journey map"
    },
    "meaning": {
      "zh": "并列各阶段的行为和心情起伏",
      "en": "Actions and feelings at each stage"
    },
    "prompt": {
      "zh": "观众从划到关注的五步，下面一条心情线。",
      "en": "Five steps from the swipe to the follow, with a feeling line underneath."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/236.txt"
  },
  {
    "id": "data-treemap",
    "index": 45,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 20,
    "kind": "overlay",
    "group": "data",
    "origId": "treemap",
    "origNum": 237,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "矩形树图",
      "en": "Treemap"
    },
    "meaning": {
      "zh": "用方块大小表示整体的构成",
      "en": "Rectangle sizes show the parts of a whole"
    },
    "prompt": {
      "zh": "播放按选题切块，最大的一块颜色最深。",
      "en": "Views split by topic. The biggest rectangle is the darkest."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/237.txt"
  },
  {
    "id": "data-swimlane-diagram",
    "index": 46,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 21,
    "kind": "overlay",
    "group": "data",
    "origId": "swimlane-diagram",
    "origNum": 238,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "泳道图",
      "en": "Swimlane diagram"
    },
    "meaning": {
      "zh": "按负责人分泳道排列步骤",
      "en": "Lanes for each person or team split the steps"
    },
    "prompt": {
      "zh": "观众、口播、剪辑三条泳道，从提问到成片。",
      "en": "Lanes for the viewer, the host, and the edit, from the question to the cut."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/238.txt"
  },
  {
    "id": "data-chevron-process",
    "index": 47,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 22,
    "kind": "overlay",
    "group": "data",
    "origId": "chevron-process",
    "origNum": 239,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "V 形流程图",
      "en": "Chevron process"
    },
    "meaning": {
      "zh": "横向排列箭头形状的步骤",
      "en": "Arrow-shaped steps in a row"
    },
    "prompt": {
      "zh": "五天训练，五个箭头从左排到右。",
      "en": "A five-day drill, five chevrons from left to right."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/239.txt"
  },
  {
    "id": "data-concentric-circle-diagram",
    "index": 48,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 23,
    "kind": "overlay",
    "group": "data",
    "origId": "concentric-circle-diagram",
    "origNum": 240,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "同心圆图",
      "en": "Concentric circle diagram"
    },
    "meaning": {
      "zh": "用嵌套的圆逐层缩小市场范围",
      "en": "Nested circles that narrow down a market"
    },
    "prompt": {
      "zh": "从外到里三层：所有观众、目标观众、会关注的人。",
      "en": "Three rings, outside in: all viewers, the target viewers, the ones who follow."
    },
    "timing": {
      "zh": "图在循环前半段组起来，大约 4.4 秒后淡出，5 秒回到空。",
      "en": "The figure assembles in the first half of the loop, fades after about 4.4s, and is empty again at 5s."
    },
    "specs": [
      {
        "zh": "画在下巴以下的卡片里，大约 x 120–880、y 1168–1448，不挡脸。",
        "en": "Drawn on a card below the chin, about x 120-880 and y 1168-1448, off the face."
      },
      {
        "zh": "动作沿用 motion-prompt 的 diagram 原图，4.7 秒拉到 5 秒，配色改成钴蓝和米色。",
        "en": "Motion follows the motion-prompt diagram original. The 4.7s cycle is stretched to 5s, in cobalt and cream."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/240.txt"
  },
  {
    "id": "motion-pop-in",
    "index": 49,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 1,
    "kind": "overlay",
    "group": "sticker",
    "origId": "pop-in",
    "origNum": 1,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "弹跳入场",
      "en": "Pop-in"
    },
    "meaning": {
      "zh": "入场方式通用，贴纸/角标都能用。",
      "en": "A sticker springs in, then a badge pops."
    },
    "prompt": {
      "zh": "贴纸「AI自动剪」+ 角标「NEW」",
      "en": "Pop in an AI CUT sticker with a NEW badge, on the chest and off the face."
    },
    "timing": {
      "zh": "说到「AI 自动帮你剪」时贴纸从 0 弹到 1（约 0.4s，弹簧 1−e^(−6.5t)·cos(15t)，最大约 1.26 倍，同时从 −20° 回正）；0.35s 后角标再弹一次；停留到句末，退场 0.26s（先微胀再缩到 0）。",
      "en": "Spring in over about 0.4s, badge 0.35s later, then shrink out."
    },
    "specs": [
      {
        "zh": "原卡是 539×208 横版，图标 116px 居中。竖屏改成直径约 200–240px 的圆角方贴纸，放胸口区：左下 x 72–320、y 1040–1300，或右下 x 640–880、y 1040–1300（右边界 ≤900，避开右侧 180px 平台按钮）。角标在贴纸右上角外凸约 40px。不要放 y 300–900 的脸部；顶部 y 288–330 空间太窄也不放。地面投影可以省略。",
        "en": "Rounded sticker about 220px, badge on the top-right."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/001.txt"
  },
  {
    "id": "motion-stagger",
    "index": 50,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 1,
    "kind": "overlay",
    "group": "points",
    "origId": "stagger",
    "origNum": 2,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "逐个弹起",
      "en": "Staggered Rise"
    },
    "meaning": {
      "zh": "错时入场是列表/要点最常用的节奏手法。",
      "en": "Three list rows rise one after another."
    },
    "prompt": {
      "zh": "三步搞定：① 上传口播 ② AI 自动剪 ③ 一键出片",
      "en": "Raise three steps: Upload, AI cut, Export."
    },
    "timing": {
      "zh": "说到「三步」时第 1 个元素起，之后每隔 0.12s 起下一个；每个 0.5s 内长到位（backOut s=2.6，略过冲后停稳）；顶部小圆点比所属元素晚 0.34s 弹出。退场按 0.045s 间隔依次缩回（0.26s）。",
      "en": "Each row starts 0.12s after the previous one and settles in 0.5s."
    },
    "specs": [
      {
        "zh": "原卡是 7 根横向排开的柱状图，竖屏横宽不够且易越出右侧。改为 3–4 条竖排要点条，每条约 780×110px（x 96–876），从 y 1060 开始向下排，条间距 24px，底边 ≤1460。每条从左侧滑入或从 0.8 倍缩放弹起，文字 40–48px。柱状数据版可保留，但只放 3–5 根，整体宽度 ≤828px。",
        "en": "Three bars, 780px wide, from y 1060 downward."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/002.txt"
  },
  {
    "id": "motion-burst",
    "index": 51,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 3,
    "kind": "overlay",
    "group": "keyword",
    "origId": "burst",
    "origNum": 3,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "放射爆发",
      "en": "Burst"
    },
    "meaning": {
      "zh": "强调触发瞬间，适合兴奋口播的情绪点。",
      "en": "A keyword bursts with a ring and sparks."
    },
    "prompt": {
      "zh": "❤️ 太香了！",
      "en": "Burst the words So good! with a yellow ring and short rays."
    },
    "timing": {
      "zh": "关键词出口前 0.2s 先做预备（主体缩到 0.7）；说到关键词的瞬间触发：主体弹簧回到 1，黄色圆环 0.6s 内半径扩大并变细，10 根放射短线和 10 个圆点向外飞出，0.7s 内全部消失。",
      "en": "Anticipation for 0.2s, then the burst clears within 0.7s."
    },
    "specs": [
      {
        "zh": "原卡中心是爱心。竖屏把爆发中心放在关键词花字或爱心贴纸的中心，建议胸口下方 y 1050–1300、x 300–680（居中偏左，避免右侧按钮）。爆发半径最大约 220px，要保证不越出 x 72/900 和 y 1480。主体换成关键词「太香了！」（字号 80–110px）或爱心图标。",
        "en": "Center near (486, 1200). Rays stay inside x 72-900 and above y 1480."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/003.txt"
  },
  {
    "id": "motion-line-draw",
    "index": 52,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 24,
    "kind": "overlay",
    "group": "data",
    "origId": "line-draw",
    "origNum": 4,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "线条描绘",
      "en": "Line Draw"
    },
    "meaning": {
      "zh": "Trim Path 式描线，数据上涨和手绘圈都能表达。",
      "en": "A rising line draws on, then a circle marks the peak."
    },
    "prompt": {
      "zh": "播放量一路上涨 ↗  圈出：爆款点",
      "en": "Draw a rising line and circle the hit."
    },
    "timing": {
      "zh": "说到「一路上涨」时坐标轴先画（0.6s），折线紧接着从左往右画（约 1.2–1.5s，cubic ease-in-out），笔尖带一个黄色圆点；线画完箭头弹出（backOut）；之后在高点画一个手绘圈（0.6s）。退场时从起点一端反向擦除。",
      "en": "Axes first, then the line, then the arrow and the circle. Erase from the start."
    },
    "specs": [
      {
        "zh": "原卡是横向折线图。竖屏放在胸口下方：图表区 x 96–860、y 1040–1440（约 760×400px），线宽按比例加粗到 14–16px。若要叠加在人物上做手绘下划线/圈关键词，放在字幕关键词下方 y 1180–1300。人脸区域（y 300–900）不画。",
        "en": "Chart box about x 96-860, y 1040-1440. Off the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/004.txt"
  },
  {
    "id": "motion-mask-reveal",
    "index": 53,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 2,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "mask-reveal",
    "origNum": 5,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "分割线揭示",
      "en": "Split-line Mask Reveal"
    },
    "meaning": {
      "zh": "干净的标题入场，适合开场点题。",
      "en": "A title and a subtitle reveal from a split line."
    },
    "prompt": {
      "zh": "主标题「AI 自动剪口播」 / 副标题「3 秒出一条爆款」",
      "en": "Reveal the title and subtitle from a center line."
    },
    "timing": {
      "zh": "开场 0–0.5s 或说到主题词时：分割线从中心向两侧展开（0.4s）；主标题从线下方往上顶出、副标题从线上方往下露出（各约 0.65s，quintic ease-out，错开 0.2s）；透明度始终不变，只靠遮罩。退场主标题向上、副标题向下滑出遮罩（0.3s）。",
      "en": "The line opens, then the two lines slide out from behind it."
    },
    "specs": [
      {
        "zh": "原卡横版两段文字以中间横线为界。竖屏保持上下结构：整体放胸口区 x 96–876、y 1040–1400。主标题 96–120px 粗体，副标题 44–56px；分割线宽约 600–760px、高 8px。标题若想放顶部，只能在 y 288–330，空间不够，不建议。",
        "en": "Title block on the chest, not in the top strip."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/005.txt"
  },
  {
    "id": "motion-typewriter",
    "index": 54,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 5,
    "kind": "overlay",
    "group": "caption",
    "origId": "typewriter",
    "origNum": 6,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "打字机字幕",
      "en": "Typewriter"
    },
    "meaning": {
      "zh": "打字机逐字效果本身可做字幕；只剔除发送按钮这类交互 UI。",
      "en": "Characters type onto a caption bar, with a cursor."
    },
    "prompt": {
      "zh": "「把这段口播剪成爆款」",
      "en": "Type the line onto a caption bar. No send button."
    },
    "timing": {
      "zh": "模拟输入提示词时：每个字间隔约 0.1–0.24s（9 个字约 1.5–2s 打完），新字从 1.35 倍缩回 1；光标打字时常亮，停顿时 0.94s 周期闪烁；打完停留 0.5s，文字向上 70px 淡出。",
      "en": "About 0.1-0.22s per character. Cursor blinks every 0.94s while waiting, then the bar lifts away."
    },
    "specs": [
      {
        "zh": "原卡是网页输入框 + 右侧发送按钮（按钮还会被按下）。竖屏去掉输入框和发送按钮这两个网页 UI，只保留逐字出现 + 光标，做成字幕条：x 96–876、y 1160–1320，字号 56–72px，深色半透明底条或描边保证在米色毛衣上可读。若要保留“输入提示词”的感觉，可保留圆角输入框外形但去掉按钮。",
        "en": "Bar at x 96-876, y 1160-1320. No web form and no send button."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/006.txt"
  },
  {
    "id": "motion-count-up",
    "index": 55,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 25,
    "kind": "overlay",
    "group": "data",
    "origId": "count-up",
    "origNum": 7,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "数字滚动",
      "en": "Count-up"
    },
    "meaning": {
      "zh": "数据强调的经典手法。",
      "en": "A number counts up and lands with a small bounce."
    },
    "prompt": {
      "zh": "↑ 2,480 条口播 已自动剪完",
      "en": "Count up to 2,480 talks cut."
    },
    "timing": {
      "zh": "说到数字时开始：0→目标值，约 1.5–2.5s，先快后慢（1−(1−p)^4）；到位瞬间颜色由白变黄并轻微弹一下（1+0.07·e^(−7t)·cos(15t)）；左侧上升箭头从 0.35s 弹入，滚动期间上下抖动；底部进度条同步填充。",
      "en": "Fast then slow, about 2.3s. The number shifts color and bounces when it lands."
    },
    "specs": [
      {
        "zh": "竖屏放胸口下方居中：数字字号 140–200px，区域 x 120–860、y 1040–1300；箭头圆标直径约 90px 放数字左侧；进度条约 560×16px 放数字下方 y 1320–1360。数字用等宽数字、右对齐，防止位数变化时左右跳动。",
        "en": "Tabular digits, right aligned, with an arrow and a bar below the chin."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/007.txt"
  },
  {
    "id": "motion-kinetic-typography",
    "index": 56,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 4,
    "kind": "overlay",
    "group": "keyword",
    "origId": "kinetic-typography",
    "origNum": 8,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "动态文字",
      "en": "Kinetic Typography"
    },
    "meaning": {
      "zh": "按词义做动作，适合兴奋口播的关键词。",
      "en": "One keyword at a time: stretch, bounce, spin, slam."
    },
    "prompt": {
      "zh": "「拉满」「弹起来」「转一圈」「咚！」",
      "en": "Play four keyword moves: stretch, bounce, spin, slam."
    },
    "timing": {
      "zh": "每个词跟着口播重音出现，每个约 1.0–1.2s：拉伸词横向 0.3→1 弹簧；弹跳词逐字错开 0.1s 跳起 78px 并在落地压扁 16%；旋转词逐字错开 0.12s 从 −360° 转正；砸落词从 3.4 倍在 0.18s 内砸到 1 倍，随后左右抖 10px、竖向压扁 20%，放射 8 根线。每个词退场 0.2s 上移淡出。",
      "en": "Each word lasts about 1.15s and leaves upward."
    },
    "specs": [
      {
        "zh": "原卡四个日文词轮播。竖屏一次只显示一个关键词，放胸口区居中 x 120–860、y 1080–1320，字号 110–160px 粗体。砸落词的放射线半径控制在 260px 内，不越出 x 72/900。兴奋语气下优先用“砸落”和“弹跳”。",
        "en": "One word at a time on the chest. Rays stay inside the safe zone."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/008.txt"
  },
  {
    "id": "motion-easing",
    "index": 57,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 5,
    "kind": "overlay",
    "group": "keyword",
    "origId": "easing",
    "origNum": 9,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "关键词飞入",
      "en": "Keyword Fly-in (Ease-in-out)"
    },
    "meaning": {
      "zh": "按项目经理意见改为单一的关键词飞入效果，直接复用原缓动曲线和速度拉伸/残影表现。",
      "en": "A keyword flies in on a steep ease-in-out, with speed lines."
    },
    "prompt": {
      "zh": "「3 秒出片！」从画面左侧飞入",
      "en": "Fly in the words 3 seconds! on cubic-bezier(.86, 0, .14, 1)."
    },
    "timing": {
      "zh": "说到关键词「3 秒」的同时开始飞入：0.6s 内从左侧画面外飞到停留位，cubic-bezier(.86, 0, .14, 1)（慢起—中间很快—慢停到位，无过冲）；停留约 1.2s；句末 0.3s 用同一条曲线反向飞出左侧，或原地 0.25s 淡出。",
      "en": "Fly 0.6s, hold 1.2s, then fly back out in 0.3s."
    },
    "specs": [
      {
        "zh": "去掉原卡的双轨道教学对比（「一定」「緩急」标签和匀速方块都不要），只保留下轨那条缓动曲线，用来做关键词花字的飞入。缓动曲线：cubic-bezier(.86, 0, .14, 1)，原代码为 EZ = bez(.86, 0, .14, 1)。时长：飞入 0.6s（原卡单程 1.55s，竖屏口播节奏更快，可在 0.5–0.8s 内调）。位移量：从画面左侧外 x = −文字宽度 飞到停留位，停留位中心约 (486, 1200)，位于胸口区；横向位移约 700–900px。速度表现（沿用原卡下轨）：按当前速度比例做横向拉伸，最多 1.5 倍、竖向压到 0.8 倍（原式 sx = 1 + 0.5·vn，sy = 1 − 0.2·vn，vn = 速度/3.6 截到 0–1）；身后 3 条速度线（最长约 150px，黄/珊瑚/黄）和 4 个残影，每个残影滞后 0.035s，透明度约 0.06–0.22。字号 110–150px 粗体，加描边保证在米色毛衣上可读；飞入过程中文字右边缘不超过 x 900，底部不超过 y 1480，不进入 y 300–900 的脸部。",
        "en": "Travel about 760px. Stretch with speed, three speed lines, four ghosts. Stay off the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/009.txt"
  },
  {
    "id": "motion-overshoot",
    "index": 58,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 26,
    "kind": "overlay",
    "group": "data",
    "origId": "overshoot",
    "origNum": 10,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "过冲回弹",
      "en": "Overshoot"
    },
    "meaning": {
      "zh": "仪表本身是图形；过冲曲线也可复用到其他入场。",
      "en": "A gauge needle shoots past the mark, then settles."
    },
    "prompt": {
      "zh": "完成度 100%！指针冲过头再弹回",
      "en": "Overshoot a 100% gauge, then settle."
    },
    "timing": {
      "zh": "说到「100%」或「拉满」时指针从 0 出发，约 0.3s 后冲过目标约 25%，再振荡回到目标；超出部分弧线涂成珊瑚色，目标位置有黄色刻度。退场时指针回 0 并略微越过 0。",
      "en": "The needle passes the target by about a quarter, then oscillates home."
    },
    "specs": [
      {
        "zh": "原卡是半圆仪表（半径 128）。竖屏放胸口下方：仪表直径约 520px，圆心在 (486, 1400)，弧顶约 y 1140，底边 ≤1460，整体 x 220–760。也可用在标题/贴纸入场的位移或缩放上（冲过头再回弹），此时不需要仪表图形。",
        "en": "Gauge centered near (486, 1400), below the chin."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/010.txt"
  },
  {
    "id": "motion-squash-and-stretch",
    "index": 59,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 2,
    "kind": "overlay",
    "group": "sticker",
    "origId": "squash-and-stretch",
    "origNum": 11,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "挤压拉伸",
      "en": "Squash & Stretch"
    },
    "meaning": {
      "zh": "动画十二原则之一，适合贴纸增添活力。",
      "en": "A ball squashes on the landing and stretches in the air."
    },
    "prompt": {
      "zh": "弹跳小球贴纸 +「节奏感拉满！」",
      "en": "Bounce a sticker with squash and stretch."
    },
    "timing": {
      "zh": "每 1.175s 弹一次；接地的前后 10% 时间竖向在 0.52（着地）到 1.28（离地）之间变化，空中按速度拉伸；横向始终 = 1/竖向（体积不变），以底部为锚点；每次落地左右飞出两道黄色短线。",
      "en": "A bounce every 1.175s. Width is the inverse of height."
    },
    "specs": [
      {
        "zh": "原卡是一个带眼睛的圆形角色在底部弹跳并左右漂移 ±150px。竖屏做成弹跳贴纸（直径约 140px），落在胸口下方的“地面”上：地面线 y≈1400，贴纸区 x 200–780，左右漂移缩小到 ±100px。不要让贴纸跳到脸部（y 300–900）。",
        "en": "Ground line near y 1400. Drift about 100px. Off the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/011.txt"
  },
  {
    "id": "motion-shape-morph",
    "index": 60,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 3,
    "kind": "overlay",
    "group": "sticker",
    "origId": "shape-morph",
    "origNum": 12,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "形状变形",
      "en": "Shape Morph"
    },
    "meaning": {
      "zh": "纯矢量变形，无外部素材。",
      "en": "A play icon morphs into a star, then a heart."
    },
    "prompt": {
      "zh": "▶ 播放 → ★ 爆款 → ♥ 点赞",
      "en": "Morph a play icon into a star, then a heart."
    },
    "timing": {
      "zh": "每个形状停留约 0.55s，在每段最后 0.58s 变形到下一个（backOut s=1.6 略过冲），颜色同步渐变，变形中整体膨胀最多 7%。口播里可对齐「从普通视频，变成爆款」。",
      "en": "Hold, then morph with a small overshoot. The shape swells up to 7%."
    },
    "specs": [
      {
        "zh": "竖屏放胸口下方居中，形状直径约 260–320px，中心约 (486, 1220)。底部 4 个指示圆点可省略。形状建议换成和口播相关的图标：播放键、星星、爱心，全部自绘矢量路径。",
        "en": "About 260px across, centered near (486, 1220). Vector only."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/012.txt"
  },
  {
    "id": "motion-liquid-motion",
    "index": 61,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 4,
    "kind": "overlay",
    "group": "sticker",
    "origId": "liquid-motion",
    "origNum": 13,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "液态融合",
      "en": "Liquid Motion"
    },
    "meaning": {
      "zh": "纯图形动效，可透明叠加；goo 效果在浏览器 canvas 中用模糊 + 透明度阈值实现。",
      "en": "Droplets stretch, split, and merge."
    },
    "prompt": {
      "zh": "液滴汇聚成「AI」图标",
      "en": "Merge droplets with a blur and an alpha threshold."
    },
    "timing": {
      "zh": "主液滴 0.35–1.45s 向右移动 300px（cubic-bezier(.7,0,.2,1)）并上浮 34px，2.7–3.8s 同样方式返回；后面 7 个小液滴各延迟 0.065s 跟随，移动中被拉成串、停下时融合成一团；周围 3 个小液滴不断进出。",
      "en": "The lead drop travels, followers lag by 0.065s, then they fuse."
    },
    "specs": [
      {
        "zh": "原卡用 goo 处理做融合：先把所有圆画到离屏 canvas，再模糊 9px，然后对 alpha 做阈值（alpha < 112 置 0、> 144 置 255、中间线性过渡），最后用 source-atop 上色（薄荷→蓝→紫渐变）。引擎在浏览器 canvas 里渲染，直接按同样步骤实现：离屏 canvas 绘制 → ctx.filter = \"blur(9px)\" → getImageData 遍历 alpha 做阈值 → source-atop 填渐变；也可在 canvas 上用 SVG goo 滤镜（feGaussianBlur + feColorMatrix 阈值）。竖屏做成液态贴纸，放胸口区 x 120–860、y 1080–1380；移动距离按比例缩到约 400px。建议作为装饰贴纸，不承担文字信息。",
        "en": "Offscreen blur 9px, alpha under 112 cleared and over 144 solid. On the chest."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/013.txt"
  },
  {
    "id": "motion-motion-trail",
    "index": 62,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 5,
    "kind": "overlay",
    "group": "sticker",
    "origId": "motion-trail",
    "origNum": 14,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "运动拖尾",
      "en": "Motion Trail"
    },
    "meaning": {
      "zh": "纯图形残影效果。",
      "en": "A ball crosses the chest and leaves ghosts."
    },
    "prompt": {
      "zh": "拖尾小球沿着「素材 → 成片」路线飞过",
      "en": "Fly a ball across the chest with a trail."
    },
    "timing": {
      "zh": "小球沿 8 字轨迹 4.7s 一圈；身后 15 个残影，每个间隔约 0.079s，越旧越小（半径 22→6）越透明。口播中配合「嗖一下就剪好了」做一次快速飞过（0.6–0.8s）。",
      "en": "The trail is a chain of fading copies."
    },
    "specs": [
      {
        "zh": "原卡横版 8 字宽 392px。竖屏改为从左下到右上或横向飞过胸口区的一次轨迹，区域 x 96–876、y 1040–1440，小球直径约 60px，拖尾长度约 300px。不要穿过脸部。",
        "en": "Path stays in x 96-876, y 1040-1440. Off the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/014.txt"
  },
  {
    "id": "motion-particles",
    "index": 63,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 1,
    "kind": "overlay",
    "group": "cta",
    "origId": "particles",
    "origNum": 15,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "粒子喷射",
      "en": "Particle Burst"
    },
    "meaning": {
      "zh": "庆祝/结尾氛围，纯图形。",
      "en": "Particles spray up from the safe-zone floor and fall."
    },
    "prompt": {
      "zh": "🎉「关注我，每天学一招 AI 剪辑」",
      "en": "Spray particles behind a follow line."
    },
    "timing": {
      "zh": "说到「太厉害了」或结尾关注引导时喷一次：粒子从发射点向上 250–400px/s、横向 ±190px/s 喷出，重力 470px/s² 回落；每个寿命 ≤1.5s，前 0.06s 淡入、最后 30% 淡出，同时旋转。",
      "en": "Upward speed, then gravity. Each particle fades out."
    },
    "specs": [
      {
        "zh": "原卡发射点在底部中央，底部有一个发射口图形。竖屏把发射点放在 y≈1460 的安全区底边附近（x≈486），粒子向上喷到 y 1000 左右后落下，不进入脸部核心区；或从左右两侧 x 100 / x 860 向中间喷。粒子是圆、方、三角，4 色，尺寸 12–24px。底部 440px 平台区不放发射口。",
        "en": "Emitter near y 1460. Particles stay below the face. No launcher in the platform strip."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/015.txt"
  },
  {
    "id": "motion-mask-transition",
    "index": 64,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 7,
    "kind": "footage",
    "group": "transition",
    "origId": "mask-transition",
    "origNum": 17,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "形状遮罩转场",
      "en": "Shape Mask Transition"
    },
    "meaning": {
      "zh": "单段样片内用同一段样片的两个时间点做前后画面，可以展示。",
      "en": "A circle grows and reveals the later part of the clip."
    },
    "prompt": {
      "zh": "从画面中的一个点扩散出下一画面：「剪辑前」→「剪辑后」",
      "en": "Wipe through a growing circle from the early frame to the later frame."
    },
    "timing": {
      "zh": "两句话之间的气口处，时长约 1.0–1.15s（cubic ease-in-out）：下一画面被裁在一个圆形（或五角星）里，从画面中某个物体中心扩大到盖满全屏；扩散过程中形状边缘有 7px 白色描边。",
      "en": "About 1.3s, ease-in-out, with a white edge."
    },
    "specs": [
      {
        "zh": "原卡是昼/夜两个插画场景互切。竖屏 A/B 两段画面统一用同一段样片的两个时间点：A 段取约 0.0–2.0s，B 段取约 3.0–5.0s。圆形起点建议选胸口的麦克风或画面中心 (540, 1100)，不要从脸上开始以免脸被描边切开。星形起点同理。全屏遮罩转场不受安全区限制。",
        "en": "A is the frame at about 2s. B is the live frame from 3s to 5s. The circle starts near (540, 1100)."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/017.txt"
  },
  {
    "id": "motion-shape-transition",
    "index": 65,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 8,
    "kind": "footage",
    "group": "transition",
    "origId": "shape-transition",
    "origNum": 18,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "色带划像转场",
      "en": "Color-band Wipe Transition"
    },
    "meaning": {
      "zh": "图形覆盖型转场，单段内可展示。",
      "en": "Color bands cover the frame, then leave the later shot."
    },
    "prompt": {
      "zh": "色带扫过 →「第二步：AI 自动剪」",
      "en": "Cover the frame with color bands, then reveal the later shot."
    },
    "timing": {
      "zh": "气口处，总时长约 1.3s：4 条斜头色带依次（每条延迟 14%）从一侧扫入盖满画面（约 0.6s），全盖住时底下换成下一画面，再依次扫出（约 0.6s）；往返方向相反。",
      "en": "Bands enter in sequence, then leave in sequence."
    },
    "specs": [
      {
        "zh": "原卡是横向 4 条带、每条高 52px（卡高 208）。竖屏改为 5–6 条横向色带，每条高约 320–384px，斜头偏移按比例放大到约 160px；也可改成竖向色带从上到下。色带全屏覆盖，不受安全区限制；若色带上放文字，文字放 x 72–900、y 288–1480。A/B 两段画面统一用同一段样片的两个时间点：A 段取约 0.0–2.0s，B 段取约 3.0–5.0s。",
        "en": "A is the frame at about 2s. B is the live frame from 3s to 5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/018.txt"
  },
  {
    "id": "motion-liquid-transition",
    "index": 66,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 9,
    "kind": "footage",
    "group": "transition",
    "origId": "liquid-transition",
    "origNum": 19,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "液态流淌转场",
      "en": "Liquid Drip Transition"
    },
    "meaning": {
      "zh": "全屏图形转场；实现依赖 goo 滤镜。",
      "en": "Paint drips down and reveals the later part of the clip."
    },
    "prompt": {
      "zh": "颜料从顶上流下 → 露出新画面",
      "en": "Drip from the top into the later frame."
    },
    "timing": {
      "zh": "气口处，总时长约 1.4s：第一层纯色液体 0.35–1.5s 从顶部落下，第二层（下一画面本身）晚 0.35s 跟随；液体前沿有双正弦波浪和 7 条垂滴，中途最明显。",
      "en": "Two liquid layers, the second lagging the first."
    },
    "specs": [
      {
        "zh": "竖屏从上往下流动天然适合 9:16。液体前沿从 y=−200 流到 y=2100；垂滴宽 40–110px、长 60–220px。goo 融合按原代码实现：两层液体形状（带波浪前沿和 7 条垂滴）先画到离屏 canvas，模糊 7px，再对 alpha 做阈值（alpha < 112 置 0、> 144 置 255、中间线性过渡），第一层用 source-atop 填纯色，第二层用 source-atop 填 B 段画面。引擎在浏览器 canvas 里渲染，用 ctx.filter 或 SVG feGaussianBlur + feColorMatrix 即可完成。A/B 两段画面统一用同一段样片的两个时间点：A 段取样片约 0.0–2.0s，B 段取样片约 3.0–5.0s。",
        "en": "Half-resolution buffer, blur equal to 7 stage pixels, alpha threshold 112 to 144. A at about 2s, B from 3s to 5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/019.txt"
  },
  {
    "id": "motion-zoom-through",
    "index": 67,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 10,
    "kind": "footage",
    "group": "transition",
    "origId": "zoom-through",
    "origNum": 20,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "穿越缩放转场",
      "en": "Zoom Through"
    },
    "meaning": {
      "zh": "缩放穿越效果在单段内可用图形孔洞+下一画面展示。",
      "en": "The view flies through a play-button hole into the later frame."
    },
    "prompt": {
      "zh": "冲进「O」/ 播放键圆孔 →「AI 自动剪口播」",
      "en": "Zoom through a play-button hole into the later frame."
    },
    "timing": {
      "zh": "气口处，约 1.4s：镜头对准字母 O 的孔洞指数放大（看起来匀速），进度 = 0.8×加速 + 0.2×减速；孔内预先放好缩小的下一画面，放大结束时正好满屏。",
      "en": "Mostly ease-in, then a short ease-out, about 1.4s."
    },
    "specs": [
      {
        "zh": "竖屏需要一个带孔的图形：可用大号「0」或自绘播放键圆环放在画面中央偏下 (540, 1150)，避开脸（脸在 y 300–900）。放大以孔心为锚点，最大约 14 倍。人物画面会被一起放大，注意放大后不要停在脸部局部太久。孔内预先放好的下一画面即 B 段。A/B 两段画面统一用同一段样片的两个时间点：A 段取约 0.0–2.0s，B 段取约 3.0–5.0s。",
        "en": "Hole near (540, 1150), max scale about 14. A at about 2s, B from 3s to 5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/020.txt"
  },
  {
    "id": "motion-flip",
    "index": 68,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 2,
    "kind": "overlay",
    "group": "points",
    "origId": "flip",
    "origNum": 21,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "卡片翻转",
      "en": "Card Flip"
    },
    "meaning": {
      "zh": "前后对比卡片，适合口播对比点。",
      "en": "A card flips from the before line to the after line."
    },
    "prompt": {
      "zh": "正面「剪辑前：手动剪 2 小时」 → 背面「剪辑后：AI 3 分钟」",
      "en": "Flip a card from the manual cut to the AI cut."
    },
    "timing": {
      "zh": "说到「剪辑后」时翻转：180° 用时约 1.0s，backOut s=1.5 略过 180° 再回正；过 90° 时换面；翻转中卡片放大 8%、上浮 6px，并加随角度变化的暗部。",
      "en": "180 degrees in about 1s, with a small overshoot. The face changes past 90 degrees."
    },
    "specs": [
      {
        "zh": "原卡是 300×156 横版卡片。竖屏卡片改为约 780×420px，放胸口下方 x 96–876、y 1020–1440；文字 56–80px。透视用竖条切片模拟（两侧高度差 ±20%），CSS 3D 或引擎变换均可。",
        "en": "Card about 780px wide on the chest. Sliced to fake perspective."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/021.txt"
  },
  {
    "id": "motion-light-sweep",
    "index": 69,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 3,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "light-sweep",
    "origNum": 22,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "扫光",
      "en": "Light Sweep"
    },
    "meaning": {
      "zh": "标题条质感强调，常用。",
      "en": "A light band crosses a title bar, then a star sparks."
    },
    "prompt": {
      "zh": "标题条「AI 自动剪口播」+ ✨",
      "en": "Sweep a light across the title bar."
    },
    "timing": {
      "zh": "标题出现后 0.3s 开始扫光，光带 1.0s 内从左到右斜穿（倾斜约 24°，quadratic ease-in-out）；光带离开右上角时四角星闪一下（0.6s）。",
      "en": "The band crosses in about 1s. A spark hits as it leaves."
    },
    "specs": [
      {
        "zh": "原卡是 400×112 的徽章。竖屏标题条约 760×140px，放胸口下方 x 106–866、y 1100–1240，圆角 32px；光带宽约 180px、细光线 18px，裁在标题条内。四角星放标题条右上角，注意 x ≤900。",
        "en": "Bar about 760x150 on the chest. The spark stays left of x 900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/022.txt"
  },
  {
    "id": "motion-glitch",
    "index": 70,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 6,
    "kind": "overlay",
    "group": "keyword",
    "origId": "glitch",
    "origNum": 23,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "故障风",
      "en": "Glitch"
    },
    "meaning": {
      "zh": "文字故障可透明叠加；避免全屏亮度闪烁。",
      "en": "The keyword slices and splits color, without a full-frame flash."
    },
    "prompt": {
      "zh": "「卡？不存在的！」",
      "en": "Glitch the words No lag! in steps."
    },
    "timing": {
      "zh": "说到「卡」或转折词时触发 0.6–0.8s 的故障：每 0.14s 换一个固定的错位状态（阶梯式，非平滑）；珊瑚色副本左移 7–16px、青色副本右移，2–4 条横切片左右错位 18–64px，3 条彩色小横条随机出现。背景亮度不变，不做全屏闪烁。",
      "en": "A new offset every 0.14s for under a second. No full-frame flash."
    },
    "specs": [
      {
        "zh": "原卡只对文字做故障。竖屏把故障用在关键词花字上，放胸口区 x 120–860、y 1080–1320，字号 110–150px。切片错位最大 64px（卡尺寸），竖屏可放大到 100px，但要保证文字不越出 x 72/900。若对人物画面整体做故障则为 footage，会破坏口型观感，不建议。",
        "en": "Text on the chest. Slice shift stays inside x 72-900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/023.txt"
  },
  {
    "id": "motion-impact-shake",
    "index": 71,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 7,
    "kind": "footage",
    "group": "keyword",
    "origId": "impact-shake",
    "origNum": 24,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "砸落震屏",
      "en": "Impact Shake"
    },
    "meaning": {
      "zh": "重音强调，兴奋口播适用；震屏会变换人物画面，故 kind=footage。",
      "en": "A title board drops and the whole frame shakes."
    },
    "prompt": {
      "zh": "「重磅！」标题板从天而降",
      "en": "Drop a title board and shake the frame."
    },
    "timing": {
      "zh": "说到重音词时标题板从画面上方加速落下（cubic ease-in，约 0.3s，下落中竖向拉伸 1.12），落地瞬间整幅画面震动 1.1s（x 15px、y 11px、旋转约 1.1°，指数衰减），板子被压扁最多 22% 后回弹，地面溅起冲击线和灰尘。",
      "en": "Fall in about 0.3s, then shake for about 1.1s while the board squashes."
    },
    "specs": [
      {
        "zh": "原卡标题板 250×100。竖屏标题板约 640×240px，落点在胸口下方 y 1100–1360 居中（x 166–806），文字 120–150px。震屏作用于整幅人物画面：幅度按比例放大到 x≈30px、y≈22px，画面需预先放大约 4% 防止露出边缘。冲击线和灰尘画在板子落点两侧，控制在安全区内。",
        "en": "Board about 640x240 on the chest. Frame scale about 1.04 so the shake stays filled."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/024.txt"
  },
  {
    "id": "motion2-anticipation",
    "index": 72,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 8,
    "kind": "overlay",
    "group": "keyword",
    "origId": "anticipation",
    "origNum": 121,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "蓄力预备（反向蓄力）",
      "en": "Anticipation (Wind-up)"
    },
    "meaning": {
      "zh": "预备动作可以完整套在花字/贴纸入场上，单段无声口播里看得清楚。",
      "en": "The word winds up to the left, then springs into place."
    },
    "prompt": {
      "zh": "3秒出片！",
      "en": "Wind up 3 seconds!, then pop it in."
    },
    "timing": {
      "zh": "关键词『3秒』开口前约 0.3–0.4s 开始蓄力（原版蓄力 0.2–0.95s，太长，竖屏压到 0.3s），说到『3秒』的同时弹出入场（0.25–0.4s，backOut 轻微过冲），落地后挤压回弹约 0.2s，停留到句末，0.3s 缩小淡出。",
      "en": "Wind up 0.3s, pop 0.35s, settle 0.2s, then fade."
    },
    "specs": [
      {
        "zh": "把原版的珊瑚色方块角色换成花字『3秒出片！』。放在胸前下方：花字中心约 (486, 1180)，字号 120–150px，加粗，黄底黑字或白字黑描边，整体宽度 ≤ 760px（x 72–830）。入场前先向左后拉 60–80px，横向压到 1.2、纵向压到 0.78、向后倾约 0.15rad；弹出时向右冲到落点并拉长（横向最大 1.5、纵向 0.72），身后 3 条黄色速度线。这里是往左蓄力、往右弹，不往下走，避免掉进底部 440px。人脸在 y 300–900，胸部 y 1000–1480 是毛衣，对比足够，不挡脸。原版横版里左右往返两次，竖屏只做一次。",
        "en": "One pass. Yellow plate, three speed lines, off the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/121.txt"
  },
  {
    "id": "motion2-follow-through",
    "index": 73,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 6,
    "kind": "overlay",
    "group": "sticker",
    "origId": "follow-through",
    "origNum": 122,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "跟随摆动（次级动作）",
      "en": "Follow-through (Secondary Motion)"
    },
    "meaning": {
      "zh": "跟随动作属于叠加贴纸的动画原理，无声也能看出来。",
      "en": "A sticker stops, and the flag and tail keep swinging."
    },
    "prompt": {
      "zh": "全自动！",
      "en": "Slide in Auto! and let the flag follow through."
    },
    "timing": {
      "zh": "主贴纸在一句话开头『刷』地滑入（0.3–0.5s）并急停，停住后附属的小尾巴/小旗继续摆 0.4–0.6s 再收住；停稳后保持到这句说完，句末 0.25s 淡出。",
      "en": "Slide 0.45s, then the tail settles."
    },
    "specs": [
      {
        "zh": "做一个『全自动！』标签贴纸（约 360×140px），上方插一面小旗（旗杆约 90px），下方或侧边挂一串 5–7 节的小尾巴。放在左下安全区：贴纸中心约 (300, 1220)，从左侧 x<72 滑入，急停在 x≈300。旗子和尾巴用弹簧跟着主体加速度摆（原版旗子固有频率 11rad/s，尾巴更慢，每节延迟约 0.037s），预计算成表后按帧取值。位置在人脸（y 300–900）下方，不挡嘴。原版的地面线和速度线可以省掉。",
        "en": "Flag and a six-part tail. No ground line."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/122.txt"
  },
  {
    "id": "motion2-bounce",
    "index": 74,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 9,
    "kind": "overlay",
    "group": "keyword",
    "origId": "bounce",
    "origNum": 123,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "弹跳落地",
      "en": "Bounce In (Drop & Settle)"
    },
    "meaning": {
      "zh": "弹跳落地",
      "en": "The phrase drops, squashes, and settles in a few bounces."
    },
    "prompt": {
      "zh": "省下 2 小时",
      "en": "Drop Save 2 hours onto the chest."
    },
    "timing": {
      "zh": "在说到『省下』时从上方落下，第一次落地卡在『2 小时』这个词上，之后弹 3–4 下越弹越低，约 1.2–1.5s 停稳（原版重力 1900px/s²，每次反弹保留 56% 速度，反弹速度 < 35px/s 就停），句末用 backIn 缩小消失。",
      "en": "First landing about 0.4s after the drop, then smaller bounces."
    },
    "specs": [
      {
        "zh": "花字『省下 2 小时』做成带圆角底的贴纸，约 560×170px，从画面上方 y≈300 一带（头顶上方的背景处）落到胸前 y≈1150；下落起点只经过一瞬间，不会长时间挡脸。竖屏落差比原版（190px）大，重力按比例放大，让第一次落地在 0.4s 左右。每次落地前后 0.045s 横向变宽、纵向压扁（最大 0.4），落地速度大时左右弹两道白色短线。水平方向可以稍微从左往右挪 80–120px。落点在人脸下方、底部 440px 以上。",
        "en": "Plate about 560x170. White ticks on a hard landing."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/123.txt"
  },
  {
    "id": "motion2-wiggle",
    "index": 75,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 7,
    "kind": "overlay",
    "group": "sticker",
    "origId": "wiggle",
    "origNum": 124,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "不规则抖动（铃铛抖动）",
      "en": "Wiggle (Random Jitter)"
    },
    "meaning": {
      "zh": "不规则抖动（铃铛抖动）",
      "en": "A bell jitters through the follow line."
    },
    "prompt": {
      "zh": "🔔 关注不迷路",
      "en": "Jitter a bell beside Follow along."
    },
    "timing": {
      "zh": "在结尾引导句『记得关注』说出时出现，持续不规则抖动 1.2–1.8s，到 5s 片尾前淡出。不需要卡某个字，整句期间一直抖。",
      "en": "About 1.6s of layered sine wobble, then fade."
    },
    "specs": [
      {
        "zh": "自绘一个黄色铃铛贴纸（约 180×200px，带珊瑚色铃舌），放在左下安全区 (260, 1180)，旁边配小字『关注不迷路』。抖动 = 4 个不同频率的正弦叠加（原版约 4.9/6.6/9.1/12.6Hz），最大角度约 13.5°，位置再叠 ±4px 左右、±2px 上下；铃舌反向摆。两侧的白色振动弧保留。频率取整数周期，保证循环无缝。不放在脸上。",
        "en": "Integer-cycle frequencies so the loop meets."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/124.txt"
  },
  {
    "id": "motion2-pulse",
    "index": 76,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 2,
    "kind": "overlay",
    "group": "cta",
    "origId": "pulse",
    "origNum": 125,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "心跳脉冲",
      "en": "Heartbeat Pulse"
    },
    "meaning": {
      "zh": "心跳脉冲",
      "en": "A heart double-beats two or three times."
    },
    "prompt": {
      "zh": "❤ 点个赞",
      "en": "Pulse a heart on Like this."
    },
    "timing": {
      "zh": "结尾『如果有用就点个赞』时出现；每次『咚-咚』双跳约 1.1–1.2s（原版 1.175s 一次双跳），5s 内做 2–3 次，片尾前淡出。",
      "en": "A large beat then a small one, about every 1.16s."
    },
    "specs": [
      {
        "zh": "自绘珊瑚色爱心（约 160px）加小字『点个赞』，放在左下安全区 (260, 1200)。缩放 = 1 + 0.26·G(0.2s) + 0.15·G(0.44s)，G 是高斯鼓包，形成一大一小的双跳；两圈爱心描边从 1.2 倍扩散到 2.4 倍、0.8s、透明度 0.75→0。扩散圈最大直径约 380px，所以中心别放太靠右，保证圈不越过 x=900。位置避开人脸。",
        "en": "Rings stay left of x 900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/125.txt"
  },
  {
    "id": "motion2-motion-path",
    "index": 77,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 8,
    "kind": "overlay",
    "group": "sticker",
    "origId": "motion-path",
    "origNum": 126,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "路径动画（沿路径飞行）",
      "en": "Motion Path"
    },
    "meaning": {
      "zh": "路径动画（沿路径飞行）",
      "en": "A paper plane follows a dashed path with one loop."
    },
    "prompt": {
      "zh": "原片 ➜ 成片",
      "en": "Fly a plane from Raw to Cut."
    },
    "timing": {
      "zh": "说到『丢进去，它自己剪』这类过程句时，小飞机从左下沿虚线路径飞到右下，中途绕一个圈，全程约 1.5–2s；飞到终点时终点标签『成片』弹一下。",
      "en": "The flight takes about 1.8s. Cut pops at the end."
    },
    "specs": [
      {
        "zh": "自绘白色纸飞机（约 90px）沿一条预先画好的虚线路径（宽 8px，点划 3/20）飞，身后留 20 段左右由粗到细、由实到淡的薄荷色拖尾，机头始终朝向路径切线方向。路径放在胸前到腹部之间的横带 y 1050–1420，x 80–880，中间在 (480, 1150) 附近绕一个小圈，不穿过人脸（y 300–900），也不进底部 440px。起点标『原片』，终点标『成片』。原版横版路径横跨整张 539px 卡片，竖屏改成在下半部横向走。",
        "en": "Path stays on the chest. Mint trail, no face crossing."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/126.txt"
  },
  {
    "id": "motion2-ping-pong-loop",
    "index": 78,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 9,
    "kind": "overlay",
    "group": "sticker",
    "origId": "ping-pong-loop",
    "origNum": 127,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "往返循环（正放倒放）",
      "en": "Ping-pong Loop"
    },
    "meaning": {
      "zh": "去掉原版的播放条 UI 后，往返运动本身可以当贴纸循环展示。",
      "en": "A tile hops across three arches and comes back."
    },
    "prompt": {
      "zh": "剪辑 ⇄ 修改",
      "en": "Ping-pong between Edit and Revise."
    },
    "timing": {
      "zh": "在讲『反复修改』时出现，一个来回约 1.6–2s（去 0.8–1s、回 0.8–1s），循环 2 次后淡出。",
      "en": "One round trip is 1.8s. Two trips, then fade."
    },
    "specs": [
      {
        "zh": "一个薄荷色圆角方块贴纸（约 90px）沿三个小拱（拱高约 90px）从左端跳到右端再原路倒回，同时自转一圈；保留 4 个残影（间隔 0.045s，透明度 0.1–0.4）。轨迹放在 y 1150–1350、x 160–820，两端立小柱子标转折点。原版底部的『▶ 再生 / ◀ 逆再生』播放条和进度条是演示用的播放器 UI，竖屏口播里删掉，改成两端的文字标签『剪辑』『修改』。",
        "en": "No playbar. End posts carry the labels."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/127.txt"
  },
  {
    "id": "motion2-stop-motion-style",
    "index": 79,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 1,
    "kind": "footage",
    "group": "beat",
    "origId": "stop-motion-style",
    "origNum": 128,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "定格动画（低帧率卡顿）",
      "en": "Stop-motion Look (Posterize Time)"
    },
    "meaning": {
      "zh": "低帧率和抖动是纯画面效果，不依赖声音。",
      "en": "The presenter holds about 8 frames a second for a short beat."
    },
    "prompt": {
      "zh": "手作感 · 8 帧/秒",
      "en": "Posterize the frame at 8 fps with a small jitter."
    },
    "timing": {
      "zh": "用在一个轻松的小段落（约 1.5–2.5s），比如讲『想要手作感』时；段首段尾各用 0.1s 在正常 30fps 和 8fps 之间切换。",
      "en": "About 2.4s, with 0.1s ramps at each end."
    },
    "specs": [
      {
        "zh": "这是对人物画面本身做处理：把底层数字人降到约 8fps（canvas 里按时间 u 取整到 0.125s 一档，用该档起点的视频帧 drawImage，每档保持约 0.125s），每帧叠加固定随机的轻微偏移（±8–10px 横向、±7–9px 纵向，旋转 ±0.15rad，缩放 ±5%），让画面像定格拍摄一样抖。前两帧以 0.28、0.12 透明度叠成洋葱皮残影。原版上下的胶片齿孔黑边（各 26px）和『8コマ/秒』标签，竖屏里建议去掉，或只在左下安全区放一个小标签『8 帧/秒』。注意：底片是对口型的数字人，降帧后嘴型会变卡，时长不宜超过 2.5s。",
        "en": "Onion-skin the previous two holds. Label sits in the safe zone."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/128.txt"
  },
  {
    "id": "motion2-text-scramble",
    "index": 80,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 10,
    "kind": "overlay",
    "group": "keyword",
    "origId": "text-scramble",
    "origNum": 129,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "乱码解码字幕",
      "en": "Text Scramble (Decode Reveal)"
    },
    "meaning": {
      "zh": "乱码解码字幕",
      "en": "Glyphs scramble, then lock left to right."
    },
    "prompt": {
      "zh": "AI自动剪辑",
      "en": "Decode AI auto cut one character at a time."
    },
    "timing": {
      "zh": "标题『AI自动剪辑』在开头钩子句说出时开始解码：乱码先闪约 0.3s，然后从左到右每个字间隔约 0.15s 锁定，6 个字约 1.0s 全部锁定；每个字刚锁定时变黄 0.2s 再回白，并弹一下（缩放 1+0.2·e^(−14t)）。停留到句末。",
      "en": "0.3s of scramble, then a lock every 0.15s."
    },
    "specs": [
      {
        "zh": "6 个中文字，等宽排布，字号 110–140px。位置：胸前下方，文字中心 y≈1180，整体宽度 ≤ 800px（x 90–890）。未锁定的格子每 0.06s 换一个随机字符（A–Z 去掉 I、O，0–9，#$%&@?），薄荷绿 75%；每个字下方一条小横杠，已锁定蓝色、下一个要锁定黄色。中文版乱码字符仍用字母数字符号，对比更强。原版 2.35s 换一个词（HELLO→WORLD），竖屏 5s 只做一次。",
        "en": "Unlocked glyphs are latin symbols. One pass."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/129.txt"
  },
  {
    "id": "motion2-wave-text",
    "index": 81,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 6,
    "kind": "overlay",
    "group": "caption",
    "origId": "wave-text",
    "origNum": 130,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "波浪字幕",
      "en": "Wave Text"
    },
    "meaning": {
      "zh": "波浪字幕",
      "en": "Each character rides a sine wave."
    },
    "prompt": {
      "zh": "太！好！用！了！",
      "en": "Wave So! Fun! on the chest."
    },
    "timing": {
      "zh": "在兴奋的感叹句上持续起伏，一个完整波约 1.5s（原版 4.7s 三个波），持续整句 2–3s，句末 0.3s 淡出。",
      "en": "One wave about every 1.5s, then a 0.3s fade."
    },
    "specs": [
      {
        "zh": "逐字上下起伏：第 i 个字偏移 = −40·sin(φ − 0.62i)，φ 随时间推进；上升的字纵向拉伸到 1.06，颜色从白渐变到黄；每个字下方的椭圆阴影随升高缩小。字号 100–130px，放在胸前 y≈1180，居中，宽度 ≤ 800px。起伏幅度 40px，所以上下各留 50px 余量，仍在 y 1480 以上。原版是深底白字，叠在米色毛衣上要加黑色描边或半透明深色底板保证可读。",
        "en": "Dark bar and black stroke so it reads on the sweater."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/130.txt"
  },
  {
    "id": "motion2-text-on-a-path",
    "index": 82,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 7,
    "kind": "overlay",
    "group": "caption",
    "origId": "text-on-a-path",
    "origNum": 131,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "路径文字（波浪流动字幕）",
      "en": "Text on a Path"
    },
    "meaning": {
      "zh": "路径文字（波浪流动字幕）",
      "en": "A caption rides a sine path across the chest."
    },
    "prompt": {
      "zh": "AI自动剪口播 • 一键出片 • ",
      "en": "Run a caption along a wave for the whole clip."
    },
    "timing": {
      "zh": "作为持续的装饰字幕带，从开头 0.3s 淡入，贯穿 5s，片尾 0.3s 淡出；文字沿路径流动，每 4.7s 走完一份文案长度（竖屏可加快到每 3s 一份）。",
      "en": "Fade in 0.3s, one copy every 3s, fade out 0.3s."
    },
    "specs": [
      {
        "zh": "一条正弦波浪路径 y = 1260 + 50·sin(2πx/420)，横穿 x 0–1080（文字从画面外进出），每个字按弧长定位并旋转到路径切线方向；路径下方 8px 画一条虚线（14/10）。字号 52–64px，白字，分隔符『•』黄色。整条带子在 y 1180–1360，位于人脸（y 300–900）下方、底部 440px（y 1480 以下）以上。原版是横版卡片中的英文『ALONG THE LINE •』，竖屏换成中文并加大字号。",
        "en": "White type, yellow dots, dashed line under the path."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/131.txt"
  },
  {
    "id": "motion2-variable-font-animation",
    "index": 83,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 11,
    "kind": "overlay",
    "group": "keyword",
    "origId": "variable-font-animation",
    "origNum": 132,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "字重渐变（可变字体）",
      "en": "Variable Font Weight Animation"
    },
    "meaning": {
      "zh": "字体：原包用 system-ui 直接设 100–900 字重，仓库未附带字体文件。中文需要带 wght 轴的可变字体，改用 OFL 的思源黑体可变版（Noto Sans SC Variable）；引擎不支持可变字体时，用 3–4 个静态字重交叉淡化近似。",
      "en": "The word shifts from thin to black weight."
    },
    "prompt": {
      "zh": "超快！",
      "en": "Ease Fast! from weight 100 to 900."
    },
    "timing": {
      "zh": "说到强调词『超快』时，字重从 100 在 0.6–1s 内渐变到 900（原版用余弦往返，两端缓），保持 0.8s，然后可以回到细体或直接淡出。",
      "en": "0.8s ease, hold, then ease back. No slider."
    },
    "specs": [
      {
        "zh": "大字『超快！』，字号 180–240px，放在胸前 y≈1150，居中。字重 100→900 平滑变化。原版下方的『细—太』滑杆和字重数字是演示 UI，竖屏删掉。字体要求：必须是可变字体，且中文可变字体要有 wght 轴，建议用思源黑体可变版（Noto Sans SC Variable，OFL）；如果引擎不支持可变字体，就在 3–4 个静态字重之间做交叉淡化近似。",
        "en": "Chinese uses the Noto Sans SC weight axis."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/132.txt"
  },
  {
    "id": "motion2-text-mask",
    "index": 84,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 4,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "text-mask",
    "origNum": 133,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "文字镂空（视频填充文字）",
      "en": "Text Mask (Video-filled Text)"
    },
    "meaning": {
      "zh": "文字镂空（视频填充文字）",
      "en": "The title is a window onto a closer view of the presenter."
    },
    "prompt": {
      "zh": "AI剪辑",
      "en": "Fill AI CUT with a zoomed frame."
    },
    "timing": {
      "zh": "开头 0–0.3s 出现大标题，文字内部的画面一直在动；在 3.5s 左右可以让文字外的画面短暂亮起到 100%（原版 3.45–3.85s 亮起、4.25–4.65s 回落），作为一次『揭晓』，再回到镂空。",
      "en": "Dim the outside by 12%, then lift that dim around 3.5s."
    },
    "specs": [
      {
        "zh": "超粗大字『AI剪辑』，字号 260–340px，居中，放在胸前到腹部 y 1050–1400。做法：离屏画布画文字，再用 source-in 把一段画面合成进字形里，外加 6px 白描边。文字内填充的画面：用底层数字人的放大裁切（比如脸部特写）或一段纯色动态渐变，文字外的画面保持原样或压暗 12%——这里和原版相反（原版是字外 12%、字内全亮），因为我们要保留人物。不要把大字压在脸上。",
        "en": "White stroke. The letters sit on the chest, not the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/133.txt"
  },
  {
    "id": "motion2-repeater",
    "index": 85,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 10,
    "kind": "overlay",
    "group": "sticker",
    "origId": "repeater",
    "origNum": 134,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "重复器（环形复制阵列）",
      "en": "Repeater (Radial Duplicates)"
    },
    "meaning": {
      "zh": "重复器（环形复制阵列）",
      "en": "One bar copies itself into a ring of twelve."
    },
    "prompt": {
      "zh": "×12 批量出片",
      "en": "Build a ring of 12 bars, then pull them back."
    },
    "timing": {
      "zh": "说到『批量』『一次出好几条』时，从一个形状开始逐个复制，0.8–1.2s 内长到 12 个围成一圈，整体缓慢旋转；句末 0.6s 收回成 1 个。",
      "en": "Copies arrive over about 1.1s and retract in 0.6s."
    },
    "specs": [
      {
        "zh": "一个圆角长条（约 36×90px）复制最多 12 份，沿半径约 110px 的圆排列，每份朝外；新复制的一份从上一格滑到自己的位置（30°）。整圈每 4–5s 转一圈，每份大小 1±0.22 脉动，相位依次错开 0.55rad，形成绕圈的波。颜色蓝、珊瑚、黄、薄荷绿轮换，原件加白描边。放在左下安全区，中心约 (300, 1200)，旁边标『×12 批量出片』。整体直径约 400px，不碰人脸和右边 180px。",
        "en": "Center on the lower left. Label stays inside x 900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/134.txt"
  },
  {
    "id": "motion2-kaleidoscope",
    "index": 86,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 2,
    "kind": "footage",
    "group": "beat",
    "origId": "kaleidoscope",
    "origNum": 135,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "万花筒",
      "en": "Kaleidoscope"
    },
    "meaning": {
      "zh": "万花筒",
      "en": "The frame mirrors into eight wedges for under a second."
    },
    "prompt": {
      "zh": "（无文字，或角落小字「换个风格」）",
      "en": "Mirror the picture into 8 slices from the center."
    },
    "timing": {
      "zh": "在兴奋的高潮句或两句话之间的气口处出现：0.3s 从中心扩散铺满，保持 0.6–1.0s，0.3s 收回；也可以当作两句之间的风格化转场。",
      "en": "Open, hold, and close within 0.95s."
    },
    "specs": [
      {
        "zh": "原版是一个楔形里 13 个自绘彩色图形（圆、菱形、三角），做 8 等分镜像对称，图形从中心向外扩散到半径 300，整组每 4.7s 转 90°。竖屏改编有两种：① 叠加层：自绘图形的万花筒，中心放在画面中心 (540, 960) 或下半部 (486, 1200)，作为装饰；② 画面处理：把底层数字人画面本身做 8 瓣镜像，这样会把人脸镜像成花纹。作为转场建议用 ②，时长 ≤ 1s，避免长时间遮住人物。中心的白色八角星保留。",
        "en": "White eight-point star at the center."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/135.txt"
  },
  {
    "id": "motion2-line-boil",
    "index": 87,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 11,
    "kind": "overlay",
    "group": "sticker",
    "origId": "line-boil",
    "origNum": 136,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "手绘线条抖动（线条沸腾）",
      "en": "Line Boil"
    },
    "meaning": {
      "zh": "手绘线条抖动（线条沸腾）",
      "en": "A hand-drawn arrow and circle keep shivering."
    },
    "prompt": {
      "zh": "手绘风标注",
      "en": "Draw a boiled arrow and circle on the chest."
    },
    "timing": {
      "zh": "手绘箭头/圈注在说到某个要点时画出（0.3s 描边），之后一直保持线条抖动直到这句结束，约 1.5–2.5s。",
      "en": "Stroke on in 0.3s, then boil for about 2.1s."
    },
    "specs": [
      {
        "zh": "把原版的星星、云朵线稿换成手绘风的箭头、圈圈或下划线，用来圈出口播关键词或指向人物。线条先按每 8–16px 拆成点，再过相邻中点画二次曲线；每约 0.1s（原版 4.7s 47 次）所有点加固定随机偏移（±3.5px，竖屏放大到 ±5–6px），图形本身不动。线宽 8–10px，圆头。标注放在胸前 y 1000–1400，或人脸两侧的空白（人脸左右 x<300 或 x>780 的区域很窄，优先放下方）。随机数用帧号哈希，保证可复现。",
        "en": "Point jitter is hashed from the frame. The shape stays put."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/136.txt"
  },
  {
    "id": "motion2-push-transition",
    "index": 88,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 11,
    "kind": "footage",
    "group": "transition",
    "origId": "push-transition",
    "origNum": 137,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "推入转场",
      "en": "Push Transition"
    },
    "meaning": {
      "zh": "单段样片在气口处用两个时间点（或两种裁切）自己推自己，就能展示推入效果。",
      "en": "The next frame pushes the current frame off to the left."
    },
    "prompt": {
      "zh": "（无文字，只用画面）",
      "en": "Push from the 1s frame to the 3.5s frame."
    },
    "timing": {
      "zh": "放在两句话之间的气口处，时长 0.4–0.6s（原版 1.15s 偏慢），三次缓入缓出。",
      "en": "0.55s, cubic ease in-out, 6px seam."
    },
    "specs": [
      {
        "zh": "下一段画面从右侧推入，同时把当前画面向左推出，两段画面紧贴、一起移动整整一个画面宽度（竖屏横推 1080px，或竖推 1920px 从上往下），中间有 6px 深色接缝，不叠化。画面来源统一：转场前的画面 = 同一段 5s 数字人样片在时间点 A（如 1.0s）的帧，转场后的画面 = 同一段样片在时间点 B（如 3.5s）的帧，或同一帧的不同裁切（如 B 用放大 1.3 倍、以人脸为中心的裁切）。两路都在 canvas 里用 drawImage 把对应的 <video> 帧或裁切区域画到离屏画布，再做转场合成；画面上不叠加任何文字。",
        "en": "No type on the picture."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/137.txt"
  },
  {
    "id": "motion2-blinds-transition",
    "index": 89,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 12,
    "kind": "footage",
    "group": "transition",
    "origId": "blinds-transition",
    "origNum": 138,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "百叶窗转场",
      "en": "Blinds Transition"
    },
    "meaning": {
      "zh": "百叶窗转场",
      "en": "Horizontal blinds open onto the later frame."
    },
    "prompt": {
      "zh": "（无文字，只用画面）",
      "en": "Open 11 blinds from the 1s frame onto the 3.5s frame."
    },
    "timing": {
      "zh": "两句话之间的气口处，时长 0.5–0.7s（原版 1.25s）。",
      "en": "0.6s, quadratic ease in-out."
    },
    "specs": [
      {
        "zh": "画面横向分成若干条（原版 7 条，竖屏 1920 高建议 10–12 条，每条约 160–190px），每条同时从自己的上边缘往下打开下一段画面（canvas 里对每条建一个矩形 clip），二次缓入缓出；上一段画面留在底下不动。画面来源统一：转场前的画面 = 同一段 5s 数字人样片在时间点 A（如 1.0s）的帧，转场后的画面 = 同一段样片在时间点 B（如 3.5s）的帧，或同一帧的不同裁切（如 B 用放大 1.3 倍、以人脸为中心的裁切）。两路都在 canvas 里用 drawImage 把对应的 <video> 帧或裁切区域画到离屏画布，再做转场合成；画面上不叠加任何文字。",
        "en": "No type on the picture."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/138.txt"
  },
  {
    "id": "motion2-cube-transition",
    "index": 90,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 13,
    "kind": "footage",
    "group": "transition",
    "origId": "cube-transition",
    "origNum": 139,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "立方体旋转转场",
      "en": "Cube Spin Transition"
    },
    "meaning": {
      "zh": "立方体旋转转场",
      "en": "The frame turns 90 degrees as a cube face."
    },
    "prompt": {
      "zh": "（无文字，只用画面）",
      "en": "Spin the 1s frame away and bring in the 3.5s frame."
    },
    "timing": {
      "zh": "气口处，时长 0.5–0.8s（原版 1.15s），绕竖轴转 90°。",
      "en": "0.7s around the vertical axis."
    },
    "specs": [
      {
        "zh": "原版是一个立方体的两个面（250×146 横面）绕中心竖轴旋转，相机距离 820px。竖屏改编：把整个 1080×1920 画面当作立方体的一个面，绕画面竖直中轴转 90°。透视在 canvas 里实现：把每个面切成 2px 宽的竖条，逐条 drawImage 并按透视系数缩放高度和位置，相邻条重叠 0.7px 防止缝隙；转走的一面叠一层 rgba(8,14,40) 变暗最多 55%，转来的一面从 55% 暗变亮。转场期间人脸会随透视变形，时间要短。画面来源统一：转场前的画面 = 同一段 5s 数字人样片在时间点 A（如 1.0s）的帧，转场后的画面 = 同一段样片在时间点 B（如 3.5s）的帧，或同一帧的不同裁切（如 B 用放大 1.3 倍、以人脸为中心的裁切）。两路都在 canvas 里用 drawImage 把对应的 <video> 帧或裁切区域画到离屏画布，再做转场合成；画面上不叠加任何文字。",
        "en": "2px slices, darkened up to 55%. No type."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/139.txt"
  },
  {
    "id": "motion2-page-curl",
    "index": 91,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 14,
    "kind": "footage",
    "group": "transition",
    "origId": "page-curl",
    "origNum": 140,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "翻页转场",
      "en": "Page Curl Transition"
    },
    "meaning": {
      "zh": "翻页转场",
      "en": "The page peels from the bottom right."
    },
    "prompt": {
      "zh": "（无文字，只用画面）",
      "en": "Curl from the 1s frame to the 3.5s frame."
    },
    "timing": {
      "zh": "气口处，从右下角开始翻，时长 0.6–0.9s（原版 1.4s），二次缓入缓出。",
      "en": "0.8s, quadratic ease in-out."
    },
    "specs": [
      {
        "zh": "折线从右下角沿方向 (−1, −0.42) 推进，折线另一侧的画面沿折线镜像成为翻起的纸背（浅灰），纸背用 canvas shadowBlur 14、shadowOffset 4,4 加投影和 2px 白边；折线下方露出下一页，沿折线用 50px 线性渐变画阴影。竖屏 1080×1920 翻页距离更长（原版 600px，竖屏约 2200px 才能翻完），按画面尺寸等比放大。画面来源统一：转场前的画面 = 同一段 5s 数字人样片在时间点 A（如 1.0s）的帧，转场后的画面 = 同一段样片在时间点 B（如 3.5s）的帧，或同一帧的不同裁切（如 B 用放大 1.3 倍、以人脸为中心的裁切）。两路都在 canvas 里用 drawImage 把对应的 <video> 帧或裁切区域画到离屏画布，再做转场合成；画面上不叠加任何文字。",
        "en": "Gray page back, soft shadow, no type."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/140.txt"
  },
  {
    "id": "motion2-pixelate",
    "index": 92,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 15,
    "kind": "footage",
    "group": "transition",
    "origId": "pixelate",
    "origNum": 141,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "像素化转场（马赛克转场）",
      "en": "Pixelate Transition"
    },
    "meaning": {
      "zh": "像素化转场（马赛克转场）",
      "en": "Blocks grow coarse, the frame swaps, then the blocks shrink."
    },
    "prompt": {
      "zh": "（无文字，只用画面）",
      "en": "Pixelate from the 1s frame into the 3.5s frame."
    },
    "timing": {
      "zh": "气口处，时长 0.5–0.8s（原版 1.7s）：前半段像素块逐级变粗，最粗处换画面，后半段逐级变细。",
      "en": "0.7s. Coarsest block about 72px."
    },
    "specs": [
      {
        "zh": "像素块大小按 1,2,3,4,6,8,11,15,20,27,36px 逐级变化（原版按卡片像素；竖屏 1080 宽建议放大到最大 72px 左右，视觉粗细才一致）。做法（canvas）：把当前画面 drawImage 平滑缩小到一块 宽÷块大小 的离屏画布，再设 imageSmoothingEnabled=false 放大画回主画布；前半段用转场前画面，最粗处换成转场后画面。像素化会把人脸打成马赛克，只适合短转场。画面来源统一：转场前的画面 = 同一段 5s 数字人样片在时间点 A（如 1.0s）的帧，转场后的画面 = 同一段样片在时间点 B（如 3.5s）的帧，或同一帧的不同裁切（如 B 用放大 1.3 倍、以人脸为中心的裁切）。两路都在 canvas 里用 drawImage 把对应的 <video> 帧或裁切区域画到离屏画布，再做转场合成；画面上不叠加任何文字。",
        "en": "No type on the picture."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/141.txt"
  },
  {
    "id": "motion2-shatter",
    "index": 93,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 16,
    "kind": "footage",
    "group": "transition",
    "origId": "shatter",
    "origNum": 142,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "玻璃碎裂转场",
      "en": "Glass Shatter Transition"
    },
    "meaning": {
      "zh": "玻璃碎裂转场",
      "en": "Cracks spread, then 52 shards fly off the earlier frame."
    },
    "prompt": {
      "zh": "（无文字，只用画面）",
      "en": "Shatter the 1s frame to reveal the 3.5s frame."
    },
    "timing": {
      "zh": "在一句有冲击力的话（『直接打破常规！』）的重音上：先 0.2–0.3s 裂纹从撞击点扩散，然后碎成 52 片飞散约 0.6–0.8s，露出下一段画面。总长约 1s。",
      "en": "About 0.95s. Cracks first, then the shards."
    },
    "specs": [
      {
        "zh": "撞击点放在画面中上部偏一侧，比如 (700, 420) 附近的背景，避开脸的中心；裂纹为 13 条放射线加 3 圈环（半径按画面放大），按离中心距离依次出现，中心一个白色闪光星。碎裂后 52 片（13×4 圈）：每片在 canvas 里用多边形 clip 从转场前画面裁出来，以 400–900px/s 向外飞（竖向速度 ×0.7），重力约 2400px/s²，自转 ±4rad/s，1s 内缩小到 65%，0.55–1.0s 淡出，碎片带 2.5px 白边；转场后画面在底下。画面来源统一：转场前的画面 = 同一段 5s 数字人样片在时间点 A（如 1.0s）的帧，转场后的画面 = 同一段样片在时间点 B（如 3.5s）的帧，或同一帧的不同裁切（如 B 用放大 1.3 倍、以人脸为中心的裁切）。两路都在 canvas 里用 drawImage 把对应的 <video> 帧或裁切区域画到离屏画布，再做转场合成；画面上不叠加任何文字。",
        "en": "Impact sits off the middle of the face. No type."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/142.txt"
  },
  {
    "id": "motion2-exploded-view",
    "index": 94,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 3,
    "kind": "overlay",
    "group": "points",
    "origId": "exploded-view",
    "origNum": 143,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "分层爆炸图",
      "en": "Exploded View"
    },
    "meaning": {
      "zh": "分层图是自绘叠加层，不需要真实产品界面。",
      "en": "Four steps of one edit stack, then lift apart."
    },
    "prompt": {
      "zh": "一条口播 = 剪气口 + 加字幕 + 配乐 + 封面",
      "en": "Explode trim, captions, music, and cover."
    },
    "timing": {
      "zh": "讲『一条口播其实分几步』时，合在一起的『手机/成片』在 0.6–0.8s 内分层向上炸开（每层间隔 0.08s，backOut 轻微过冲），每层炸开后右侧标签用引线淡入；停留 1.5–2s，句末 0.6s 按从上到下的顺序合回去。",
      "en": "Lift in about 0.7s, hold, then stack from the top."
    },
    "specs": [
      {
        "zh": "原版是等距视角的手机四层（背面、电池、基板、屏幕）向上分离，右侧有日文标签和引线，还有虚线辅助线。竖屏改成『一条成片』的分层：4 张圆角卡片（约 420×120px）等距叠放，代表 剪气口 / 加字幕 / 配乐 / 封面，向上逐层分开，层间距约 60px。整体放在下半部安全区：卡片中心 x≈330，纵向 y 1000–1450；标签放在卡片右侧 x 600–880，字号 40–48px，不越过 x=900。标签文字换成中文。如果用真正的等距 3D 层，保持原版 ISO 投影 (x−y)·0.866, (x+y)·0.5。",
        "en": "Cards on the lower left. Labels stay inside x 900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/143.txt"
  },
  {
    "id": "motion2-split-screen",
    "index": 95,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 1,
    "kind": "footage",
    "group": "layout",
    "origId": "split-screen",
    "origNum": 144,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "分屏（一分为三）",
      "en": "Split Screen"
    },
    "meaning": {
      "zh": "只有一段样片，用同段画面的不同时间点或不同裁切填三格即可展示分屏。",
      "en": "One frame becomes two bands, then three."
    },
    "prompt": {
      "zh": "（无文字，只用画面）",
      "en": "Split the same clip into three stacked times."
    },
    "timing": {
      "zh": "讲『三种方式对比』时：全屏在 0.4s 内分成两格，再 0.4s 分成三格，三格保持 2–3s，句末 0.5s 合回一格；三次缓入缓出。",
      "en": "0.4s to two, 0.4s to three, hold, then 0.5s back."
    },
    "specs": [
      {
        "zh": "原版横版是左右分格（海、城市、野原三个场景），竖屏改为上下分格：1080×1920 先上下两格（分界线 y=960），再上中下三格（分界 y=640、1280），白色分隔线宽 8px。三格画面来源统一用同一段 5s 数字人样片：上格取时间点 0.5s 的帧原尺寸，中格取时间点 2.5s 的帧并以人脸为中心放大 1.3 倍裁切，下格取时间点 4.5s 的帧原尺寸（也可以只用裁切不同、时间点相同）。canvas 里每格先 clip 出格子矩形，再 drawImage 对应帧的对应裁切区域，格子内画面保持居中。画面上不叠加任何文字。底部一格有一部分落在 y 1480 以下的平台 UI 区，属正常画面延伸，不在那里放重要内容。",
        "en": "Top 0.5s, middle 2.5s zoomed on the face, bottom 4.5s. No type."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/144.txt"
  },
  {
    "id": "cam-pan",
    "index": 96,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 2,
    "kind": "footage",
    "group": "camera",
    "origId": "pan",
    "origNum": 25,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "横摇（摇镜头）",
      "en": "Pan"
    },
    "meaning": {
      "zh": "平面画面加横向位移就能表现横摇，适合无声样片。",
      "en": "A sideways slide of the enlarged frame reads as a pan."
    },
    "prompt": {
      "zh": "左上角小标签：「横摇 Pan」",
      "en": "Pan the frame about 60px each way."
    },
    "timing": {
      "zh": "在博主说出开头钩子「AI 自动剪口播」之后的半拍开始横移，1.2–1.5s 内完成，落定后保持到句末。",
      "en": "Ease across about 1.3s after the hook, then hold."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版是固定机位只转 yaw（-18°→+18°，2.9s 三次缓入缓出，近景远景同步横移、无视差）。竖屏改编：把画面整体放大到约 112%，然后在 x 方向平移约 ±60px（缓入缓出），模拟原地摇摄；因为是单层平面，不需要也不可能做视差。放大后左右各多出约 65px，够 ±60px 的位移，不会露黑边。脸始终留在画面中部，不要摇出安全区。原版右上角的角度读数（-18°→+18°）可改成左上角小标签，放在 x 72–300、y 300–370，字号 36–44px，避开头发。",
        "en": "Scale to 112% and slide ±60px. No parallax. Label at the upper left."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/025.txt"
  },
  {
    "id": "cam-tilt",
    "index": 97,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 3,
    "kind": "footage",
    "group": "camera",
    "origId": "tilt",
    "origNum": 26,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "竖摇（上下摇镜头）",
      "en": "Tilt"
    },
    "meaning": {
      "zh": "纵向平移可直接表现竖摇。",
      "en": "A vertical slide reads as a tilt."
    },
    "prompt": {
      "zh": "左上角小标签：「竖摇 Tilt」",
      "en": "Tilt from the chest up toward the face."
    },
    "timing": {
      "zh": "博主说到「从头到尾」这类纵向意象的词时，从下往上摇 1.2s，停住约 0.5s。",
      "en": "Move up for 1.2s, then hold about 0.5s."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版固定机位只改 pitch（-3°→+21°，2.9s），画面整体向下滑，人物从底部出画、塔顶进入。竖屏改编：竖屏高度大，上下空间比横版多，适合竖摇。画面放大约 110%，沿 y 方向平移约 80–100px（缓入缓出），做出从胸口往上摇到脸、或从脸往上摇到头顶背景的效果。注意不要让脸移到 y<288 的顶部平台区。",
        "en": "Scale to 110% and travel about 100px on y. Keep the face below the top safe line."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/026.txt"
  },
  {
    "id": "cam-dolly-in",
    "index": 98,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 4,
    "kind": "footage",
    "group": "camera",
    "origId": "dolly-in",
    "origNum": 27,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "推镜头（轨道推进）",
      "en": "Dolly In"
    },
    "meaning": {
      "zh": "以脸为中心放大即可近似推镜；视差只能用叠加前景暗示。",
      "en": "Scaling toward the face approximates a dolly. A soft block hints at depth."
    },
    "prompt": {
      "zh": "标题：「越推越近，重点来了」",
      "en": "Push in. Title: closer on the point."
    },
    "timing": {
      "zh": "在博主抛出重点前 0.3s 开始推进，1.0–1.5s 推到近景，重点词出口时到位。",
      "en": "Start just before the point and arrive in 1.0 to 1.5s."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版相机整体前移 5.8m，人物放大约 3.6 倍，前景柱子和石头快速掠出画面，远山几乎不变（有视差）。竖屏改编：以脸部中心（约 x 540、y 640）为锚点，缩放 100%→125–135%，缓入缓出。单层画面无法做前景掠过的视差，所以和变焦推近的观感会接近；可在画面左侧边缘加一层自绘的虚化前景色块（半透明）快速掠出，暗示推进。脸放大后仍要在 x 72–900 内。",
        "en": "Scale from 100% to 132% toward the face. A blurred block leaves to the left."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/027.txt"
  },
  {
    "id": "cam-zoom-in",
    "index": 99,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 5,
    "kind": "footage",
    "group": "camera",
    "origId": "zoom-in",
    "origNum": 28,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "变焦推近",
      "en": "Zoom In"
    },
    "meaning": {
      "zh": "整体缩放就是变焦，完全可用。",
      "en": "A short scale-up is a zoom, quicker than the dolly."
    },
    "prompt": {
      "zh": "角标：「24mm → 87mm」",
      "en": "Badge: 24mm to 87mm."
    },
    "timing": {
      "zh": "说到关键词「自动」的瞬间快速变焦推近 0.6–0.8s（比推镜头更干脆），停在近景。",
      "en": "0.7s, then hold the close view."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版机位不动，只把焦距 330px→1200px（约 3.6 倍，显示 24mm→87mm），所有层同比例放大、无遮挡关系变化。竖屏改编：以画面中心或脸部为锚点整体缩放 100%→130%，时间更短、更干脆，和「推镜头」区分开（推镜头慢而有纵深感，变焦快而平面）。左上角 x 72 起、y 300–370 可放「24mm → 87mm」角标，字号 36–40px 等宽字体，用系统等宽字体（如 Menlo / Noto Sans Mono）。",
        "en": "Scale from 100% to 130% about the center. Mono badge. No foreground slab."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/028.txt"
  },
  {
    "id": "cam-handheld",
    "index": 100,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 6,
    "kind": "footage",
    "group": "camera",
    "origId": "handheld",
    "origNum": 34,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "手持晃动",
      "en": "Handheld"
    },
    "meaning": {
      "zh": "轻微抖动叠加在画面上即可，适合口播增加现场感。",
      "en": "Three sine waves add a light handheld shake."
    },
    "prompt": {
      "zh": "左上角标签：「手持 Handheld」",
      "en": "Label: Handheld."
    },
    "timing": {
      "zh": "全程持续，轻微不规则晃动，不要有节奏感的规律摆动。",
      "en": "Continuous, irregular, and light enough to read the mouth."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版用多组不同周期的正弦叠加模拟手持：yaw 最多约 ±1.6°、pitch 约 ±1.2°、roll 约 ±1.6°，高度 ±0.03m，持续无缓动。竖屏改编：画面先放大约 106% 防止露边，再叠加平移（x/y 各 ±12–20px）、旋转 ±1.2–1.6°，用 3 组不同频率正弦叠加，保持轻微，别晃到让嘴型难读。",
        "en": "Scale to 108%, then about ±20px and ±1.5 degrees."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/034.txt"
  },
  {
    "id": "cam-dutch-angle",
    "index": 101,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 7,
    "kind": "footage",
    "group": "camera",
    "origId": "dutch-angle",
    "origNum": 36,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "荷兰角（倾斜构图）",
      "en": "Dutch Angle"
    },
    "meaning": {
      "zh": "整幅画面旋转即可。",
      "en": "The whole frame rolls and holds."
    },
    "prompt": {
      "zh": "左上角标签：「∠ 15°」",
      "en": "Label the angle."
    },
    "timing": {
      "zh": "在博主说「有点不对劲」或制造悬念的句子上，0.8–1.2s 倾斜到位并保持。",
      "en": "Roll in over about 1.1s and hold."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版只绕镜头轴 roll 0→0.36rad（约 21°），1.6s 三次缓入缓出，之后保持倾斜约 2s 供观看构图。竖屏改编：以画面中心旋转，竖屏对角线更长，旋转后四角露黑边更明显，需预先放大约 125%（21° 时）或把角度控制在 10–15°、放大约 118%。口播里建议 12–15°，太斜会显得人物失衡。角度标签放左上 x 72–260、y 300–370。",
        "en": "12 degrees, with enough scale to cover the corners on a 9:16 frame."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/036.txt"
  },
  {
    "id": "cam-slow-motion",
    "index": 102,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 3,
    "kind": "footage",
    "group": "beat",
    "origId": "slow-motion",
    "origNum": 37,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "慢动作",
      "en": "Slow Motion"
    },
    "meaning": {
      "zh": "改变播放速度即可展示；无声样片不会暴露音画问题。",
      "en": "Half speed, with the two nearest stored frames crossfaded."
    },
    "prompt": {
      "zh": "右上安全区内角标：「慢动作 ×0.5」",
      "en": "Badge: Slow x0.5."
    },
    "timing": {
      "zh": "在博主表情最兴奋的一瞬间（比如张嘴笑）放慢 1.0–1.5s，再恢复正常速度。",
      "en": "Slow the excited beat for about 1.3s, then resume."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版固定机位，人物一次跳跃被拉长到 3.8s（相当于 120fps ×0.25），落叶也慢速飘落，右上角显示「120fps ×0.25」。竖屏改编：把样片局部播放速度降到 0.5×，引擎在浏览器 canvas 里渲染：canvas 不能插帧，30fps 素材降到 0.5× 时同一帧会被重复显示，看起来一顿一顿。可在相邻两帧之间按小数时间做透明度混合（globalAlpha 交叉淡化两帧）来柔化卡顿，或把慢放幅度控制在 0.75× 左右。注意：口播慢动作会让嘴型变慢，因为无声所以不会出现音画不同步，但嘴型节奏会显得拖。角标放 x 600–900、y 300–370（右边界 900 以内）。",
        "en": "globalAlpha blends adjacent stored frames. The clip is silent, so the mouth simply drags."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/037.txt"
  },
  {
    "id": "cam-speed-ramp",
    "index": 103,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 4,
    "kind": "footage",
    "group": "beat",
    "origId": "speed-ramp",
    "origNum": 38,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "速度渐变（变速）",
      "en": "Speed Ramp"
    },
    "meaning": {
      "zh": "时间重映射加一张速度曲线即可，无声不影响。",
      "en": "The picture goes fast, then slow. A curve shows the rate."
    },
    "prompt": {
      "zh": "速度曲线小图 + 「×2.4 → ×0.25」",
      "en": "Curve from x2.4 down to x0.25."
    },
    "timing": {
      "zh": "前段快速，到关键表情（兴奋张嘴）前 0.3s 平滑降到慢速，慢速保持约 1s 后恢复。",
      "en": "Fast, ease down before the expression, hold about 1s, then recover."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版同一镜头内播放速度从 2.4× 平滑降到 0.25×（切换用 0.7s 二次缓入缓出），人物跑步跳跃，左下角有 120×40px 速度曲线和蓝色当前点。竖屏改编：对样片做时间重映射，先快后慢。速度曲线小图放在左侧 x 72–380、y 1180–1400（胸口毛衣区域，纯色好读，且在底部 1480 以上），曲线线宽 5px，当前点半径 10px。曲线是叠加层，可透明导出；变速本身作用于画面。",
        "en": "Curve at the left of the chest, 5px stroke, 10px dot. The slow part blends stored frames."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/038.txt"
  },
  {
    "id": "cam-freeze-frame",
    "index": 104,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 5,
    "kind": "footage",
    "group": "beat",
    "origId": "freeze-frame",
    "origNum": 40,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "定格",
      "en": "Freeze Frame"
    },
    "meaning": {
      "zh": "冻结一帧即可，口播里常用作强调。",
      "en": "One frame holds, with a border, a pause mark, and a line of type."
    },
    "prompt": {
      "zh": "定格时叠大字：「就是这一刻！」",
      "en": "This moment!"
    },
    "timing": {
      "zh": "在博主说到关键词或表情最高点时定格 0.8–1.2s，再继续播放。",
      "en": "Hold about 1.1s on the peak, then continue."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版在跳跃顶点停 1.4s（1.6s 停、3.0s 继续），定格期间画面四周出现 5px 蓝色边框，底部中央有白色圆角框里的暂停图标（两条蓝竖条），0.12s 淡入淡出，右上角显示 FREEZE。竖屏改编：选一个嘴型好看、表情兴奋的帧定格。蓝色边框改为内缩到安全区内的描边（x 72–900、y 288–1480，线宽 10–12px），或干脆不用边框。暂停图标不要放底部中央（底部 440px 是平台 UI），改放左上 x 72–200、y 300–420。定格时叠的大字放胸口区域 y 1080–1320，居中于 x 72–900，字号 96–130px。注意定格会让 5s 样片的后续内容被截短，需要从定格点继续时总时长会变长。",
        "en": "Stroke inside the safe zone. Pause mark at the upper left. Type on the chest."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/040.txt"
  },
  {
    "id": "cam-jump-cut",
    "index": 105,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 17,
    "kind": "footage",
    "group": "transition",
    "origId": "jump-cut",
    "origNum": 41,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "跳切",
      "en": "Jump Cut"
    },
    "meaning": {
      "zh": "口播去气口的核心手法，单段样片即可演示。",
      "en": "Hard cuts between timestamps, with a small zoom change."
    },
    "prompt": {
      "zh": "右上角时间码：「00:02 → 00:17 → 00:41」",
      "en": "Timecode jumps with each cut."
    },
    "timing": {
      "zh": "在句子之间的停顿、气口处硬切，每段 0.6–1.0s，连续 3–4 次。",
      "en": "Five cuts, each about 0.9s."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版同一机位同一构图，硬切无效果，5 个镜头每个 0.94s，人物左右位置和姿势（举手）跳变，右上角时钟 10:02→11:30 表示同一地点时间被跳过。竖屏改编：这是口播剪辑最典型的去停顿手法。把样片切成 4–5 段，删掉中间若干帧，让人物头部位置、嘴型突然跳一下。可在每次跳切时交替轻微放大 100%/108%，模拟剪映的「跳切放大」去重感。时间码放 x 600–900、y 300–370，等宽字体 36–40px。",
        "en": "Alternate 100% and 108%. Timecode sits in the upper safe zone."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/041.txt"
  },
  {
    "id": "cam-whip-pan",
    "index": 106,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 18,
    "kind": "footage",
    "group": "transition",
    "origId": "whip-pan",
    "origNum": 43,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "甩镜转场",
      "en": "Whip Pan Transition"
    },
    "meaning": {
      "zh": "用同一段样片的两个时间点做 A/B 即可演示甩镜。",
      "en": "A fast horizontal blur swaps two timestamps at the midpoint."
    },
    "prompt": {
      "zh": "字幕：「下一步：自动加字幕」",
      "en": "Whip across to the next beat."
    },
    "timing": {
      "zh": "在话题切换处，整段甩动 0.4–0.6s（竖屏比横版略短更利落），在模糊最强的中点换画面。",
      "en": "About 0.5s. Swap when the blur peaks."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版 0.8s 转场：前 0.4s 前一镜向右甩（yaw 0→+26°，二次缓入缓出），后 0.4s 后一镜从左侧甩入停住，在 50% 处直接替换，用 9 帧平均做运动模糊（±1.6 帧）。竖屏改编：竖屏宽度窄，横向甩动的位移相对更大，建议甩动位移约画面宽度的 60–100%（650–1080px），水平方向运动模糊 40–80px。A/B 两段都取同一段样片的两个时间点（例如 0.5s 附近和 3.5s 附近），在浏览器 canvas 里按时间取帧绘制；如需区分前后两段，可以顺带改变景别。",
        "en": "Travel about 80% of the width. Horizontal blur about 70px. A at 0.5s, B at 3.5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/043.txt"
  },
  {
    "id": "cam-cross-dissolve",
    "index": 107,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 19,
    "kind": "footage",
    "group": "transition",
    "origId": "cross-dissolve",
    "origNum": 44,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "交叉叠化（叠化转场）",
      "en": "Cross Dissolve"
    },
    "meaning": {
      "zh": "透明度过渡即可，单段样片取两段做 A/B。",
      "en": "The later frame fades over the earlier one."
    },
    "prompt": {
      "zh": "字幕：「回忆一下手动剪辑的日子」",
      "en": "Dissolve into the next beat."
    },
    "timing": {
      "zh": "在语气放缓、过渡到下一个话题时，叠化 0.6–1.0s。",
      "en": "About 0.8s."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版 1.5s 叠化（二次缓入缓出），前一镜保持完全不透明在下层，后一镜透明度 0→100% 叠在上面。竖屏改编：同样做法，时长缩短到 0.6–1.0s 更适合口播节奏。A/B 两段都取同一段样片的两个时间点，在 canvas 里用 globalAlpha 把后一段叠在前一段上。注意两个时间点人物位置差得多时叠化会出现「重影脸」，优先选头部位置相近的两个时间点；如需区分前后两段，可以顺带改变景别。",
        "en": "globalAlpha on the incoming frame, plus a small zoom so the faces do not sit exactly on top of each other."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/044.txt"
  },
  {
    "id": "cam-wipe",
    "index": 108,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 20,
    "kind": "footage",
    "group": "transition",
    "origId": "wipe",
    "origNum": 45,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "划像转场",
      "en": "Wipe"
    },
    "meaning": {
      "zh": "裁剪揭示即可，单段样片可做 A/B。",
      "en": "A vertical edge reveals the next timestamp."
    },
    "prompt": {
      "zh": "字幕：「手动剪辑 ➜ AI 剪辑」",
      "en": "Wipe from the earlier cut to the later one."
    },
    "timing": {
      "zh": "在对比「以前 / 现在」的两句话之间，划像 0.5–0.8s。",
      "en": "About 0.7s."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版 1.1s，竖直分界线从左侧画外（x=-4）移到右侧画外（x=543），三次缓入缓出；分界线左侧露出后一镜，右侧保留前一镜，是裁剪揭示而非推动；分界线是 4px 蓝色竖线，只在移动时显示。竖屏改编：竖向分界线从左到右扫过 1080px 宽度，竖线加粗到 8–10px。也可以改成从上到下的横向划像，竖屏纵向行程长，更有冲击力，建议作为竖屏默认方向之一。A/B 两段都取同一段样片的两个时间点，在 canvas 里用 clip() 裁剪后一段来揭示；如需区分前后两段，可以顺带改变景别。",
        "en": "clip() reveal and a 10px cobalt line. A at 0.5s, B at 3.5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/045.txt"
  },
  {
    "id": "cam-smash-cut",
    "index": 109,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 21,
    "kind": "footage",
    "group": "transition",
    "origId": "smash-cut",
    "origNum": 46,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "突切（硬切反差）",
      "en": "Smash Cut"
    },
    "meaning": {
      "zh": "硬切加构图和色调反差即可表现，不依赖声音。",
      "en": "A hard cut from a quiet, smaller frame to a tight tilted one."
    },
    "prompt": {
      "zh": "前：「以前剪一条口播要 2 小时」→ 突切 → 后：「现在 3 分钟！」",
      "en": "It took 2 hours. Then: now 3 minutes."
    },
    "timing": {
      "zh": "在铺垫句结束的瞬间无预兆硬切，切点后画面立刻进入高能状态，持续 1–1.5s。",
      "en": "Cut with no blend. The energetic side holds."
    },
    "specs": [
      {
        "zh": "底层是 5s 无声数字人样片（1080×1920，30fps）；样片里头顶约 y≈300，脸约在 x 300–800、y 350–950，胸口以下是毛衣。安全区 x 72–900、y 288–1480（底部留 440px、右侧留 180px）。 原版 2.4s 硬切，无转场效果，靠反差：前一镜安静，人物躺着睡觉，飘 z 字，左下音量条约 0–1/8；后一镜焦距 2.6 倍紧景、倾斜约 -7°，人物双手举起，18 条放射状蓝线，画面抖动（roll ±0.03rad），音量条接近满格。竖屏改编：A/B 两段都取同一段样片的两个时间点，A 取较平静的时间点（如闭眼或抿嘴的瞬间），并略缩小、降饱和；B 取兴奋张嘴的时间点，可以顺带改变景别，放大到 130–140% 成紧景，倾斜 -6~-8°，加轻微抖动和自绘放射线（从画面中心向外，避开脸部中央，放在脸周围）。音量条因为无声可以不放，或改成「能量条」装饰放在左侧 x 72–260、y 1250–1420。",
        "en": "A is smaller and duller. B is about 136%, tilted about 7 degrees, with rays around the face and an energy bar."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/046.txt"
  },
  {
    "id": "cam2-barrel-roll",
    "index": 110,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 8,
    "kind": "footage",
    "group": "camera",
    "origId": "barrel-roll",
    "origNum": 170,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "滚转镜头（横滚一整圈）",
      "en": "Barrel Roll"
    },
    "meaning": {
      "zh": "整幅画面绕人脸转满一圈，放大到竖屏四角始终盖住。",
      "en": "The frame rolls a full turn about the face. The scale keeps the corners covered."
    },
    "prompt": {
      "zh": "思路一转，全片都活了！",
      "en": "Roll a full turn. The whole idea turns over."
    },
    "timing": {
      "zh": "从 0.4s 开始，3.0s 内以 cubic ease-in-out 顺时针转满 360°，落回正向后停到片尾。",
      "en": "From 0.4s, ease through 3s, then hold upright."
    },
    "specs": [
      {
        "zh": "原作：相机位置固定，只绕光轴滚转 0→360°，整个画面绕中心转，转动中四角露出白色。竖屏改编：以人脸为旋转中心（约 (540,560)），画面绕该点滚转 360°。竖屏对角线约 2203px，滚到 90° 时要盖住四角需放大约 1.78 倍（1080→约 1920），所以全程预先放大到 180% 以上，四角才不会露边；如需保留原作'转动中露角'的感觉，可改用 120% 并让四角露出纯色底 #141418。整圈旋转会让人脸短暂倒置，适合放在兴奋的强调句上，不宜整段循环。",
        "en": "Pivot near the eyes. Pre-scale about 2.76 so a 9:16 frame covers its corners through the turn."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/170.txt"
  },
  {
    "id": "cam2-steadicam",
    "index": 111,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 9,
    "kind": "footage",
    "group": "camera",
    "origId": "steadicam",
    "origNum": 173,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "斯坦尼康稳定跟拍",
      "en": "Steadicam"
    },
    "meaning": {
      "zh": "低频起伏加缓慢推近，用来和手持的快抖分开。",
      "en": "A slow bob and a gentle push. Not a handheld shake."
    },
    "prompt": {
      "zh": "稳稳地，跟着你的节奏走",
      "en": "Stay steady and follow the rhythm."
    },
    "timing": {
      "zh": "全片 0–5s 持续，低频起伏不停；同时叠加一个很慢的推近 100%→106%。",
      "en": "The whole 5s. Two vertical cycles, one sideways cycle, and a slow push."
    },
    "specs": [
      {
        "zh": "原作：相机匀速前进 1.7m/s，叠加低频正弦起伏：高度 ±3.5cm（每周期 2 次）、左右 ±5cm、偏航 ±0.012rad、滚转 ±0.006rad，区别于手持的快速不规则抖动。竖屏改编：画面放大到 108%，叠加低频正弦：上下 ±14px（5s 内约 2 个周期）、左右 ±10px（5s 内 1 个周期）、旋转 ±0.35°，外加缓慢推近到 106%，模拟平稳前移。人脸在中上部，起伏幅度要小，避免晕眩。不要用随机抖动，否则就成了手持。",
        "en": "Start at 108%. About ±14px vertical, ±10px horizontal, ±0.35 degrees. Sine only."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/173.txt"
  },
  {
    "id": "cam2-pov-shot",
    "index": 112,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 2,
    "kind": "overlay",
    "group": "layout",
    "origId": "pov-shot",
    "origNum": 179,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "主观镜头（POV）",
      "en": "POV Shot"
    },
    "meaning": {
      "zh": "用走路起伏加 'POV：' 字幕表达'以观众视角看'，不是真正的第一人称画面。",
      "en": "A light walking bob plus a POV line. No viewfinder and no REC mark."
    },
    "prompt": {
      "zh": "POV：你第一次用 AI 剪口播",
      "en": "POV: your first AI edit."
    },
    "timing": {
      "zh": "第一帧起顶部出现 'POV：' 字幕，全片保持；人物表情兴奋的地方（约 2.5–3.5s）叠加轻微走路起伏。",
      "en": "The line stays up. The bob runs the whole time."
    },
    "specs": [
      {
        "zh": "原作：以角色眼睛高度前进，带走路上下起伏（±3cm，6 次/周期）和轻微滚转；画面下方两个角伸进一双蓝色的手，右手拿白色手机；前方人物在 1.6–3.4s 挥手。每格外圈的四角取景框、REC 点和右上读数是画廊演示框。竖屏改编：不画手（原作的手是蓝色几何造型，风格不搭，而且会压住底部平台 UI 区），也不搬取景框四角和 REC。第一人称感靠两点：底层画面加轻微走路起伏，上下 ±8px、旋转 ±0.4°，频率约每秒 1.3 次；顶部安全区内 y 300–380、居中于 x 72–900 放字幕 'POV：你第一次用 AI 剪口播'，字号 60px 粗体白字加黑色描边 4px。",
        "en": "About ±8px and ±0.4 degrees at 1.3 Hz. Caption in the top safe band. No hands."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/179.txt"
  },
  {
    "id": "cam2-extreme-close-up",
    "index": 113,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 10,
    "kind": "footage",
    "group": "camera",
    "origId": "extreme-close-up",
    "origNum": 184,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "大特写（推到眼部）",
      "en": "Extreme Close-up"
    },
    "meaning": {
      "zh": "从中近景推到眼睛占满画面宽度的大部分。",
      "en": "The frame pushes in until the eyes fill most of the width."
    },
    "prompt": {
      "zh": "盯住这个细节",
      "en": "Watch this detail."
    },
    "timing": {
      "zh": "0.3s 起从中近景开始推，2.6s 内推到眼部大特写（cubic ease-in-out），之后停住到片尾。",
      "en": "Push for 2.6s from 0.3s, then hold."
    },
    "specs": [
      {
        "zh": "原作：相机不动，焦距 610→2040px（约 3.3 倍，显示 44mm→148mm），从整张脸的近景推到只有眼睛填满画面，背景虚化。竖屏改编：以双眼中点为缩放中心（约 (540,520)），画面从 100% 放大到约 300%，让双眼横跨画面宽度的大部分。300% 放大会明显损失清晰度（源为 1080p），建议上限 260–300%，或对放大后的画面做轻锐化。推到最后嘴部会出画，口型展示随之消失，所以适合放在一句强调的结尾。可选右上安全区放 '中近景 → 大特写' 32px 小字。",
        "en": "Anchor on the eyes. Scale to 280%. A small label sits in the upper safe zone."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/184.txt"
  },
  {
    "id": "cam2-insert-shot",
    "index": 114,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 22,
    "kind": "footage",
    "group": "transition",
    "origId": "insert-shot",
    "origNum": 185,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "插入镜头（同场景细节）",
      "en": "Insert Shot"
    },
    "meaning": {
      "zh": "细节取自同一场景（领夹麦），符合插入镜头定义。",
      "en": "A hard cut to the lav mic already in the shot, then back."
    },
    "prompt": {
      "zh": "看这里：领夹麦",
      "en": "Look: the lav mic."
    },
    "timing": {
      "zh": "主画面 0–2.0s；2.0s 硬切到细节，持续 1.2s 到 3.2s；3.2s 硬切回主画面到 5.0s。",
      "en": "Wide until 2.0s, the mic for 1.2s, then wide again."
    },
    "specs": [
      {
        "zh": "原作：主镜头 A 中人物站着，手腕上有表；1.6–2.9s 硬切到同一场景里手腕表的大特写（秒针转一圈），底部时间带分 A/细节/A 三段。竖屏改编：细节选样片里已有的领夹麦（胸口位置约 (470,1280)）。细节段把画面以领夹麦为中心放大约 280%，让领夹麦居中在 y≈900；同时在细节左上 x 72–420、y 300–370 放白色圆角标签 '看这里：领夹麦' 40px。底部时间带不搬（平台 UI 区）。细节段是放大裁切，口型不在画面内，1.2s 即可。",
        "en": "A 280% crop centers the mic. The label sits in the upper left of the safe zone."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/185.txt"
  },
  {
    "id": "cam2-morph-cut",
    "index": 115,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 23,
    "kind": "footage",
    "group": "transition",
    "origId": "morph-cut",
    "origNum": 186,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "变形剪切（无缝跳剪）",
      "en": "Morph Cut"
    },
    "meaning": {
      "zh": "同一段样片里剪掉一小段即可制造接缝，能演示无缝跳剪。",
      "en": "A short crossfade and blur stands in for a morph across a cut pause."
    },
    "prompt": {
      "zh": "停顿自动抹平，接缝看不见",
      "en": "Smooth the pause so the join disappears."
    },
    "timing": {
      "zh": "把样片 2.2–2.6s 这一小段当作被删掉的停顿：前段 0–2.2s 与后段 2.6–5.0s 相接，接缝处 0.4s（前后各 0.2s）做变形过渡。",
      "en": "The join occupies 2.2s to 2.6s."
    },
    "specs": [
      {
        "zh": "原作：同一人物两段拍摄，位置和姿态不同（x -0.4m→+0.35m，手臂角度 -0.45→+0.55rad），在 2.0–2.45s（0.45s）内把位置插值并用二次 ease-in-out，两段姿态在同一插值位置交叉溶解，同时全画面加 sin(qπ)×2.2px 模糊柔化接缝，区别于位置直接跳的 Jump cut。竖屏改编：对人物画面在接缝前后 0.2s 做光流变形（或面部关键点网格变形）加交叉溶解，人物位置从上一段的位置平滑过渡到下一段的位置，过渡中整画面加 3–4px 模糊（1080p 下比原作 2.2px 略强）。可用于展示'去停顿'卖点。",
        "en": "Two timestamps of this clip, a 4px blur, and a small slide. The canvas has no optical flow."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/186.txt"
  },
  {
    "id": "cam2-fade-to-black",
    "index": 116,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 24,
    "kind": "overlay",
    "group": "transition",
    "origId": "fade-to-black",
    "origNum": 187,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "淡出黑场",
      "en": "Fade to Black"
    },
    "meaning": {
      "zh": "A 淡到全黑，再从全黑淡入 B。黑场上不放字。",
      "en": "Picture A dips to black, then picture B comes up. The black holds no type."
    },
    "prompt": {
      "zh": "手动剪 2 小时？→ 现在 3 分钟搞定！",
      "en": "Two hours by hand? Then: three minutes now."
    },
    "timing": {
      "zh": "A 段：样片 0–2.0s。1.2–2.0s 画面 A 淡到全黑（二次 ease-in-out）；2.0–2.3s 全黑，在 2.1s 黑场中硬切换成 B；B 段：样片 3.0–5.0s（表情最兴奋的一段），2.3–3.1s 从黑场淡入 B；3.1–5.0s B 正常播放。",
      "en": "Fade out from 1.2s to 2.0s, hold black to 2.3s, fade in by 3.1s."
    },
    "specs": [
      {
        "zh": "原作：1.4–2.6s 黑色 #141418 以 0→100% 盖住画面 A，2.6–3.1s 全黑并在黑中换到画面 B，3.1–4.3s 黑 100%→0 淡入 B；取景器角标仍叠在黑场上。竖屏改编：A/B 用同一段样片的两个时间点：A 取样片 0–2.0s，B 取样片 3.0–5.0s，B 可选放大 110% 让前后有区别。用一层全屏 1080×1920 的纯色 #141418 叠加层控制透明度，0→100%→0，canvas 里直接叠色即可，是可导出透明的叠加层。不用标题卡或黑场文字。字幕两句分别放在 A 段和 B 段的胸口区 y 1080–1260，居中于 x 72–900，字号 64–72px 白字黑描边。取景器角标不搬。",
        "en": "A is near 1s. B is near 3.5s and slightly larger. Black is #141418. Type stays off the black."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/187.txt"
  },
  {
    "id": "cam2-iris-out",
    "index": 117,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 25,
    "kind": "overlay",
    "group": "transition",
    "origId": "iris-out",
    "origNum": 188,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "圈出（圆形收束）",
      "en": "Iris Out"
    },
    "meaning": {
      "zh": "圆窗收到脸上变成全黑，再从全黑圈入 B。黑场上不放字。",
      "en": "A circle closes on the face to black, then opens on the later frame. The black holds no type."
    },
    "prompt": {
      "zh": "关注我，下期继续！",
      "en": "Follow for the next one."
    },
    "timing": {
      "zh": "A 段：样片 0–2.4s。1.2–2.4s 圆形窗口从全屏收到 0（二次 ease-in-out），收在人物脸上；2.4–2.7s 全黑，在 2.5s 黑场中硬切换成 B；B 段：样片 3.0s 起，2.7–3.8s 圆形窗口从 0 张开到全屏（圈入）；3.8–5.0s B 正常播放。",
      "en": "Close from 1.2s to 2.4s, hold black to 2.7s, open by 3.8s."
    },
    "specs": [
      {
        "zh": "原作：圆形窗口以当前画面主体为中心（A 为人物头部，B 为车），半径 340px→0，圆外黑色 #141418，圆边有 2px 蓝色描边；之后黑场中换画面再圈入。竖屏改编：A/B 用同一段样片的两个时间点：A 取样片 0–2.4s，B 取样片 3.0s 起，B 可选放大 110%。圆心放在人脸中心约 (540,560)。起始半径要盖住整个竖屏，从圆心到最远角 (1080,1920) 约 1463px，取 1500px。用 canvas 偶奇填充的全屏矩形减圆做遮罩，圆外 #141418，圆边 4px 描边（白色或品牌色）。圈出和圈入都做，构成一次完整的 A→B 转场。字幕放胸口区 y 1080–1260，居中于 x 72–900，字号 72px，在圈出前出现、圈入后保留。",
        "en": "Center on the face. Radius from 1500px to 0 and back. A 4px light stroke. Type only while the circle is wide."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/188.txt"
  },
  {
    "id": "cam2-montage",
    "index": 118,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 6,
    "kind": "footage",
    "group": "beat",
    "origId": "montage",
    "origNum": 192,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "蒙太奇（快切段落）",
      "en": "Montage"
    },
    "meaning": {
      "zh": "是用同一素材不同裁切模拟的蒙太奇，机位变化有限，但快切节奏和日期跳跃能表达出来。",
      "en": "Six hard cuts with different crops, and a day label that jumps."
    },
    "prompt": {
      "zh": "第 1 天 → 第 7 天 → 第 30 天",
      "en": "Day 1 through day 30."
    },
    "timing": {
      "zh": "5s 内切 6 段，每段约 0.83s，切点 0 / 0.83 / 1.67 / 2.5 / 3.33 / 4.17s，全部硬切 0 帧；右上角日期随段跳 '第 1 天→第 3 天→第 7 天→第 12 天→第 20 天→第 30 天'。",
      "en": "Cuts at 0, 0.83, 1.67, 2.5, 3.33 and 4.17s."
    },
    "specs": [
      {
        "zh": "原作：7 个短镜头直切（0.75/0.7/0.65/0.65/0.65/0.6/0.7s），每个镜头机位、高度、焦距都不同（跟拍跑者、跳跃、日出、仰拍举手、城市行走、环绕、旗前举手），右上日期 DAY 1→30，底部时间带 7 段、当前段蓝色。与 Jump cut 区别：Jump cut 保持同一构图。竖屏改编：只有一段样片，用同一段的不同裁切和缩放假装不同机位：100% 原构图 / 130% 推近脸 / 115% 偏左裁 / 160% 眼部 / 110% 偏低取胸口 / 140% 偏右裁，6 段硬切，每段取样片不同时间点以增加变化。右上安全区 x 600–900、y 300–372 放日期标签 44px 粗体白字黑描边。底部时间带不搬。",
        "en": "Crops stand in for different setups. The day label sits in the upper right of the safe zone."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/192.txt"
  },
  {
    "id": "lp-parallax-scrolling",
    "index": 119,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 5,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "parallax-scrolling",
    "origNum": 73,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "多层视差标题卡",
      "en": "Parallax title card"
    },
    "meaning": {
      "zh": "标题卡停在人物下方，底纹、山形和文字以不同速度上移。",
      "en": "A title card sits below the face. The ground, the hills, and the type rise at different speeds."
    },
    "prompt": {
      "zh": "标题卡：「AI 剪辑，一个人就是一支团队」，副标：3 个我每天都在用的工作流",
      "en": "Title card: one person, a whole team. Subtitle: three workflows I use every day."
    },
    "timing": {
      "zh": "开场后约 0.2 秒入场，0.8 秒内上移 120px，各层按 0.15、0.4、0.7、1.0 的系数走，停留后在 3.7 秒淡出。",
      "en": "Enters just after the open, rises 120px over 0.8s at speeds 0.15, 0.4, 0.7 and 1.0, then fades after the hold."
    },
    "specs": [
      {
        "zh": "760×280 的透明卡放在 x 100、y 980，避开脸部 y 400–900。山和圆是自制矢量。",
        "en": "A 760 by 280 card at x 100, y 980, below the face. Hills and the circle are drawn vectors."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/073.txt"
  },
  {
    "id": "lp-fade-in-on-scroll",
    "index": 120,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 4,
    "kind": "overlay",
    "group": "points",
    "origId": "fade-in-on-scroll",
    "origNum": 74,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "要点依次浮入",
      "en": "Staggered fade-up reveal"
    },
    "meaning": {
      "zh": "三张要点卡从下巴下方依次上浮，讲完一起淡出。",
      "en": "Three point cards rise in from below the chin, then fade out together."
    },
    "prompt": {
      "zh": "三个要点：1 先定风格　2 再切节奏　3 最后加包装",
      "en": "Three points: set the look, cut the pace, wrap the edit."
    },
    "timing": {
      "zh": "每张 0.7 秒从下方 40px 淡入，上一条保留，段末 0.3 秒一起淡出。",
      "en": "Each card fades up 40px in 0.7s. Earlier cards stay. All fade at the end."
    },
    "specs": [
      {
        "zh": "三张 760×120 圆角卡，x 72，从 y 1000 往下排，左侧 64px 数字徽章。",
        "en": "Three 760 by 120 cards from y 1000, with a 64px number badge."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/074.txt"
  },
  {
    "id": "lp-sticky-header",
    "index": 121,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 6,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "sticky-header",
    "origNum": 75,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "常驻话题条",
      "en": "Pinned topic bar"
    },
    "meaning": {
      "zh": "一条半透明话题条贴在安全区顶边，换话题时改字。",
      "en": "A translucent topic bar pins to the top of the safe area and changes line when the topic changes."
    },
    "prompt": {
      "zh": "话题条常驻：「口播剪辑 · 第 2 步：去口癖」",
      "en": "Pinned topic: Talking-head edit, step 2, cut the filler."
    },
    "timing": {
      "zh": "约 0.2 秒从顶部滑入，带 12px 阴影，中段换两次字，片尾滑出。",
      "en": "Slides in from the top around 0.2s with a 12px shadow, swaps the line twice, then slides out."
    },
    "specs": [
      {
        "zh": "828×64，x 72–900，y 296。左侧 40px 方标，文字 34px，右侧不放按钮。",
        "en": "828 by 64 at y 296. A 40px mark on the left, 34px type, no button on the right."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/075.txt"
  },
  {
    "id": "lp-pinning",
    "index": 122,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 5,
    "kind": "overlay",
    "group": "points",
    "origId": "pinning",
    "origNum": 76,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "步骤计数翻页",
      "en": "Pinned step counter"
    },
    "meaning": {
      "zh": "左下角的步骤数字向上翻三次，旁边的橙条跟着填满。",
      "en": "The step number in the lower left rolls up three times, and the orange bar fills with it."
    },
    "prompt": {
      "zh": "第 1 步：录素材 → 第 2 步：粗剪 → 第 3 步：加字幕",
      "en": "Step 1 record, step 2 rough cut, step 3 add captions."
    },
    "timing": {
      "zh": "0.4 秒、1.7 秒、3.05 秒各翻一次，每次 0.35 秒。",
      "en": "Rolls at 0.4s, 1.7s and 3.05s, 0.35s each."
    },
    "specs": [
      {
        "zh": "步骤徽章在 x 72、y 1100，数字 108px，左侧 6×200 橙色条，说明文字不超过 x 900。",
        "en": "Badge at x 72, y 1100. A 6 by 200 orange bar. The caption stays left of x 900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/076.txt"
  },
  {
    "id": "lp-horizontal-scroll",
    "index": 123,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 6,
    "kind": "overlay",
    "group": "points",
    "origId": "horizontal-scroll",
    "origNum": 77,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "横滑卡片走马灯",
      "en": "Horizontal card carousel"
    },
    "meaning": {
      "zh": "四张工具卡在下巴下方匀速向左滑过。",
      "en": "Four tool cards slide left in a straight line below the chin."
    },
    "prompt": {
      "zh": "我常用的 4 个 AI 剪辑工具，从左往右看",
      "en": "Four AI editing tools, read from left to right."
    },
    "timing": {
      "zh": "约 4 秒线性走完 708px，然后 0.3 秒淡出。",
      "en": "Linear travel of 708px over about 4s, then a 0.3s fade."
    },
    "specs": [
      {
        "zh": "四张 360×300 卡，间距 32px，窗口 x 72–900、y 1050–1350。",
        "en": "Four 360 by 300 cards, 32px apart, in a window at y 1050."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/077.txt"
  },
  {
    "id": "lp-scroll-snap",
    "index": 124,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 26,
    "kind": "footage",
    "group": "transition",
    "origId": "scroll-snap",
    "origNum": 78,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "整屏上推切换",
      "en": "Snap push-up transition"
    },
    "meaning": {
      "zh": "先轻轻上抬，再把下一帧从底部整屏推上来。两帧都是同一条样片。",
      "en": "A small lift, then the next frame pushes up to fill the screen. Both frames are the same clip."
    },
    "prompt": {
      "zh": "切到下一个话题：说完工具，我们来看数据",
      "en": "Push up into the next topic."
    },
    "timing": {
      "zh": "2.05 秒先上抬 34px，2.4 秒起用约 0.75 秒把整屏推上去。",
      "en": "A 34px lift at 2.05s, then a full-frame push from 2.4s."
    },
    "specs": [
      {
        "zh": "A 取约 1.0 秒，B 取约 3.5 秒。样片不到规格里的 0:19，所以用 5 秒内的两个时间点。",
        "en": "Frame A is about 1.0s and frame B is about 3.5s of the same clip."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/078.txt"
  },
  {
    "id": "lp-scroll-progress-bar",
    "index": 125,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 7,
    "kind": "overlay",
    "group": "beat",
    "origId": "scroll-progress-bar",
    "origNum": 79,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "口播进度条",
      "en": "Speech progress bar"
    },
    "meaning": {
      "zh": "顶边一条进度按四步走完，不显示百分比。",
      "en": "A bar along the top fills in four steps, with no percent numerals."
    },
    "prompt": {
      "zh": "进度条跟着讲解，一共分 4 个部分",
      "en": "A progress bar in four parts, with no percent numerals."
    },
    "timing": {
      "zh": "每步 0.45 秒推进、再停 0.4 秒，满格后淡出。",
      "en": "Each step moves for 0.45s and holds 0.4s, then the bar fades."
    },
    "specs": [
      {
        "zh": "x 72–900，y 296，高 8px。四个圆点标出章节。",
        "en": "8px bar at y 296, x 72 to 900, with four chapter dots."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/079.txt"
  },
  {
    "id": "lp-highlighter-animation",
    "index": 126,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 12,
    "kind": "overlay",
    "group": "keyword",
    "origId": "highlighter-animation",
    "origNum": 80,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "荧光笔划重点",
      "en": "Highlighter swipe"
    },
    "meaning": {
      "zh": "字幕关键词后面拉出一条亮黄线。",
      "en": "A yellow bar draws behind the keyword in the caption."
    },
    "prompt": {
      "zh": "这个方法，能让你的剪辑效率提升 3 倍",
      "en": "This method makes the edit 3x faster."
    },
    "timing": {
      "zh": "第一处约 0.85 秒起 0.8 秒画完，第二处约 2.55 秒再画，句末淡出。",
      "en": "The first swipe starts near 0.85s and draws over 0.8s. A second swipe starts near 2.55s."
    },
    "specs": [
      {
        "zh": "字幕在 y 1220 一带，x 不超过 900。线高 24px，颜色 #FFD84D，画在字后面。",
        "en": "Captions around y 1220, left of x 900. The bar is 24px and #FFD84D, behind the type."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/080.txt"
  },
  {
    "id": "lp-hover-lift",
    "index": 127,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 7,
    "kind": "overlay",
    "group": "points",
    "origId": "hover-lift",
    "origNum": 81,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "卡片抬升高亮",
      "en": "Card lift highlight"
    },
    "meaning": {
      "zh": "讲到哪一张，哪一张抬起，其余变暗。",
      "en": "The card being talked about lifts, and the others dim."
    },
    "prompt": {
      "zh": "三种方案：A 单人快剪、B 团队协作、C 全自动，我最推荐 B",
      "en": "Three options: solo, team, auto. Team is the pick."
    },
    "timing": {
      "zh": "每张被讲到时 0.3 秒上抬 14px，阴影从 6px 扩到 22px，其余降到 60% 亮度。",
      "en": "The active card lifts 14px in 0.3s. Shadow blur goes from 6px to 22px. The others drop to 60%."
    },
    "specs": [
      {
        "zh": "三张 236×300 横排，x 72–828，y 1080。阴影用带透明度的投影，不垫白底。",
        "en": "Three 236 by 300 cards at y 1080. The shadow keeps its own alpha."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/081.txt"
  },
  {
    "id": "lp-image-zoom-on-hover",
    "index": 128,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 3,
    "kind": "overlay",
    "group": "layout",
    "origId": "image-zoom-on-hover",
    "origNum": 82,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "画框内缓推",
      "en": "In-frame slow push-in"
    },
    "meaning": {
      "zh": "画框不动，框里的画面慢慢推近并停住。",
      "en": "The frame stays put. The picture inside eases closer and holds."
    },
    "prompt": {
      "zh": "看这张素材图——细节都在这里",
      "en": "Look at this frame. The detail is here."
    },
    "timing": {
      "zh": "0.2 秒入场，0.5 秒内从 1 推到 1.15，之后保持，话题结束淡出。",
      "en": "Enters at 0.2s, pushes from 1 to 1.15 over 0.5s, holds, then fades."
    },
    "specs": [
      {
        "zh": "560×420 圆角框，x 72、y 1040。框内是这条样片的裁切，不用第三方照片。",
        "en": "A 560 by 420 frame at y 1040. The picture is a crop of this clip."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/082.txt"
  },
  {
    "id": "lp-cursor-follower",
    "index": 129,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 12,
    "kind": "overlay",
    "group": "sticker",
    "origId": "cursor-follower",
    "origNum": 83,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "跟手光圈指示",
      "en": "Pointer with trailing ring"
    },
    "meaning": {
      "zh": "手指贴纸在要点之间移动，橙色光圈慢半拍跟着。",
      "en": "A finger sticker moves between points. An orange ring follows a beat behind."
    },
    "prompt": {
      "zh": "看这里——数据在这一栏，再往右看转化率",
      "en": "Look here, then further right."
    },
    "timing": {
      "zh": "每次移动约 0.5 秒以上，光圈每帧追 12%，说完淡出。",
      "en": "Each move eases. The ring closes 12% of the gap every frame, then fades."
    },
    "specs": [
      {
        "zh": "手指约 56px，光圈 64px。路径在 y 1160–1360、x 180–760，不盖脸。",
        "en": "A finger near 56px and a 64px ring. The path stays at y 1160 to 1360, off the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/083.txt"
  },
  {
    "id": "lp-magnetic-button",
    "index": 130,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 13,
    "kind": "overlay",
    "group": "sticker",
    "origId": "magnetic-button",
    "origNum": 84,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "吸附弹回按钮",
      "en": "Magnetic snap-back button"
    },
    "meaning": {
      "zh": "手指靠近时按钮被吸过去，离开后按弹性公式弹回。",
      "en": "The button leans toward the finger, then springs back when the finger leaves."
    },
    "prompt": {
      "zh": "点一下关注——按钮自己都想被你点",
      "en": "Tap follow. The button leans in."
    },
    "timing": {
      "zh": "手指进入 110px 后按钮每帧偏移 18%，上限是距离的 35%。离开后约 1.1 秒弹回。",
      "en": "Inside 110px the button eases 18% per frame, capped at 35% of the offset, then springs back over about 1.1s."
    },
    "specs": [
      {
        "zh": "按钮 360×96，x 72、y 1280。手指贴纸从左侧进入再向右离开。",
        "en": "A 360 by 96 button at y 1280. The finger enters from the left and leaves to the right."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/084.txt"
  },
  {
    "id": "lp-ripple-effect",
    "index": 131,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 14,
    "kind": "overlay",
    "group": "sticker",
    "origId": "ripple-effect",
    "origNum": 85,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "点击涟漪提示",
      "en": "Tap ripple indicator"
    },
    "meaning": {
      "zh": "点在「关注」上，按钮里溅开一圈白涟漪。",
      "en": "A white ripple spreads inside the follow button on the tap."
    },
    "prompt": {
      "zh": "来，点一下关注，下期更精彩",
      "en": "Tap follow for the next one."
    },
    "timing": {
      "zh": "约 1.05 秒和 2.85 秒各点一次。涟漪 0.6 秒扩到按钮边缘，透明度从 0.4 收到 0。",
      "en": "Taps near 1.05s and 2.85s. The ripple reaches the button edge in 0.6s and fades from 0.4."
    },
    "specs": [
      {
        "zh": "按钮 360×96，x 72、y 1280，文字 44px。涟漪裁在按钮里，旁边有手指贴纸。",
        "en": "A 360 by 96 button at y 1280, 44px type. The ripple is clipped to the button, with a finger sticker."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/085.txt"
  },
  {
    "id": "lp-underline-animation",
    "index": 132,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 13,
    "kind": "overlay",
    "group": "keyword",
    "origId": "underline-animation",
    "origNum": 86,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "下划线划出",
      "en": "Underline draw-on"
    },
    "meaning": {
      "zh": "关键词下面的橙线从左画出，再说完从左收回。",
      "en": "An orange line draws under the keyword, then retracts from the left."
    },
    "prompt": {
      "zh": "先别急着加特效，先把节奏剪对",
      "en": "Do not rush the effects. Cut the pace right."
    },
    "timing": {
      "zh": "0.3 秒从左画出，说完后 0.3 秒左端向右收回。两个词依次来。",
      "en": "Draws on in 0.3s, then the left end retracts over 0.3s. Two words, one after the other."
    },
    "specs": [
      {
        "zh": "线高 6px，颜色 #FF5A2C，在基线下方 12px。字幕不超过 x 900。",
        "en": "A 6px line in #FF5A2C, 12px under the baseline, left of x 900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/086.txt"
  },
  {
    "id": "lp-before-after-slider",
    "index": 133,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 4,
    "kind": "overlay",
    "group": "layout",
    "origId": "before-after-slider",
    "origNum": 87,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "前后对比擦除",
      "en": "Before/after wipe slider"
    },
    "meaning": {
      "zh": "同一帧左边去色、右边保留颜色，分割线来回拖。",
      "en": "The same frame is grey on the left and in color on the right. The divider travels back and forth."
    },
    "prompt": {
      "zh": "看看调色前后的差别——左边是原片，右边是调完以后",
      "en": "Before on the left, after on the right."
    },
    "timing": {
      "zh": "0.55 秒起到 20%，再到 82%，然后回到中间，段末淡出。",
      "en": "Moves to 20%, then to 82%, then back to the center, and fades."
    },
    "specs": [
      {
        "zh": "对比框 828×460，y 1000，x 72–900。分割线 4px，手柄 64px。左半边是同一帧去色。",
        "en": "An 828 by 460 frame at y 1000. A 4px divider and a 64px handle. The left half is the same frame in grey."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/087.txt"
  },
  {
    "id": "lp-exit-intent-popup",
    "index": 134,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 8,
    "kind": "overlay",
    "group": "points",
    "origId": "exit-intent-popup",
    "origNum": 88,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "弹窗提示卡",
      "en": "Pop-up prompt card"
    },
    "meaning": {
      "zh": "下半屏压暗，福利卡从人物下方弹出。脸不压暗。",
      "en": "The lower half dims and an offer card pops up below the person. The face stays undimmed."
    },
    "prompt": {
      "zh": "限时福利：评论区回复「模板」，领我的剪辑模板包",
      "en": "Reply template in the comments to get the editing pack."
    },
    "timing": {
      "zh": "1.35 秒压暗并弹出，停留到约 3.7 秒，再 0.3 秒淡出。",
      "en": "Dims and pops at 1.35s, holds until about 3.7s, then fades."
    },
    "specs": [
      {
        "zh": "弹窗 720×260，x 180–900，y 1060。暗层只盖 y 960 以下。",
        "en": "A 720 by 260 card at y 1060. The dim starts at y 960."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/088.txt"
  },
  {
    "id": "lp-preloader",
    "index": 135,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 3,
    "kind": "overlay",
    "group": "cta",
    "origId": "preloader",
    "origNum": 89,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "加载百分比开场",
      "en": "Loading-percent opener"
    },
    "meaning": {
      "zh": "人物先缩小留在画面里，百分比跑完后再放大回来。",
      "en": "The presenter shrinks and stays visible while the percent runs, then grows back."
    },
    "prompt": {
      "zh": "正在生成你的第一支爆款剪辑 0% → 100%",
      "en": "Building your first cut, from 0% to 100%."
    },
    "timing": {
      "zh": "0 到 1.75 秒百分比先快后慢走到 100，随后 0.55 秒人物放大，字淡掉。",
      "en": "The percent runs to 100 by 1.75s, then the presenter grows back over about 0.55s."
    },
    "specs": [
      {
        "zh": "全屏深色底，但人物缩到约一半，脸一直看得见。数字在缩小后的身体下方。",
        "en": "A dark full frame, with the presenter at about half size so the face stays visible. The number sits below the shrunk body."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/089.txt"
  },
  {
    "id": "lp-lazy-loading",
    "index": 136,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 9,
    "kind": "overlay",
    "group": "points",
    "origId": "lazy-loading",
    "origNum": 90,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "素材加载骨架渐显",
      "en": "Skeleton-to-image reveal"
    },
    "meaning": {
      "zh": "三张灰卡先转圈，再淡出这条样片的裁切。",
      "en": "Three grey cards spin, then fade in a crop of this clip."
    },
    "prompt": {
      "zh": "三张素材图，依次生成出来",
      "en": "Three shots, generated one after another."
    },
    "timing": {
      "zh": "每张先转 0.45 秒，再 0.35 秒淡入，三张错开约 0.7 秒。",
      "en": "Each card spins for 0.45s, fades in over 0.35s, staggered by about 0.7s."
    },
    "specs": [
      {
        "zh": "三张 236×300，x 72–828，y 1080。转圈直径 44px。画面来自这条样片。",
        "en": "Three 236 by 300 cards at y 1080. The spinner is 44px across. The pictures are this clip."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/090.txt"
  },
  {
    "id": "lp-infinite-scroll",
    "index": 137,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 10,
    "kind": "overlay",
    "group": "points",
    "origId": "infinite-scroll",
    "origNum": 91,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "列表追加加载更多",
      "en": "Load-more list append"
    },
    "meaning": {
      "zh": "列表先出三条，转完圈再追加三条。",
      "en": "The list starts with three rows, then appends three more after a spinner."
    },
    "prompt": {
      "zh": "还有更多案例——再给你加 3 个",
      "en": "Three more cases, appended."
    },
    "timing": {
      "zh": "先显示 3 条，约 1.7 秒开始转圈，2.55 秒起新的三条各自淡入并上移。",
      "en": "Three rows first. A spinner from about 1.7s. Three new rows fade up from 2.55s."
    },
    "specs": [
      {
        "zh": "行高 84px，行距 100px，窗口 y 1000–1440。追加 3 行时整体上移 300px。",
        "en": "Rows are 84px with a 100px pitch. Appending three rows shifts the list up 300px."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/091.txt"
  },
  {
    "id": "lp-page-transition",
    "index": 138,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 27,
    "kind": "overlay",
    "group": "transition",
    "origId": "page-transition",
    "origNum": 92,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "色幕擦除转场",
      "en": "Color-panel wipe transition"
    },
    "meaning": {
      "zh": "橙色幕从左盖过来时人物缩在幕上，幕完全盖住时换成另一帧。",
      "en": "An orange panel wipes in from the left with the presenter shrunk on top, and the frame swaps while it covers."
    },
    "prompt": {
      "zh": "接下来，说说第二个坑",
      "en": "Wipe into the next point."
    },
    "timing": {
      "zh": "2.3 秒到 3.35 秒：幕从左进入，盖住时硬切，再向右离开。",
      "en": "From 2.3s to 3.35s the panel enters from the left, the frame swaps under it, then it exits right."
    },
    "specs": [
      {
        "zh": "人物缩到约一半留在幕上，脸不被色块盖住。A 约 1.0 秒，B 约 3.5 秒。",
        "en": "The presenter shrinks to about half size on the panel. Frame A is about 1.0s, frame B about 3.5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/092.txt"
  },
  {
    "id": "lp-smooth-scroll",
    "index": 139,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 11,
    "kind": "overlay",
    "group": "points",
    "origId": "smooth-scroll",
    "origNum": 93,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "目录点击平滑跳转",
      "en": "Anchor-jump smooth scroll"
    },
    "meaning": {
      "zh": "窗口里的介绍页滑到价格，再滑回顶部。",
      "en": "A card window slides to the price section, then back to the top."
    },
    "prompt": {
      "zh": "点「价格」——页面滑到价格部分，再点箭头回到最前面",
      "en": "Tap Price and the card slides there, then the arrow returns to the top."
    },
    "timing": {
      "zh": "0.9 秒起用 1.05 秒下滑 296px，3.05 秒起用 1.05 秒滑回。滚动超过 60px 时右下角箭头淡入。",
      "en": "Slides 296px over 1.05s from 0.9s, returns over 1.05s from 3.05s. The arrow fades in after 60px."
    },
    "specs": [
      {
        "zh": "内容窗 760×400，x 72、y 1020。回顶按钮在窗口右下，不进入右侧 180px 平台栏。",
        "en": "A 760 by 400 window at y 1020. The back-to-top button stays inside the window."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/093.txt"
  },
  {
    "id": "lp-marquee",
    "index": 140,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 7,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "marquee",
    "origNum": 94,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "滚动字幕带",
      "en": "Ticker marquee band"
    },
    "meaning": {
      "zh": "下巴下方一条深色字带匀速向左循环。",
      "en": "A dark ticker under the chin loops to the left at a steady speed."
    },
    "prompt": {
      "zh": "滚动文字：口播剪辑 · 字幕包装 · 数字人 · 模板 · AI 工具",
      "en": "Ticker: talking head, captions, avatar, templates, AI tools."
    },
    "timing": {
      "zh": "中段淡入，约 4.8 秒走完一整组，无缝循环，段末 0.3 秒淡出。",
      "en": "Fades in mid-clip, loops one group about every 4.8s, then fades out."
    },
    "specs": [
      {
        "zh": "带高 72px，y 1020–1092，x 72–900，文字 40px。",
        "en": "72px band at y 1020, x 72 to 900, 40px type."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/094.txt"
  },
  {
    "id": "lp-animated-gradient",
    "index": 141,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 5,
    "kind": "overlay",
    "group": "layout",
    "origId": "animated-gradient",
    "origNum": 95,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "动态渐变光晕底",
      "en": "Animated gradient glow"
    },
    "meaning": {
      "zh": "色团只在两侧和底部游动，不染到脸上。",
      "en": "Color blobs drift in the side margins and along the bottom, away from the face."
    },
    "prompt": {
      "zh": "背景光晕，不压人物。",
      "en": "A glow in the margins. The face stays clear."
    },
    "timing": {
      "zh": "淡入后四个色团以约 4.8 秒一圈循环。",
      "en": "After the fade-in, four blobs loop about every 4.8s."
    },
    "specs": [
      {
        "zh": "只画 x 0–180、x 900–1080 和 y 1500 以下。不透明度约 0.35，用 screen。脸部区域不铺。",
        "en": "Only x 0 to 180, x 900 to 1080, and below y 1500. About 0.35 alpha, screen blend. Nothing on the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/095.txt"
  },
  {
    "id": "lp-floating-animation",
    "index": 142,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 15,
    "kind": "overlay",
    "group": "sticker",
    "origId": "floating-animation",
    "origNum": 96,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "悬浮贴纸晃动",
      "en": "Floating sticker bob"
    },
    "meaning": {
      "zh": "笑脸和评分条在脸的左侧轻轻浮动，小心贴在右下。",
      "en": "A smiley and a rating chip bob to the left of the face, with a small heart lower right."
    },
    "prompt": {
      "zh": "给你 5 星好评的工作流",
      "en": "A five-star workflow."
    },
    "timing": {
      "zh": "主贴纸每 2.4 秒上下 8px，小徽章每 1.6 秒 6px，阴影跟着变扁，段末淡出。",
      "en": "The main sticker bobs 8px over 2.4s, the chip 6px over 1.6s. The shadow flattens with the height."
    },
    "specs": [
      {
        "zh": "笑脸和评分条在 x 300 以左。小心在 x 830、y 1120 一带，不进脸，也不做手机外壳。",
        "en": "The smiley and the rating stay left of x 300. The heart sits near x 830, y 1120. No phone bezel."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/096.txt"
  },
  {
    "id": "lp2-timeline-on-scroll",
    "index": 143,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 12,
    "kind": "overlay",
    "group": "points",
    "origId": "timeline-on-scroll",
    "origNum": 145,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "时间线逐点生长",
      "en": "Growing timeline"
    },
    "meaning": {
      "zh": "四个年份节点沿着下巴下方的竖线依次点亮。",
      "en": "Four year markers light up along a vertical line below the chin."
    },
    "prompt": {
      "zh": "我的剪辑之路：2018 学会剪映，2021 开始接单，2024 用上 AI，2026 一人出片",
      "en": "A timeline from 2018 to 2026."
    },
    "timing": {
      "zh": "线从 0.35 秒长到 3.9 秒，节点被线碰到后 0.3 秒变成实心。",
      "en": "The line grows from 0.35s to 3.9s. Each dot fills once the line arrives."
    },
    "specs": [
      {
        "zh": "线在 x 96、y 1000 起，节点间距 110px。年份 48px，事件 40px，文字不超过 x 880。",
        "en": "The line starts at x 96, y 1000. Years are 48px. Copy stays left of x 880."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/145.txt"
  },
  {
    "id": "lp2-scroll-text-reveal",
    "index": 144,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 8,
    "kind": "overlay",
    "group": "caption",
    "origId": "scroll-text-reveal",
    "origNum": 146,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "逐字点亮字幕",
      "en": "Karaoke word-by-word reveal"
    },
    "meaning": {
      "zh": "字幕先以淡字铺在深色条上，再按句内进度逐字点成黄色。",
      "en": "A caption sits dim on a dark bar, then each character turns yellow in order."
    },
    "prompt": {
      "zh": "真正拉开差距的，从来不是工具，而是你剪辑的节奏感",
      "en": "The gap is never the tool. It is your sense of pace."
    },
    "timing": {
      "zh": "0.35 秒到 3.9 秒逐字点亮，句末淡出。样片没有字级时间戳，按整句均匀推进。",
      "en": "Characters light from 0.35s to 3.9s. This clip has no word timestamps, so the line is even."
    },
    "specs": [
      {
        "zh": "字幕在 x 72–900、y 1180–1400，字号 52px，底下有半透明条。",
        "en": "Captions sit at y 1180 to 1400, 52px, on a translucent bar."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/146.txt"
  },
  {
    "id": "lp2-stacking-cards",
    "index": 145,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 13,
    "kind": "overlay",
    "group": "points",
    "origId": "stacking-cards",
    "origNum": 147,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "堆叠卡片",
      "en": "Stacking cards"
    },
    "meaning": {
      "zh": "三张原则卡从下方推上来，压住前面的卡，底下的卡缩小并变暗。",
      "en": "Three principle cards push up and stack. Lower cards shrink and dim."
    },
    "prompt": {
      "zh": "三个核心原则：先讲结论、再给证据、最后给行动",
      "en": "Three principles: the point, the proof, the move."
    },
    "timing": {
      "zh": "0.35、1.45、2.65 秒各推入一张，0.8 秒先快后慢，段末淡出。",
      "en": "Cards arrive at 0.35s, 1.45s and 2.65s, each over 0.8s."
    },
    "specs": [
      {
        "zh": "卡宽 760，高 250，从 y 1000 起每张错开 48px。文字留在 x 830 以左。",
        "en": "Cards are 760 by 250 from y 1000, stepped by 48px. Type stays left of x 830."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/147.txt"
  },
  {
    "id": "lp2-background-color-change",
    "index": 146,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 28,
    "kind": "overlay",
    "group": "transition",
    "origId": "background-color-change",
    "origNum": 148,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "章节换色底",
      "en": "Section color-shift background"
    },
    "meaning": {
      "zh": "章节切换时，左右细边和底部色带换颜色，脸保持原色。",
      "en": "Side strips and the bottom band change color between chapters. The face stays untouched."
    },
    "prompt": {
      "zh": "三个章节：开场、方法、行动",
      "en": "Three chapters: open, method, action."
    },
    "timing": {
      "zh": "0.25、1.7、3.15 秒各换一章，0.75 秒渐变。",
      "en": "Chapters change at 0.25s, 1.7s and 3.15s, over 0.75s."
    },
    "specs": [
      {
        "zh": "色带只在 x 0–72、x 1008–1080 和 y 1520 以下，不透明度约 0.32。",
        "en": "Color only on x 0 to 72, x 1008 to 1080, and below y 1520, at about 0.32 alpha."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/148.txt"
  },
  {
    "id": "lp2-hide-on-scroll-header",
    "index": 147,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 8,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "hide-on-scroll-header",
    "origNum": 149,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "话题条滑出让位",
      "en": "Hide-on-scroll bar slide-away"
    },
    "meaning": {
      "zh": "话题条先停在安全区顶边，讲到案例时向上滑走，回到主线再滑回来。",
      "en": "The topic bar sits at the top of the safe area, slides away for the case, then returns."
    },
    "prompt": {
      "zh": "讲到案例细节时，话题条先收起",
      "en": "The bar steps aside for the case, then comes back."
    },
    "timing": {
      "zh": "0.15 秒滑入，1.55 秒滑出，3.15 秒滑回。",
      "en": "In at 0.15s, away at 1.55s, back at 3.15s."
    },
    "specs": [
      {
        "zh": "828×64，x 72–900，y 296。由节拍触发，不跟滚动。",
        "en": "828 by 64 at y 296. The beat triggers it, not a scroll."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/149.txt"
  },
  {
    "id": "lp2-scrollspy",
    "index": 148,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 14,
    "kind": "overlay",
    "group": "points",
    "origId": "scrollspy",
    "origNum": 150,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "章节目录高亮",
      "en": "Active chapter highlight"
    },
    "meaning": {
      "zh": "目录卡停在左下，当前章节变成橙色并带一条竖线。",
      "en": "A chapter list sits at the lower left. The active row turns orange with a bar."
    },
    "prompt": {
      "zh": "目录：痛点、方法、案例、行动",
      "en": "Chapters: pain, method, cases, action."
    },
    "timing": {
      "zh": "0.4、1.5、2.6、3.7 秒切换当前项，每次 0.25 秒。",
      "en": "The active row changes at 0.4s, 1.5s, 2.6s and 3.7s."
    },
    "specs": [
      {
        "zh": "目录卡 x 72、y 1000，宽 340。项高约 64px，字 36px。",
        "en": "The list is at x 72, y 1000, 340 wide. Rows are about 64px, type 36px."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/150.txt"
  },
  {
    "id": "lp2-back-to-top-button",
    "index": 149,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 16,
    "kind": "overlay",
    "group": "sticker",
    "origId": "back-to-top-button",
    "origNum": 151,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "回到开头圆按钮",
      "en": "Round back-to-start button"
    },
    "meaning": {
      "zh": "左下角的圆按钮点下去以后，上面的步骤卡往回走。",
      "en": "A round button at the lower left sends the step cards back to the start."
    },
    "prompt": {
      "zh": "忘了前面讲的？点这个圆按钮回到第一步",
      "en": "Tap the round button to go back to step one."
    },
    "timing": {
      "zh": "0.9 秒出现，2.15 秒变深，2.3 秒步骤卡回滚。",
      "en": "Appears at 0.9s, darkens at 2.15s, and the cards roll back at 2.3s."
    },
    "specs": [
      {
        "zh": "按钮直径 96px，x 72、y 1384。步骤卡在其上方。",
        "en": "A 96px button at x 72, y 1384. The step cards sit above it."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/151.txt"
  },
  {
    "id": "lp2-zoom-on-scroll",
    "index": 150,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 6,
    "kind": "overlay",
    "group": "layout",
    "origId": "zoom-on-scroll",
    "origNum": 152,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "小图扩展全屏",
      "en": "Frame expand to full screen"
    },
    "meaning": {
      "zh": "色块先从小框铺开，人物同时收进左下角的小窗，脸留在小窗里。",
      "en": "A panel grows to fill the frame while the presenter shrinks into a window at the lower left."
    },
    "prompt": {
      "zh": "把这张图放大——这就是最终效果",
      "en": "Make it big. This is the final look."
    },
    "timing": {
      "zh": "0.35 秒先出小窗，0.45 到 1.4 秒铺开，3.3 秒收回。",
      "en": "The window appears at 0.35s, the panel grows until 1.4s, and it returns at 3.3s."
    },
    "specs": [
      {
        "zh": "铺开时小窗在 x 72、y 1080。标题放在色块上，不盖住小窗里的脸。",
        "en": "The small window stays at x 72, y 1080 while the panel grows."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/152.txt"
  },
  {
    "id": "lp2-3d-tilt",
    "index": 151,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 7,
    "kind": "overlay",
    "group": "layout",
    "origId": "3d-tilt",
    "origNum": 153,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "3D 卡片倾斜",
      "en": "3D tilt card"
    },
    "meaning": {
      "zh": "封面卡按 2.4 秒一圈自己左右倾斜，高光跟着动。",
      "en": "A cover card tilts on its own over 2.4s, and the highlight follows."
    },
    "prompt": {
      "zh": "这是我做的封面模板，你看它的立体感",
      "en": "A cover template with a bit of depth."
    },
    "timing": {
      "zh": "0.25 秒后持续摆动，幅度大约 12 度。",
      "en": "It keeps tilting after 0.25s, about 12 degrees."
    },
    "specs": [
      {
        "zh": "卡片 500×420，x 280、y 1020。不用光标。",
        "en": "A 500 by 420 card at x 280, y 1020. No cursor."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/153.txt"
  },
  {
    "id": "lp2-spotlight-hover",
    "index": 152,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 15,
    "kind": "overlay",
    "group": "points",
    "origId": "spotlight-hover",
    "origNum": 154,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "聚光灯扫卡",
      "en": "Spotlight sweep over cards"
    },
    "meaning": {
      "zh": "三张暗色模板卡依次被一道光扫过，扫到的那张带橙色边。",
      "en": "A light sweeps three dark template cards. The lit card gets an orange edge."
    },
    "prompt": {
      "zh": "三个模板，看看哪个最适合你",
      "en": "Three templates. See which one fits."
    },
    "timing": {
      "zh": "每张大约 1.2 秒，从 0.3 秒扫到片尾前。",
      "en": "Each card is lit for about 1.2s, starting at 0.3s."
    },
    "specs": [
      {
        "zh": "三张 760×150，x 72，从 y 1000 往下排。光斑沿卡片移动，不用光标。",
        "en": "Three 760 by 150 cards from y 1000. The spot moves on its own."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/154.txt"
  },
  {
    "id": "lp2-image-swap-on-hover",
    "index": 153,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 8,
    "kind": "overlay",
    "group": "layout",
    "origId": "image-swap-on-hover",
    "origNum": 155,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "素材正反面溶解",
      "en": "Cross-dissolve image swap"
    },
    "meaning": {
      "zh": "自制的卫衣正面和背面在框里交叉溶解。",
      "en": "A drawn sweater cross-dissolves from the front to the back."
    },
    "prompt": {
      "zh": "正面简洁，背面才是亮点",
      "en": "The front is plain. The back is the point."
    },
    "timing": {
      "zh": "1.15 秒溶到背面，2.85 秒溶回正面。",
      "en": "Dissolves to the back at 1.15s and returns at 2.85s."
    },
    "specs": [
      {
        "zh": "图框 600×420，x 72、y 1000。没有第三方照片。",
        "en": "A 600 by 420 frame at y 1000. No third-party photo."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/155.txt"
  },
  {
    "id": "lp2-text-roll-on-hover",
    "index": 154,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 14,
    "kind": "overlay",
    "group": "keyword",
    "origId": "text-roll-on-hover",
    "origNum": 156,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "文字滚动换词",
      "en": "Text roll swap"
    },
    "meaning": {
      "zh": "「手动」逐字翻上去，「全自动」从下面翻进来。",
      "en": "Manual rolls up character by character, and Automatic rolls in from below."
    },
    "prompt": {
      "zh": "从「手动」到「全自动」",
      "en": "From Manual to Automatic."
    },
    "timing": {
      "zh": "1.2 秒起每个字间隔 0.035 秒，单字 0.36 秒翻完。",
      "en": "Starts at 1.2s. Each character is 0.035s apart and moves for 0.36s."
    },
    "specs": [
      {
        "zh": "换词框 620×110，y 1180，字 72px，裁在框里。",
        "en": "A 620 by 110 window at y 1180, 72px type, clipped to the box."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/156.txt"
  },
  {
    "id": "lp2-hover-image-reveal",
    "index": 155,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 16,
    "kind": "overlay",
    "group": "points",
    "origId": "hover-image-reveal",
    "origNum": 157,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "条目高亮配图弹出",
      "en": "List-row highlight with image pop"
    },
    "meaning": {
      "zh": "说到哪一行，哪一行右移变橙，右侧弹出一块色卡。",
      "en": "The spoken row shifts right and turns orange, and a swatch pops up beside it."
    },
    "prompt": {
      "zh": "我常用的素材站：灵感、配乐、音效、字体",
      "en": "Ideas, music, effects, and type."
    },
    "timing": {
      "zh": "0.35、1.3、2.3、3.3 秒各亮一行，0.25 秒完成。",
      "en": "Rows light at 0.35s, 1.3s, 2.3s and 3.3s."
    },
    "specs": [
      {
        "zh": "四行从 y 1020 起。色卡 220×140，放在 x 600，右缘不超过 900。",
        "en": "Four rows from y 1020. The swatch is 220 by 140 at x 600."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/157.txt"
  },
  {
    "id": "lp2-floating-label",
    "index": 156,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 17,
    "kind": "overlay",
    "group": "points",
    "origId": "floating-label",
    "origNum": 158,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "提示词输入框标签上浮",
      "en": "Floating-label prompt box"
    },
    "meaning": {
      "zh": "输入框的标签浮到边框上，里面逐字打出一条剪辑提示词。",
      "en": "The label floats to the border while a prompt types in."
    },
    "prompt": {
      "zh": "帮我剪一条 30 秒的口播",
      "en": "Cut a 30 second talking head."
    },
    "timing": {
      "zh": "0.7 秒聚焦，1 秒起逐字打出，到 3.4 秒打完。",
      "en": "Focus at 0.7s. Typing runs from 1s to 3.4s."
    },
    "specs": [
      {
        "zh": "输入框 760×110，x 72、y 1220。没有第三方标志。",
        "en": "A 760 by 110 field at y 1220. No third-party logo."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/158.txt"
  },
  {
    "id": "lp2-inline-validation",
    "index": 157,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 18,
    "kind": "overlay",
    "group": "points",
    "origId": "inline-validation",
    "origNum": 159,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "输入校验红绿切换",
      "en": "Red-to-green validation field"
    },
    "meaning": {
      "zh": "含糊的一句先亮红边，换成具体写法后变绿并打勾。",
      "en": "A vague line shows a red border, then a specific line turns green with a check."
    },
    "prompt": {
      "zh": "错误写法「帮我剪一下」，正确写法「帮我把口播剪成 30 秒，加字幕」",
      "en": "Too vague, then a specific 30 second cut with captions."
    },
    "timing": {
      "zh": "0.4 秒起逐字打出短句，2.35 秒换成完整句并变绿。",
      "en": "The short line types from 0.4s. The full line turns green at 2.35s."
    },
    "specs": [
      {
        "zh": "对比条 760×120，x 72、y 1220。红 #E5383B，绿 #1E9E5A。",
        "en": "A 760 by 120 bar at y 1220. Red #E5383B, green #1E9E5A."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/159.txt"
  },
  {
    "id": "lp2-loading-button",
    "index": 158,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 17,
    "kind": "overlay",
    "group": "sticker",
    "origId": "loading-button",
    "origNum": 160,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "状态按钮：生成中→完成",
      "en": "Loading-to-done button"
    },
    "meaning": {
      "zh": "橙色按钮收成圆圈转一会儿，再变成绿色的完成。",
      "en": "An orange button shrinks into a spinner, then opens into a green done state."
    },
    "prompt": {
      "zh": "点一下，AI 开始剪",
      "en": "Tap once and the cut starts."
    },
    "timing": {
      "zh": "0.5 秒按下并收圆，转到 2.15 秒变绿，再展开成完成。",
      "en": "Press at 0.5s, turn green at 2.15s, then open into Done."
    },
    "specs": [
      {
        "zh": "按钮在 x 72、y 1260，高 96px。右侧 180px 留空。",
        "en": "The button is at x 72, y 1260, 96px tall. The right 180px stays empty."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/160.txt"
  },
  {
    "id": "lp2-view-transition",
    "index": 159,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 29,
    "kind": "overlay",
    "group": "transition",
    "origId": "view-transition",
    "origNum": 161,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "共享元素放大转场",
      "en": "Shared-element expand transition"
    },
    "meaning": {
      "zh": "封面从一张小卡放大成详情图，人留在画面里，大图不铺到脸上。",
      "en": "A cover grows from a small card into the detail frame. The host stays visible, and the card does not cover the face."
    },
    "prompt": {
      "zh": "点开这条案例——封面直接变成详情",
      "en": "Open the case. The cover becomes the detail."
    },
    "timing": {
      "zh": "0.55 秒到 1.2 秒放大，3.3 秒缩回。大图用约 3.5 秒的帧。",
      "en": "Grows from 0.55s to 1.2s and returns at 3.3s. The large frame uses the clip at about 3.5s."
    },
    "specs": [
      {
        "zh": "小卡从 y 1080 放大到 y 1000，宽不超过 560。大图不铺到脸上。规格里的 0:07 和 0:22 超出 5 秒样片。",
        "en": "The card grows at y 1000 and stays 560 wide, below the face. The 0:07 and 0:22 marks are outside this 5s clip."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/161.txt"
  },
  {
    "id": "lp2-lightbox",
    "index": 160,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 9,
    "kind": "overlay",
    "group": "layout",
    "origId": "lightbox",
    "origNum": 162,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "灯箱放大查看",
      "en": "Lightbox zoom"
    },
    "meaning": {
      "zh": "四张缩略图里的第三张放大，暗层只压下巴以下。",
      "en": "The third thumbnail grows large. The dim starts below the chin."
    },
    "prompt": {
      "zh": "第三张图最有代表性，我们放大看",
      "en": "The third frame is the one to look at."
    },
    "timing": {
      "zh": "1.15 秒放大，3.5 秒收回。页码 3 / 4。",
      "en": "Opens at 1.15s and closes at 3.5s. The counter reads 3 / 4."
    },
    "specs": [
      {
        "zh": "缩略图在 y 1320。大图落到 y 1020。暗层从 y 1040 起。",
        "en": "Thumbnails at y 1320. The large frame lands at y 1020. The dim starts at y 1040."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/162.txt"
  },
  {
    "id": "lp2-hotspots",
    "index": 161,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 18,
    "kind": "overlay",
    "group": "sticker",
    "origId": "hotspots",
    "origNum": 163,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "热点标注点",
      "en": "Pulsing hotspot callout"
    },
    "meaning": {
      "zh": "自制背包上两个橙点轮流脉冲，说到时弹出说明。",
      "en": "Two orange dots pulse on a drawn backpack, and a label pops for the one being named."
    },
    "prompt": {
      "zh": "一个是防水拉链，一个是隐藏口袋",
      "en": "A waterproof zip, and a hidden pocket."
    },
    "timing": {
      "zh": "0.7 秒弹出第一个说明，2.25 秒换到第二个。脉冲约 1.57 秒一圈。",
      "en": "The first label pops at 0.7s, the second at 2.25s. The ring loops about every 1.57s."
    },
    "specs": [
      {
        "zh": "背包在 y 1000 以下。气泡文字 32px，不超出画面。",
        "en": "The backpack sits below y 1000. Labels are 32px and stay on screen."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/163.txt"
  },
  {
    "id": "lp2-countdown-timer",
    "index": 162,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 4,
    "kind": "overlay",
    "group": "cta",
    "origId": "countdown-timer",
    "origNum": 164,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "限时倒计时",
      "en": "Countdown timer"
    },
    "meaning": {
      "zh": "活动倒计时从 02:15:04 起，变化的数字向上翻。",
      "en": "A countdown starts at 02:15:04 and the changing digits roll up."
    },
    "prompt": {
      "zh": "限时福利：今天结束前下单",
      "en": "A limited offer, counting down."
    },
    "timing": {
      "zh": "大约每 0.7 秒翻一次，翻页本身 0.32 秒。",
      "en": "A digit rolls about every 0.7s, and the roll takes 0.32s."
    },
    "specs": [
      {
        "zh": "放在 x 72、y 1060 一带。数字块橙色，文案「距活动结束」。",
        "en": "Sits around x 72, y 1060. Orange digit blocks, with an offer-ends line."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/164.txt"
  },
  {
    "id": "lp2-animated-shape-divider",
    "index": 163,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 10,
    "kind": "overlay",
    "group": "layout",
    "origId": "animated-shape-divider",
    "origNum": 165,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "波浪分隔线",
      "en": "Animated wave divider"
    },
    "meaning": {
      "zh": "两层波浪在下巴下方来回摆，把下半屏收成资料区。",
      "en": "Two waves bob below the chin and turn the lower half into a notes area."
    },
    "prompt": {
      "zh": "上半屏是我，下半屏是资料",
      "en": "The host stays up top. Notes sit below."
    },
    "timing": {
      "zh": "全程循环，约 4 秒量级，段末淡出。",
      "en": "It loops for the clip and fades at the end."
    },
    "specs": [
      {
        "zh": "波峰在 y 980 上下，不盖到 y 900 以上的脸。",
        "en": "The crests sit around y 980, below the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/165.txt"
  },
  {
    "id": "lp2-like-button-animation",
    "index": 164,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 5,
    "kind": "overlay",
    "group": "cta",
    "origId": "like-button-animation",
    "origNum": 166,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "点赞爆粒子",
      "en": "Like heart burst"
    },
    "meaning": {
      "zh": "心形先缩小再弹开，红圈和粒子散出去，计数从 128 翻到 129。",
      "en": "The heart shrinks, pops, throws a ring and six bits, and the count rolls from 128 to 129."
    },
    "prompt": {
      "zh": "觉得有用，双击点个赞",
      "en": "Tap like if this helped."
    },
    "timing": {
      "zh": "1.45 秒触发，弹跳大约 1 秒，3.8 秒后淡出。",
      "en": "Fires at 1.45s, settles within about a second, and fades after 3.8s."
    },
    "specs": [
      {
        "zh": "心形在 x 136、y 1300，左侧。计数在其右边。",
        "en": "The heart is at x 136, y 1300. The count sits to its right."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/166.txt"
  },
  {
    "id": "lp2-scroll-down-cue",
    "index": 165,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 19,
    "kind": "overlay",
    "group": "sticker",
    "origId": "scroll-down-cue",
    "origNum": 167,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "向下滑动提示",
      "en": "Scroll-down cue"
    },
    "meaning": {
      "zh": "底部一道箭头循环下移，提示去看评论区。",
      "en": "An arrow at the bottom loops downward, pointing at the comments."
    },
    "prompt": {
      "zh": "详细教程我放在评论区，往下滑就能看到",
      "en": "The longer notes are in the comments."
    },
    "timing": {
      "zh": "0.8 秒起每 1.57 秒一拍，直到 4 秒后淡出。",
      "en": "From 0.8s, one beat every 1.57s, fading after 4s."
    },
    "specs": [
      {
        "zh": "箭头在 x 500–580、y 1410 一带。文案 36px，不进右侧 180px。",
        "en": "The arrow sits around y 1410. The label is 36px and stays out of the right 180px."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/167.txt"
  },
  {
    "id": "lp2-background-video",
    "index": 166,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 11,
    "kind": "overlay",
    "group": "layout",
    "origId": "background-video",
    "origNum": 168,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "动态氛围底条",
      "en": "Looping ambient strip"
    },
    "meaning": {
      "zh": "底部 440px 里用自制的云和浪循环，不遮脸，也不用实拍。",
      "en": "Clouds and waves loop in the bottom 440px. The face stays clear. No stock footage."
    },
    "prompt": {
      "zh": "氛围底，不需要文案",
      "en": "An ambient strip. No caption."
    },
    "timing": {
      "zh": "全程循环。云层平移，浪往返。",
      "en": "Clouds drift and the wave rocks for the whole clip."
    },
    "specs": [
      {
        "zh": "只画 y 1480–1920。上面保持透明。",
        "en": "Drawn only from y 1480 to 1920. Everything above stays clear."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/168.txt"
  },
  {
    "id": "lp3-scrollytelling",
    "index": 167,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 19,
    "kind": "overlay",
    "group": "points",
    "origId": "scrollytelling",
    "origNum": 241,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "分步讲解联动图",
      "en": "Scrollytelling step-linked picture"
    },
    "meaning": {
      "zh": "三步文字轮流变深，右侧天空图从早到夜跟着变。",
      "en": "Three steps take turns in dark type while the sky picture moves from morning to night."
    },
    "prompt": {
      "zh": "早上起号，中午互动，晚上复盘",
      "en": "Morning post, noon replies, night review."
    },
    "timing": {
      "zh": "从 0.25 秒起约 1.35 秒一步，颜色连续过渡。",
      "en": "Each step lasts about 1.35s from 0.25s, and the sky color eases between them."
    },
    "specs": [
      {
        "zh": "文字在 x 72、y 1040 起，行距 110px。图 300×300 放在 x 560。",
        "en": "Type starts at y 1040. The picture is 300 by 300 at x 560."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/241.txt"
  },
  {
    "id": "lp3-image-sequence-on-scroll",
    "index": 168,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 12,
    "kind": "overlay",
    "group": "layout",
    "origId": "image-sequence-on-scroll",
    "origNum": 242,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "360° 产品旋转序列帧",
      "en": "Frame-sequence product spin"
    },
    "meaning": {
      "zh": "没有序列照片，改成一只自制易拉罐按 36 帧一格一格转。",
      "en": "With no photo sequence, a drawn can steps through 36 frames."
    },
    "prompt": {
      "zh": "这款包装，转一圈给你看",
      "en": "One full turn of the can."
    },
    "timing": {
      "zh": "0.25 秒起 2 秒转完，再 1.5 秒转回来。",
      "en": "One turn from 0.25s over 2s, then back over 1.5s."
    },
    "specs": [
      {
        "zh": "罐子在 x 330、y 980 的窗口里。左侧是帧进度。",
        "en": "The can sits in the window at y 980, with a frame meter on the left."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/242.txt"
  },
  {
    "id": "lp3-velocity-skew",
    "index": 169,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 13,
    "kind": "overlay",
    "group": "layout",
    "origId": "velocity-skew",
    "origNum": 243,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "速度倾斜素材墙",
      "en": "Velocity-skew media wall"
    },
    "meaning": {
      "zh": "三列色块上滚时按速度倾斜，停下就回正。",
      "en": "Three columns of swatches tilt with their speed, then stand straight."
    },
    "prompt": {
      "zh": "最近的案例，快速扫一眼",
      "en": "A fast pass over recent pieces."
    },
    "timing": {
      "zh": "0.25、1.7、3.15 秒各滚一次，每次 1 秒。",
      "en": "Rolls at 0.25s, 1.7s and 3.15s, one second each."
    },
    "specs": [
      {
        "zh": "裁在 x 72–800、y 960–1460。倾斜不超过 9 度。",
        "en": "Clipped to y 960–1460. Tilt stays within 9 degrees."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/243.txt"
  },
  {
    "id": "lp3-multi-scroll",
    "index": 170,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 14,
    "kind": "overlay",
    "group": "layout",
    "origId": "multi-scroll",
    "origNum": 244,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "左右反向分屏滚动",
      "en": "Multi-scroll split"
    },
    "meaning": {
      "zh": "左栏文字向上、右栏图形向下，一次对齐一对。",
      "en": "Words move up on the left and shapes move down on the right."
    },
    "prompt": {
      "zh": "颜色、形状、动效，一次对齐",
      "en": "Color, shape, and motion, paired."
    },
    "timing": {
      "zh": "0.3、1.7、3.1 秒各换一对，每次 0.8 秒。",
      "en": "A new pair at 0.3s, 1.7s and 3.1s, over 0.8s."
    },
    "specs": [
      {
        "zh": "窗口 y 960–1440。左文右图，不进右侧 180px。",
        "en": "The window is y 960–1440. Words left, shapes right."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/244.txt"
  },
  {
    "id": "lp3-shrinking-header",
    "index": 171,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 9,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "shrinking-header",
    "origNum": 245,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "人名条收缩成胶囊",
      "en": "Shrinking lower-third pill"
    },
    "meaning": {
      "zh": "人名条先以全宽出现在胸口下，再收成一条黑胶囊。",
      "en": "The name bar opens wide under the chest, then shrinks into a black pill."
    },
    "prompt": {
      "zh": "张三，做 AI 剪辑",
      "en": "Alex, an AI editor."
    },
    "timing": {
      "zh": "0.2 秒淡入，2.4 秒起用 0.9 秒收缩。",
      "en": "Fades in at 0.2s and shrinks from 2.4s over 0.9s."
    },
    "specs": [
      {
        "zh": "全宽 828×80 在 y 1020，胶囊 520×60。不盖脸。",
        "en": "Full size is 828 by 80 at y 1020. The pill is 520 by 60. The face stays clear."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/245.txt"
  },
  {
    "id": "lp3-reveal-footer",
    "index": 172,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 6,
    "kind": "footage",
    "group": "cta",
    "origId": "reveal-footer",
    "origNum": 246,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "揭示式片尾卡",
      "en": "Reveal-footer end card"
    },
    "meaning": {
      "zh": "人物缩小上移，露出底部的蓝色关注卡。",
      "en": "The host shrinks upward and a blue follow card shows underneath."
    },
    "prompt": {
      "zh": "关注我，下期继续",
      "en": "Follow for the next one."
    },
    "timing": {
      "zh": "3.05 秒起到 4.55 秒揭开。",
      "en": "The reveal runs from 3.05s to 4.55s."
    },
    "specs": [
      {
        "zh": "片尾卡在 y 1480–1920。人物缩到大约 0.74，脸留在画面里。",
        "en": "The card is y 1480–1920. The host scales to about 0.74 and the face stays on screen."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/246.txt"
  },
  {
    "id": "lp3-cover-flow",
    "index": 173,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 20,
    "kind": "overlay",
    "group": "points",
    "origId": "cover-flow",
    "origNum": 247,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "封面流轮播",
      "en": "Cover Flow carousel"
    },
    "meaning": {
      "zh": "四张自制封面轮流转到正中，两侧斜着并被冲淡。",
      "en": "Four drawn covers take the center in turn. The sides tilt and wash out."
    },
    "prompt": {
      "zh": "这个月推荐的四本：节奏、粗剪、声音、封面",
      "en": "Four picks: pace, the cut, sound, and covers."
    },
    "timing": {
      "zh": "0.45、1.35、2.25、3.15 秒各切一本，4 秒回到第一本。",
      "en": "Cuts at 0.45s, 1.35s, 2.25s and 3.15s, then back to the first at 4s."
    },
    "specs": [
      {
        "zh": "封面窗口裁在 y 980 以下，避免斜封面碰到脸。",
        "en": "The carousel is clipped below y 980 so tilted covers miss the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/247.txt"
  },
  {
    "id": "lp3-infinite-canvas",
    "index": 174,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 15,
    "kind": "overlay",
    "group": "layout",
    "origId": "infinite-canvas",
    "origNum": 248,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "无限素材墙漫游",
      "en": "Infinite canvas pan"
    },
    "meaning": {
      "zh": "色块墙无缝平移，一根手指贴纸跟着走。",
      "en": "A wall of swatches pans without a seam, and a finger sticker follows."
    },
    "prompt": {
      "zh": "作品都在这面墙上",
      "en": "The work is all on this wall."
    },
    "timing": {
      "zh": "约 4.7 秒走完一个来回。",
      "en": "One pass takes about 4.7s."
    },
    "specs": [
      {
        "zh": "窗口 x 72–900、y 960–1440。方块 150×120。",
        "en": "Window y 960–1440. Tiles are 150 by 120."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/248.txt"
  },
  {
    "id": "lp3-dock-magnification",
    "index": 175,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 21,
    "kind": "overlay",
    "group": "points",
    "origId": "dock-magnification",
    "origNum": 249,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "图标条放大",
      "en": "Dock magnification bar"
    },
    "meaning": {
      "zh": "七个自制工具图标随口播逐个放大，并亮出名称。",
      "en": "Seven drawn tool icons grow one by one and show a name."
    },
    "prompt": {
      "zh": "常用的七个剪辑步骤",
      "en": "Seven editing steps, one at a time."
    },
    "timing": {
      "zh": "从 0.35 秒起大约每 0.6 秒换一个图标。",
      "en": "A new icon takes the focus about every 0.6s from 0.35s."
    },
    "specs": [
      {
        "zh": "图标条在 y 1288。符号是几何图形，没有第三方标志。",
        "en": "The bar sits at y 1288. The marks are geometric, with no third-party logos."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/249.txt"
  },
  {
    "id": "lp3-holographic-card",
    "index": 176,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 16,
    "kind": "overlay",
    "group": "layout",
    "origId": "holographic-card",
    "origNum": 250,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "全息收藏卡",
      "en": "Holographic foil card"
    },
    "meaning": {
      "zh": "限量卡上的箔面色带按 8 字节奏流动，卡片轻轻倾斜。",
      "en": "Foil on a limited card flows in a figure eight while the card tilts."
    },
    "prompt": {
      "zh": "这张是限量封面",
      "en": "This cover is the limited one."
    },
    "timing": {
      "zh": "入场后按 4.7 秒循环。",
      "en": "It loops over 4.7s after it appears."
    },
    "specs": [
      {
        "zh": "卡片 360×460，x 120、y 980。颜色用品牌色。",
        "en": "A 360 by 460 card at x 120, y 980, in brand colors."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/250.txt"
  },
  {
    "id": "lp3-image-trail",
    "index": 177,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 8,
    "kind": "overlay",
    "group": "beat",
    "origId": "image-trail",
    "origNum": 251,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "图片拖尾落点",
      "en": "Image trail drops"
    },
    "meaning": {
      "zh": "手指沿路径走动，每隔一会儿落下一张会缩小的色块照片。",
      "en": "A finger walks a path and drops swatches that shrink away."
    },
    "prompt": {
      "zh": "一路记下来的素材",
      "en": "Notes dropped along the way."
    },
    "timing": {
      "zh": "从 0.4 秒起大约每 0.12 秒落一张，寿命 0.85 秒。",
      "en": "Drops about every 0.12s from 0.4s, and each lasts 0.85s."
    },
    "specs": [
      {
        "zh": "照片落在 y 980 以下。没有文字，也没有库存照片。",
        "en": "Drops stay below y 980. No type and no stock photos."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/251.txt"
  },
  {
    "id": "lp3-fluid-simulation",
    "index": 178,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 30,
    "kind": "overlay",
    "group": "transition",
    "origId": "fluid-simulation",
    "origNum": 252,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "流体烟雾转场",
      "en": "Fluid smoke wipe"
    },
    "meaning": {
      "zh": "蓝色烟雾从下往上盖住画面，盖住时切到同一条样片的另一帧。",
      "en": "Blue smoke rises over the frame, and the cut underneath uses another moment of the same clip."
    },
    "prompt": {
      "zh": "接下来说最关键的一点",
      "en": "The next point is the important one."
    },
    "timing": {
      "zh": "1.05 秒烟雾盖上，2.25 秒散开。",
      "en": "Smoke covers from 1.05s and clears from 2.25s."
    },
    "specs": [
      {
        "zh": "A 用约 1 秒，B 用约 3.5 秒。规格里的 0:08 和 0:21 超出样片。",
        "en": "A is about 1s and B is about 3.5s. The 0:08 and 0:21 marks are outside this clip."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/252.txt"
  },
  {
    "id": "lp3-scratch-to-reveal",
    "index": 179,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 7,
    "kind": "overlay",
    "group": "cta",
    "origId": "scratch-to-reveal",
    "origNum": 253,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "刮刮卡揭晓",
      "en": "Scratch-card reveal"
    },
    "meaning": {
      "zh": "硬币沿之字刮开涂层，露出福利和立减。",
      "en": "A coin scratches a zigzag and uncovers the perk."
    },
    "prompt": {
      "zh": "揭晓：立减 30",
      "en": "The reveal: 30 off."
    },
    "timing": {
      "zh": "0.45 秒到 2.45 秒刮开，然后涂层淡掉。",
      "en": "The scratch runs from 0.45s to 2.45s, then the coat fades."
    },
    "specs": [
      {
        "zh": "卡片 760×280，x 72、y 1080。涂层是自制斜纹。",
        "en": "The card is 760 by 280 at y 1080. The coat is a drawn stripe."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/253.txt"
  },
  {
    "id": "lp3-swipe-cards",
    "index": 180,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 22,
    "kind": "overlay",
    "group": "points",
    "origId": "swipe-cards",
    "origNum": 254,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "滑卡选择",
      "en": "Swipe cards decision"
    },
    "meaning": {
      "zh": "最上面的方案先向右飞出并盖上推荐章，下一张向左飞出。",
      "en": "The top plan flies right with a yes stamp, then the next flies left."
    },
    "prompt": {
      "zh": "三个方案里，推荐先讲结论的那个",
      "en": "Of three plans, the one that leads with the point."
    },
    "timing": {
      "zh": "0.85 秒向右，2.35 秒向左。",
      "en": "Right at 0.85s, left at 2.35s."
    },
    "specs": [
      {
        "zh": "卡片 600×360，从 x 240、y 1000 起。",
        "en": "Cards are 600 by 360 from x 240, y 1000."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/254.txt"
  },
  {
    "id": "lp3-split-flap-display",
    "index": 181,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 27,
    "kind": "overlay",
    "group": "data",
    "origId": "split-flap-display",
    "origNum": 255,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "翻牌显示",
      "en": "Split-flap board"
    },
    "meaning": {
      "zh": "价格字牌从 399 翻到 299、199，再翻到 99。",
      "en": "Price flaps step from 399 to 299, 199, then 99."
    },
    "prompt": {
      "zh": "价格一路翻下来",
      "en": "The price flaps down."
    },
    "timing": {
      "zh": "0.45、1.9、3.4 秒各翻一次，字与字错开 0.045 秒。",
      "en": "Flips at 0.45s, 1.9s and 3.4s. Characters are 0.045s apart."
    },
    "specs": [
      {
        "zh": "6 块 90×130 的字牌，x 72、y 1088。数字用 Noto Sans Mono。",
        "en": "Six 90 by 130 flaps at y 1088. Digits use Noto Sans Mono."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/255.txt"
  },
  {
    "id": "lp3-flip-animation",
    "index": 182,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 23,
    "kind": "overlay",
    "group": "points",
    "origId": "flip-animation",
    "origNum": 256,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "筛选重排动画",
      "en": "FLIP filter re-layout"
    },
    "meaning": {
      "zh": "先只留写真卡，再只留动效卡，其余缩小淡出并让位。",
      "en": "Photo cards stay, then motion cards stay. The rest shrink and fade."
    },
    "prompt": {
      "zh": "只看写真，再只看动效",
      "en": "Photos first, then motion."
    },
    "timing": {
      "zh": "1.1 秒筛写真，3.15 秒筛动效。",
      "en": "Photos at 1.1s, motion at 3.15s."
    },
    "specs": [
      {
        "zh": "三颗胶囊在 y 968。卡片网格从 y 1044 起。",
        "en": "Three chips sit at y 968. The grid starts at y 1044."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/256.txt"
  },
  {
    "id": "lp3-liquid-glass",
    "index": 183,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 11,
    "kind": "footage",
    "group": "camera",
    "origId": "liquid-glass",
    "origNum": 257,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "液态玻璃放大镜",
      "en": "Liquid-glass lens"
    },
    "meaning": {
      "zh": "一条玻璃在胸口下方左右扫，条里的画面被放大。",
      "en": "A glass bar sweeps across the chest and magnifies the picture inside it."
    },
    "prompt": {
      "zh": "注意看这一块",
      "en": "Look at this part."
    },
    "timing": {
      "zh": "全程按大约 4.7 秒来回。",
      "en": "It sweeps for about 4.7s."
    },
    "specs": [
      {
        "zh": "玻璃条 560×140，落在 y 1080 以下，不放大眼睛。",
        "en": "The bar is 560 by 140 and stays below y 1080, off the eyes."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/257.txt"
  },
  {
    "id": "lp3-fluted-glass",
    "index": 184,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 31,
    "kind": "footage",
    "group": "transition",
    "origId": "fluted-glass",
    "origNum": 258,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "长虹玻璃转场",
      "en": "Fluted-glass transition"
    },
    "meaning": {
      "zh": "竖条玻璃从左扫到右，盖住时换成同一条样片的另一帧。",
      "en": "Fluted glass sweeps left to right and the covered frame swaps to another moment of the same clip."
    },
    "prompt": {
      "zh": "从这里进入下一部分",
      "en": "This is the next part."
    },
    "timing": {
      "zh": "0.65 秒扫上，2.2 秒扫开。",
      "en": "The sweep covers from 0.65s and leaves from 2.2s."
    },
    "specs": [
      {
        "zh": "肋条宽 24px。A、B 取约 1 秒和 3.5 秒。",
        "en": "Ribs are 24px. A and B are about 1s and 3.5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/258.txt"
  },
  {
    "id": "lp3-liquid-metal",
    "index": 185,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 15,
    "kind": "overlay",
    "group": "keyword",
    "origId": "liquid-metal",
    "origNum": 259,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "液态金属字",
      "en": "Liquid-metal text"
    },
    "meaning": {
      "zh": "大字里的黑、蓝、白反光按节奏流动，旁边有一枚圆章。",
      "en": "Black, blue, and white reflections flow through a large word, next to a round stamp."
    },
    "prompt": {
      "zh": "关键词亮一下",
      "en": "A keyword, with a metal shine."
    },
    "timing": {
      "zh": "0.3 秒入场，4.25 秒淡出。色带按 4.7 秒循环。",
      "en": "In at 0.3s, out at 4.25s. The shine loops over 4.7s."
    },
    "specs": [
      {
        "zh": "字放在 y 1180、x 96 起。英文是 FLOW，中文是流量。",
        "en": "The word sits at y 1180 from x 96. English reads FLOW."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/259.txt"
  },
  {
    "id": "lp3-caustics",
    "index": 186,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 17,
    "kind": "overlay",
    "group": "layout",
    "origId": "caustics",
    "origNum": 260,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "焦散水光",
      "en": "Caustics water light"
    },
    "meaning": {
      "zh": "底部预留区里有一层循环的水光，不碰到脸。",
      "en": "Water light loops in the bottom reserve and never touches the face."
    },
    "prompt": {
      "zh": "夏日的清爽底",
      "en": "A cool summer strip."
    },
    "timing": {
      "zh": "全程循环，开头和结尾各淡 0.4 秒。",
      "en": "It loops, fading in and out over about 0.4s."
    },
    "specs": [
      {
        "zh": "只画 y 1480–1920。",
        "en": "Drawn only from y 1480 to 1920."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/260.txt"
  },
  {
    "id": "lp3-dappled-light",
    "index": 187,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 18,
    "kind": "overlay",
    "group": "layout",
    "origId": "dappled-light",
    "origNum": 261,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "树影光斑",
      "en": "Dappled leaf light"
    },
    "meaning": {
      "zh": "窗光和叶影落在脸框外面的墙上，脸上保持原色。",
      "en": "Window light and leaves fall on the wall outside the face box. The face stays clear."
    },
    "prompt": {
      "zh": "午后的光，慢下来听",
      "en": "Afternoon light, then a slower beat."
    },
    "timing": {
      "zh": "叶影按大约 4.7 秒摆动。",
      "en": "The leaves sway over about 4.7s."
    },
    "specs": [
      {
        "zh": "不画进 x 300–780、y 400–900。",
        "en": "Nothing is painted inside x 300–780, y 400–900."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/261.txt"
  },
  {
    "id": "lp3-topographic-contour-lines",
    "index": 188,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 19,
    "kind": "overlay",
    "group": "layout",
    "origId": "topographic-contour-lines",
    "origNum": 262,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "等高线纹理背景",
      "en": "Topographic contour backdrop"
    },
    "meaning": {
      "zh": "下巴以下铺一层会移动的等高线，上面压一张标题卡。",
      "en": "Moving contour lines sit below the chin, with a title card on top."
    },
    "prompt": {
      "zh": "趋势就在这里",
      "en": "The trend is here."
    },
    "timing": {
      "zh": "山头按大约 4.7 秒转一小圈。",
      "en": "The peaks drift over about 4.7s."
    },
    "specs": [
      {
        "zh": "线只在 y 980–1460。标题卡 760×180。",
        "en": "Lines stay between y 980 and 1460. The card is 760 by 180."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/262.txt"
  },
  {
    "id": "lp3-halftone",
    "index": 189,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 32,
    "kind": "footage",
    "group": "transition",
    "origId": "halftone",
    "origNum": 263,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "半色调网点转场",
      "en": "Halftone dot transition"
    },
    "meaning": {
      "zh": "画面收成网点，在网点最密时换成另一帧，再回到正常画面。",
      "en": "The picture turns into dots, swaps frames at the densest moment, then returns."
    },
    "prompt": {
      "zh": "从人物切到另一刻",
      "en": "From this moment to the next."
    },
    "timing": {
      "zh": "0.4 秒网点长出，2.15 秒缩回。",
      "en": "Dots grow from 0.4s and shrink from 2.15s."
    },
    "specs": [
      {
        "zh": "网点半径不超过 5px。A、B 用约 1 秒和 3.5 秒。",
        "en": "Dot radius stays within 5px. A and B are about 1s and 3.5s."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/263.txt"
  },
  {
    "id": "lp3-crt-effect",
    "index": 190,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 20,
    "kind": "footage",
    "group": "layout",
    "origId": "crt-effect",
    "origNum": 264,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "CRT 复古屏框",
      "en": "CRT screen frame"
    },
    "meaning": {
      "zh": "整幅画面收进圆角屏，加上扫描线、色偏和滚动亮带。",
      "en": "The whole frame sits in a rounded screen with scanlines, a color fringe, and a rolling bar."
    },
    "prompt": {
      "zh": "回忆段，十年前就是这样剪",
      "en": "A memory look from ten years ago."
    },
    "timing": {
      "zh": "0.15 秒淡入，4.4 秒淡出。亮带一直向下滚。",
      "en": "Fades in at 0.15s and out at 4.4s. The bar keeps rolling."
    },
    "specs": [
      {
        "zh": "外框圆角 48px。PLAY 用等宽字体，左右各偏约 2px。",
        "en": "The bezel radius is 48px. PLAY is mono, offset by about 2px."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/264.txt"
  },
  {
    "id": "ui-modal-dialog",
    "index": 191,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 24,
    "kind": "overlay",
    "group": "points",
    "origId": "modal-dialog",
    "origNum": 49,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "弹窗提示卡",
      "en": "Modal dialog card"
    },
    "meaning": {
      "zh": "下半屏压暗后，一张提醒卡从 0.9 放到 1，停在下巴以下。",
      "en": "The lower frame dims and a reminder card scales from 0.9 to 1 below the chin."
    },
    "prompt": {
      "zh": "导出之前，先检查字幕有没有错别字。",
      "en": "Check the captions for typos before you export."
    },
    "timing": {
      "zh": "0.4 秒起压暗并放大，4.15 秒用 0.28 秒淡出。",
      "en": "Dim and scale in from 0.4s, then fade out over 0.28s at 4.15s."
    },
    "specs": [
      {
        "zh": "卡片 720×300，x 180、y 1060。暗层从 y 1040 起。",
        "en": "Card is 720 by 300 at y 1060. The dim starts at y 1040."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/049.txt"
  },
  {
    "id": "ui-drawer",
    "index": 192,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 25,
    "kind": "overlay",
    "group": "points",
    "origId": "drawer",
    "origNum": 50,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "侧滑抽屉面板",
      "en": "Side drawer panel"
    },
    "meaning": {
      "zh": "左侧抽屉滑出四段目录：开场、方法、案例、行动。",
      "en": "A left drawer slides in with four parts: open, method, example, action."
    },
    "prompt": {
      "zh": "目录抽出来：开场、方法、案例、行动。",
      "en": "Pull the outline: open, method, example, action."
    },
    "timing": {
      "zh": "0.42 秒起 0.38 秒滑入，4.05 秒滑回。",
      "en": "It slides in over 0.38s from 0.42s and slides back at 4.05s."
    },
    "specs": [
      {
        "zh": "面板 560×480，停在 x 72、y 980。头像是自制圆脸。",
        "en": "The panel is 560 by 480 and stops at x 72, y 980. The avatar is a drawn circle."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/050.txt"
  },
  {
    "id": "ui-bottom-sheet",
    "index": 193,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 26,
    "kind": "overlay",
    "group": "points",
    "origId": "bottom-sheet",
    "origNum": 51,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "底部上滑卡",
      "en": "Bottom sheet"
    },
    "meaning": {
      "zh": "手指点开详情后，卡片从底部升到下巴以下。",
      "en": "A finger taps details and the card rises from the bottom to below the chin."
    },
    "prompt": {
      "zh": "这套模板包含 12 种字幕样式。",
      "en": "This template includes 12 caption styles."
    },
    "timing": {
      "zh": "0.85 秒起 0.4 秒升起，3.5 秒用 0.6 秒收回。",
      "en": "It rises over 0.4s from 0.85s and drops back over 0.6s at 3.5s."
    },
    "specs": [
      {
        "zh": "面板 828×420，x 72，升到 y 1060。抓手 120×10。",
        "en": "The sheet is 828 by 420 at x 72 and rises to y 1060. The handle is 120 by 10."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/051.txt"
  },
  {
    "id": "ui-accordion",
    "index": 194,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 27,
    "kind": "overlay",
    "group": "points",
    "origId": "accordion",
    "origNum": 52,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "折叠展开要点",
      "en": "Accordion expand"
    },
    "meaning": {
      "zh": "三个问题轮流展开，答案推着下面的行往下走。",
      "en": "Three questions open one at a time and push the rows below them down."
    },
    "prompt": {
      "zh": "为什么字幕会错位？因为时间戳没对齐。",
      "en": "Why do captions drift? The timestamps are off."
    },
    "timing": {
      "zh": "0.5、1.7、2.95 秒各展开一条，约 0.35 秒，讲完再收起。",
      "en": "Rows open at 0.5, 1.7 and 2.95s over about 0.35s, then close."
    },
    "specs": [
      {
        "zh": "标题行 760×88，x 72、y 980。展开加 180px。",
        "en": "Title rows are 760 by 88 at y 980. An open row adds 180px."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/052.txt"
  },
  {
    "id": "ui-dropdown-menu",
    "index": 195,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 28,
    "kind": "overlay",
    "group": "points",
    "origId": "dropdown-menu",
    "origNum": 53,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "下拉选择框",
      "en": "Dropdown select"
    },
    "meaning": {
      "zh": "节奏选项依次亮起，最后把节拍剪填回选框。",
      "en": "Pace options light up in turn, then the field fills with the beat cut."
    },
    "prompt": {
      "zh": "快剪、慢剪还是节拍剪？我选节拍剪。",
      "en": "Fast, slow, or on the beat? I pick the beat."
    },
    "timing": {
      "zh": "0.62 秒展开，约 2.3 秒选中并收起。",
      "en": "The list opens at 0.62s, then the pick lands and the list closes near 2.3s."
    },
    "specs": [
      {
        "zh": "选框 640×92，y 980。列表 640×288，y 1086。右侧停在 x 712。",
        "en": "The field is 640 by 92 at y 980. The list is 640 by 288. The right edge stays at x 712."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/053.txt"
  },
  {
    "id": "ui-tooltip",
    "index": 196,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 20,
    "kind": "overlay",
    "group": "sticker",
    "origId": "tooltip",
    "origNum": 54,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "气泡注释",
      "en": "Tooltip callout"
    },
    "meaning": {
      "zh": "问号旁边升起一句解释，说明抽帧间隔是什么。",
      "en": "A bubble rises beside the question mark and explains the frame step."
    },
    "prompt": {
      "zh": "这个参数叫抽帧间隔。",
      "en": "This setting is the frame step."
    },
    "timing": {
      "zh": "问号 0.3 秒出现，气泡 1.05 秒淡入，3.85 秒离开。",
      "en": "The mark appears at 0.3s, the bubble fades in at 1.05s, and it leaves at 3.85s."
    },
    "specs": [
      {
        "zh": "问号在 x 72、y 1100。气泡 520×96，字是白色。",
        "en": "The mark sits at x 72, y 1100. The bubble is 520 by 96 with white type."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/054.txt"
  },
  {
    "id": "ui-popover",
    "index": 197,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 29,
    "kind": "overlay",
    "group": "points",
    "origId": "popover",
    "origNum": 55,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "气泡信息卡",
      "en": "Popover info card"
    },
    "meaning": {
      "zh": "点开详情后，右侧气泡补一句注意事项。",
      "en": "A tap on details opens a card to the right with one note."
    },
    "prompt": {
      "zh": "这是我整理的注意事项。",
      "en": "These are the notes I kept."
    },
    "timing": {
      "zh": "0.85 秒从右侧滑入 6px，3.15 秒收起。",
      "en": "It slides in 6px from the right at 0.85s and closes at 3.15s."
    },
    "specs": [
      {
        "zh": "按钮 240×80，x 72、y 1100。气泡 560×280，x 330。",
        "en": "The button is 240 by 80 at y 1100. The card is 560 by 280 at x 330."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/055.txt"
  },
  {
    "id": "ui-toast",
    "index": 198,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 21,
    "kind": "overlay",
    "group": "sticker",
    "origId": "toast",
    "origNum": 56,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "轻提示条",
      "en": "Toast notification"
    },
    "meaning": {
      "zh": "一条深色提示从左边滑入，底部倒计时线缩短后再滑走。",
      "en": "A dark toast slides in from the left, the countdown line shrinks, then it slides away."
    },
    "prompt": {
      "zh": "已保存，模板进了素材库。",
      "en": "Saved. The template is in the library."
    },
    "timing": {
      "zh": "0.42 秒滑入，1.4 到 3.2 秒倒计时，3.2 秒滑出。",
      "en": "It slides in at 0.42s, the line runs from 1.4s to 3.2s, then it leaves."
    },
    "specs": [
      {
        "zh": "提示条 600×90，x 72、y 1370。从左滑入。",
        "en": "The toast is 600 by 90 at x 72, y 1370, and it enters from the left."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/056.txt"
  },
  {
    "id": "ui-tabs",
    "index": 199,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 30,
    "kind": "overlay",
    "group": "points",
    "origId": "tabs",
    "origNum": 57,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "标签页切换",
      "en": "Tab switcher"
    },
    "meaning": {
      "zh": "概览、价格、评价三个标签轮流亮起，内容跟着换。",
      "en": "Overview, price and reviews take turns, and the line below changes with them."
    },
    "prompt": {
      "zh": "三个视角：概览、价格、评价。",
      "en": "Three views: overview, price, reviews."
    },
    "timing": {
      "zh": "0.62、1.95、3.2 秒各切一次，下划线 0.25 秒平移。",
      "en": "Switches land at 0.62, 1.95 and 3.2s. The underline moves over 0.25s."
    },
    "specs": [
      {
        "zh": "标签栏 760×80，x 72、y 980。内容在 y 1080。",
        "en": "The tab bar is 760 by 80 at y 980. The body sits at y 1080."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/057.txt"
  },
  {
    "id": "ui-carousel",
    "index": 200,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 21,
    "kind": "overlay",
    "group": "layout",
    "origId": "carousel",
    "origNum": 58,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "轮播图卡片",
      "en": "Image carousel"
    },
    "meaning": {
      "zh": "三张自制色卡依次左移，圆点跟着当前这一张。",
      "en": "Three drawn color cards step left, and the dots follow the current card."
    },
    "prompt": {
      "zh": "往右翻：第一款、第二款、第三款。",
      "en": "Flip right: cut one, cut two, cut three."
    },
    "timing": {
      "zh": "0.6 秒和 1.75 秒各移一格，每次 0.4 秒。",
      "en": "The row steps at 0.6s and 1.75s, each move lasting 0.4s."
    },
    "specs": [
      {
        "zh": "窗口 x 200、y 1000，每张 600×360，步距 624px。",
        "en": "The window is at x 200, y 1000. Each card is 600 by 360 and the step is 624px."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/058.txt"
  },
  {
    "id": "ui-toggle-switch",
    "index": 201,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 22,
    "kind": "overlay",
    "group": "sticker",
    "origId": "toggle-switch",
    "origNum": 59,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "开关切换",
      "en": "Toggle switch"
    },
    "meaning": {
      "zh": "自动字幕和降噪先后打开，背景音乐这一行一直关着。",
      "en": "Auto captions and denoise turn on in turn. The music row stays off."
    },
    "prompt": {
      "zh": "打开自动字幕，打开降噪，关掉背景音乐。",
      "en": "Turn on auto captions and denoise. Leave the music off."
    },
    "timing": {
      "zh": "0.7 秒和 1.55 秒打开，2.85 秒和 3.4 秒关掉。每次 0.2 秒。",
      "en": "Rows turn on at 0.7s and 1.55s, then off at 2.85s and 3.4s. Each move is 0.2s."
    },
    "specs": [
      {
        "zh": "三行 760×90，y 1000 起。开关 128×68，右端停在 x 832。",
        "en": "Three rows are 760 by 90 from y 1000. Each switch is 128 by 68 and ends at x 832."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/059.txt"
  },
  {
    "id": "ui-segmented-control",
    "index": 202,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 28,
    "kind": "overlay",
    "group": "data",
    "origId": "segmented-control",
    "origNum": 60,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "分段切换＋柱状图",
      "en": "Segmented control with bars"
    },
    "meaning": {
      "zh": "日、周、月来回切，下面七根柱子跟着变高。",
      "en": "Day, week and month trade places, and the seven bars change height with them."
    },
    "prompt": {
      "zh": "按日、按周、按月，趋势不一样。",
      "en": "By day, by week, by month, the shape changes."
    },
    "timing": {
      "zh": "0.65 秒到周，1.9 秒到月，3.15 秒回到日。",
      "en": "Week lands at 0.65s, month at 1.9s, and day returns at 3.15s."
    },
    "specs": [
      {
        "zh": "分段条 600×80，x 72、y 980。柱宽 60，最高约 300px。数字是自拟的。",
        "en": "The bar is 600 by 80 at y 980. Columns are 60 wide and about 300px tall. The numbers are made up."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/060.txt"
  },
  {
    "id": "ui-filter-chips",
    "index": 203,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 16,
    "kind": "overlay",
    "group": "keyword",
    "origId": "filter-chips",
    "origNum": 61,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "筛选标签胶囊",
      "en": "Filter chips"
    },
    "meaning": {
      "zh": "新和免费两颗胶囊先后勾上，对不上的卡片淡下去。",
      "en": "New and free turn on in turn, and cards that miss the tags fade down."
    },
    "prompt": {
      "zh": "只看最新和免费的。",
      "en": "Keep only what is new and free."
    },
    "timing": {
      "zh": "0.7 秒选新，1.55 秒选免费，2.85 秒和 3.4 秒再取消。",
      "en": "New turns on at 0.7s, free at 1.55s, then they turn off at 2.85s and 3.4s."
    },
    "specs": [
      {
        "zh": "胶囊高 64，y 980。下面四张卡 360×120。",
        "en": "Chips are 64 tall at y 980. Four cards below are 360 by 120."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/061.txt"
  },
  {
    "id": "ui-range-slider",
    "index": 204,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 29,
    "kind": "overlay",
    "group": "data",
    "origId": "range-slider",
    "origNum": 62,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "范围滑块",
      "en": "Range slider"
    },
    "meaning": {
      "zh": "两头把手把预算收到建议的区间，数字跟着变。",
      "en": "Two handles pull the budget into the suggested span, and the numbers update."
    },
    "prompt": {
      "zh": "预算从 1000 收到 3000，再到 8000。",
      "en": "The budget moves from 1000 toward 3000 and 8000."
    },
    "timing": {
      "zh": "左手 0.65 秒拉到 0.3，右手 1.9 秒拉到 0.8，3.4 秒起回。",
      "en": "The left handle reaches 0.3 at 0.65s, the right reaches 0.8 at 1.9s, and both return at 3.4s."
    },
    "specs": [
      {
        "zh": "轨道 x 120–860、y 1208。单位在中文里用元。",
        "en": "The track runs from x 120 to 860 at y 1208. Chinese copy uses yuan."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/062.txt"
  },
  {
    "id": "ui-stepper",
    "index": 205,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 30,
    "kind": "overlay",
    "group": "data",
    "origId": "stepper",
    "origNum": 63,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "数字步进器",
      "en": "Number stepper"
    },
    "meaning": {
      "zh": "加号连点三次，数字从 1 弹到 4，再减回 1。",
      "en": "Three taps on plus pop the number from 1 to 4, then minus brings it back to 1."
    },
    "prompt": {
      "zh": "数量从 1 加到 4，再减回去。",
      "en": "The count goes from 1 to 4, then back to 1."
    },
    "timing": {
      "zh": "0.65、1.15、1.65 秒加，2.6、3.1、3.55 秒减。",
      "en": "Plus lands at 0.65, 1.15 and 1.65s. Minus lands at 2.6, 3.1 and 3.55s."
    },
    "specs": [
      {
        "zh": "盒子 480×120，x 300、y 1100。数字 72px。",
        "en": "The box is 480 by 120 at x 300, y 1100. The digit is 72px."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/063.txt"
  },
  {
    "id": "ui-pagination",
    "index": 206,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 9,
    "kind": "overlay",
    "group": "beat",
    "origId": "pagination",
    "origNum": 64,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "页码圆点切换",
      "en": "Pagination pager"
    },
    "meaning": {
      "zh": "页码圆点从第 1 页跳到第 2 页、第 3 页，再回到第 1 页，上面的三行跟着换。",
      "en": "The pager steps from page 1 to 2 to 3 and back, and the three lines above change with it."
    },
    "prompt": {
      "zh": "第 1 页、第 2 页、第 3 页，分三页看完。",
      "en": "Page 1, page 2, page 3. Read it in three beats."
    },
    "timing": {
      "zh": "0.7、1.9、3.1 秒各跳一页，蓝圆 0.2 秒移过去。",
      "en": "Pages change at 0.7, 1.9 and 3.1s. The blue circle moves over 0.2s."
    },
    "specs": [
      {
        "zh": "七个圆直径 80，y 1420，居中。列表在 y 1060。",
        "en": "Seven circles of diameter 80 sit at y 1420, centered. The list is at y 1060."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/064.txt"
  },
  {
    "id": "ui-hamburger-menu",
    "index": 207,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 31,
    "kind": "overlay",
    "group": "points",
    "origId": "hamburger-menu",
    "origNum": 65,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "汉堡菜单展开",
      "en": "Hamburger menu morph"
    },
    "meaning": {
      "zh": "三条线收成叉，下面落下四行教程目录。",
      "en": "Three lines turn into a cross and four lesson rows drop underneath."
    },
    "prompt": {
      "zh": "点开菜单：这里有全部教程。",
      "en": "Open the menu: every lesson is here."
    },
    "timing": {
      "zh": "0.65 秒用 0.3 秒展开，3.15 秒再关上。",
      "en": "It opens over 0.3s at 0.65s and closes at 3.15s."
    },
    "specs": [
      {
        "zh": "图标 72×72，x 760、y 1000。菜单 560×380，y 1090。",
        "en": "The icon is 72 by 72 at x 760, y 1000. The menu is 560 by 380 at y 1090."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/065.txt"
  },
  {
    "id": "ui-breadcrumbs",
    "index": 208,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 10,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "breadcrumbs",
    "origNum": 66,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "路径式话题条",
      "en": "Breadcrumb topic bar"
    },
    "meaning": {
      "zh": "头顶一条路径先写到口播剪辑，点一下教程后，后面那层淡掉。",
      "en": "A path above the head names the talking-head layer, then that layer fades when lessons is tapped."
    },
    "prompt": {
      "zh": "首页，教程，口播剪辑。我们讲到哪一层。",
      "en": "Home, lessons, talking head. This is the layer we are on."
    },
    "timing": {
      "zh": "0.85 秒点教程，末级 0.3 秒淡出。",
      "en": "Lessons is tapped at 0.85s and the last crumb fades over 0.3s."
    },
    "specs": [
      {
        "zh": "奶油条 y 296、宽 756。字 32px。不压到脸上。",
        "en": "The cream bar is at y 296 and 756 wide. Type is 32px. It stays off the face."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/066.txt"
  },
  {
    "id": "ui-mega-menu",
    "index": 209,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 32,
    "kind": "overlay",
    "group": "points",
    "origId": "mega-menu",
    "origNum": 67,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "大型分栏信息面板",
      "en": "Mega menu panel"
    },
    "meaning": {
      "zh": "产品一条亮起后，下面分出工具、模板、课程三栏，旁边是自制封面。",
      "en": "Product lights up, then tools, templates and courses drop in beside a drawn cover."
    },
    "prompt": {
      "zh": "产品分三类：工具、模板、课程。",
      "en": "Products split into tools, templates and courses."
    },
    "timing": {
      "zh": "0.6 秒下落 12px 淡入，4.1 秒淡出。",
      "en": "The panel drops 12px and fades in at 0.6s, then fades out at 4.1s."
    },
    "specs": [
      {
        "zh": "顶条 y 980。面板 828×400，x 72、y 1060。封面是色块。",
        "en": "The top strip is at y 980. The panel is 828 by 400 at y 1060. The cover is a color block."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/067.txt"
  },
  {
    "id": "ui-step-indicator",
    "index": 210,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 31,
    "kind": "overlay",
    "group": "data",
    "origId": "step-indicator",
    "origNum": 68,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "步骤进度条",
      "en": "Step indicator"
    },
    "meaning": {
      "zh": "四步从填信息走到完成，蓝线一步一步长出来。",
      "en": "Four steps move from info to done, and the blue line grows with each tap."
    },
    "prompt": {
      "zh": "填信息、检查、付款、完成。已经走到后面几步。",
      "en": "Info, check, pay, done. The line is already a few steps in."
    },
    "timing": {
      "zh": "0.65、1.5、2.35 秒各进一步，蓝线 0.3 秒长一截。",
      "en": "Taps land at 0.65, 1.5 and 2.35s. The line grows for 0.3s each time."
    },
    "specs": [
      {
        "zh": "四个圆半径 28，y 1080，间距约 253px。按钮在 y 1380。",
        "en": "Four circles of radius 28 sit at y 1080, about 253px apart. The button is at y 1380."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/068.txt"
  },
  {
    "id": "ui-skeleton-screen",
    "index": 211,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 33,
    "kind": "overlay",
    "group": "points",
    "origId": "skeleton-screen",
    "origNum": 69,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "骨架屏加载",
      "en": "Skeleton loading shimmer"
    },
    "meaning": {
      "zh": "要点先变成灰块，一道白光扫过，再换回真正的句子。",
      "en": "The points turn into gray blocks, a white band sweeps across, then the lines return."
    },
    "prompt": {
      "zh": "正在分析你的视频，稍等几秒。",
      "en": "The video is being read. Wait a moment."
    },
    "timing": {
      "zh": "0.85 秒变成灰块，光带每 0.9 秒扫一次，2.9 秒内容回来。",
      "en": "Blocks appear at 0.85s, the band sweeps every 0.9s, and the lines return at 2.9s."
    },
    "specs": [
      {
        "zh": "两行卡 760×150，y 1000。光带宽 300px。",
        "en": "Two cards are 760 by 150 at y 1000. The band is 300px wide."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/069.txt"
  },
  {
    "id": "ui-spinner",
    "index": 212,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 23,
    "kind": "overlay",
    "group": "sticker",
    "origId": "spinner",
    "origNum": 70,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "加载转圈变对勾",
      "en": "Spinner to checkmark"
    },
    "meaning": {
      "zh": "点发送后，小胶囊里的蓝弧转几圈，再弹出对勾。",
      "en": "After send, a blue arc spins inside a small capsule, then a check pops in."
    },
    "prompt": {
      "zh": "点发送，转一下，搞定。",
      "en": "Tap send, let it spin, then it is done."
    },
    "timing": {
      "zh": "0.7 秒开始转，2.7 秒变成对勾，3.7 秒淡出。",
      "en": "The arc starts at 0.7s, the check lands at 2.7s, and it fades at 3.7s."
    },
    "specs": [
      {
        "zh": "胶囊 300×200，x 390、y 1100。不做全屏遮罩。",
        "en": "The capsule is 300 by 200 at x 390, y 1100. There is no full-frame veil."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/070.txt"
  },
  {
    "id": "ui-badge",
    "index": 213,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 8,
    "kind": "overlay",
    "group": "cta",
    "origId": "badge",
    "origNum": 71,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "通知角标计数",
      "en": "Notification badge counter"
    },
    "meaning": {
      "zh": "铃铛角标从 1 数到 3，点一下铃铛后数字缩掉。",
      "en": "The bell badge counts from 1 to 3, then a tap shrinks the number away."
    },
    "prompt": {
      "zh": "关注之后，新消息会一条条提醒你。",
      "en": "After you follow, new notes arrive one by one."
    },
    "timing": {
      "zh": "0.55、1.15、1.75 秒各加一条，2.85 秒清掉。",
      "en": "Counts land at 0.55, 1.15 and 1.75s, then clear at 2.85s."
    },
    "specs": [
      {
        "zh": "铃铛在 x 72、y 1280。角标半径 28。右侧 180px 留空。",
        "en": "The bell is at x 72, y 1280. The badge radius is 28. The right 180px stays empty."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/071.txt"
  },
  {
    "id": "ui-empty-state",
    "index": 214,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 9,
    "kind": "overlay",
    "group": "cta",
    "origId": "empty-state",
    "origNum": 72,
    "scene": null,
    "timeMap": null,
    "name": {
      "zh": "空状态引导卡",
      "en": "Empty state prompt"
    },
    "meaning": {
      "zh": "两行模板滑走之后，空盒子和添加按钮留下来，请人去做第一个。",
      "en": "Two template rows slide away, then an empty box and an add button ask for the first one."
    },
    "prompt": {
      "zh": "这里还是空的。点这里，开始第一个模板。",
      "en": "Nothing is here yet. Tap here and start the first template."
    },
    "timing": {
      "zh": "0.7 秒和 1.4 秒各滑走一行，1.75 秒空状态出现，3.05 秒点添加。",
      "en": "Rows leave at 0.7s and 1.4s, the empty state arrives at 1.75s, and add is tapped at 3.05s."
    },
    "specs": [
      {
        "zh": "空盒线稿 200×140，x 440、y 1080。按钮 280×80，y 1330。",
        "en": "The box outline is 200 by 140 at x 440, y 1080. The button is 280 by 80 at y 1330."
      }
    ],
    "source": "https://github.com/showheyohtaki/motion-prompt/blob/main/api/v1/en/e/072.txt"
  },
  {
    "id": "sc-assemble-then-type-flyin",
    "index": 215,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 34,
    "kind": "overlay",
    "group": "points",
    "origId": "assemble-then-type-flyin",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "骨架飞入后文字逐字三维落位",
      "en": "Assemble Then Type Flyin"
    },
    "meaning": {
      "zh": "先搭骨架，再填内容：标题、要点、结论",
      "en": "The assemble Then Type Flyin move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "先搭骨架，再填内容：标题、要点、结论",
      "en": "Show Assemble Then Type Flyin on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.6s 无字的组件骨架从四面八方飞入贴合；1.6–3.6s 各处文字逐字旋转着落位，先大标题后小标注；3.6s 页面成形；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-aurora-bloom-bg-flip",
    "index": 216,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 9,
    "kind": "overlay",
    "group": "caption",
    "origId": "aurora-bloom-bg-flip",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "极光升起后底色压暗反转",
      "en": "Aurora Bloom Bg Flip"
    },
    "meaning": {
      "zh": "多年以来，剪辑都很慢……现在，一切都变了",
      "en": "The aurora Bloom Bg Flip move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "多年以来，剪辑都很慢……现在，一切都变了",
      "en": "Show Aurora Bloom Bg Flip on the podcast frame."
    },
    "timing": {
      "zh": "0–1.8s 底部紫橙柔焦 blob 升起并铺满，第一句 blur-in；1.8–2.2s 整个画面约 0.36s 内压暗到近黑、blob 压成余晖；2.4s 起第二句 blur-in（换句间留空档，不 cross-fade）；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-autolayout-gap-dial",
    "index": 217,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 35,
    "kind": "overlay",
    "group": "points",
    "origId": "autolayout-gap-dial",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "间距拨盘驱动布局",
      "en": "Autolayout Gap Dial"
    },
    "meaning": {
      "zh": "间距从 8 拉到 24，整排自己让开",
      "en": "The autolayout Gap Dial move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "间距从 8 拉到 24，整排自己让开",
      "en": "Show Autolayout Gap Dial on the podcast frame."
    },
    "timing": {
      "zh": "0.2–0.8s 框选描边入场；0.8–1.0s 预备回收；1.0–2.6s 徽章数字 8→24 逐格跳动，同帧把块逐格推开、测量线实时拉长；2.6–3.0s 屏息；3.0–3.8s 弹簧回弹归位；停到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-avatar-bracket-carousel",
    "index": 218,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 22,
    "kind": "overlay",
    "group": "layout",
    "origId": "avatar-bracket-carousel",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "四角对焦框＋角色头像轮换",
      "en": "Avatar Bracket Carousel"
    },
    "meaning": {
      "zh": "这一期的嘉宾，可以是：导演、剪辑师、配音师",
      "en": "The avatar Bracket Carousel move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一期的嘉宾，可以是：导演、剪辑师、配音师",
      "en": "Show Avatar Bracket Carousel on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 对焦框与句干入场；三次轮换在 0.8s、2.0s、3.2s，每次 0.5s（spring）；每次切换瞬间对焦框呼吸 7%；4.4s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-beat-cut-moves",
    "index": 219,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 12,
    "kind": "footage",
    "group": "camera",
    "origId": "beat-cut-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "连闪定格三连切",
      "en": "Beat Cut Moves"
    },
    "meaning": {
      "zh": "一、二、三，重点来了",
      "en": "The beat Cut Moves move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "一、二、三，重点来了",
      "en": "Show Beat Cut Moves on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 活素材；0.5s、1.0s、1.5s 三次白闪（每次 2–3 帧），各硬切同一画面的一个裁切（全景→中景→人脸特写）；1.5–2.2s 快门余韵沉降；之后停在特写到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-beat-step-list-theme-cycle",
    "index": 220,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 10,
    "kind": "overlay",
    "group": "beat",
    "origId": "beat-step-list-theme-cycle",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "三通道节拍器（列表／胶囊／底色同拍）",
      "en": "Beat Step List Theme Cycle"
    },
    "meaning": {
      "zh": "轻快 · 沉稳 · 热烈 · 克制",
      "en": "The beat Step List Theme Cycle move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "轻快 · 沉稳 · 热烈 · 克制",
      "en": "Show Beat Step List Theme Cycle on the podcast frame."
    },
    "timing": {
      "zh": "0–0.6s 铺垫；每拍 0.6s，共 4 拍（0.6–3.0s）；每拍同帧完成列表上移一行、胶囊换色、全场色调换色；3.0s 起收尾 hold，停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-before-after-slider-scrub",
    "index": 221,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 23,
    "kind": "footage",
    "group": "layout",
    "origId": "before-after-slider-scrub",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "前后对比拉杆揭示",
      "en": "Before After Slider Scrub"
    },
    "meaning": {
      "zh": "用之前，用之后，一眼看出差别",
      "en": "The before After Slider Scrub move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "用之前，用之后，一眼看出差别",
      "en": "Show Before After Slider Scrub on the podcast frame."
    },
    "timing": {
      "zh": "0.3–0.8s 圆手柄的分割杆从左端猛甩到 70% 并回弹；0.8–1.4s 停一拍；1.4–4.0s 以约 1/5 速度慢扫回左端；杆过处新版「显影」揭出；4.0s 起落定到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-bezier-source-converge-merge",
    "index": 222,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 32,
    "kind": "overlay",
    "group": "data",
    "origId": "bezier-source-converge-merge",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "多源曲线汇聚吞并",
      "en": "Bezier Source Converge Merge"
    },
    "meaning": {
      "zh": "四个来源，合成同一期节目",
      "en": "The bezier Source Converge Merge move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "四个来源，合成同一期节目",
      "en": "Show Bezier Source Converge Merge on the podcast frame."
    },
    "timing": {
      "zh": "0.3–1.3s 四条贝塞尔曲线错峰由左向右 draw-on；1.3–3.0s 节点沿自己的曲线滑向汇聚点并三段式加速缩小到消失，强调色数据包全程沿路径滑行；3.0–3.6s 曲线从左端反向擦除，只留汇聚点标志；停留到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-blur-slide",
    "index": 223,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 10,
    "kind": "overlay",
    "group": "caption",
    "origId": "blur-slide",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "逐词模糊滑入（默认标题）",
      "en": "Blur Slide"
    },
    "meaning": {
      "zh": "今天，我们聊聊口播怎么剪",
      "en": "The blur Slide move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "今天，我们聊聊口播怎么剪",
      "en": "Show Blur Slide on the podcast frame."
    },
    "timing": {
      "zh": "0.3s 起每个词间隔 0.13s 入场，单词动画 0.7s；副标题从 1.0s 起错峰跟进；停留到 4.3s，4.3–4.8s 整体淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-bottom-push-stack-wipe",
    "index": 224,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 33,
    "kind": "footage",
    "group": "transition",
    "origId": "bottom-push-stack-wipe",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "底边上推换章",
      "en": "Bottom Push Stack Wipe"
    },
    "meaning": {
      "zh": "下一章",
      "en": "The bottom Push Stack Wipe move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "下一章",
      "en": "Show Bottom Push Stack Wipe on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）停到 2.0s；2.0–2.45s（约 13 帧）B 段（取样片 3–5s）连整屏从底边向上推入，同速同向把 A 顶出画外；之后 B 停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-brace-expand",
    "index": 225,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 11,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "brace-expand",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "花括号弹开揭示标题",
      "en": "Brace Expand"
    },
    "meaning": {
      "zh": "{ 本期主题：AI 剪辑 }",
      "en": "The brace Expand move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "{ 本期主题：AI 剪辑 }",
      "en": "Show Brace Expand on the podcast frame."
    },
    "timing": {
      "zh": "0–0.2s 光标闪一下；0.2s 一对小括号硬切出现；0.2–0.9s 括号带过冲向左右弹开并放大；文字的 clip 宽度严格跟括号内缘同时展开；0.9–1.4s 落定；1.4s 后字距微松；停留到 4.4s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-brand-frame-snap",
    "index": 226,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 24,
    "kind": "footage",
    "group": "layout",
    "origId": "brand-frame-snap",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "品牌色画框包裹与同帧翻色",
      "en": "Brand Frame Snap"
    },
    "meaning": {
      "zh": "模式 A：对话　→　模式 B：剪辑",
      "en": "The brand Frame Snap move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "模式 A：对话　→　模式 B：剪辑",
      "en": "Show Brand Frame Snap on the podcast frame."
    },
    "timing": {
      "zh": "0–0.6s 一圈粗纯色画框先于内容从四边长出；0.6–1.2s 画面缩到框内；2.6s 画框整圈同帧硬翻色，框内标签同帧换字；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-brand-ink-open",
    "index": 227,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 10,
    "kind": "overlay",
    "group": "cta",
    "origId": "brand-ink-open",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "墨线十字准星＋字标压印开场",
      "en": "Brand Ink Open"
    },
    "meaning": {
      "zh": "「剪辑聊天室」第 12 期：AI 怎么剪口播",
      "en": "The brand Ink Open move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "「剪辑聊天室」第 12 期：AI 怎么剪口播",
      "en": "Show Brand Ink Open on the podcast frame."
    },
    "timing": {
      "zh": "0.3–1.0s 墨线十字准星先竖后横描出，1.0s 起淡出；0.8–1.7s 字标逐字压印（每字间隔 60ms）；1.6–2.5s 副标打字机逐字出现；静止停留到 4.1s；4.1–4.8s 整体上浮 40px 并淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-canvas-materialize-moves",
    "index": 228,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 36,
    "kind": "overlay",
    "group": "points",
    "origId": "canvas-materialize-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "内容物化上画布两式（行倒卡／级联生成树）",
      "en": "Canvas Materialize Moves"
    },
    "meaning": {
      "zh": "输入一句话：一期播客的大纲",
      "en": "The canvas Materialize Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "输入一句话：一期播客的大纲",
      "en": "Show Canvas Materialize Moves on the podcast frame."
    },
    "timing": {
      "zh": "B 式（级联生成树，采用）：0.3–1.3s 提示词打字；1.3–3.4s 节点逐层弹出，连线先于节点生长；停到 4.6s。A 式（行倒卡）可在 0.3–2.5s 把面板行沿弧线飞出变成卡片。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-card-flip-reveal",
    "index": 229,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 34,
    "kind": "footage",
    "group": "transition",
    "origId": "card-flip-reveal",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "整屏翻面转场",
      "en": "Card Flip Reveal"
    },
    "meaning": {
      "zh": "翻过去，才是答案",
      "en": "The card Flip Reveal move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "翻过去，才是答案",
      "en": "Show Card Flip Reveal on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）停到 2.0s；2.0–2.6s 画面沿竖轴翻 180°，翻到侧棱最薄处掠过一道随角度移动的受光；背面是 B 段（取样片 3–5s）；之后 B 停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-card-stack",
    "index": 230,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 37,
    "kind": "overlay",
    "group": "points",
    "origId": "card-stack",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "模板卡叠摞再扇形展开",
      "en": "Card Stack"
    },
    "meaning": {
      "zh": "九种玩法，先摞起来再摊开",
      "en": "The card Stack move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "九种玩法，先摞起来再摊开",
      "en": "Show Card Stack on the podcast frame."
    },
    "timing": {
      "zh": "0.2–2.0s 九张卡从下方逐张 spring 弹入、越落越快叠成一摞；2.0–2.4s 停一拍；2.4–3.4s 整摞一次性展成扇面（每张按序号偏转 6.5°、横移约 60px）；3.4–4.0s 中心卡被抽出；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-carousel-3d",
    "index": 231,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 38,
    "kind": "overlay",
    "group": "points",
    "origId": "carousel-3d",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "三维卡片圆环自转",
      "en": "Carousel 3D"
    },
    "meaning": {
      "zh": "八期精选，一圈看完",
      "en": "The carousel 3D move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "八期精选，一圈看完",
      "en": "Show Carousel 3D on the podcast frame."
    },
    "timing": {
      "zh": "0–5s 圆环匀速自转（约 0.6 圈），每 45° 一次停靠分步；正前方卡被点亮；环下字幕随之换字；整段可无缝循环。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-chart-live-moves",
    "index": 232,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 33,
    "kind": "overlay",
    "group": "data",
    "origId": "chart-live-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "活体图表三式（示波流／点阵重组／轴爆表）",
      "en": "Chart Live Moves"
    },
    "meaning": {
      "zh": "本期播放量，已经冲到 3.8 万",
      "en": "The chart Live Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "本期播放量，已经冲到 3.8 万",
      "en": "Show Chart Live Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 示波流：0.3–4.4s 曲线在右端实时写入，2.2s 一次突发尖峰；B 点阵重组：0.3–3.6s 点群三幕迁徙聚成数字；C 轴爆表：0.3–3.8s 新值冲出画框逼 y 轴重标；选一式使用，停到 4.8s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-chip-grid-single-select-blackout",
    "index": 233,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 39,
    "kind": "overlay",
    "group": "points",
    "origId": "chip-grid-single-select-blackout",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "五选一胶囊点选反黑",
      "en": "Chip Grid Single Select Blackout"
    },
    "meaning": {
      "zh": "时长选哪个？十分钟，刚刚好",
      "en": "The chip Grid Single Select Blackout move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "时长选哪个？十分钟，刚刚好",
      "en": "Show Chip Grid Single Select Blackout on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.4s 五个选项 chip 以 3+2 居中排布逐个淡入；1.8s 选中帧先插一帧灰色按压块，随后 3 帧内底色变墨黑、文字变白，并做 1→1.04→1 的轻回弹；其余 chip 淡到 18% 但位置锁死；2.8–3.6s 余项归零，黑 chip 上移收窄，下方升起结算",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-circle-match-iris",
    "index": 234,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 35,
    "kind": "footage",
    "group": "transition",
    "origId": "circle-match-iris",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "圆心匹配光圈切",
      "en": "Circle Match Iris"
    },
    "meaning": {
      "zh": "圈出重点，直接带你进去",
      "en": "The circle Match Iris move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "圈出重点，直接带你进去",
      "en": "Show Circle Match Iris on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）胸口区出现一个圆环进度徽章，1.4–2.0s 蓄力收缩；2.0–2.9s 光圈从徽章圆心炸开；圈内是 B 段（取样片 3–5s），同位置有一个同样大小的圆环徽章接在同一个圆上；之后停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-cloner-depth-echo",
    "index": 235,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 25,
    "kind": "footage",
    "group": "layout",
    "origId": "cloner-depth-echo",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "克隆纵队分身排开",
      "en": "Cloner Depth Echo"
    },
    "meaning": {
      "zh": "一个人，一期节目，十个平台",
      "en": "The cloner Depth Echo move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "一个人，一期节目，十个平台",
      "en": "Show Cloner Depth Echo on the podcast frame."
    },
    "timing": {
      "zh": "0.5s 主画面缩成卡片并\"啪\"地复印出 7 个分身；0.5–1.5s 错峰弹出沿斜向纵深排开成队；停约 1s；2.6–3.4s 全体加速吸回本体合一，并弹跳一次；落定到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-collab-cursor-moves",
    "index": 236,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 24,
    "kind": "overlay",
    "group": "sticker",
    "origId": "collab-cursor-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "协作光标群演",
      "en": "Collab Cursor Moves"
    },
    "meaning": {
      "zh": "这一期，大家都在场",
      "en": "The collab Cursor Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一期，大家都在场",
      "en": "Show Collab Cursor Moves on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.4s 五枚光标错峰飞入，之后正弦漂移；2.0–3.2s 其中一枚停下来在名牌旁打字（cameo）；3.2–3.8s 其余光标聚拢围观；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-countdown-arc-scatter",
    "index": 237,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 34,
    "kind": "overlay",
    "group": "data",
    "origId": "countdown-arc-scatter",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "倒计时弧形表盘落成标题",
      "en": "Countdown Arc Scatter"
    },
    "meaning": {
      "zh": "5 分钟，学会一个新剪法",
      "en": "The countdown Arc Scatter move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "5 分钟，学会一个新剪法",
      "en": "Show Countdown Arc Scatter on the podcast frame."
    },
    "timing": {
      "zh": "0.3–1.5s 九个数字沿弧线整盘扫过约 96°，1.5s 后减速急停，“5”停在弧顶；1.5–2.0s “5”平移落位成标题首字，其余数字带模糊原地散去；2.0–3.2s 标题余下的词逐词模糊淡入，末词转强调色；停留到 4.5s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-crane-rise-reveal",
    "index": 238,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 13,
    "kind": "footage",
    "group": "camera",
    "origId": "crane-rise-reveal",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "升降拉升揭示（细节到全局）",
      "en": "Crane Rise Reveal"
    },
    "meaning": {
      "zh": "你看到的这一句，只是整期节目的一小格",
      "en": "The crane Rise Reveal move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "你看到的这一句，只是整期节目的一小格",
      "en": "Show Crane Rise Reveal on the podcast frame."
    },
    "timing": {
      "zh": "0–0.8s 近景特写停住并微微推近 1.5% 作预备；0.8–3.4s 用 cubic-bezier(0.2,0,0.25,1) 一条曲线同时完成缩放 1.6→1.0 和对准点由面部移到画面中心；3.4–5s 落定并停住。胸口区的色条从 1.2s 起自下而上逐条涌入，每条间隔 ",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-crash-zoom-punch",
    "index": 239,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 14,
    "kind": "footage",
    "group": "camera",
    "origId": "crash-zoom-punch",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "急推砸到特写（回弹／撞停）",
      "en": "Crash Zoom Punch"
    },
    "meaning": {
      "zh": "注意！就是这一句！",
      "en": "The crash Zoom Punch move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "注意！就是这一句！",
      "en": "Show Crash Zoom Punch on the podcast frame."
    },
    "timing": {
      "zh": "前 hold ≥1.0s；1.2s 起 6 帧（0.2s）急推到人脸特写（缩放 1.0→1.5）；落位二选一：A 过冲回弹（1.5→1.56→1.5，0.3s），B 撞停震屏（0.25s 衰减抖动 ±10px）；之后停到片尾，不回拉。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-deck-deal-flyin",
    "index": 240,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 40,
    "kind": "overlay",
    "group": "points",
    "origId": "deck-deal-flyin",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "牌堆发牌飞入网格",
      "en": "Deck Deal Flyin"
    },
    "meaning": {
      "zh": "本月所有选题，一次发给你",
      "en": "The deck Deal Flyin move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "本月所有选题，一次发给你",
      "en": "Show Deck Deal Flyin on the podcast frame."
    },
    "timing": {
      "zh": "0–1.2s 牌堆停在胸口区并亮起；1.2–3.0s 一摞卡像发牌一样逐张硬加速甩进 3×2 的网格；3.0–3.6s 全部落定，整体轻微上浮；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-doc-park-left-pill-deal",
    "index": 241,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 41,
    "kind": "overlay",
    "group": "points",
    "origId": "doc-park-left-pill-deal",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "文档左泊＋右侧药丸逐条发牌",
      "en": "Doc Park Left Pill Deal"
    },
    "meaning": {
      "zh": "结论一：先讲故事；结论二：再给数据；结论三：最后给行动",
      "en": "The doc Park Left Pill Deal move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "结论一：先讲故事；结论二：再给数据；结论三：最后给行动",
      "en": "Show Doc Park Left Pill Deal on the podcast frame."
    },
    "timing": {
      "zh": "0–0.6s 文档占位卡向左滑出，只露约 35% 宽并微缩到 0.92；1.0s、2.2s、3.4s 三张药丸依次 outBack 弹入；每张落定后下方字幕逐词加深，下一张到来前整句淡出；左侧文档占位全程极缓慢滚动。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-document-typewriter-reveal",
    "index": 242,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 42,
    "kind": "overlay",
    "group": "points",
    "origId": "document-typewriter-reveal",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "文档打字机写入",
      "en": "Document Typewriter Reveal"
    },
    "meaning": {
      "zh": "提纲：一、先听；二、再剪；三、后加字幕",
      "en": "The document Typewriter Reveal move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "提纲：一、先听；二、再剪；三、后加字幕",
      "en": "Show Document Typewriter Reveal on the podcast frame."
    },
    "timing": {
      "zh": "0.3s 光标出现；0.5–2.2s 标题和三行正文逐字打出（每字约 45ms）；1.8–3.2s 右下角三个历史条目依次落入；3.4s 起整体轻微缓推 3%；停留到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-draw-svg-trace",
    "index": 243,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 26,
    "kind": "overlay",
    "group": "layout",
    "origId": "draw-svg-trace",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "描边生长圈注",
      "en": "Draw SVG Trace"
    },
    "meaning": {
      "zh": "就这一句，最关键",
      "en": "The draw SVG Trace move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "就这一句，最关键",
      "en": "Show Draw SVG Trace on the podcast frame."
    },
    "timing": {
      "zh": "0.2–0.5s 预告（笔头亮点出现）；0.5–1.8s 带笔头的墨线沿要点卡轮廓跑一圈；1.8s 闭合瞬间轻闪一下（0.1s）；1.9–2.6s 内容淡入；2.6–3.3s 为标题画下划线；停到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-element-body-moves",
    "index": 244,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 43,
    "kind": "overlay",
    "group": "points",
    "origId": "element-body-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "接触阴影离面抬升",
      "en": "Element Body Moves (Contact Shadow Lift)"
    },
    "meaning": {
      "zh": "这张卡，被我拎起来讲",
      "en": "The element Body Moves (Contact Shadow Lift) move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这张卡，被我拎起来讲",
      "en": "Show Element Body Moves (Contact Shadow Lift) on the podcast frame."
    },
    "timing": {
      "zh": "0.5–1.1s 卡片抬起：位移 -26px、scale 1.04；阴影同步放大并变淡；停 1.2s；2.3–3.0s 卡片落回，阴影收紧变深；停到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-flying-words",
    "index": 245,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 17,
    "kind": "overlay",
    "group": "keyword",
    "origId": "flying-words",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "关键词穿越词云",
      "en": "Flying Words"
    },
    "meaning": {
      "zh": "剪辑 · 节奏 · 转场 · 字幕 · 音效 · 封面",
      "en": "The flying Words move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "剪辑 · 节奏 · 转场 · 字幕 · 音效 · 封面",
      "en": "Show Flying Words on the podcast frame."
    },
    "timing": {
      "zh": "0–5s 循环，每个词的生命周期约 2.5s（5s 内约 2 圈，首尾可无缝）；透明度曲线 [0,1,0.5,0.2,0]，词由远及近放大后擦身而过。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-fracture",
    "index": 246,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 36,
    "kind": "footage",
    "group": "transition",
    "origId": "fracture",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "碎片聚合与炸开",
      "en": "Fracture"
    },
    "meaning": {
      "zh": "先拆开，再拼回来，这才是剪辑的乐趣",
      "en": "The fracture move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "先拆开，再拼回来，这才是剪辑的乐趣",
      "en": "Show Fracture on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）在 1.6s 起 5×5 瓦片从中心向外逐圈炸飞，到 2.4s 全部出画；B 段（取样片 3–5s）在 2.2–3.4s 由 25 块碎片从 3D 散态按中心波纹逐圈飞回原位拼成整面，之后静止到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-fui-hud-moves",
    "index": 247,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 25,
    "kind": "overlay",
    "group": "sticker",
    "origId": "fui-hud-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "取景框准星咬合锁定",
      "en": "FUI HUD Moves"
    },
    "meaning": {
      "zh": "就是这位：本期嘉宾",
      "en": "The fUI HUD Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "就是这位：本期嘉宾",
      "en": "Show FUI HUD Moves on the podcast frame."
    },
    "timing": {
      "zh": "0.3–0.9s 四个 L 形角标从画外飞入；0.9–1.2s 超调回弹；1.2s 咬合锁定到目标四角，同时弹出标签；停到 4.4s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-gauge-readout-moves",
    "index": 248,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 35,
    "kind": "overlay",
    "group": "data",
    "origId": "gauge-readout-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "仪表读数两式（满弧扫针／滚带定针）",
      "en": "Gauge Readout Moves"
    },
    "meaning": {
      "zh": "热度指数 87",
      "en": "The gauge Readout Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "热度指数 87",
      "en": "Show Gauge Readout Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 满弧扫针：0.3–1.0s 三个表盘指针甩满 270°，扫过刻度点亮，1.0–2.2s 弹簧回落到真值，错峰成波浪；2.2s 同帧弹出数值；B 滚带定针：0.3–3.4s 刻度带从右滚过固定指针并冲刺刹车；选一式；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-glass-pill-dictation-typing",
    "index": 249,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 11,
    "kind": "overlay",
    "group": "caption",
    "origId": "glass-pill-dictation-typing",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "玻璃胶囊听写打字",
      "en": "Glass Pill Dictation Typing"
    },
    "meaning": {
      "zh": "你好，今天我们聊聊怎么剪口播",
      "en": "The glass Pill Dictation Typing move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "你好，今天我们聊聊怎么剪口播",
      "en": "Show Glass Pill Dictation Typing on the podcast frame."
    },
    "timing": {
      "zh": "0.2–0.7s 定宽玻璃胶囊以约 1.25 倍弹出，缓落到位；暖光自左淡到右铺满；0.8–3.6s 光标先行，匀速打出听写句；光与环境光随打字进度退去；3.6s 收尾成一条中性磨砂玻璃条，停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-glitch-cycle",
    "index": 250,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 12,
    "kind": "overlay",
    "group": "caption",
    "origId": "glitch-cycle",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "乱码熔断状态轮播",
      "en": "Glitch Cycle"
    },
    "meaning": {
      "zh": "正在转写 → 正在剪辑 → 正在配字幕 → 完成",
      "en": "The glitch Cycle move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "正在转写 → 正在剪辑 → 正在配字幕 → 完成",
      "en": "Show Glitch Cycle on the podcast frame."
    },
    "timing": {
      "zh": "4 条短语各 1.1–1.3s 轮播；每条头尾按概率关键帧 [1,0,0,0.1,0,0,1] 乱码，切换瞬间叠 RGB 分离和整行位移 6px；最后一条乱码概率收为 0，停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-glow-flyline-moves",
    "index": 251,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 26,
    "kind": "overlay",
    "group": "sticker",
    "origId": "glow-flyline-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "光斑底噪与飞线连接",
      "en": "Glow Flyline Moves"
    },
    "meaning": {
      "zh": "想法，从这里飞到那里",
      "en": "The glow Flyline Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "想法，从这里飞到那里",
      "en": "Show Glow Flyline Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 光斑底噪：0–5s 三团柔焦光斑有机漂移；B 飞线：0.5–2.0s 飞线沿弧线从起点节点飞到终点节点，头部发光、尾部渐隐；C 共振：2.0–2.6s 终点节点同帧泛光并让背景光斑共振；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-gradient-transition",
    "index": 252,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 12,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "gradient-transition",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "渐变条在三类渐变间平滑过渡",
      "en": "Gradient Transition"
    },
    "meaning": {
      "zh": "这一期，三件事",
      "en": "The gradient Transition move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一期，三件事",
      "en": "Show Gradient Transition on the podcast frame."
    },
    "timing": {
      "zh": "0–1.6s 线性渐变；1.6–3.2s 径向渐变；3.2–4.8s 圆锥渐变；段间 0.2s 交叉淡化换类型；同类型内部角度、色标、中心、半径逐参数插值。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-gradient-word-sweep",
    "index": 253,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 18,
    "kind": "overlay",
    "group": "keyword",
    "origId": "gradient-word-sweep",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "关键词渐变充能扫光",
      "en": "Gradient Word Sweep"
    },
    "meaning": {
      "zh": "让剪辑，更快",
      "en": "The gradient Word Sweep move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "让剪辑，更快",
      "en": "Show Gradient Word Sweep on the podcast frame."
    },
    "timing": {
      "zh": "0.4–0.9s 渐变彩光从左到右扫过关键词「更快」完成充能（要快，15–20 帧）；0.9–1.4s 波前余辉衰减；1.4s 起字符间跳起细闪电，词呈呼吸泛光；停留到 4.4s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-grain-dissolve",
    "index": 254,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 11,
    "kind": "overlay",
    "group": "cta",
    "origId": "grain-dissolve",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "整句爆裂成颗粒再凝成字标",
      "en": "Grain Dissolve"
    },
    "meaning": {
      "zh": "这一期的全部内容，归结为一个词：节奏",
      "en": "The grain Dissolve move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一期的全部内容，归结为一个词：节奏",
      "en": "Show Grain Dissolve on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 整句出现；0.5–1.0s 爆裂成沸腾颗粒，并浮现斜纹选区框；1.0–1.8s 噪点云急速凝聚成更大号发光短字标「节奏」；位移衰减归零定格；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-hashtag-to-pill-materialize",
    "index": 255,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 19,
    "kind": "overlay",
    "group": "keyword",
    "origId": "hashtag-to-pill-materialize",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "话题词打成胶囊",
      "en": "Hashtag To Pill Materialize"
    },
    "meaning": {
      "zh": "#剪辑聊天室",
      "en": "The hashtag To Pill Materialize move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "#剪辑聊天室",
      "en": "Show Hashtag To Pill Materialize on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.4s 居中打出话题词，红色实心光标恒亮；1.4s 一帧硬切成宽大胶囊标签；1.4–2.2s hold；2.2–3.2s 缩小左移落到标签位；3.2s 一帧硬切让位成稳定的小标签；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-icon-field-colorize",
    "index": 256,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 12,
    "kind": "overlay",
    "group": "cta",
    "origId": "icon-field-colorize",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "灰阶图标点阵翻彩",
      "en": "Icon Field Colorize"
    },
    "meaning": {
      "zh": "一期节目，七种玩法",
      "en": "The icon Field Colorize move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "一期节目，七种玩法",
      "en": "Show Icon Field Colorize on the podcast frame."
    },
    "timing": {
      "zh": "0.3–1.5s 灰色小图形错峰浮现铺满胸口区；1.5–2.0s 停一拍；2.0–2.7s 三道品牌色横带波纹由上而下扫过，把灰色翻成彩色；2.7s 后保持彩色，4.4s 起整体淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-icon-performance-moves",
    "index": 257,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 13,
    "kind": "overlay",
    "group": "cta",
    "origId": "icon-performance-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "图标求关注连跳",
      "en": "Icon Performance Moves"
    },
    "meaning": {
      "zh": "点一下小铃铛，不错过下一期",
      "en": "The icon Performance Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "点一下小铃铛，不错过下一期",
      "en": "Show Icon Performance Moves on the podcast frame."
    },
    "timing": {
      "zh": "0.3–2.8s 图标连跳 3 次（高度递增 60→90→120px），每次落地压扁（scaleY 0.8）并回弹；2.8–3.4s 落定；3.4s 起图标旁的文案浮现；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-impact-feedback",
    "index": 258,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 11,
    "kind": "footage",
    "group": "beat",
    "origId": "impact-feedback",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "命中反馈两式（连招顿帧／动漫打击帧）",
      "en": "Impact Feedback"
    },
    "meaning": {
      "zh": "砰！就是这一句",
      "en": "The impact Feedback move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "砰！就是这一句",
      "en": "Show Impact Feedback on the podcast frame."
    },
    "timing": {
      "zh": "A 式 hit-counter：落点那一刻顿帧 3 帧，随即蹦出伤害数字和 combo 跳字；B 式 anime-impact：命中瞬间 2 帧负片，叠集中线与 RGB 色散，0.3s 内衰减；放在 2.0s 前后，一条样片只用一次。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-integration-hub-map",
    "index": 259,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 27,
    "kind": "overlay",
    "group": "sticker",
    "origId": "integration-hub-map",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "翻页进入集成中枢",
      "en": "Integration Hub Map"
    },
    "meaning": {
      "zh": "一个入口，连起五个平台",
      "en": "The integration Hub Map move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "一个入口，连起五个平台",
      "en": "Show Integration Hub Map on the podcast frame."
    },
    "timing": {
      "zh": "0.2–0.6s 前摇；0.6–1.4s 占位卡快翻 180°（侧棱亮闪）；1.4s 五个圆标同帧弹现；1.6s 五条光管同帧齐连，光管内脉冲持续流动；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-lead-word-zoom-assemble",
    "index": 260,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 13,
    "kind": "overlay",
    "group": "caption",
    "origId": "lead-word-zoom-assemble",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "首词放大再组句",
      "en": "Lead Word Zoom Assemble"
    },
    "meaning": {
      "zh": "现在，开始，重新定义，口播剪辑",
      "en": "The lead Word Zoom Assemble move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "现在，开始，重新定义，口播剪辑",
      "en": "Show Lead Word Zoom Assemble on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.0s 首词以 2.3 倍占满字幕区并继续推近 6%；1.0–1.6s 一条曲线同时完成缩回终字号和整行左滑归位；1.3–2.6s 后续词各从槽位右侧 0.5em 依次推入；1.5–2.2s 副行浮出；停留到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-letterspace-materialize",
    "index": 261,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 14,
    "kind": "overlay",
    "group": "cta",
    "origId": "letterspace-materialize",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "大字距字标结晶描画",
      "en": "Letterspace Materialize"
    },
    "meaning": {
      "zh": "剪 辑 聊 天 室",
      "en": "The letterspace Materialize move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "剪 辑 聊 天 室",
      "en": "Show Letterspace Materialize on the podcast frame."
    },
    "timing": {
      "zh": "0.4s 起所有字母同帧起笔，到 2.4s 笔画同帧齐收成词（约 2s 连续描画）；2.4–4.2s 终态静置，4.2–4.8s 淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-light-play-moves",
    "index": 262,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 20,
    "kind": "overlay",
    "group": "keyword",
    "origId": "light-play-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "光效两式（聚光扫字／单点扫光）",
      "en": "Light Play Moves"
    },
    "meaning": {
      "zh": "光到哪里，重点就到哪里",
      "en": "The light Play Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "光到哪里，重点就到哪里",
      "en": "Show Light Play Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 聚光扫字：0.3–2.8s 锥形光在暗色字条上左右摆动，光到哪里字亮到哪里；B 单点扫光：3.0–3.8s 一道斜向 sheen 从主角卡左侧扫到右侧；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-line-carry-transition",
    "index": 263,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 37,
    "kind": "footage",
    "group": "transition",
    "origId": "line-carry-transition",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "线条接力横移转场",
      "en": "Line Carry Transition"
    },
    "meaning": {
      "zh": "先到这里，再往下走",
      "en": "The line Carry Transition move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "先到这里，再往下走",
      "en": "Show Line Carry Transition on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）胸口区一条进度条在 1.2–2.0s 走满；2.0–2.3s 末端延伸成长线冲出右缘；2.3–3.3s 画面跟线整体向左横移，线在移动中拐直角围出 B 段的画框；3.3–3.8s 框落定，B 段（取样片 3–5s）显示在框里；之后停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-list-reveal",
    "index": 264,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 44,
    "kind": "overlay",
    "group": "points",
    "origId": "list-reveal",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "垂直列表逐项入场＋整体漂移",
      "en": "List Reveal"
    },
    "meaning": {
      "zh": "本期六个看点：开场、对话、案例、工具、总结、预告",
      "en": "The list Reveal move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "本期六个看点：开场、对话、案例、工具、总结、预告",
      "en": "Show List Reveal on the podcast frame."
    },
    "timing": {
      "zh": "0.2–2.2s 六项每隔 10 帧（0.33s）依次入场，scale 找位并软 back 轻微过冲；整个列表容器全程以匀速上移约 40px；停留到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-list-stack-press",
    "index": 265,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 45,
    "kind": "overlay",
    "group": "points",
    "origId": "list-stack-press",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "列表卡摞起＋压弹＋计数",
      "en": "List Stack Press"
    },
    "meaning": {
      "zh": "今天又攒了五个新点子",
      "en": "The list Stack Press move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "今天又攒了五个新点子",
      "en": "Show List Stack Press on the podcast frame."
    },
    "timing": {
      "zh": "0.3–2.4s 五张卡从底部逐张飞上摞起，每张间隔约 0.4s；每张落地压弹整摞（压下 6px 再弹回）；右上计数器同步跳一格；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-logo-shrink-wordmark-lockup",
    "index": 266,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 15,
    "kind": "overlay",
    "group": "cta",
    "origId": "logo-shrink-wordmark-lockup",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "霓虹大环收束成标志再组字标",
      "en": "Logo Shrink Wordmark Lockup"
    },
    "meaning": {
      "zh": "剪辑聊天室 · 下期再见",
      "en": "The logo Shrink Wordmark Lockup move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "剪辑聊天室 · 下期再见",
      "en": "Show Logo Shrink Wordmark Lockup on the podcast frame."
    },
    "timing": {
      "zh": "0.1–1.2s 缺口大环快速收束成中央实心小白点；1.2–1.5s 过冲刹车时换成标志；1.5–2.2s 标志左移让位，字标字母逐个滑入完成 lockup；2.4–3.0s 强调色标语收尾；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-magician-card-flourish",
    "index": 267,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 46,
    "kind": "overlay",
    "group": "points",
    "origId": "magician-card-flourish",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "魔术卡牌甩出登场",
      "en": "Magician Card Flourish"
    },
    "meaning": {
      "zh": "本期要点：一句话讲清楚什么叫节奏",
      "en": "The magician Card Flourish move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "本期要点：一句话讲清楚什么叫节奏",
      "en": "Show Magician Card Flourish on the podcast frame."
    },
    "timing": {
      "zh": "0.3s 前后星芒闪现 0.3s；0.6–1.8s 卡片从闪光点弹射、自旋并沿弧线放大飞向画面；1.8s 硬定格；1.8–2.4s 光脉冲和扫光；2.4–3.8s 右侧文案逐行揭示；停到 4.6s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-marker-underline-title",
    "index": 268,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 21,
    "kind": "overlay",
    "group": "keyword",
    "origId": "marker-underline-title",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "马克笔下划线强调",
      "en": "Marker Underline Title"
    },
    "meaning": {
      "zh": "这是真正免费的 AI 剪辑",
      "en": "The marker Underline Title move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这是真正免费的 AI 剪辑",
      "en": "Show Marker Underline Title on the podcast frame."
    },
    "timing": {
      "zh": "标题落定后 0.2s 起笔；划线 0.3s（8–12 帧）一笔呵成；之后保持到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-mosaic-reframe",
    "index": 269,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 27,
    "kind": "footage",
    "group": "layout",
    "origId": "mosaic-reframe",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "十二瓦片三种布局连续变形",
      "en": "Mosaic Reframe"
    },
    "meaning": {
      "zh": "同一批画面，三种看法",
      "en": "The mosaic Reframe move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "同一批画面，三种看法",
      "en": "Show Mosaic Reframe on the podcast frame."
    },
    "timing": {
      "zh": "0–0.8s 瓦片浮现；0.8–1.6s 保持网格；1.6–2.4s 变形为 feature mosaic；2.4–3.0s hold；3.0–4.0s 变形为对角瀑布；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-neon-frame-forerun",
    "index": 270,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 28,
    "kind": "overlay",
    "group": "layout",
    "origId": "neon-frame-forerun",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "霓虹线框先行＋内容贴落",
      "en": "Neon Frame Forerun"
    },
    "meaning": {
      "zh": "请看这一块",
      "en": "The neon Frame Forerun move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "请看这一块",
      "en": "Show Neon Frame Forerun on the podcast frame."
    },
    "timing": {
      "zh": "0–0.7s 霓虹直角框自左缘两头奔画先行成型；0.7–3.4s 框内由暗转亮，同时卡内文字与小组件带软影错峰贴落并随点亮同步完成；3.4–4.4s 背景霓虹群熄灭让位；停到 4.8s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-neon-triple-marquee",
    "index": 271,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 16,
    "kind": "overlay",
    "group": "cta",
    "origId": "neon-triple-marquee",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "三行对向霓虹跑马灯",
      "en": "Neon Triple Marquee"
    },
    "meaning": {
      "zh": "剪 · 辑 · 聊 · 天",
      "en": "The neon Triple Marquee move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "剪 · 辑 · 聊 · 天",
      "en": "Show Neon Triple Marquee on the podcast frame."
    },
    "timing": {
      "zh": "0–0.6s 三行逐行点火上电；0.6–4.0s 奇偶行反向匀速无限横滚，三行按 1/3 相位轮流点亮；4.0–4.6s 逐行断电。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-orbit-ring-title-open",
    "index": 272,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 47,
    "kind": "overlay",
    "group": "points",
    "origId": "orbit-ring-title-open",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "卡片环绕公转＋标题落定",
      "en": "Orbit Ring Title Open"
    },
    "meaning": {
      "zh": "一整套剪辑玩法，都在这一期",
      "en": "The orbit Ring Title Open move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "一整套剪辑玩法，都在这一期",
      "en": "Show Orbit Ring Title Open on the podcast frame."
    },
    "timing": {
      "zh": "0–1.0s 环撑开，卡片开始匀速公转（5s 约转 0.55 圈）；1.2–2.4s 两级标题逐字解糊下沉；2.4s 关键词到位，荧光色块自左横扫 0.4s，扫过的字反白；之后副行浮出；4.5s 起标题淡出，环继续转。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-outline-word-fill",
    "index": 273,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 22,
    "kind": "overlay",
    "group": "keyword",
    "origId": "outline-word-fill",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "空心字收缩钉成实心字",
      "en": "Outline Word Fill"
    },
    "meaning": {
      "zh": "就是它",
      "en": "The outline Word Fill move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "就是它",
      "en": "Show Outline Word Fill on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 空心大字由 3.2 倍急缓收缩落位；0.3–1.6s 虚线大圆由 2.8 倍收到字周围并缓慢自转，左右水平虚线从边缘内伸；1.6s 一帧内描边变实心白，一闪辉光后定格；停留到 4.4s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-outro-group-photo-launch",
    "index": 274,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 17,
    "kind": "overlay",
    "group": "cta",
    "origId": "outro-group-photo-launch",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "元素飞来围住字标合影",
      "en": "Outro Group Photo Launch"
    },
    "meaning": {
      "zh": "这一期的所有玩法，都在这里了",
      "en": "The outro Group Photo Launch move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一期的所有玩法，都在这里了",
      "en": "Show Outro Group Photo Launch on the podcast frame."
    },
    "timing": {
      "zh": "0–0.6s 舞台光渐亮；0.4–2.0s 六个代表元素从四面八方飞来围住字标；2.0–2.6s 字标压轴登场；2.6–3.4s 金尘飘落、整体轻推近 1.03；停到 4.8s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-page-turn-transitions",
    "index": 275,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 38,
    "kind": "footage",
    "group": "transition",
    "origId": "page-turn-transitions",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "对开门裂幕转场",
      "en": "Page Turn Transitions (Barn Door Split)"
    },
    "meaning": {
      "zh": "翻篇，进入下一段",
      "en": "The page Turn Transitions (Barn Door Split) move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "翻篇，进入下一段",
      "en": "Show Page Turn Transitions (Barn Door Split) on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）停到 2.0s；2.0–2.8s 画面从中缝裂成上下两半（竖屏用水平中缝）向两侧滑出，新页迎上；2.8–3.2s B 段（取样片 3–5s）落定；之后停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-panel-grid-moves",
    "index": 276,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 29,
    "kind": "footage",
    "group": "layout",
    "origId": "panel-grid-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "漫画斜格三机位定格",
      "en": "Panel Grid Moves"
    },
    "meaning": {
      "zh": "三个角度，一个重点",
      "en": "The panel Grid Moves move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "三个角度，一个重点",
      "en": "Show Panel Grid Moves on the podcast frame."
    },
    "timing": {
      "zh": "0.3s、0.8s、1.3s 三刀斜缝咔咔劈开，三格各自定格同一时刻的不同裁切；1.3–2.6s 并列停留；2.6–3.2s 末格斜边吃屏，成为全屏「海报」；停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-paper-title-card",
    "index": 277,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 13,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "paper-title-card",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "纸质压印标题条",
      "en": "Paper Title Card"
    },
    "meaning": {
      "zh": "接下来，我们看看它到底值不值",
      "en": "The paper Title Card move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "接下来，我们看看它到底值不值",
      "en": "Show Paper Title Card on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.2s 逐词压印上纸（每词 0.15s）；强调词斜体强调色；1.2–1.5s 短划线收束；停留到 4.3s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-picker-carousel-feature-cycle",
    "index": 278,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 48,
    "kind": "overlay",
    "group": "points",
    "origId": "picker-carousel-feature-cycle",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "竖向选择器逐项吸附",
      "en": "Picker Carousel Feature Cycle"
    },
    "meaning": {
      "zh": "这一期，我们讲：转写、剪辑、字幕、封面",
      "en": "The picker Carousel Feature Cycle move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一期，我们讲：转写、剪辑、字幕、封面",
      "en": "Show Picker Carousel Feature Cycle on the podcast frame."
    },
    "timing": {
      "zh": "0.2–0.6s 入场；0.8s、1.8s、2.8s 三次吸附切换，每次 0.5s outQuint 减速，吸附后完全静止至少 0.4s；焦点药丸每次 scaleY 轻呼吸；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-pill-chip-slot-cycle-handled",
    "index": 279,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 23,
    "kind": "overlay",
    "group": "keyword",
    "origId": "pill-chip-slot-cycle-handled",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "胶囊词槽轮换（句子被挤开）",
      "en": "Pill Chip Slot Cycle"
    },
    "meaning": {
      "zh": "你的 剪辑 我们搞定",
      "en": "The pill Chip Slot Cycle move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "你的 剪辑 我们搞定",
      "en": "Show Pill Chip Slot Cycle on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 静置；0.5s、1.5s、2.5s 三次换词，每次 0.45s；胶囊宽度同步按预量文字宽度平滑伸缩，左右文字被推开；4s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-pill-slot-cycle",
    "index": 280,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 49,
    "kind": "overlay",
    "group": "points",
    "origId": "pill-slot-cycle",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "句中词槽老虎机轮换",
      "en": "Pill Slot Cycle"
    },
    "meaning": {
      "zh": "一个技能，做到：转写、剪辑、字幕、封面",
      "en": "The pill Slot Cycle move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "一个技能，做到：转写、剪辑、字幕、封面",
      "en": "Show Pill Slot Cycle on the podcast frame."
    },
    "timing": {
      "zh": "0–0.4s 句干入场；每个功能词每 0.7s 滚一格，共 4 词（0.4–3.2s）；3.2–3.6s 收束成完整句子；停留到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-print-texture-transitions",
    "index": 281,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 39,
    "kind": "footage",
    "group": "transition",
    "origId": "print-texture-transitions",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "墨渗揭示转场",
      "en": "Print Texture Transitions (Ink Bleed)"
    },
    "meaning": {
      "zh": "墨染开来，换一页",
      "en": "The print Texture Transitions (Ink Bleed) move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "墨染开来，换一页",
      "en": "Show Print Texture Transitions (Ink Bleed) on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）停到 2.0s；2.0–3.0s 从一点出发，B 段（取样片 3–5s）以须状渗边洇开吃掉 A；3.0–3.5s 静止收尾；停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-product-card-progressive-assemble",
    "index": 282,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 50,
    "kind": "overlay",
    "group": "points",
    "origId": "product-card-progressive-assemble",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "详情卡逐字段自建",
      "en": "Product Card Progressive Assemble"
    },
    "meaning": {
      "zh": "本期节目卡：标题、分类、时长，逐项填好",
      "en": "The product Card Progressive Assemble move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "本期节目卡：标题、分类、时长，逐项填好",
      "en": "Show Product Card Progressive Assemble on the podcast frame."
    },
    "timing": {
      "zh": "0.3s 填充光标出现；0.5–1.0s 封面占位 pop；1.0–1.5s 标题；1.5–1.9s 分类 pill；1.9–2.6s 原价出现并被划线降级、强调色新价 spring 跳出；2.6–3.6s 正文逐行揭示并有高亮块由左向右刷过；3.6–4.2s 色卡点亮；4.2–",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-quad-split-parallel-scenes",
    "index": 283,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 30,
    "kind": "footage",
    "group": "layout",
    "origId": "quad-split-parallel-scenes",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "四宫格并行微场景",
      "en": "Quad Split Parallel Scenes"
    },
    "meaning": {
      "zh": "四件事，同时发生",
      "en": "The quad Split Parallel Scenes move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "四件事，同时发生",
      "en": "Show Quad Split Parallel Scenes on the podcast frame."
    },
    "timing": {
      "zh": "0–3.0s 硬切 2×2 四宫格，四个象限各自并行跑微场景（原画、急推、逐词字幕、点击涟漪）；关键节拍在各象限之间错开 3–6 帧；3.0–5.0s 终态 hold。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-radial-ripple-phone-chips",
    "index": 284,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 31,
    "kind": "overlay",
    "group": "layout",
    "origId": "radial-ripple-phone-chips",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "同心圆呼吸＋手机框内容滚动＋两侧功能胶囊",
      "en": "Radial Ripple Phone Chips"
    },
    "meaning": {
      "zh": "在手机上，也能一键搞定",
      "en": "The radial Ripple Phone Chips move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "在手机上，也能一键搞定",
      "en": "Show Radial Ripple Phone Chips on the podcast frame."
    },
    "timing": {
      "zh": "0–5s 同心圆水波式错相呼吸；0.3–1.0s 手机框弹入；屏内占位 feed 自动缓滚；1.0s、1.4s 两侧胶囊先后 spring pop 并悬浮；停到 4.8s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-radial-wave",
    "index": 285,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 12,
    "kind": "overlay",
    "group": "beat",
    "origId": "radial-wave",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "圆点阵列径向通电波",
      "en": "Radial Wave"
    },
    "meaning": {
      "zh": "节奏一起，全场通电",
      "en": "The radial Wave move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "节奏一起，全场通电",
      "en": "Show Radial Wave on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.9s 圆点按到波源（卡片中心）的欧氏距离错峰点亮，每点 scale 过冲到 1.5 再落回常亮；2.4–3.6s 第二道亮蓝脉冲从外圈反向收拢回中心；之后常亮并微呼吸；4.4s 起淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-research-card-stack-scroll",
    "index": 286,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 51,
    "kind": "overlay",
    "group": "points",
    "origId": "research-card-stack-scroll",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "论文卡逐张飞入叠压",
      "en": "Research Card Stack Scroll"
    },
    "meaning": {
      "zh": "这一期，我们读了十三篇资料",
      "en": "The research Card Stack Scroll move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一期，我们读了十三篇资料",
      "en": "Show Research Card Stack Scroll on the podcast frame."
    },
    "timing": {
      "zh": "0.3–3.5s 每 12 帧（0.4s）一张卡沿右下轴线飞入中心叠压，共 8 张，落位带 1 帧压缩；只有最上一张全清晰渲染；下方卡按深度递增模糊、变暗，只露标题条；背景横向网格同步下移作速度参照；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-rhythm-interrupt-moves",
    "index": 287,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 15,
    "kind": "footage",
    "group": "camera",
    "origId": "rhythm-interrupt-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "三级跳切推近",
      "en": "Rhythm Interrupt Moves (Jump Cut Punch-in)"
    },
    "meaning": {
      "zh": "再近一点，再近一点，就是这里",
      "en": "The rhythm Interrupt Moves (Jump Cut Punch-in) move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "再近一点，再近一点，就是这里",
      "en": "Show Rhythm Interrupt Moves (Jump Cut Punch-in) on the podcast frame."
    },
    "timing": {
      "zh": "0–1.0s 原构图 hold；1.0s 无补间硬跳到 1.4 倍；1.8s 再硬跳到 1.9 倍；2.6s 再硬跳到 2.4 倍封顶；之后停到片尾。三次跳切之间不做任何缓动。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-riso-print-hits",
    "index": 288,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 24,
    "kind": "overlay",
    "group": "keyword",
    "origId": "riso-print-hits",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "套印错位冲击帧",
      "en": "Riso Print Hits"
    },
    "meaning": {
      "zh": "就是这一句！",
      "en": "The riso Print Hits move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "就是这一句！",
      "en": "Show Riso Print Hits on the podcast frame."
    },
    "timing": {
      "zh": "0.3–0.9s 标题撞停；0.9–1.5s 瞬间裂成两份单色印版，错位抖两下；1.5s 「啪」地套准；停到 4.4s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-row-embed",
    "index": 289,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 52,
    "kind": "overlay",
    "group": "points",
    "origId": "row-embed",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "内容行从空中降下嵌入",
      "en": "Row Embed"
    },
    "meaning": {
      "zh": "三件事，一条条嵌进来",
      "en": "The row Embed move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "三件事，一条条嵌进来",
      "en": "Show Row Embed on the podcast frame."
    },
    "timing": {
      "zh": "0.3–2.0s 三行依次（间隔 0.4s）从上方 rotateX 收平降下嵌入；嵌入瞬间底边亮一道强调色的缝（0.2s）；停到 4.4s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-sakuga-timing-shift",
    "index": 290,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 13,
    "kind": "overlay",
    "group": "beat",
    "origId": "sakuga-timing-shift",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "一拍三转一拍一",
      "en": "Sakuga Timing Shift"
    },
    "meaning": {
      "zh": "慢慢走……突然冲刺！",
      "en": "The sakuga Timing Shift move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "慢慢走……突然冲刺！",
      "en": "Show Sakuga Timing Shift on the podcast frame."
    },
    "timing": {
      "zh": "0.3–2.2s 元素每 3 帧才动一步，手翻书式顿挫移动；2.2s 高潮瞬间切成逐帧丝滑冲刺；2.2–2.8s 冲到终点；之后落定到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-scan-bracket-sweep",
    "index": 291,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 28,
    "kind": "overlay",
    "group": "sticker",
    "origId": "scan-bracket-sweep",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "取景括号加扫描光带往复扫读",
      "en": "Scan Bracket Sweep"
    },
    "meaning": {
      "zh": "正在逐行读一遍这份提纲",
      "en": "The scan Bracket Sweep move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "正在逐行读一遍这份提纲",
      "en": "Show Scan Bracket Sweep on the podcast frame."
    },
    "timing": {
      "zh": "0.2–0.7s 占位文档弹到胸口区；0.7–1.1s 四角落下 L 形取景括号；1.1–4.4s 一条扫描光带拖着渐变尾迹在文档上往复扫 5 趟（文档全程静止）；4.4–4.8s 淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-scanline-annotate-focus",
    "index": 292,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 29,
    "kind": "overlay",
    "group": "sticker",
    "origId": "scanline-annotate-focus",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "扫描线逐块框住并命名",
      "en": "Scanline Annotate Focus"
    },
    "meaning": {
      "zh": "正在读取：标题、要点、结论、引用",
      "en": "The scanline Annotate Focus move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "正在读取：标题、要点、结论、引用",
      "en": "Show Scanline Annotate Focus on the podcast frame."
    },
    "timing": {
      "zh": "0.3–3.3s 一条扫描线自上而下匀速掠过胸口区的页面；每越过一个区块下缘，该区块被四角取景框从外扩处弹簧收拢对准（一次过冲），随后贴出逐字打出的机器标签；顶部状态行同步计数 00/04→04/04；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-scanline-assemble-flyin",
    "index": 293,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 53,
    "kind": "overlay",
    "group": "points",
    "origId": "scanline-assemble-flyin",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "扫描线驱动组件飞入装配",
      "en": "Scanline Assemble Flyin"
    },
    "meaning": {
      "zh": "边扫描，边搭起来",
      "en": "The scanline Assemble Flyin move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "边扫描，边搭起来",
      "en": "Show Scanline Assemble Flyin on the podcast frame."
    },
    "timing": {
      "zh": "0.2–4.0s 一条亮扫描线自上而下掠过蓝图画板；扫到每个虚线槽位，该处组件从画外飞入过冲贴合，带方向性残影模糊与落位咬合角标；扫完整页恰好装配完成。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-scroll-brake-moves",
    "index": 294,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 54,
    "kind": "overlay",
    "group": "points",
    "origId": "scroll-brake-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "长卷急刹两式（精准停位／准星咬合）",
      "en": "Scroll Brake Moves"
    },
    "meaning": {
      "zh": "一年更新了上百次，今天这条最重要",
      "en": "The scroll Brake Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "一年更新了上百次，今天这条最重要",
      "en": "Show Scroll Brake Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 基本款：0.2–2.8s 长卷高速掠过糊成色带，指数减速精准停在目标条；目标条抬升高亮、其余退暗（2.8–3.4s）；B 组合款：停点同帧准星咬合并带打击感；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-segmented-thumb-hero",
    "index": 295,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 30,
    "kind": "overlay",
    "group": "sticker",
    "origId": "segmented-thumb-hero",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "分段控件滑块特写",
      "en": "Segmented Thumb Hero"
    },
    "meaning": {
      "zh": "从「对话」切到「剪辑」",
      "en": "The segmented Thumb Hero move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "从「对话」切到「剪辑」",
      "en": "Show Segmented Thumb Hero on the podcast frame."
    },
    "timing": {
      "zh": "0–0.6s 超大胶囊分段控件弹簧浮入；0.6–1.2s 描边箭头光标从画外滑入并按下；1.2s 起白色 thumb 用 8 帧 ease-out 滑到另一段；到位瞬间新图标 spring 弹出、旧图标收起；停到 4.4s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-shot-transitions",
    "index": 296,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 40,
    "kind": "footage",
    "group": "transition",
    "origId": "shot-transitions",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "镜头交棒三式（推进流白／甩镜／穿窗）",
      "en": "Shot Transitions"
    },
    "meaning": {
      "zh": "快进到下一幕",
      "en": "The shot Transitions move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "快进到下一幕",
      "en": "Show Shot Transitions on the podcast frame."
    },
    "timing": {
      "zh": "主推 B 式甩镜：A 段（取样片 0–2s）停到 1.8s；1.8–2.2s 机位横甩，中段运动模糊糊到不可辨并借糊帧换景；2.2–2.6s 急刹，B 段（取样片 3–5s）长尾滑入；A 式推进流白：1.8–2.2s 推近并叠白闪；C 式穿窗见 adapt。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-slam-entrance-moves",
    "index": 297,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 55,
    "kind": "overlay",
    "group": "points",
    "origId": "slam-entrance-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "高能砸入三式",
      "en": "Slam Entrance Moves"
    },
    "meaning": {
      "zh": "重点，砸在这里",
      "en": "The slam Entrance Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "重点，砸在这里",
      "en": "Show Slam Entrance Moves on the podcast frame."
    },
    "timing": {
      "zh": "0.3–0.7s 卡片以夸张透视甩入并「啪」地弹平；0.7–1.2s 冲击余波波及邻卡；停到 4.6s。三式（透视急停／比分砸落／冲击套件）选一使用。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-speed-ramp-freeze",
    "index": 298,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 31,
    "kind": "footage",
    "group": "sticker",
    "origId": "speed-ramp-freeze",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "定格圈注（流动→定格→解冻）",
      "en": "Speed Ramp Freeze"
    },
    "meaning": {
      "zh": "停一下，请看这里",
      "en": "The speed Ramp Freeze move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "停一下，请看这里",
      "en": "Show Speed Ramp Freeze on the podcast frame."
    },
    "timing": {
      "zh": "0–1.6s 正常播放；1.6–1.9s 帧号 remap 快速减速；1.9–3.4s 画面定格，一支马克笔圈出重点并写一个关键词；3.4–3.7s 解冻加速追回；3.7–5.0s 正常播放。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-spotlight-hero-card",
    "index": 299,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 56,
    "kind": "overlay",
    "group": "points",
    "origId": "spotlight-hero-card",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "聚光灯锁定主角卡片",
      "en": "Spotlight Hero Card"
    },
    "meaning": {
      "zh": "这一条，是整期最值钱的一句",
      "en": "The spotlight Hero Card move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一条，是整期最值钱的一句",
      "en": "Show Spotlight Hero Card on the podcast frame."
    },
    "timing": {
      "zh": "0–0.4s 画面压暗到 45%；0.4–1.6s 一束聚光从左向右扫过胸口区，在 1.6s 锁定主卡；1.6–2.2s 卡片弹起悬浮并加大阴影；2.2–3.4s 轮廓光束沿卡片边缘绕两圈；3.4–4.0s 压暗恢复；停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-spotlight-sweep-moves",
    "index": 300,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 18,
    "kind": "footage",
    "group": "cta",
    "origId": "spotlight-sweep-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "黑场聚光显影（角落扩张点亮）",
      "en": "Spotlight Sweep Moves"
    },
    "meaning": {
      "zh": "灯亮之前，什么都看不见",
      "en": "The spotlight Sweep Moves move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "灯亮之前，什么都看不见",
      "en": "Show Spotlight Sweep Moves on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 近乎全黑；0.5–2.4s 径向聚光从左下角匀速扩张，把整个画面点亮；2.4–3.0s 光斑边缘过曝一圈并回落；停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-stroke-segment-build",
    "index": 301,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 25,
    "kind": "overlay",
    "group": "keyword",
    "origId": "stroke-segment-build",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "断笔成字悬念揭晓",
      "en": "Stroke Segment Build"
    },
    "meaning": {
      "zh": "答案是：节奏",
      "en": "The stroke Segment Build move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "答案是：节奏",
      "en": "Show Stroke Segment Build on the podcast frame."
    },
    "timing": {
      "zh": "0.4–2.9s 十几段碎笔乱序逐段点亮（此时读不出字）；2.9–3.3s 最后三段连续落位，语义「啪」地成立；3.3s 起停留，4.3–4.8s 淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-tear-streak-transitions",
    "index": 302,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 41,
    "kind": "footage",
    "group": "transition",
    "origId": "tear-streak-transitions",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "条带撕裂转场",
      "en": "Tear Streak Transitions"
    },
    "meaning": {
      "zh": "错位一下，切过去",
      "en": "The tear Streak Transitions move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "错位一下，切过去",
      "en": "Show Tear Streak Transitions on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）停到 2.0s；2.0–2.7s（16–24 帧）画面被切成 16 条横条高速错位抖动，在中段硬切到 B 段（取样片 3–5s）；2.7–3.1s 条带归位；之后停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-tension-camera-moves",
    "index": 303,
    "pack": "camera",
    "packName": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    },
    "packOrder": 5,
    "packIndex": 16,
    "kind": "footage",
    "group": "camera",
    "origId": "tension-camera-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "情绪运镜（拉远孤立，冻结环绕不保留）",
      "en": "Tension Camera Moves (Pull-back Isolation)"
    },
    "meaning": {
      "zh": "最后，只剩这一件事。",
      "en": "The tension Camera Moves (Pull-back Isolation) move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "最后，只剩这一件事。",
      "en": "Show Tension Camera Moves (Pull-back Isolation) on the podcast frame."
    },
    "timing": {
      "zh": "0–0.6s 以 2.2 倍特写停住；0.6–4.0s 用 easeOutCubic 由 2.2→1.0 缓慢拉远，同步画面边缘由亮到沉黑；4.0–5.0s 真静止，孤立收束。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-text-as-mask",
    "index": 304,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 42,
    "kind": "footage",
    "group": "transition",
    "origId": "text-as-mask",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "文字视频遮罩冲入",
      "en": "Text As Mask"
    },
    "meaning": {
      "zh": "进入正题",
      "en": "The text As Mask move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "进入正题",
      "en": "Show Text As Mask on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）正常播放；2.0–2.5s 冷白舞台从底边擦起并出现镂空大字，字内透出 B 段画面；2.5–3.6s 字内画面缓慢平移；3.6–3.8s 吸气收缩 0.965；3.8–4.4s 字形指数放大至溢出，B 段（取样片 3–5s 的画面）接管全屏；4.4–5s",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-text-column-converge",
    "index": 305,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 26,
    "kind": "overlay",
    "group": "keyword",
    "origId": "text-column-converge",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "左右双词对峙合拢",
      "en": "Text Column Converge"
    },
    "meaning": {
      "zh": "新 · 声音　新 · 画面　新 · 节奏　新 · 剪辑",
      "en": "The text Column Converge move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "新 · 声音　新 · 画面　新 · 节奏　新 · 剪辑",
      "en": "Show Text Column Converge on the podcast frame."
    },
    "timing": {
      "zh": "0.2–2.6s 左右两词硬切轮换（每词 0.28s，全程位置零移动、左右屏边距相等）；2.6–3.2s 最后一词唯一一次 ease-in-out 滑到居中咬合成短语；3.2s 起小字近乎硬切浮现；停留到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-theme-switch-moves",
    "index": 306,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 43,
    "kind": "footage",
    "group": "transition",
    "origId": "theme-switch-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "主题切换（斜向扫场就地换肤）",
      "en": "Theme Switch Moves"
    },
    "meaning": {
      "zh": "同一个画面，换一种心情",
      "en": "The theme Switch Moves move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "同一个画面，换一种心情",
      "en": "Show Theme Switch Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）原画；2.0–3.0s 15° 斜向边界带亮线由右向左扫过，边界经过处就地换肤；B 段（取样片 3–5s）整体变为换肤后的版本，停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-timeline-travel",
    "index": 307,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 36,
    "kind": "overlay",
    "group": "data",
    "origId": "timeline-travel",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "时间轴横移掠过刻度",
      "en": "Timeline Travel"
    },
    "meaning": {
      "zh": "2023 起步，2024 增长，2026 到今天",
      "en": "The timeline Travel move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "2023 起步，2024 增长，2026 到今天",
      "en": "Show Timeline Travel on the podcast frame."
    },
    "timing": {
      "zh": "0.3–1.0s 缓起；1.0–2.6s 冲刺，刻度依次掠过，每过一格对应卡片从刻度线上 spring 弹立并短停（约 0.2s）；2.6–3.6s 急刹；3.6–4.6s 末刻度推近 1.1 倍并停住。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-title-demote-to-label",
    "index": 308,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 14,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "title-demote-to-label",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "大标题降格为小节标签",
      "en": "Title Demote To Label"
    },
    "meaning": {
      "zh": "第二部分：怎么剪",
      "en": "The title Demote To Label move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "第二部分：怎么剪",
      "en": "Show Title Demote To Label on the podcast frame."
    },
    "timing": {
      "zh": "0.2–0.8s 大标题居中显影；0.8–1.6s 站稳一拍；1.6–2.4s 连续缩小到 0.3 倍并平移到左侧落成小节标签；之后内容区条目在标签下生长；停留到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-trailer-grammar-moves",
    "index": 309,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 19,
    "kind": "footage",
    "group": "cta",
    "origId": "trailer-grammar-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "预告片前置速剪钩子",
      "en": "Trailer Grammar Moves (Bumper)"
    },
    "meaning": {
      "zh": "先给你三个镜头，然后正片开始",
      "en": "The trailer Grammar Moves (Bumper) move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "先给你三个镜头，然后正片开始",
      "en": "Show Trailer Grammar Moves (Bumper) on the podcast frame."
    },
    "timing": {
      "zh": "0–0.3s、0.3–0.6s、0.6–0.9s 三个 9 帧速剪镜头（同一条样片的三个不同裁切或时间点）；0.9–1.4s 黑场静默一拍；1.4–5.0s 正式开场，标题落定。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-transition-hidden-cut",
    "index": 310,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 44,
    "kind": "footage",
    "group": "transition",
    "origId": "transition-hidden-cut",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "藏切点转场三式（遮挡隐形切／对撞开屏／暖色漏光）",
      "en": "Transition Hidden Cut"
    },
    "meaning": {
      "zh": "下一秒，已经是另一个画面",
      "en": "The transition Hidden Cut move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "下一秒，已经是另一个画面",
      "en": "Show Transition Hidden Cut on the podcast frame."
    },
    "timing": {
      "zh": "C 式漏光：A 段（取样片 0–2s）停到 1.9s；2.0–3.0s 暖色漏光沿对角线斜扫，光峰帧（2.5s 前后）吞掉七成以上画面时硬切到 B 段（取样片 3–5s），光退散时 B 已就位；A 式遮挡与 B 式对撞见 adapt。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-transition-travel",
    "index": 311,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 45,
    "kind": "footage",
    "group": "transition",
    "origId": "transition-travel",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "字腔穿越转场",
      "en": "Transition Travel"
    },
    "meaning": {
      "zh": "穿过去，就是新的一段",
      "en": "The transition Travel move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "穿过去，就是新的一段",
      "en": "Show Transition Travel on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）停到 1.4s；1.4–2.0s 在画面上浮现超大章节字；2.0–3.2s 镜头钻进字形笔画，字腔里已经是 B 段（取样片 3–5s）；3.2–3.6s 字形溢出、B 接管全屏；之后停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-type-and-filter",
    "index": 312,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 57,
    "kind": "overlay",
    "group": "points",
    "origId": "type-and-filter",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "打字筛选网格收敛成一张卡",
      "en": "Type And Filter"
    },
    "meaning": {
      "zh": "搜一下：剪辑",
      "en": "The type And Filter move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "搜一下：剪辑",
      "en": "Show Type And Filter on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.2s 搜索框里逐字打字；1.2–2.0s 网格卡逐张淡出，收敛成唯一一张；2.2s 点击涟漪；2.4–3.2s 卡片展开成详情条；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-type-assembly-moves",
    "index": 313,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 14,
    "kind": "overlay",
    "group": "caption",
    "origId": "type-assembly-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "文字集结三式",
      "en": "Type Assembly Moves"
    },
    "meaning": {
      "zh": "先拆，再合：好节奏都是拼出来的",
      "en": "The type Assembly Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "先拆，再合：好节奏都是拼出来的",
      "en": "Show Type Assembly Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 式 0.3–1.4s 每字间隔 0.05s 从裁切线下方滑升；B 式 0.3–2.0s 字符从四周漂移合拢；C 式 0.3–2.0s 字符沿曲线路径流入；三式按卡内选一种使用，落定后停到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-type-entrance-moves",
    "index": 314,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 15,
    "kind": "overlay",
    "group": "caption",
    "origId": "type-entrance-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "字符坠落物理砸地",
      "en": "Type Entrance Moves (Letter Drop)"
    },
    "meaning": {
      "zh": "哎呀，这个字掉下来了",
      "en": "The type Entrance Moves (Letter Drop) move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "哎呀，这个字掉下来了",
      "en": "Show Type Entrance Moves (Letter Drop) on the podcast frame."
    },
    "timing": {
      "zh": "0.2–1.4s 每字间隔 0.08s 从上方坠落、触底弹跳 2 次、歪斜站定；1.8s 最后一拍集体立正归位；停留到 4.4s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-type-rhythm-sync",
    "index": 315,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 16,
    "kind": "overlay",
    "group": "caption",
    "origId": "type-rhythm-sync",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "文字随声同步（字重脉冲／卡拉OK填色）",
      "en": "Type Rhythm Sync"
    },
    "meaning": {
      "zh": "这一句，我们逐字念出来",
      "en": "The type Rhythm Sync move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这一句，我们逐字念出来",
      "en": "Show Type Rhythm Sync on the podcast frame."
    },
    "timing": {
      "zh": "0.3–4.3s；A 式每个节拍点（预设 0.5s 间隔）笔画变粗再弹回；B 式每个词按预设时间表依次点亮（每词 0.25–0.4s）；时间表是写死的，不读取音轨。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-typewriter-moves",
    "index": 316,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 17,
    "kind": "overlay",
    "group": "caption",
    "origId": "typewriter-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "打字机误删重打",
      "en": "Typewriter Error Retype"
    },
    "meaning": {
      "zh": "这只是一个普通工具……不，是你的剪辑搭子",
      "en": "The typewriter Error Retype move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这只是一个普通工具……不，是你的剪辑搭子",
      "en": "Show Typewriter Error Retype on the podcast frame."
    },
    "timing": {
      "zh": "0.3–1.4s 打出平庸词；1.4–1.9s 犹豫停顿；1.9–2.5s 退格删掉；2.5–3.6s 更快打出卖点词；停留到 4.5s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-ui-strip-away-outro",
    "index": 317,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 20,
    "kind": "overlay",
    "group": "cta",
    "origId": "ui-strip-away-outro",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "点击后界面蒸发只剩按钮（减法收尾）",
      "en": "UI Strip Away Outro"
    },
    "meaning": {
      "zh": "点一下「关注」，剩下的交给我们",
      "en": "The uI Strip Away Outro move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "点一下「关注」，剩下的交给我们",
      "en": "Show UI Strip Away Outro on the podcast frame."
    },
    "timing": {
      "zh": "0–1.1s 光标就位；1.1s 点击；1.1–2.4s 周围占位 UI 从外围到中心层层错峰蒸发；2.4–3.4s 按钮滑到胸口区中心并放大；3.4–4.2s 按钮淡出，交棒字标；停到 4.8s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-ui-to-brand-morph",
    "index": 318,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 21,
    "kind": "overlay",
    "group": "cta",
    "origId": "ui-to-brand-morph",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "UI 元素变形成品牌符号",
      "en": "UI To Brand Morph"
    },
    "meaning": {
      "zh": "这就是我们的名字",
      "en": "The uI To Brand Morph move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "这就是我们的名字",
      "en": "Show UI To Brand Morph on the podcast frame."
    },
    "timing": {
      "zh": "A 式：0.3–1.0s 图标沿 Y 轴翻扁成竖线；1.0–1.8s 竖线撑开成标志，琥珀斜切随后划入；1.8–3.2s 字标逐字落定；B 式：输入框收缩成取景框竖笔、三块图元落进槽位拼成标志；选一式，停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-value-stagger-gradient",
    "index": 319,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 14,
    "kind": "overlay",
    "group": "beat",
    "origId": "value-stagger-gradient",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "数值梯度柱阵（四属性错峰）",
      "en": "Value Stagger Gradient"
    },
    "meaning": {
      "zh": "节奏，是一排会呼吸的柱子",
      "en": "The value Stagger Gradient move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "节奏，是一排会呼吸的柱子",
      "en": "Show Value Stagger Gradient on the podcast frame."
    },
    "timing": {
      "zh": "第一拍 0.2–2.4s 原点在首位，梯度从左到右单调铺开；第二拍 2.6–4.4s 错峰原点换到中心，脉冲幅度以中心为最大重新铺开；停到 4.8s 后淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-vertical-word-roll-blur-cycle",
    "index": 320,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 58,
    "kind": "overlay",
    "group": "points",
    "origId": "vertical-word-roll-blur-cycle",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "竖向滚轮换词（相邻行失焦）",
      "en": "Vertical Word Roll Blur Cycle"
    },
    "meaning": {
      "zh": "为 创作者 · 剪辑师 · 主播 打造",
      "en": "The vertical Word Roll Blur Cycle move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "为 创作者 · 剪辑师 · 主播 打造",
      "en": "Show Vertical Word Roll Blur Cycle on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 静置；三次换词在 0.6s、1.7s、2.8s，每次 0.55s（前七成 outQuint，后三成 outBack）；3.6s 起整组淡出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-voice-waveform-live",
    "index": 321,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 15,
    "kind": "overlay",
    "group": "beat",
    "origId": "voice-waveform-live",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "录音胶囊实时声纹",
      "en": "Voice Waveform Live"
    },
    "meaning": {
      "zh": "（边说边亮）嗯，我们接着往下聊",
      "en": "The voice Waveform Live move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "（边说边亮）嗯，我们接着往下聊",
      "en": "Show Voice Waveform Live on the podcast frame."
    },
    "timing": {
      "zh": "0–0.5s 胶囊入场；0.5–1.9s 「说」，波形中部高耸；1.9–2.7s 「停」，缩成点线；2.7–4.0s 再「说」；4.0–4.6s 提交，波形塌缩成一条线。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-wall-reveal-moves",
    "index": 322,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 59,
    "kind": "overlay",
    "group": "points",
    "origId": "wall-reveal-moves",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "整墙批量入场两式（便当格点亮／蓝图描线）",
      "en": "Wall Reveal Moves"
    },
    "meaning": {
      "zh": "六块内容，一次亮相",
      "en": "The wall Reveal Moves move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "六块内容，一次亮相",
      "en": "Show Wall Reveal Moves on the podcast frame."
    },
    "timing": {
      "zh": "A 式 0.3–2.6s 便当格按序逐格点亮（原位显形不位移）；B 式 0.3–2.0s 先蓝图线框逐段画出，2.0–3.4s 区域逐块点亮；选一式使用，停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-white-flash-logo-simplify-cut",
    "index": 323,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 22,
    "kind": "overlay",
    "group": "cta",
    "origId": "white-flash-logo-simplify-cut",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "白闪降维（流光字标到扁平字标）",
      "en": "White Flash Logo Simplify Cut"
    },
    "meaning": {
      "zh": "关注我们，下期见",
      "en": "The white Flash Logo Simplify Cut move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "关注我们，下期见",
      "en": "Show White Flash Logo Simplify Cut on the podcast frame."
    },
    "timing": {
      "zh": "0–1.4s 彩色流光字标静置，斜向高光扫过一次；1.4–1.7s 蓄力；1.7–1.85s 从字心炸出一记白闪过曝；1.85–2.4s 曝光回落，同位置已是扁平单色字标；停到 4.6s。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-wipe-transitions",
    "index": 324,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 46,
    "kind": "footage",
    "group": "transition",
    "origId": "wipe-transitions",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "百叶窗切条擦除转场",
      "en": "Wipe Transitions (Blinds Slice)"
    },
    "meaning": {
      "zh": "换一页，往下看",
      "en": "The wipe Transitions (Blinds Slice) move treats the podcast frame inside the five second sample."
    },
    "prompt": {
      "zh": "换一页，往下看",
      "en": "Show Wipe Transitions (Blinds Slice) on the podcast frame."
    },
    "timing": {
      "zh": "A 段（取样片 0–2s）停到 2.0s；2.0–2.9s 12 根叶片错峰翻面成波，波扫过后整页由 A 换成 B（取样片 3–5s）；2.9–3.4s 叶片摘除；之后停到片尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party textures, marks, or audio."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-word-relay-filmstrip",
    "index": 325,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 32,
    "kind": "overlay",
    "group": "layout",
    "origId": "word-relay-filmstrip",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "胶片步进＋大词接力",
      "en": "Word Relay Filmstrip"
    },
    "meaning": {
      "zh": "一个人，会剪、会写、会讲",
      "en": "The word Relay Filmstrip move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "一个人，会剪、会写、会讲",
      "en": "Show Word Relay Filmstrip on the podcast frame."
    },
    "timing": {
      "zh": "三个词各 1.5s：0.3–1.8s、1.8–3.3s、3.3–4.8s；每次切词瞬间左列滚动一格（0.35s），其余时间完全静止。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "sc-word-relay-geometry",
    "index": 326,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 27,
    "kind": "overlay",
    "group": "keyword",
    "origId": "word-relay-geometry",
    "origNum": null,
    "scene": "播客",
    "timeMap": null,
    "name": {
      "zh": "三词专属几何接力",
      "en": "Word Relay Geometry"
    },
    "meaning": {
      "zh": "更快 · 更紧 · 更强",
      "en": "The word Relay Geometry move plays on the podcast frame, below the face."
    },
    "prompt": {
      "zh": "更快 · 更紧 · 更强",
      "en": "Show Word Relay Geometry on the podcast frame."
    },
    "timing": {
      "zh": "三段各 1.6s（0.2–1.8s、1.8–3.4s、3.2–4.8s，段间重叠 0.2s）：虚线圆自转与彗星弧 → 三实线圆依次生长后收拢 → 金属扫光后收成纯白；旧词缩到 0.86 淡出，新词描边→填充。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "画在 y 1000 以下，脸部 x 300–780、y 400–900 留空。图形都是自制的。",
        "en": "Drawn below y 1000. The face box stays clear. Marks are drawn, not imported."
      }
    ],
    "source": "https://github.com/Vincentwei1021/video-shotcraft"
  },
  {
    "id": "lr-007",
    "index": 327,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 18,
    "kind": "overlay",
    "group": "caption",
    "origId": "007",
    "origNum": 7,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "短信对话气泡",
      "en": "Text-message story"
    },
    "meaning": {
      "zh": "「他说：明天见？」「我：好呀！」（对话两句，最后一条带已读）",
      "en": "The text-message story card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「他说：明天见？」「我：好呀！」（对话两句，最后一条带已读）",
      "en": "Show Text-message story on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 联系人小头像条与第一条气泡出现；0.5–1.5s 第二、三条气泡依次弹出、整串上滚；1.5–3.5s 再来 2 条，「…」输入点跳动；3.5–5s 末条气泡变「已读」并轻轻抖一下。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-009",
    "index": 328,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 37,
    "kind": "overlay",
    "group": "data",
    "origId": "009",
    "origNum": 9,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "绿屏终端复利曲线",
      "en": "Green terminal board, compound interest"
    },
    "meaning": {
      "zh": "「每月存 1000，十年后是多少？」曲线涨到「¥16 万」，对比条「只存不投：12 万」",
      "en": "The green terminal board, compound interest card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「每月存 1000，十年后是多少？」曲线涨到「¥16 万」，对比条「只存不投：12 万」",
      "en": "Show Green terminal board, compound interest on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.4s 空图表卡与闪烁光标；0.4–1.3s 坐标轴画出，竖向光条从左扫到右；1.3–4s 绿色曲线沿时间向右生长，曲线下方深绿填充，顶端数字用计数滚动；4–5s 对比条出现并停住。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-010",
    "index": 329,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 15,
    "kind": "footage",
    "group": "titlebar",
    "origId": "010",
    "origNum": 10,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "像素街机 HUD 标题",
      "en": "Pixel 8-bit CRT platformer"
    },
    "meaning": {
      "zh": "「第 3 关：别再手动对账！」，左上角「分数 00450 生命 ❤❤❤」",
      "en": "The pixel 8-bit CRT platformer treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "「第 3 关：别再手动对账！」，左上角「分数 00450 生命 ❤❤❤」",
      "en": "Show Pixel 8-bit CRT platformer on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 标题逐字像素式落下并各弹一次；1–2s 第二行关键词闪烁；2–4s 左上 HUD 分数随口播跳字加分；4–5s「通关」像素星星爆开。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-022",
    "index": 330,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 33,
    "kind": "footage",
    "group": "layout",
    "origId": "022",
    "origNum": 22,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "老式摄像机夜视取景框",
      "en": "Midnight VHS tape"
    },
    "meaning": {
      "zh": "老式摄像机夜视取景框，叠在这条竖屏口播上。",
      "en": "The midnight VHS tape treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（原口播不变，取景框里 REC ● 与 2:47:10 时钟走字）",
      "en": "Show Midnight VHS tape on the vertical presenter."
    },
    "timing": {
      "zh": "整段 5 秒持续：REC 红点 1Hz 闪烁；时钟每秒跳字；0–1.2s 一条水平噪点带自上而下滚过；2–3s 数码变焦框「D.ZOOM ×2」出现并轻推画面；4–5s 画面抖动一下。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-037",
    "index": 331,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 47,
    "kind": "footage",
    "group": "transition",
    "origId": "037",
    "origNum": 37,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "十种材质，一个构图（连续转场）",
      "en": "Ten materials, one composition"
    },
    "meaning": {
      "zh": "十种材质，一个构图（连续转场），叠在这条竖屏口播上。",
      "en": "The ten materials, one composition treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样口播，B 段套用风格滤镜，角标「02·沙画」）",
      "en": "Show Ten materials, one composition on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样片；2.0–3.0s 以不同方式扫过画面切到风格版；3–5s 保持风格版口播。角标淡入。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-038",
    "index": 332,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 48,
    "kind": "footage",
    "group": "transition",
    "origId": "038",
    "origNum": 38,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "八种材质，一次跳跃（连续转场）",
      "en": "Eight materials, one leap"
    },
    "meaning": {
      "zh": "八种材质，一次跳跃（连续转场），叠在这条竖屏口播上。",
      "en": "The eight materials, one leap treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样口播，B 段是另一种材质风格，结尾标语「就是现在！」）",
      "en": "Show Eight materials, one leap on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样片；2.0–3.0s 以逐格散开的方式变成风格版；3–5s 风格版，4.2s 起结尾双行标语淡入。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-039",
    "index": 333,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 19,
    "kind": "footage",
    "group": "caption",
    "origId": "039",
    "origNum": 39,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "山寨动作大片预告",
      "en": "Parody action trailer"
    },
    "meaning": {
      "zh": "「这个夏天……」「一个人……」「一只袜子……」→ 片名「臭袜子大战」",
      "en": "The parody action trailer treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "「这个夏天……」「一个人……」「一只袜子……」→ 片名「臭袜子大战」",
      "en": "Show Parody action trailer on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 上下黑边划入，橙青调色；1–2.5s 两句旁白大字依次淡入再硬切；2.5–3.5s 片名砸入画面中心并带光晕；3.5–5s 镜头光斑扫过。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-042",
    "index": 334,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 60,
    "kind": "overlay",
    "group": "points",
    "origId": "042",
    "origNum": 42,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "包豪斯辟谣海报卡",
      "en": "Bauhaus myth-busting poster"
    },
    "meaning": {
      "zh": "错误说法「喝热水能排毒」→ 红章「错！」→ 正确说法「肝肾才是排毒器官」",
      "en": "The bauhaus myth-busting poster card plays on the vertical frame."
    },
    "prompt": {
      "zh": "错误说法「喝热水能排毒」→ 红章「错！」→ 正确说法「肝肾才是排毒器官」",
      "en": "Show Bauhaus myth-busting poster on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.4s 卡片的几何装饰就位；0.4–0.9s「错！」章砸下，错误说法逐字打出；0.9–3s 错误句被红线划掉；3–5s 正确说法蓝底滑入。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-043",
    "index": 335,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 32,
    "kind": "footage",
    "group": "sticker",
    "origId": "043",
    "origNum": 43,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "热成像 HUD",
      "en": "Ironbow thermal-camera HUD"
    },
    "meaning": {
      "zh": "十字准星锁在胸口，标注「SPOT 36.9°C」，口播里的疑问句高亮",
      "en": "The ironbow thermal-camera HUD treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "十字准星锁在胸口，标注「SPOT 36.9°C」，口播里的疑问句高亮",
      "en": "Show Ironbow thermal-camera HUD on the vertical presenter."
    },
    "timing": {
      "zh": "0s 完整 HUD；0.3–1.4s 疑问句最后一个词由淡白变深黄；1.4–3s 准星缓慢游移并读数跳动；3–5s 色标条「HEAT」读数升高。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-045",
    "index": 336,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 49,
    "kind": "footage",
    "group": "transition",
    "origId": "045",
    "origNum": 45,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "黑白漫画网点页",
      "en": "Black-and-white halftone manga page"
    },
    "meaning": {
      "zh": "黑白漫画网点页，叠在这条竖屏口播上。",
      "en": "The black-and-white halftone manga page treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样，B 段变漫画；速度线与拟声词「！！」）",
      "en": "Show Black-and-white halftone manga page on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样；2.0–3.0s 以一道斜向白闪带把画面切到黑白网点版；3–4s 中心速度线炸开；4–5s 红色横幅（唯一第三色）滑入。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-046",
    "index": 337,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 50,
    "kind": "footage",
    "group": "transition",
    "origId": "046",
    "origNum": 46,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "水彩速写上色（转场）",
      "en": "Watercolor sketch"
    },
    "meaning": {
      "zh": "水彩速写上色（转场），叠在这条竖屏口播上。",
      "en": "The watercolor sketch treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样，B 段变水彩速写，结尾落款「写生」）",
      "en": "Show Watercolor sketch on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样；2.0–3.0s 墨线先画出人物轮廓再被水彩色块洇开；3–5s 水彩版继续口播。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-048",
    "index": 338,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 28,
    "kind": "overlay",
    "group": "keyword",
    "origId": "048",
    "origNum": 48,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "复印拼贴报头",
      "en": "Cut-and-paste photocopy zine"
    },
    "meaning": {
      "zh": "大标题「别再买这个了！」，每个字像剪下来的碎纸条，红橙数字「-60%」",
      "en": "The cut-and-paste photocopy zine card plays on the vertical frame."
    },
    "prompt": {
      "zh": "大标题「别再买这个了！」，每个字像剪下来的碎纸条，红橙数字「-60%」",
      "en": "Show Cut-and-paste photocopy zine on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 前三个字碎纸条逐个「啪」地贴上；0.5–1s 后几个字加红橙数字贴上；1–2s 虚线框与小标签出现；2–3.5s 红色剪刀在标题上剪一下；3.5–5s 整体轻微抖动。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-051",
    "index": 339,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 34,
    "kind": "footage",
    "group": "layout",
    "origId": "051",
    "origNum": 51,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "金色装饰艺术拱形窗",
      "en": "Gold Art Deco poster"
    },
    "meaning": {
      "zh": "金色装饰艺术拱形窗，叠在这条竖屏口播上。",
      "en": "The gold Art Deco poster treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（口播画面被装进拱形金框，下方价格表「9.9 / 29 / 99」）",
      "en": "Show Gold Art Deco poster on the vertical presenter."
    },
    "timing": {
      "zh": "0s 完整拱形框；0–1.5s 金色射线缓转；1.5–3s 价格表从底部滑入；3–5s 金色按钮微微发光。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-056",
    "index": 340,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 61,
    "kind": "overlay",
    "group": "points",
    "origId": "056",
    "origNum": 56,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "90 年代电脑窗口",
      "en": "90s pixel computer screen"
    },
    "meaning": {
      "zh": "窗口标题「小技巧.exe」，里面三条要点，光标点击「确定」",
      "en": "The 90s pixel computer screen card plays on the vertical frame."
    },
    "prompt": {
      "zh": "窗口标题「小技巧.exe」，里面三条要点，光标点击「确定」",
      "en": "Show 90s pixel computer screen on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 光标双击图标；0.5–1s 窗口以放大轮廓框的方式弹开，标题逐字打出；1–4s 三条要点逐行出现并带勾选；4–5s 光标点「确定」，窗口收起。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-062",
    "index": 341,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 51,
    "kind": "footage",
    "group": "transition",
    "origId": "062",
    "origNum": 62,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "三色套印海报",
      "en": "3-color risograph poster"
    },
    "meaning": {
      "zh": "三色套印海报，叠在这条竖屏口播上。",
      "en": "The 3-color risograph poster treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样，B 段变三色套印，标题错位印刷）",
      "en": "Show 3-color risograph poster on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样；2.0–3.0s 三个色版依次错位叠印出现（橙→蓝→黄）；3–5s 套印版口播，保留 1–2px 错位。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-066",
    "index": 342,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 52,
    "kind": "footage",
    "group": "transition",
    "origId": "066",
    "origNum": 66,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "冰霜融化转场",
      "en": "Melting frosted glass revealing warm light"
    },
    "meaning": {
      "zh": "冰霜融化转场，叠在这条竖屏口播上。",
      "en": "The melting frosted glass revealing warm light treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段先被冰霜盖住，融开后露出温暖的口播画面）",
      "en": "Show Melting frosted glass revealing warm light on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 冰晶从画面四边向中心生长（A 段被盖住）；1–2s 画面几乎全白蓝；2.0–3.0s 冰霜融化露出 B；3–5s B 清晰。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-071",
    "index": 343,
    "pack": "cta",
    "packName": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    },
    "packOrder": 11,
    "packIndex": 23,
    "kind": "overlay",
    "group": "cta",
    "origId": "071",
    "origNum": 71,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "金色天鹅绒幕布拉开",
      "en": "Gold velvet-curtain opera stage"
    },
    "meaning": {
      "zh": "幕布拉开，聚光灯照在口播人物上，下方金字「欢迎光临」",
      "en": "The gold velvet-curtain opera stage card plays on the vertical frame."
    },
    "prompt": {
      "zh": "幕布拉开，聚光灯照在口播人物上，下方金字「欢迎光临」",
      "en": "Show Gold velvet-curtain opera stage on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 红色幕布闭合并轻晃；0.5–1.5s 幕布向两侧拉开；1.5–3s 聚光圆圈亮起，圈外压暗；3–5s 金字标题淡入。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-076",
    "index": 344,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 53,
    "kind": "footage",
    "group": "transition",
    "origId": "076",
    "origNum": 76,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "铅笔速写滑开露出真菜（转场）",
      "en": "Pencil sketch slides away to reveal the real dish"
    },
    "meaning": {
      "zh": "铅笔速写滑开露出真菜（转场），叠在这条竖屏口播上。",
      "en": "The pencil sketch slides away to reveal the real dish treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段是铅笔线稿，B 段是真实口播）",
      "en": "Show Pencil sketch slides away to reveal the real dish on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 铅笔线稿逐笔画出（对样片边缘检测）；2.0–3.0s 线稿向右滑走，露出真实口播画面；3–5s 真实画面。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-089",
    "index": 345,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 54,
    "kind": "footage",
    "group": "transition",
    "origId": "089",
    "origNum": 89,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "印象派笔触画（转场）",
      "en": "Living brushstroke impressionist painting"
    },
    "meaning": {
      "zh": "印象派笔触画（转场），叠在这条竖屏口播上。",
      "en": "The living brushstroke impressionist painting treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样，B 段变成印象派笔触，笔触每秒 12 次重画）",
      "en": "Show Living brushstroke impressionist painting on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样；2.0–3.0s 画面被短笔触逐块覆盖；3–5s 笔触版持续轻颤。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-092",
    "index": 346,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 55,
    "kind": "footage",
    "group": "transition",
    "origId": "092",
    "origNum": 92,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "氰版蓝晒版画（转场）",
      "en": "Cyanotype print with brushed edges"
    },
    "meaning": {
      "zh": "氰版蓝晒版画（转场），叠在这条竖屏口播上。",
      "en": "The cyanotype print with brushed edges treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样，B 段变成普鲁士蓝单色并带刷边相纸边框）",
      "en": "Show Cyanotype print with brushed edges on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样；2.0–3.0s 画面变为蓝色单色并出现不规则刷边；3–5s 蓝晒版口播。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-100",
    "index": 347,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 56,
    "kind": "footage",
    "group": "transition",
    "origId": "100",
    "origNum": 100,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "激光点云扫描（转场）",
      "en": "LiDAR scan point cloud"
    },
    "meaning": {
      "zh": "激光点云扫描（转场），叠在这条竖屏口播上。",
      "en": "The liDAR scan point cloud treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段原样，B 段变成点云，一道斜线扫过）",
      "en": "Show LiDAR scan point cloud on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 原样；2.0–2.5s 一道斜向扫描线从右到左扫过，线后画面变点云；2.5–3s 点向镜头拉出放射条纹；3–5s 点云版口播。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-103",
    "index": 348,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 16,
    "kind": "overlay",
    "group": "beat",
    "origId": "103",
    "origNum": 103,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "长曝光光轨",
      "en": "Long-exposure light trails"
    },
    "meaning": {
      "zh": "长曝光光轨，叠在这条竖屏口播上。",
      "en": "The long-exposure light trails card plays on the vertical frame."
    },
    "prompt": {
      "zh": "（手势、肩部动作带出彩色光轨）",
      "en": "Show Long-exposure light trails on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 青色加粉色光轨缠绕；1–2s 粉色大弧线由上而下；2–3s 最亮时一次白闪；3–5s 光轨渐隐。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-108",
    "index": 349,
    "pack": "layout",
    "packName": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    },
    "packOrder": 9,
    "packIndex": 35,
    "kind": "overlay",
    "group": "layout",
    "origId": "108",
    "origNum": 108,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "邮票开箱贴",
      "en": "Postage stamp unboxing"
    },
    "meaning": {
      "zh": "邮票角标「今日开箱」，邮戳圈「已签收」",
      "en": "The postage stamp unboxing card plays on the vertical frame."
    },
    "prompt": {
      "zh": "邮票角标「今日开箱」，邮戳圈「已签收」",
      "en": "Show Postage stamp unboxing on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 邮票从放大 1.3 倍落下并转到 −3°；0.5–1.2s 标题逐行盖章，牛皮纸胶带从右侧滑入；1.2–3s 邮票里简笔线图描出；3–5s 邮戳盖下。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-109",
    "index": 350,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 38,
    "kind": "overlay",
    "group": "data",
    "origId": "109",
    "origNum": 109,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "漫画格＋K 线图",
      "en": "Manga chart"
    },
    "meaning": {
      "zh": "「三天涨了 40%」→ 大阴线、大阳线，数字「+40%」砸出",
      "en": "The manga chart card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「三天涨了 40%」→ 大阴线、大阳线，数字「+40%」砸出",
      "en": "Show Manga chart on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.4s 四格边框极快画出，速度线放射，标题砸入；0.4–1s 网点从角落铺开，坐标轴出现；1–2.6s 小蜡烛逐根长出；2.6–4s 最后一根绿色大阳线冲出格外；4–5s 数字弹跳。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-111",
    "index": 351,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 29,
    "kind": "overlay",
    "group": "keyword",
    "origId": "111",
    "origNum": 111,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "点赞万花筒",
      "en": "Kaleidoscope of likes"
    },
    "meaning": {
      "zh": "「点个赞！」大爱心从底部弹起，万花筒式对称爱心图案旋开",
      "en": "The kaleidoscope of likes card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「点个赞！」大爱心从底部弹起，万花筒式对称爱心图案旋开",
      "en": "Show Kaleidoscope of likes on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 一颗粉爱心飞入并「跳」一下，标题弹出；0.5–1.2s 圆形镜头开启；1.2–4s 12 重对称图案旋转；4–5s 爱心弹出点赞数。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-112",
    "index": 352,
    "pack": "transition",
    "packName": {
      "zh": "转场",
      "en": "Transitions"
    },
    "packOrder": 4,
    "packIndex": 57,
    "kind": "footage",
    "group": "transition",
    "origId": "112",
    "origNum": 112,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "故障漆画",
      "en": "Glitch lacquer"
    },
    "meaning": {
      "zh": "故障漆画，叠在这条竖屏口播上。",
      "en": "The glitch lacquer treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "（A 段黑屏噪点，B 段通过 RGB 分离故障切入口播）",
      "en": "Show Glitch lacquer on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.4s 黑屏上一条噪点带扫过，标题 RGB 三色分离从 ±30px 收到 ±5px；0.4–2s 漆面光泽斜扫；2.0–3.0s 画面故障撕裂切到口播；3–5s 口播带轻微 RGB 分离。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-113",
    "index": 353,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 33,
    "kind": "overlay",
    "group": "sticker",
    "origId": "113",
    "origNum": 113,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "物流盖章进度条",
      "en": "Logistics stamp"
    },
    "meaning": {
      "zh": "「第 1 步 ✓」黑色章砸下，包裹传送带，进度节点逐个打钩",
      "en": "The logistics stamp card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「第 1 步 ✓」黑色章砸下，包裹传送带，进度节点逐个打钩",
      "en": "Show Logistics stamp on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 印章从上砸下盖出「第 1 步」，抖动，墨点飞溅；0.5–1.5s 黄色包裹沿传送带匀速上行；1.5–4s 进度节点 2、3 依次打钩；4–5s 红章「已完成」。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-115",
    "index": 354,
    "pack": "beat",
    "packName": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    },
    "packOrder": 10,
    "packIndex": 17,
    "kind": "overlay",
    "group": "beat",
    "origId": "115",
    "origNum": 115,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "声呐针板",
      "en": "Sonar pin screen"
    },
    "meaning": {
      "zh": "声呐针板，叠在这条竖屏口播上。",
      "en": "The sonar pin screen card plays on the vertical frame."
    },
    "prompt": {
      "zh": "（声呐圈扫过，要点逐个「滴」一声浮现）",
      "en": "Show Sonar pin screen on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 一圈涟漪由中心扩散，针头起伏；0.5–1.2s 声呐环加扫描线出现并开始转动；1.2–4.4s 扫描线每转 1.6s 一圈，扫过时点亮对应标记；4.4–5s 收尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-120",
    "index": 355,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 62,
    "kind": "overlay",
    "group": "points",
    "origId": "120",
    "origNum": 120,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "活页方格笔记本",
      "en": "Living grid notebook"
    },
    "meaning": {
      "zh": "日期「12月11日」，手写标题「三个要点」，下面 3 条逐条写出",
      "en": "The living grid notebook card plays on the vertical frame."
    },
    "prompt": {
      "zh": "日期「12月11日」，手写标题「三个要点」，下面 3 条逐条写出",
      "en": "Show Living grid notebook on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 笔记本页从右侧翻入，日期笔画写出；1–2.2s 手写标题笔画由左向右出现，红色数字加波浪下划线；2.2–3.8s 三条要点依次写出；3.8–5s 红笔圈出一条。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-124",
    "index": 356,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 39,
    "kind": "overlay",
    "group": "data",
    "origId": "124",
    "origNum": 124,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "水墨记分牌",
      "en": "Ink scoreboard"
    },
    "meaning": {
      "zh": "电视比分牌样式：「A 队 3 : 2 B 队」，角标「LIVE」，计时 02:41",
      "en": "The ink scoreboard card plays on the vertical frame."
    },
    "prompt": {
      "zh": "电视比分牌样式：「A 队 3 : 2 B 队」，角标「LIVE」，计时 02:41",
      "en": "Show Ink scoreboard on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 比分牌自左滑入，计时每秒跳字；1–2s 队名逐字盖章；2–3s 比分数字砸下并溅出墨线；3–5s 角标 LIVE 红点闪烁。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-127",
    "index": 357,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 40,
    "kind": "overlay",
    "group": "data",
    "origId": "127",
    "origNum": 127,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "年画风血条任务",
      "en": "Dong Ho prints with a health bar"
    },
    "meaning": {
      "zh": "血条「HP」和「EXP 20%」，「任务：学会三个技巧」，金币掉进槽里",
      "en": "The dong Ho prints with a health bar card plays on the vertical frame."
    },
    "prompt": {
      "zh": "血条「HP」和「EXP 20%」，「任务：学会三个技巧」，金币掉进槽里",
      "en": "Show Dong Ho prints with a health bar on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 标题像木版一样压下，血条满，EXP 20%；1–1.6s 第二行标题压下；1.6–3.2s 三枚金币依次落入槽中，每次 EXP 条涨一段；3.2–5s 任务清单打钩。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-128",
    "index": 358,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 20,
    "kind": "overlay",
    "group": "caption",
    "origId": "128",
    "origNum": 128,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "LED 诗句跑马灯",
      "en": "Poetry stock ticker board"
    },
    "meaning": {
      "zh": "两条 LED 跑马灯向左滚动：「一分耕耘一分收获」「不积跬步无以至千里」",
      "en": "The poetry stock ticker board card plays on the vertical frame."
    },
    "prompt": {
      "zh": "两条 LED 跑马灯向左滚动：「一分耕耘一分收获」「不积跬步无以至千里」",
      "en": "Show Poetry stock ticker board on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 标题一列一列点亮；1–3.6s 两条诗句带向左滚动，第二条错开一拍；3.6–5s 滚动变慢，高亮一句。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-136",
    "index": 359,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 34,
    "kind": "overlay",
    "group": "sticker",
    "origId": "136",
    "origNum": 136,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "贴纸炸弹快讯",
      "en": "Sticker-bomb breaking news"
    },
    "meaning": {
      "zh": "一连串贴纸「拍」在画面里：「爆！」「重磅」「新品」",
      "en": "The sticker-bomb breaking news card plays on the vertical frame."
    },
    "prompt": {
      "zh": "一连串贴纸「拍」在画面里：「爆！」「重磅」「新品」",
      "en": "Show Sticker-bomb breaking news on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.3s 第一张黄色圆形贴纸拍下；0.3–1s 蓝药丸与粉闪电贴纸依次拍下，边缘白色速度条一闪；1–2.6s 更多贴纸，加一张标题贴；2.6–5s 轻微抖动，稳定。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-138",
    "index": 360,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 21,
    "kind": "overlay",
    "group": "caption",
    "origId": "138",
    "origNum": 138,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "语谱图对话气球",
      "en": "Spectrogram speech balloons"
    },
    "meaning": {
      "zh": "对话气球逐音节弹出：「大家好」「今天讲三件事」，旁边语谱条随字跳动",
      "en": "The spectrogram speech balloons card plays on the vertical frame."
    },
    "prompt": {
      "zh": "对话气球逐音节弹出：「大家好」「今天讲三件事」，旁边语谱条随字跳动",
      "en": "Show Spectrogram speech balloons on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.3s 竖直扫描线从左到右扫过，其后的频谱带点亮；0.3–1s 主气球弹出，两行字逐音节弹跳；1–4s 第二个气球；4–5s 频谱渐隐。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-140",
    "index": 361,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 16,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "140",
    "origNum": 140,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "手绘招牌",
      "en": "Saigon sign painter"
    },
    "meaning": {
      "zh": "蓝色铁皮招牌上，毛笔逐笔写出「阿华牛肉面」，下方一行小字「巷子深处」",
      "en": "The saigon sign painter card plays on the vertical frame."
    },
    "prompt": {
      "zh": "蓝色铁皮招牌上，毛笔逐笔写出「阿华牛肉面」，下方一行小字「巷子深处」",
      "en": "Show Saigon sign painter on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.3s 空白招牌和边框，毛笔从右侧飞入，涂出两笔试色；0.3–1.2s 毛笔沿笔画写出大字；1.2–3s 红色描边与奶油外描边出现；3–5s 一行小字加铆钉高光。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-141",
    "index": 362,
    "pack": "sticker",
    "packName": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    },
    "packOrder": 6,
    "packIndex": 35,
    "kind": "overlay",
    "group": "sticker",
    "origId": "141",
    "origNum": 141,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "彩色玻璃截面扫描",
      "en": "Stained-glass cross-section"
    },
    "meaning": {
      "zh": "扫描线扫过，标注「放大 ×12」，分层标签随之出现",
      "en": "The stained-glass cross-section card plays on the vertical frame."
    },
    "prompt": {
      "zh": "扫描线扫过，标注「放大 ×12」，分层标签随之出现",
      "en": "Show Stained-glass cross-section on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.4s 暗色 UI 框，白色扫描线从上到下；0.4–1s 扫过处外壳向两侧滑开，露出亮截面；1–4s 标注线与引出标签逐个出现；4–5s 读数「×12」闪现。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-142",
    "index": 363,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 30,
    "kind": "overlay",
    "group": "keyword",
    "origId": "142",
    "origNum": 142,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "十字绣字幕",
      "en": "Pixel cross-stitch"
    },
    "meaning": {
      "zh": "关键词「手工」「限量」被一针一线绣出",
      "en": "The pixel cross-stitch card plays on the vertical frame."
    },
    "prompt": {
      "zh": "关键词「手工」「限量」被一针一线绣出",
      "en": "Show Pixel cross-stitch on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.3s 针头下落，拉出红线完成第一个十字；0.3–1.4s 第一行字沿横向扫描一次绣完，针跟着扫描前沿；1.4–3.5s 第二行字；3.5–5s 针线收尾。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels"
  },
  {
    "id": "lr-sach-gon",
    "index": 364,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 22,
    "kind": "overlay",
    "group": "caption",
    "origId": "sach-gon",
    "origNum": 1,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "干净利落字幕",
      "en": "Clean and tight"
    },
    "meaning": {
      "zh": "「大家好，今天只讲一个重点」",
      "en": "The clean and tight card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「大家好，今天只讲一个重点」",
      "en": "Show Clean and tight on the vertical presenter."
    },
    "timing": {
      "zh": "整段 5 秒，每 2–3 个字换一张，约 1.5–2s 一张；第 3 秒一个关键词变黄；每 5s 一次 1.1× 轻推。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-phu-de-nay-mau",
    "index": 365,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 23,
    "kind": "footage",
    "group": "caption",
    "origId": "phu-de-nay-mau",
    "origNum": 2,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "醒目弹跳字幕＋快速变焦",
      "en": "Bold pop captions, rapid zooms"
    },
    "meaning": {
      "zh": "「三个月，赚了二十万」",
      "en": "The bold pop captions, rapid zooms treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "「三个月，赚了二十万」",
      "en": "Show Bold pop captions, rapid zooms on the vertical presenter."
    },
    "timing": {
      "zh": "每个词 0.3–0.5s 一帧；每 1.2–2s 一次 1.22× 冲击变焦（0.9s 回落）；关键词变黄放大。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-thong-tin-do-hoa",
    "index": 366,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 41,
    "kind": "overlay",
    "group": "data",
    "origId": "thong-tin-do-hoa",
    "origNum": 3,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "信息图表型口播",
      "en": "Info graphics heavy"
    },
    "meaning": {
      "zh": "「价格 3999，比去年便宜 500，性能涨 30%」",
      "en": "The info graphics heavy card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「价格 3999，比去年便宜 500，性能涨 30%」",
      "en": "Show Info graphics heavy on the vertical presenter."
    },
    "timing": {
      "zh": "数字出现时对应图表立即长出：0.8s 计数器，2s 柱状图，3.5s 对比条。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-podcast-trich-doan",
    "index": 367,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 17,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "podcast-trich-doan",
    "origNum": 4,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "播客片段（置顶标题）",
      "en": "Podcast clip"
    },
    "meaning": {
      "zh": "节目名「创业夜话」＋金句「别在三十岁前买房」",
      "en": "The podcast clip card plays on the vertical frame."
    },
    "prompt": {
      "zh": "节目名「创业夜话」＋金句「别在三十岁前买房」",
      "en": "Show Podcast clip on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.8s 顶部标题卡滑入并保持到结束；字幕 2–3 字一组轻轻上滑；1 个关键词变橙。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-ke-chuyen",
    "index": 368,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 24,
    "kind": "overlay",
    "group": "caption",
    "origId": "ke-chuyen",
    "origNum": 5,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "讲故事卡拉 OK 字幕",
      "en": "Storytime"
    },
    "meaning": {
      "zh": "「那天晚上，我做了一个决定……」",
      "en": "The storytime card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「那天晚上，我做了一个决定……」",
      "en": "Show Storytime on the vertical presenter."
    },
    "timing": {
      "zh": "整段 5s，3–4 字一组，逐字高亮；第 2.5s 一次重点字变薄荷绿保持。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-top-danh-sach",
    "index": 369,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 63,
    "kind": "overlay",
    "group": "points",
    "origId": "top-danh-sach",
    "origNum": 6,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "榜单型口播",
      "en": "Top N list"
    },
    "meaning": {
      "zh": "「第一，别急着买；第二，先比价」",
      "en": "The top N list card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「第一，别急着买；第二，先比价」",
      "en": "Show Top N list on the vertical presenter."
    },
    "timing": {
      "zh": "每个条目出现时弹出编号卡「#1」「#2」，字幕自右滑入；末尾 4.5s 总结清单勾选。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-review-san-pham",
    "index": 370,
    "pack": "data",
    "packName": {
      "zh": "数据与图表",
      "en": "Data and charts"
    },
    "packOrder": 7,
    "packIndex": 42,
    "kind": "overlay",
    "group": "data",
    "origId": "review-san-pham",
    "origNum": 7,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "产品测评（价签＋参数表）",
      "en": "Product review"
    },
    "meaning": {
      "zh": "「这台 3999，电池 5000 毫安，值得买」",
      "en": "The product review card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「这台 3999，电池 5000 毫安，值得买」",
      "en": "Show Product review on the vertical presenter."
    },
    "timing": {
      "zh": "0.5s 价签弹出；2s 参数表一行行出现；4s 结论贴纸「值得买」砸下。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-huong-dan-buoc",
    "index": 371,
    "pack": "points",
    "packName": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    },
    "packOrder": 8,
    "packIndex": 64,
    "kind": "overlay",
    "group": "points",
    "origId": "huong-dan-buoc",
    "origNum": 8,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "分步教程",
      "en": "Step-by-step tutorial"
    },
    "meaning": {
      "zh": "「第一步：打开设置，第二步：点保存」",
      "en": "The step-by-step tutorial card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「第一步：打开设置，第二步：点保存」",
      "en": "Show Step-by-step tutorial on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.4s 步骤卡「第 1 步」弹出；字幕逐字打字机；2.5s 换「第 2 步」；4.5s 底部显示进度「2/3」。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-ban-tin-nhanh",
    "index": 372,
    "pack": "titlebar",
    "packName": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    },
    "packOrder": 3,
    "packIndex": 18,
    "kind": "overlay",
    "group": "titlebar",
    "origId": "ban-tin-nhanh",
    "origNum": 9,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "快讯滚动条",
      "en": "Quick news"
    },
    "meaning": {
      "zh": "红标「快讯」＋「今日起，新规正式实施」",
      "en": "The quick news card plays on the vertical frame."
    },
    "prompt": {
      "zh": "红标「快讯」＋「今日起，新规正式实施」",
      "en": "Show Quick news on the vertical presenter."
    },
    "timing": {
      "zh": "0–0.5s 红标滑入；字幕条整条从左滑入；数字变青；每句话一次 1.08× 轻推。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-quan-diem-gat",
    "index": 373,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 25,
    "kind": "footage",
    "group": "caption",
    "origId": "quan-diem-gat",
    "origNum": 10,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "暴论砸字幕",
      "en": "Hot take"
    },
    "meaning": {
      "zh": "「这个行业，全是骗局！」",
      "en": "The hot take treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "「这个行业，全是骗局！」",
      "en": "Show Hot take on the vertical presenter."
    },
    "timing": {
      "zh": "每个词 0.3s 一砸；1.35× 冲击变焦每 2–3s 一次；红色关键词与最后的贴纸「别买」。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-chot-don-livestream",
    "index": 374,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 26,
    "kind": "overlay",
    "group": "caption",
    "origId": "chot-don-livestream",
    "origNum": 11,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "直播带货剪辑",
      "en": "Livestream sales cut"
    },
    "meaning": {
      "zh": "「今天只要 99，送三件，限量 50 份」",
      "en": "The livestream sales cut card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「今天只要 99，送三件，限量 50 份」",
      "en": "Show Livestream sales cut on the vertical presenter."
    },
    "timing": {
      "zh": "1s 价签砸下；2.5s 赠品清单勾选；4s 贴纸「评论区下单」弹出。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-vlog-nhe",
    "index": 375,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 27,
    "kind": "overlay",
    "group": "caption",
    "origId": "vlog-nhe",
    "origNum": 12,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "轻松 vlog",
      "en": "Chill vlog"
    },
    "meaning": {
      "zh": "「今天去了一家很喜欢的咖啡店」",
      "en": "The chill vlog card plays on the vertical frame."
    },
    "prompt": {
      "zh": "「今天去了一家很喜欢的咖啡店」",
      "en": "Show Chill vlog on the vertical presenter."
    },
    "timing": {
      "zh": "整段 5s，4–5 字一组，慢淡入淡出；3s 处一个关键词变蜜桃色。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-meo-15s",
    "index": 376,
    "pack": "caption",
    "packName": {
      "zh": "字幕样式",
      "en": "Caption styles"
    },
    "packOrder": 1,
    "packIndex": 28,
    "kind": "overlay",
    "group": "caption",
    "origId": "meo-15s",
    "origNum": 13,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "15 秒小技巧",
      "en": "15-second tip"
    },
    "meaning": {
      "zh": "钩子「一招告别卡顿」",
      "en": "The 15-second tip card plays on the vertical frame."
    },
    "prompt": {
      "zh": "钩子「一招告别卡顿」",
      "en": "Show 15-second tip on the vertical presenter."
    },
    "timing": {
      "zh": "0–2s 顶部大字钩子；其余字幕 1–2 字一次猛弹；4.5s 结尾贴纸「搞定！」。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "叠层避开脸部 x 300–780、y 400–900。字体按这条规格里写的 OFL 字体。",
        "en": "Drawn off the face box. Type uses the OFL families named for this card."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  },
  {
    "id": "lr-cau-noi-hay",
    "index": 377,
    "pack": "keyword",
    "packName": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    },
    "packOrder": 2,
    "packIndex": 31,
    "kind": "footage",
    "group": "keyword",
    "origId": "cau-noi-hay",
    "origNum": 14,
    "scene": "竖屏",
    "timeMap": null,
    "name": {
      "zh": "金句引用",
      "en": "Quote of the day"
    },
    "meaning": {
      "zh": "金句「慢，就是快」",
      "en": "The quote of the day treatment stays on the vertical presenter."
    },
    "prompt": {
      "zh": "金句「慢，就是快」",
      "en": "Show Quote of the day on the vertical presenter."
    },
    "timing": {
      "zh": "0–1s 字幕轻淡入；1–2s 画面暗到 35% 并模糊 8px；2–4s 金句逐字出现，金色引号；4–5s 保持。",
      "en": "Timed inside the five second sample."
    },
    "specs": [
      {
        "zh": "原片处理，时间折进这 5 秒。不使用第三方贴图、标志或声音。",
        "en": "Footage treatment mapped onto the five second sample. No third-party pictures, marks, or audio."
      }
    ],
    "source": "https://github.com/lumtekvn/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/edit-styles"
  }
];
window.CUTCIPE_PACKS = [
  {
    "id": "caption",
    "order": 1,
    "name": {
      "zh": "字幕样式",
      "en": "Caption styles"
    }
  },
  {
    "id": "keyword",
    "order": 2,
    "name": {
      "zh": "花字与关键词强调",
      "en": "Keyword emphasis"
    }
  },
  {
    "id": "titlebar",
    "order": 3,
    "name": {
      "zh": "标题条与人名条",
      "en": "Title and name bars"
    }
  },
  {
    "id": "transition",
    "order": 4,
    "name": {
      "zh": "转场",
      "en": "Transitions"
    }
  },
  {
    "id": "camera",
    "order": 5,
    "name": {
      "zh": "推拉、缩放与运镜",
      "en": "Zoom and camera moves"
    }
  },
  {
    "id": "sticker",
    "order": 6,
    "name": {
      "zh": "贴纸、箭头与指示",
      "en": "Stickers and pointers"
    }
  },
  {
    "id": "data",
    "order": 7,
    "name": {
      "zh": "数据与图表",
      "en": "Data and charts"
    }
  },
  {
    "id": "points",
    "order": 8,
    "name": {
      "zh": "要点卡与列表",
      "en": "Key-point cards and lists"
    }
  },
  {
    "id": "layout",
    "order": 9,
    "name": {
      "zh": "画中画、分屏与画面框",
      "en": "PiP, split screen and frames"
    }
  },
  {
    "id": "beat",
    "order": 10,
    "name": {
      "zh": "节奏与音效可视化",
      "en": "Beat and sound visuals"
    }
  },
  {
    "id": "cta",
    "order": 11,
    "name": {
      "zh": "开场、结尾与关注引导",
      "en": "Intros, outros and follow CTAs"
    }
  }
];
