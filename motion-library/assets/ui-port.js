/* Cutcipe ui pack. Talking-head overlays below the face.
   Chinese: Noto Sans SC (OFL, subset). Latin: Bricolage Grotesque (OFL).
   Spec: specs/ui.json. orig_num 49-72. */
(function () {
  var CREAM = "#fffdf6";
  var INK = "#1c1915";
  var BLUE = "#0047AB";
  var PALE = "#dbe6ff";
  var MUTED = "#8a8175";
  var TRACK = "#d9d7d5";
  var DIM_Y = 1040;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function P(u, a, b) { return clamp((u - a) / Math.max(0.001, b - a), 0, 1); }
  function eOut(t) { return 1 - Math.pow(1 - t, 3); }
  function eIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function en() { return window.CUTCIPE_LANG === "en"; }
  function clock(t) { return typeof t === "number" ? t : (t && t.u) || 0; }
  function say(zh, enText) { return en() ? enText : zh; }
  function sc(px, weight) {
    return (weight || 700) + " " + px + "px " + (en() ? "\"Bricolage Grotesque\", sans-serif" : "\"Noto Sans SC\", sans-serif");
  }
  function rr(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function fillRR(ctx, x, y, w, h, r, color) {
    ctx.fillStyle = color;
    rr(ctx, x, y, w, h, r);
    ctx.fill();
  }
  function strokeRR(ctx, x, y, w, h, r, color, lw) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 2;
    rr(ctx, x, y, w, h, r);
    ctx.stroke();
  }
  function shadowCard(ctx, x, y, w, h, r) {
    ctx.save();
    ctx.shadowColor = "rgba(28,25,21,0.18)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    fillRR(ctx, x, y, w, h, r, CREAM);
    ctx.restore();
    strokeRR(ctx, x, y, w, h, r, "rgba(28,25,21,0.1)", 2);
  }
  function dim(ctx, w, h, a) {
    if (a <= 0.004) return;
    ctx.fillStyle = "rgba(18,20,28," + a + ")";
    ctx.fillRect(0, DIM_Y, w, h - DIM_Y);
  }
  function finger(ctx, x, y, s) {
    s = s || 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#FFE55C";
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, 8);
    ctx.quadraticCurveTo(16, 26, 6, 42);
    ctx.stroke();
    ctx.restore();
  }
  function check(ctx, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = color || "#fff";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(-2, 7);
    ctx.lineTo(9, -7);
    ctx.stroke();
    ctx.restore();
  }
  function chevron(ctx, x, y, open) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(open ? Math.PI : 0);
    ctx.strokeStyle = BLUE;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, -6);
    ctx.lineTo(0, 8);
    ctx.lineTo(12, -6);
    ctx.stroke();
    ctx.restore();
  }
  function hold(u, a, b, c, d) {
    return eOut(P(u, a, b)) * (1 - eOut(P(u, c, d)));
  }

  function modal(ctx, w, h, t) {
    var u = clock(t);
    var a = hold(u, 0.4, 0.72, 4.15, 4.43);
    dim(ctx, w, h, 0.42 * a);
    if (a < 0.01) return;
    var sca = lerp(0.9, 1, eOut(P(u, 0.4, 0.72)));
    var x = 180, y = 1060, bw = 720, bh = 300;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(x + bw / 2, y + bh / 2);
    ctx.scale(sca, sca);
    ctx.translate(-(x + bw / 2), -(y + bh / 2));
    shadowCard(ctx, x, y, bw, bh, 28);
    fillRR(ctx, x, y, bw, 72, 28, "#f4f1ea");
    ctx.fillStyle = CREAM;
    ctx.fillRect(x, y + 40, bw, 32);
    ctx.fillStyle = INK;
    ctx.font = sc(48, 800);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(say("先检查字幕", "Check the captions"), x + 36, y + 36);
    ctx.beginPath();
    ctx.arc(x + bw - 48, y + 36, 24, 0, Math.PI * 2);
    ctx.fillStyle = "#efeae2";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + bw - 56, y + 28);
    ctx.lineTo(x + bw - 40, y + 44);
    ctx.moveTo(x + bw - 40, y + 28);
    ctx.lineTo(x + bw - 56, y + 44);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = sc(36, 600);
    ctx.fillText(say("导出前看一遍错别字", "Read them once before export"), x + 36, y + 148);
    fillRR(ctx, x + bw - 236, y + 204, 200, 64, 32, BLUE);
    ctx.fillStyle = "#fff";
    ctx.font = sc(32, 700);
    ctx.textAlign = "center";
    ctx.fillText(say("知道了", "Got it"), x + bw - 136, y + 236);
    ctx.restore();
  }

  function drawer(ctx, w, h, t) {
    var u = clock(t);
    var inn = eOut(P(u, 0.42, 0.8));
    var back = eIO(P(u, 4.05, 4.35));
    var k = inn * (1 - back);
    dim(ctx, w, h, 0.36 * k);
    if (k < 0.01) return;
    var x = lerp(-560, 72, k);
    var y = 980, bw = 560, bh = 480;
    ctx.save();
    ctx.globalAlpha = clamp(k * 1.4, 0, 1);
    shadowCard(ctx, x, y, bw, bh, 28);
    ctx.fillStyle = "#FFE55C";
    ctx.beginPath();
    ctx.arc(x + 72, y + 78, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 72, y + 70, 10, 0, Math.PI * 2);
    ctx.moveTo(x + 52, y + 100);
    ctx.quadraticCurveTo(x + 72, y + 112, x + 92, y + 100);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = sc(40, 800);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(say("林可", "Lin Ke"), x + 132, y + 78);
    var rows = en() ? ["Open", "Method", "Example", "Action"] : ["开场", "方法", "案例", "行动"];
    rows.forEach(function (label, i) {
      var ry = y + 160 + i * 72;
      fillRR(ctx, x + 28, ry, bw - 56, 60, 16, i === 0 ? PALE : "#f6f3ec");
      ctx.fillStyle = BLUE;
      ctx.beginPath();
      ctx.arc(x + 64, ry + 30, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.font = sc(40, 700);
      ctx.fillText(label, x + 92, ry + 30);
    });
    ctx.restore();
  }

  function sheet(ctx, w, h, t) {
    var u = clock(t);
    var chipA = hold(u, 0.25, 0.5, 0.85, 1.05);
    if (chipA > 0.02) {
      ctx.save();
      ctx.globalAlpha = chipA;
      fillRR(ctx, 72, 980, 280, 72, 36, BLUE);
      ctx.fillStyle = "#fff";
      ctx.font = sc(32, 700);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(say("查看详情", "Details"), 212, 1016);
      ctx.restore();
      if (u > 0.55 && u < 1.15) finger(ctx, 250, 1040, 1);
    }
    var rise = eOut(P(u, 0.85, 1.25));
    var down = eIO(P(u, 3.5, 4.1));
    var k = rise * (1 - down);
    if (k < 0.01) return;
    var bh = 420;
    var y = lerp(1520, 1060, k);
    ctx.save();
    ctx.globalAlpha = clamp(k * 1.3, 0, 1);
    shadowCard(ctx, 72, y, 828, bh, 32);
    fillRR(ctx, 426, y + 18, 120, 10, 5, "#d4cfc6");
    ctx.fillStyle = INK;
    ctx.font = sc(48, 800);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(say("模板详情", "Template"), 108, y + 80);
    var rows = en()
      ? [["12 caption styles", "A"], ["One tap to apply", "B"]]
      : [["12 种字幕样式", "A"], ["一键套用", "B"]];
    rows.forEach(function (row, i) {
      var ry = y + 150 + i * 110;
      fillRR(ctx, 108, ry, 56, 56, 16, i === 0 ? BLUE : "#FFE55C");
      ctx.fillStyle = i === 0 ? "#fff" : INK;
      ctx.font = sc(28, 800);
      ctx.textAlign = "center";
      ctx.fillText(row[1], 136, ry + 28);
      ctx.fillStyle = INK;
      ctx.font = sc(36, 700);
      ctx.textAlign = "left";
      ctx.fillText(row[0], 188, ry + 28);
    });
    ctx.restore();
  }

  function accordion(ctx, w, h, t) {
    var u = clock(t);
    var slots = [
      { t0: 0.5, i: 0 },
      { t0: 1.7, i: 1 },
      { t0: 2.95, i: 2 }
    ];
    var open = -1, k = 0;
    slots.forEach(function (s) {
      var local = eIO(P(u, s.t0, s.t0 + 0.35)) * (1 - eIO(P(u, s.t0 + 0.85, s.t0 + 1.17)));
      if (local > k) { k = local; open = s.i; }
    });
    var titles = en()
      ? ["Why captions drift", "Why lines wrap", "How to match lips"]
      : ["为什么字幕会错位", "为什么会换行", "怎么对上口型"];
    var answers = en()
      ? ["The timestamps are off.", "The type is too big.", "Mute, then line it up."]
      : ["时间戳没有对齐。", "字号太大就会换行。", "先静音，再对轴。"];
    var x = 72, bw = 760, gap = 14, y = 980;
    titles.forEach(function (title, i) {
      var extra = (i === open ? 180 * k : 0);
      shadowCard(ctx, x, y, bw, 88 + extra, 18);
      ctx.fillStyle = INK;
      ctx.font = sc(40, 800);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(title, x + 28, y + 44);
      chevron(ctx, x + bw - 48, y + 44, i === open && k > 0.5);
      if (extra > 8) {
        ctx.save();
        ctx.globalAlpha = k;
        ctx.fillStyle = MUTED;
        ctx.font = sc(34, 600);
        ctx.fillText(answers[i], x + 28, y + 130);
        ctx.restore();
      }
      y += 88 + extra + gap;
    });
  }

  function dropdown(ctx, w, h, t) {
    var u = clock(t);
    var open = eOut(P(u, 0.62, 0.88)) * (1 - eOut(P(u, 2.28, 2.46)));
    var hi = u < 1.35 ? -1 : u < 1.85 ? 0 : u < 2.2 ? 1 : 2;
    var picked = u >= 2.28;
    var opts = en() ? ["Fast cut", "Slow cut", "On the beat", "Mixed"] : ["快剪", "慢剪", "节拍剪", "混剪"];
    var x = 72, y = 980, bw = 640, bh = 92;
    shadowCard(ctx, x, y, bw, bh, 20);
    ctx.strokeStyle = open > 0.4 ? BLUE : "rgba(28,25,21,0.15)";
    ctx.lineWidth = open > 0.4 ? 3 : 2;
    rr(ctx, x, y, bw, bh, 20);
    ctx.stroke();
    ctx.fillStyle = picked ? INK : MUTED;
    ctx.font = sc(40, 700);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(picked ? opts[2] : say("选哪种节奏", "Pick a pace"), x + 28, y + 46);
    ctx.save();
    ctx.translate(x + bw - 48, y + 46);
    ctx.rotate(open * Math.PI);
    chevron(ctx, 0, 0, false);
    ctx.restore();
    if (u > 0.55 && u < 1.05) finger(ctx, x + 80, y + 110, 1);
    if (open > 0.02) {
      ctx.save();
      ctx.globalAlpha = open;
      var ly = 1086 + (1 - open) * 6;
      shadowCard(ctx, x, ly, bw, 288, 20);
      opts.forEach(function (label, i) {
        var ry = ly + 8 + i * 70;
        if (i === hi || (picked && i === 2 && u > 2.15)) fillRR(ctx, x + 10, ry, bw - 20, 64, 14, PALE);
        ctx.fillStyle = INK;
        ctx.font = sc(40, 700);
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x + 28, ry + 32);
      });
      ctx.restore();
    }
  }

  function tooltip(ctx, w, h, t) {
    var u = clock(t);
    var icon = eOut(P(u, 0.3, 0.55));
    if (icon < 0.02) return;
    ctx.save();
    ctx.globalAlpha = icon;
    ctx.strokeStyle = BLUE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(100, 1128, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = BLUE;
    ctx.font = sc(36, 800);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", 100, 1128);
    ctx.restore();
    if (u > 0.9 && u < 1.4) finger(ctx, 148, 1160, 0.75);
    var a = hold(u, 1.05, 1.28, 3.85, 4.15);
    if (a < 0.02) return;
    var y = 990 - (1 - eOut(P(u, 1.05, 1.3))) * 6;
    ctx.save();
    ctx.globalAlpha = a;
    fillRR(ctx, 72, y, 520, 96, 16, "#26282c");
    ctx.fillStyle = "#26282c";
    ctx.beginPath();
    ctx.moveTo(88, y + 96);
    ctx.lineTo(112, y + 96);
    ctx.lineTo(100, y + 112);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = sc(32, 700);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(say("抽帧间隔：隔几帧留一帧", "Frame step: keep one in N"), 96, y + 48);
    ctx.restore();
  }

  function popover(ctx, w, h, t) {
    var u = clock(t);
    var btn = eOut(P(u, 0.28, 0.5));
    if (btn < 0.02) return;
    ctx.save();
    ctx.globalAlpha = btn;
    strokeRR(ctx, 72, 1100, 240, 80, 18, BLUE, 3);
    fillRR(ctx, 72, 1100, 240, 80, 18, CREAM);
    ctx.fillStyle = BLUE;
    ctx.font = sc(36, 800);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(say("详情", "Details"), 192, 1140);
    ctx.restore();
    if (u > 0.7 && u < 1.15) finger(ctx, 160, 1188, 1);
    var a = hold(u, 0.85, 1.13, 3.15, 3.45);
    if (a < 0.02) return;
    var x = 330 + (1 - a) * 6;
    ctx.save();
    ctx.globalAlpha = a;
    shadowCard(ctx, x, 1000, 560, 280, 22);
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.moveTo(x, 1120);
    ctx.lineTo(x - 18, 1140);
    ctx.lineTo(x, 1160);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(28,25,21,0.12)";
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = sc(36, 800);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(say("注意事项", "Notes"), x + 28, 1056);
    ctx.font = sc(32, 600);
    ctx.fillStyle = "#3c3832";
    ctx.fillText(say("先对轴，再调字号", "Line it up, then size"), x + 28, 1128);
    fillRR(ctx, x + 360, 1188, 160, 60, 16, BLUE);
    ctx.fillStyle = "#fff";
    ctx.font = sc(28, 700);
    ctx.textAlign = "center";
    ctx.fillText("OK", x + 440, 1218);
    ctx.restore();
  }

  function toast(ctx, w, h, t) {
    var u = clock(t);
    var inn = eOut(P(u, 0.42, 0.77));
    var out = eOut(P(u, 3.2, 3.55));
    var a = inn * (1 - out);
    if (a < 0.01) return;
    var x = lerp(-520, 72, inn) - out * 240;
    ctx.save();
    ctx.globalAlpha = a;
    fillRR(ctx, x, 1370, 600, 90, 18, "#26282c");
    check(ctx, x + 48, 1415, 1.5, "#fff");
    ctx.fillStyle = "#fff";
    ctx.font = sc(34, 700);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(say("已保存到素材库", "Saved to the library"), x + 88, 1408);
    var line = 1 - P(u, 1.4, 3.2);
    if (u >= 1.4 && u < 3.25) {
      ctx.fillStyle = "#7eb6ff";
      ctx.fillRect(x + 16, 1448, (600 - 32) * line, 4);
    }
    ctx.restore();
  }

  function tabs(ctx, w, h, t) {
    var u = clock(t);
    var marks = [0, 0.62, 1.95, 3.2];
    var idx = 0;
    if (u >= 3.2) idx = 0;
    else if (u >= 1.95) idx = 2;
    else if (u >= 0.62) idx = 1;
    var from = idx === 0 && u >= 3.2 ? 2 : idx === 0 ? 0 : idx - 1;
    if (u >= 3.2) from = 2;
    else if (idx === 1) from = 0;
    else if (idx === 2) from = 1;
    else from = 0;
    var start = idx === 0 && u >= 3.2 ? 3.2 : idx === 1 ? 0.62 : idx === 2 ? 1.95 : 0;
    var k = start === 0 ? 1 : eIO(P(u, start, start + 0.25));
    var pos = lerp(from, idx === 0 && u >= 3.2 ? 0 : idx, k);
    var labels = en() ? ["Overview", "Price", "Reviews"] : ["概览", "价格", "评价"];
    var bodies = en()
      ? ["Three ways to look at it.", "The price sits under 99.", "Viewers stay to the end."]
      : ["先看整体结构。", "价格压在两位数。", "看到片尾的人很多。"];
    var x = 72, y = 980;
    shadowCard(ctx, x, y, 760, 80, 18);
    labels.forEach(function (label, i) {
      var on = Math.abs(pos - i) < 0.5;
      ctx.fillStyle = on ? BLUE : MUTED;
      ctx.font = sc(36, on ? 800 : 600);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x + 120 + i * 253, y + 40);
    });
    ctx.fillStyle = BLUE;
    ctx.fillRect(x + 40 + pos * 253, y + 68, 160, 4);
    var fade = start === 0 ? 1 : (u < start + 0.2 ? 1 - P(u, start, start + 0.2) : eOut(P(u, start + 0.1, start + 0.32)));
    var lift = (1 - fade) * 8;
    shadowCard(ctx, x, 1080, 760, 280, 20);
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = INK;
    ctx.font = sc(40, 700);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(bodies[idx === 0 && u >= 3.2 ? 0 : idx], x + 36, 1220 - lift);
    ctx.restore();
    if ((u > 0.5 && u < 0.85) || (u > 1.8 && u < 2.15) || (u > 3.05 && u < 3.4)) {
      var fx = u < 1 ? 72 + 253 : u < 2.6 ? 72 + 506 : 72 + 80;
      finger(ctx, fx, 1070, 0.9);
    }
  }

  function carousel(ctx, w, h, t) {
    var u = clock(t);
    var target = u < 0.6 ? 0 : u < 1.75 ? 1 : 2;
    var start = target === 0 ? 0 : target === 1 ? 0.6 : 1.75;
    var k = target === 0 ? 0 : eIO(P(u, start, start + 0.4));
    var shown = (target === 0 ? 0 : target - 1) + k;
    var titles = en() ? ["Cut one", "Cut two", "Cut three"] : ["第一款", "第二款", "第三款"];
    var colors = [BLUE, "#FFE55C", "#f3efe6"];
    var inks = ["#fff", INK, INK];
    ctx.save();
    ctx.beginPath();
    ctx.rect(200, 1000, 680, 400);
    ctx.clip();
    for (var i = 0; i < 3; i++) {
      var x = 240 - shown * 624 + i * 624;
      fillRR(ctx, x, 1020, 600, 360, 24, colors[i]);
      ctx.fillStyle = inks[i];
      ctx.font = sc(56, 800);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(titles[i], x + 300, 1200);
    }
    ctx.restore();
    strokeRR(ctx, 200, 1000, 680, 400, 8, "rgba(28,25,21,0.08)", 2);
    for (var d = 0; d < 3; d++) {
      ctx.beginPath();
      ctx.arc(480 + d * 36, 1436, d === Math.round(shown) ? 8 : 5, 0, Math.PI * 2);
      ctx.fillStyle = d === Math.round(shown) ? BLUE : "#c8c2b8";
      ctx.fill();
    }
    [[236, 0], [844, 1]].forEach(function (b) {
      ctx.beginPath();
      ctx.arc(b[0], 1436, 28, 0, Math.PI * 2);
      ctx.fillStyle = CREAM;
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(b[0] + (b[1] ? -6 : 6), 1424);
      ctx.lineTo(b[0] + (b[1] ? 8 : -8), 1436);
      ctx.lineTo(b[0] + (b[1] ? -6 : 6), 1448);
      ctx.stroke();
    });
  }

  function toggles(ctx, w, h, t) {
    var u = clock(t);
    function sw(onAt, offAt) {
      var on = eOut(P(u, onAt, onAt + 0.2));
      var off = eOut(P(u, offAt, offAt + 0.2));
      return clamp(on - off, 0, 1);
    }
    var states = [sw(0.7, 2.85), sw(1.55, 3.4), 0];
    var labels = en() ? ["Auto captions", "Denoise", "Music bed"] : ["自动字幕", "降噪", "背景音乐"];
    labels.forEach(function (label, i) {
      var y = 1000 + i * 100;
      var k = states[i];
      shadowCard(ctx, 72, y, 760, 90, 20);
      ctx.fillStyle = INK;
      ctx.font = sc(40, 700);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 104, y + 45);
      var tx = 704, ty = y + 11;
      fillRR(ctx, tx, ty, 128, 68, 34, k > 0.5 ? "#1f5ae8" : TRACK);
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(tx + 34 + k * 60, ty + 34, 24, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function segmented(ctx, w, h, t) {
    var u = clock(t);
    var sets = [
      [0.28, 0.42, 0.34, 0.55, 0.4, 0.62, 0.48],
      [0.5, 0.72, 0.44, 0.86, 0.6, 0.78, 0.95],
      [0.36, 0.48, 0.7, 0.55, 0.92, 0.8, 1]
    ];
    var names = en() ? ["Day", "Week", "Month"] : ["日", "周", "月"];
    var idx = u < 0.65 ? 0 : u < 1.9 ? 1 : u < 3.15 ? 2 : 0;
    var from = u < 0.65 ? 0 : u < 1.9 ? 0 : u < 3.15 ? 1 : 2;
    var start = idx === 1 ? 0.65 : idx === 2 ? 1.9 : u >= 3.15 ? 3.15 : 0;
    var k = start === 0 ? 1 : eIO(P(u, start, start + 0.25));
    var pos = lerp(from, idx, k);
    var blend = sets[from].map(function (v, i) { return lerp(v, sets[idx][i], k); });
    fillRR(ctx, 72, 980, 600, 80, 40, "#efeae2");
    fillRR(ctx, 80 + pos * 196, 988, 184, 64, 32, BLUE);
    names.forEach(function (name, i) {
      ctx.fillStyle = Math.abs(pos - i) < 0.45 ? "#fff" : INK;
      ctx.font = sc(32, 800);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(name, 172 + i * 196, 1020);
    });
    shadowCard(ctx, 72, 1088, 756, 352, 20);
    var base = 1420;
    blend.forEach(function (v, i) {
      var bh = 40 + v * 260;
      var x = 90 + i * 88;
      fillRR(ctx, x, base - bh, 60, bh, 10, BLUE);
    });
    if ((u > 0.5 && u < 0.85) || (u > 1.75 && u < 2.1) || (u > 3.0 && u < 3.35)) {
      var fx = u < 1.2 ? 360 : u < 2.6 ? 556 : 172;
      finger(ctx, fx, 1070, 0.85);
    }
  }

  function chips(ctx, w, h, t) {
    var u = clock(t);
    function flag(on, off) {
      return eOut(P(u, on, on + 0.15)) * (1 - eOut(P(u, off, off + 0.15)));
    }
    var neu = flag(0.7, 2.85);
    var free = flag(1.55, 3.4);
    var names = en() ? ["All", "New", "Hot", "Free"] : ["全部", "新", "人气", "免费"];
    var on = [false, neu > 0.5, false, free > 0.5];
    var x = 72;
    names.forEach(function (name, i) {
      var extra = on[i] ? 28 : 0;
      var bw = 120 + name.length * 18 + extra;
      if (on[i]) fillRR(ctx, x, 980, bw, 64, 32, PALE);
      else fillRR(ctx, x, 980, bw, 64, 32, CREAM);
      strokeRR(ctx, x, 980, bw, 64, 32, on[i] ? BLUE : "rgba(28,25,21,0.15)", 2);
      ctx.fillStyle = on[i] ? BLUE : INK;
      ctx.font = sc(32, 700);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText((on[i] ? "✓ " : "") + name, x + bw / 2, 1012);
      x += bw + 16;
    });
    var cards = [
      { zh: "上周的模板", en: "Last week", neu: false, free: false },
      { zh: "免费字幕条", en: "Free bar", neu: false, free: true },
      { zh: "新的免费包", en: "New free pack", neu: true, free: true },
      { zh: "人气开场", en: "Popular open", neu: false, free: false }
    ];
    cards.forEach(function (c, i) {
      var cx = 72 + (i % 2) * 390;
      var cy = 1080 + Math.floor(i / 2) * 140;
      var match = true;
      if (neu > 0.5 && !c.neu) match = false;
      if (free > 0.5 && !c.free) match = false;
      ctx.save();
      ctx.globalAlpha = match ? 1 : 0.22;
      shadowCard(ctx, cx, cy, 360, 120, 18);
      ctx.fillStyle = INK;
      ctx.font = sc(32, 700);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(en() ? c.en : c.zh, cx + 24, cy + 60);
      ctx.restore();
    });
  }

  function range(ctx, w, h, t) {
    var u = clock(t);
    var left = lerp(0.1, 0.3, eIO(P(u, 0.65, 1.25)));
    var right = lerp(1, 0.8, eIO(P(u, 1.9, 2.4)));
    if (u > 3.4) {
      var back = eIO(P(u, 3.4, 3.8));
      left = lerp(0.3, 0.1, back);
      right = lerp(0.8, 1, back);
    }
    var lo = Math.round(left * 10000);
    var hi = Math.round(right * 10000);
    function money(n) {
      var s = String(n);
      return s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    shadowCard(ctx, 72, 1060, 840, 220, 24);
    ctx.fillStyle = INK;
    ctx.font = sc(48, 800);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(money(lo) + (en() ? " - " : " 元 – ") + money(hi) + (en() ? "" : " 元"), 492, 1128);
    var x0 = 120, x1 = 860, y = 1208;
    ctx.strokeStyle = TRACK;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.strokeStyle = BLUE;
    ctx.beginPath();
    ctx.moveTo(lerp(x0, x1, left), y);
    ctx.lineTo(lerp(x0, x1, right), y);
    ctx.stroke();
    [left, right].forEach(function (p, i) {
      var dragging = (i === 0 && u > 0.6 && u < 1.3) || (i === 1 && u > 1.85 && u < 2.5);
      var hx = lerp(x0, x1, p);
      if (dragging) {
        ctx.beginPath();
        ctx.arc(hx, y, 40, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(31,90,232,0.18)";
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(hx, y, 28, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = BLUE;
      ctx.stroke();
    });
  }

  function stepper(ctx, w, h, t) {
    var u = clock(t);
    var hits = [0.65, 1.15, 1.65, 2.6, 3.1, 3.55];
    var n = 1;
    var last = 0;
    hits.forEach(function (at, i) {
      if (u >= at) {
        n += i < 3 ? 1 : -1;
        last = at;
      }
    });
    var pop = 1 + 0.18 * (1 - P(u, last, last + 0.25));
    if (u < hits[0]) pop = 1;
    var press = -1;
    hits.forEach(function (at, i) {
      if (u > at - 0.05 && u < at + 0.15) press = i < 3 ? 1 : 0;
    });
    var x = 300, y = 1100;
    shadowCard(ctx, x, y, 480, 120, 24);
    if (press === 0) fillRR(ctx, x + 8, y + 8, 110, 104, 18, PALE);
    if (press === 1) fillRR(ctx, x + 362, y + 8, 110, 104, 18, PALE);
    ctx.fillStyle = INK;
    ctx.font = sc(64, 700);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("−", x + 64, y + 60);
    ctx.fillStyle = BLUE;
    ctx.fillText("+", x + 416, y + 60);
    ctx.save();
    ctx.translate(x + 240, y + 60);
    ctx.scale(pop, pop);
    ctx.fillStyle = INK;
    ctx.font = sc(72, 800);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(n), 0, 0);
    ctx.restore();
    if (press >= 0) finger(ctx, press === 1 ? x + 450 : x + 40, y + 150, 0.9);
  }

  function pager(ctx, w, h, t) {
    var u = clock(t);
    var page = u < 0.7 ? 1 : u < 1.9 ? 2 : u < 3.1 ? 3 : 1;
    var start = page === 2 ? 0.7 : page === 3 ? 1.9 : u >= 3.1 ? 3.1 : 0;
    var from = page === 2 ? 1 : page === 3 ? 2 : u >= 3.1 ? 3 : 1;
    var k = start === 0 ? 1 : eIO(P(u, start, start + 0.2));
    var lines = {
      1: en() ? ["Open on the hook", "Name the problem", "Show the frame"] : ["先抛出钩子", "点明问题", "给到画面"],
      2: en() ? ["Show the method", "One example", "Say the number"] : ["讲清楚方法", "举一个例子", "报一个数字"],
      3: en() ? ["Ask them to try", "Leave the next step", "End on the line"] : ["请他们去试", "留下下一步", "停在金句"]
    };
    var fade = start === 0 ? 1 : (u < start + 0.1 ? 1 - P(u, start, start + 0.1) : eOut(P(u, start + 0.08, start + 0.22)));
    var show = fade > 0.5 ? page : from;
    shadowCard(ctx, 160, 1060, 760, 280, 20);
    ctx.save();
    ctx.globalAlpha = Math.max(0.15, fade);
    ctx.fillStyle = INK;
    ctx.font = sc(36, 700);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    lines[show].forEach(function (line, i) {
      ctx.fillText(line, 200, 1124 + i * 70);
    });
    ctx.restore();
    var labels = ["‹", "1", "2", "3", "4", "5", "›"];
    var active = page;
    var slot = lerp(from, page, k);
    labels.forEach(function (label, i) {
      var cx = 252 + i * 96;
      var on = (i === slot) || (i >= 1 && i <= 5 && Math.abs(i - slot) < 0.35);
      var isNum = i >= 1 && i <= 5;
      var hot = isNum && Math.round(slot) === i;
      ctx.beginPath();
      ctx.arc(cx, 1420, 40, 0, Math.PI * 2);
      ctx.fillStyle = hot ? BLUE : CREAM;
      ctx.fill();
      ctx.strokeStyle = "rgba(28,25,21,0.12)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = hot ? "#fff" : INK;
      ctx.font = sc(32, 800);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, cx, 1420);
    });
    if ((u > 0.55 && u < 0.9) || (u > 1.75 && u < 2.1) || (u > 2.95 && u < 3.3)) {
      var fx = page === 2 ? 252 + 2 * 96 : page === 3 ? 252 + 3 * 96 : 252 + 96;
      finger(ctx, fx, 1470, 0.75);
    }
  }

  function hamburger(ctx, w, h, t) {
    var u = clock(t);
    var open = eOut(P(u, 0.65, 0.95)) * (1 - eOut(P(u, 3.15, 3.5)));
    var ix = 796, iy = 1036;
    fillRR(ctx, ix - 36, iy - 36, 72, 72, 18, CREAM);
    ctx.save();
    ctx.translate(ix, iy);
    ctx.strokeStyle = open > 0.5 ? BLUE : INK;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    [[-12, -45], [0, 0], [12, 45]].forEach(function (row, i) {
      ctx.save();
      ctx.globalAlpha = i === 1 ? 1 - open : 1;
      ctx.translate(0, lerp(row[0], 0, open));
      ctx.rotate((row[1] * Math.PI / 180) * open);
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(16, 0);
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
    if (u > 0.5 && u < 0.95) finger(ctx, ix - 20, iy + 50, 0.85);
    if (open < 0.02) return;
    var items = en() ? ["All lessons", "Captions", "Pacing", "Export"] : ["全部教程", "字幕", "节奏", "导出"];
    ctx.save();
    ctx.globalAlpha = open;
    var y = 1090 + (1 - open) * 16;
    shadowCard(ctx, 272, y, 560, 380, 22);
    items.forEach(function (label, i) {
      ctx.fillStyle = INK;
      ctx.font = sc(40, 700);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 308, y + 56 + i * 84);
    });
    ctx.restore();
  }

  function crumbs(ctx, w, h, t) {
    var u = clock(t);
    var a = eOut(P(u, 0.15, 0.45));
    var cut = eOut(P(u, 0.85, 1.15));
    if (a < 0.02) return;
    var home = say("首页", "Home");
    var mid = say("教程", "Lessons");
    var leaf = say("口播剪辑", "Talking head");
    ctx.save();
    ctx.globalAlpha = a;
    fillRR(ctx, 72, 296, 756, 64, 18, "rgba(255,253,246,0.94)");
    ctx.font = sc(32, 700);
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    var x = 96;
    ctx.fillStyle = BLUE;
    ctx.fillText(home, x, 328);
    x += ctx.measureText(home).width + 16;
    ctx.fillStyle = MUTED;
    ctx.fillText("›", x, 328);
    x += 36;
    ctx.fillStyle = cut > 0.5 ? INK : BLUE;
    ctx.font = sc(32, cut > 0.5 ? 800 : 700);
    ctx.fillText(mid, x, 328);
    if (u > 0.8 && u < 1.2) {
      var mw = ctx.measureText(mid).width;
      ctx.fillStyle = BLUE;
      ctx.globalAlpha = a * (1 - Math.abs(u - 1) / 0.2);
      ctx.fillRect(x, 348, mw, 3);
      ctx.globalAlpha = a;
    }
    x += ctx.measureText(mid).width + 16;
    ctx.save();
    ctx.globalAlpha = a * (1 - cut);
    ctx.fillStyle = MUTED;
    ctx.font = sc(32, 700);
    ctx.fillText("›  " + leaf, x, 328);
    ctx.restore();
    ctx.restore();
    var bodyA = 1;
    var body = cut < 0.5
      ? say("还在教程这一层", "Still inside lessons")
      : say("停在教程，不再往下", "Stopped on lessons");
    shadowCard(ctx, 72, 1100, 760, 160, 20);
    ctx.fillStyle = INK;
    ctx.font = sc(36, 700);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.globalAlpha = bodyA;
    ctx.fillText(body, 108, 1180);
  }

  function mega(ctx, w, h, t) {
    var u = clock(t);
    var a = hold(u, 0.6, 0.95, 4.1, 4.4);
    var labels = en() ? ["Product", "Lessons", "About"] : ["产品", "教程", "关于"];
    fillRR(ctx, 72, 980, 760, 72, 16, "rgba(255,253,246,0.94)");
    labels.forEach(function (label, i) {
      ctx.fillStyle = i === 0 && a > 0.2 ? BLUE : INK;
      ctx.font = sc(32, 800);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 108 + i * 180, 1016);
      if (i === 0 && a > 0.2) {
        var tw = ctx.measureText(label).width;
        ctx.fillStyle = BLUE;
        ctx.fillRect(108, 1040, tw, 3);
      }
    });
    if (u > 0.5 && u < 0.9) finger(ctx, 140, 1060, 0.8);
    if (a < 0.02) return;
    ctx.save();
    ctx.globalAlpha = a;
    var y = 1060 + (1 - a) * 12;
    shadowCard(ctx, 72, y, 828, 400, 22);
    var cols = en()
      ? [["Tools", "Cutter", "Timer"], ["Templates", "Bars", "Cards"], ["Courses", "Pacing", "Export"]]
      : [["工具类", "切片", "计时"], ["模板类", "字幕条", "要点卡"], ["课程类", "节奏", "导出"]];
    cols.forEach(function (col, i) {
      col.forEach(function (line, j) {
        ctx.fillStyle = j === 0 ? BLUE : INK;
        ctx.font = sc(j === 0 ? 32 : 28, j === 0 ? 800 : 600);
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(line, 108 + i * 180, y + 56 + j * 64);
      });
    });
    fillRR(ctx, 640, y + 80, 220, 220, 20, "#FFE55C");
    ctx.fillStyle = INK;
    ctx.font = sc(36, 800);
    ctx.textAlign = "center";
    ctx.fillText(say("封面", "Cover"), 750, y + 190);
    ctx.restore();
  }

  function steps(ctx, w, h, t) {
    var u = clock(t);
    var clicks = [0.65, 1.5, 2.35];
    var done = 0;
    clicks.forEach(function (at) { if (u >= at) done += 1; });
    var last = done === 0 ? 0 : clicks[done - 1];
    var k = done === 0 ? 0 : eIO(P(u, last, last + 0.3));
    var names = en() ? ["Info", "Check", "Pay", "Done"] : ["填信息", "检查", "付款", "完成"];
    var xs = [100, 353, 606, 859];
    shadowCard(ctx, 48, 1008, 984, 168, 24);
    ctx.strokeStyle = TRACK;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(xs[0], 1080);
    ctx.lineTo(xs[3], 1080);
    ctx.stroke();
    if (done > 0) {
      var tip = lerp(xs[done - 1], xs[Math.min(3, done)], k);
      ctx.strokeStyle = BLUE;
      ctx.beginPath();
      ctx.moveTo(xs[0], 1080);
      ctx.lineTo(tip, 1080);
      ctx.stroke();
    }
    names.forEach(function (name, i) {
      var state = i < done ? "done" : i === done ? "now" : "wait";
      ctx.beginPath();
      ctx.arc(xs[i], 1080, 28, 0, Math.PI * 2);
      ctx.fillStyle = state === "wait" ? CREAM : BLUE;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = state === "wait" ? TRACK : BLUE;
      ctx.stroke();
      if (state === "done") check(ctx, xs[i], 1080, 1.1, "#fff");
      else {
        ctx.fillStyle = state === "now" ? "#fff" : MUTED;
        ctx.font = sc(24, 800);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(i + 1), xs[i], 1080);
      }
      ctx.fillStyle = state === "wait" ? MUTED : INK;
      ctx.font = sc(26, 700);
      ctx.textAlign = "center";
      ctx.fillText(name, xs[i], 1136);
    });
    var pressing = clicks.some(function (at) { return u > at - 0.05 && u < at + 0.18; });
    fillRR(ctx, 700, 1380, 220, 80, 18, pressing ? "#003580" : BLUE);
    ctx.fillStyle = "#fff";
    ctx.font = sc(32, 800);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(done >= 3 ? say("完成", "Done") : say("下一步", "Next"), 810, 1420);
    if (pressing) finger(ctx, 860, 1468, 0.8);
  }

  function skeleton(ctx, w, h, t) {
    var u = clock(t);
    var load = eOut(P(u, 0.85, 1.05)) * (1 - eOut(P(u, 2.9, 3.2)));
    var points = en()
      ? [["Hook first", "One line", "Then the cut"], ["Show the number", "Keep it short", "End clean"]]
      : [["先抛钩子", "一句话", "再给剪法"], ["报一个数字", "句子要短", "收在金句"]];
    for (var i = 0; i < 2; i++) {
      var y = 1000 + i * 170;
      shadowCard(ctx, 72, y, 760, 150, 18);
      if (load > 0.5) {
        fillRR(ctx, 96, y + 20, 150, 110, 12, "#e9e7e5");
        [0, 1, 2].forEach(function (r) {
          fillRR(ctx, 270, y + 28 + r * 36, r === 2 ? 280 : 420, 22, 8, "#e9e7e5");
        });
      } else {
        fillRR(ctx, 96, y + 20, 150, 110, 12, i === 0 ? BLUE : "#FFE55C");
        ctx.fillStyle = INK;
        ctx.font = sc(28, 700);
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        points[i].forEach(function (line, r) {
          ctx.fillText(line, 270, y + 40 + r * 36);
        });
      }
    }
    if (load > 0.45) {
      var sweep = ((u - 1.05) % 0.9) / 0.9;
      var sx = lerp(-180, 860, sweep);
      ctx.save();
      ctx.beginPath();
      ctx.rect(72, 1000, 760, 320);
      ctx.clip();
      var g = ctx.createLinearGradient(sx, 0, sx + 300, 0);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.5, "rgba(255,255,255,0.65)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(sx, 1000, 300, 320);
      ctx.restore();
    }
    if (u > 0.55 && u < 1.05) finger(ctx, 760, 1120, 0.85);
  }

  function spinner(ctx, w, h, t) {
    var u = clock(t);
    var show = hold(u, 0.7, 0.95, 3.7, 4.15);
    if (show < 0.02) {
      if (u < 0.7) {
        fillRR(ctx, 440, 1180, 200, 72, 36, BLUE);
        ctx.fillStyle = "#fff";
        ctx.font = sc(32, 800);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(say("发送", "Send"), 540, 1216);
        if (u > 0.45) finger(ctx, 600, 1248, 0.85);
      }
      return;
    }
    var done = eOut(P(u, 2.7, 2.95));
    ctx.save();
    ctx.globalAlpha = show;
    fillRR(ctx, 390, 1100, 300, 200, 40, "rgba(255,253,246,0.9)");
    if (done < 0.85) {
      ctx.save();
      ctx.globalAlpha = show * (1 - done);
      ctx.translate(540, 1200);
      ctx.rotate((u - 0.9) * 1.3 * Math.PI * 2);
      ctx.strokeStyle = "rgba(0,71,171,0.2)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, 0, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = BLUE;
      ctx.beginPath();
      ctx.arc(0, 0, 52, -Math.PI / 2, -Math.PI / 2 + (243 * Math.PI / 180));
      ctx.stroke();
      ctx.restore();
    }
    if (done > 0.02) {
      var s = lerp(0.7, 1, done);
      ctx.save();
      ctx.translate(540, 1200);
      ctx.scale(s, s);
      ctx.fillStyle = BLUE;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.fill();
      check(ctx, 0, 0, 2.2, "#fff");
      ctx.restore();
    }
    ctx.restore();
  }

  function badge(ctx, w, h, t) {
    var u = clock(t);
    var n = u < 0.55 ? 0 : u < 1.15 ? 1 : u < 1.75 ? 2 : u < 2.85 ? 3 : 0;
    var clear = eIO(P(u, 2.85, 3.1));
    var bx = 140, by = 1336;
    shadowCard(ctx, 72, 1288, 620, 108, 28);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.arc(bx, by, 28, Math.PI * 0.15, Math.PI * 0.85, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 22, by + 8);
    ctx.lineTo(bx + 22, by + 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(bx, by + 16, 6, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = sc(32, 700);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(say("关注后会提醒", "Follow for alerts"), 230, by);
    if (n > 0 && clear < 1) {
      var born = n === 1 ? eOut(P(u, 0.55, 0.78)) : 1;
      var pop = 1;
      [1.15, 1.75].forEach(function (at) {
        if (u >= at && u < at + 0.3) pop = lerp(1.3, 1, P(u, at, at + 0.3));
      });
      var scale = (n === 1 ? lerp(0.4, 1, born) : pop) * (1 - clear);
      ctx.save();
      ctx.translate(bx + 30, by - 30);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fillStyle = BLUE;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#fff";
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = sc(32, 800);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(n), 0, 1);
      ctx.restore();
      [0.55, 1.15, 1.75].forEach(function (at) {
        var rk = P(u, at, at + 0.5);
        if (rk > 0 && rk < 1) {
          ctx.beginPath();
          ctx.arc(bx + 30, by - 30, lerp(16, 48, rk), 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(0,71,171," + (0.5 * (1 - rk)) + ")";
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      });
    }
    if (u > 2.7 && u < 3.15) finger(ctx, bx + 10, by + 50, 0.8);
  }

  function empty(ctx, w, h, t) {
    var u = clock(t);
    var rows = [
      { zh: "开场模板", en: "Open template", at: 0.7 },
      { zh: "字幕模板", en: "Caption template", at: 1.4 }
    ];
    var gone = rows.map(function (r) { return eOut(P(u, r.at, r.at + 0.3)); });
    rows.forEach(function (r, i) {
      if (gone[i] > 0.98) return;
      var y = 1000 + i * 90 - (i === 1 ? gone[0] * 58 : 0);
      ctx.save();
      ctx.globalAlpha = 1 - gone[i];
      ctx.translate(-gone[i] * 80, 0);
      shadowCard(ctx, 200, y, 680, 78, 16);
      ctx.fillStyle = INK;
      ctx.font = sc(32, 700);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(en() ? r.en : r.zh, 228, y + 39);
      strokeRR(ctx, 800, y + 16, 48, 48, 12, "#c4554a", 2);
      ctx.strokeStyle = "#c4554a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(814, y + 30);
      ctx.lineTo(834, y + 50);
      ctx.moveTo(834, y + 30);
      ctx.lineTo(814, y + 50);
      ctx.stroke();
      ctx.restore();
    });
    if ((u > 0.55 && u < 0.95) || (u > 1.25 && u < 1.65)) {
      finger(ctx, 860, u < 1.1 ? 1060 : 1120, 0.8);
    }
    var emptyA = eOut(P(u, 1.75, 2.1));
    if (emptyA > 0.02) {
      var lift = (1 - emptyA) * 8;
      ctx.save();
      ctx.globalAlpha = emptyA;
      shadowCard(ctx, 250, 1040 - lift, 580, 400, 28);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      rr(ctx, 440, 1080 - lift, 200, 140, 16);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(500, 1120 - lift);
      ctx.lineTo(580, 1120 - lift);
      ctx.lineTo(560, 1160 - lift);
      ctx.lineTo(520, 1160 - lift);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.font = sc(36, 700);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(say("这里还是空的", "Nothing here yet"), 540, 1270);
      var press = u > 3.05 && u < 3.3;
      fillRR(ctx, 400, 1330, 280, 80, 20, press ? "#003580" : BLUE);
      ctx.fillStyle = "#fff";
      ctx.font = sc(32, 800);
      ctx.fillText(say("添加", "Add"), 540, 1370);
      ctx.restore();
      if (u > 2.95 && u < 3.4) finger(ctx, 620, 1400, 0.85);
    }
  }

  window.CutcipeUi = {
    points: [modal, drawer, sheet, accordion, dropdown, popover, tabs, hamburger, mega, skeleton],
    sticker: [tooltip, toast, toggles, spinner],
    layout: [carousel],
    data: [segmented, range, stepper, steps],
    keyword: [chips],
    beat: [pager],
    titlebar: [crumbs],
    cta: [badge, empty]
  };
})();
