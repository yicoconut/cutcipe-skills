/* Adapted from motion-prompt pack "lp2". MIT License (c) 2026 Shohei Ohtaki.
   https://github.com/showheyohtaki/motion-prompt
   Web UI is redrawn as talking-head overlays. Chinese type is Noto Sans SC.
   Latin type is Bricolage Grotesque. */
(function () {
  'use strict';

  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var P = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var eOut = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
  var eIO = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };

  function say(zh, en) { return window.CUTCIPE_LANG === 'en' ? en : zh; }
  function sc(size, weight) {
    var family = window.CUTCIPE_LANG === 'en'
      ? '"Bricolage Grotesque", sans-serif'
      : '"Noto Sans SC", sans-serif';
    return (weight || 700) + ' ' + size + 'px ' + family;
  }
  function videoOf(extras) { return extras && extras.video; }
  function stillOf(extras, mark) {
    var bag = extras && extras.stills;
    if (bag && bag[mark]) return bag[mark];
    var video = videoOf(extras);
    if (video && video.readyState >= 2) return video;
    return null;
  }
  function rr(ctx, x, y, w, h, r) {
    var m = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + m, y);
    ctx.arcTo(x + w, y, x + w, y + h, m);
    ctx.arcTo(x + w, y + h, x, y + h, m);
    ctx.arcTo(x, y + h, x, y, m);
    ctx.arcTo(x, y, x + w, y, m);
    ctx.closePath();
  }
  function fillRR(ctx, x, y, w, h, r, color) {
    rr(ctx, x, y, w, h, r);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function fit(ctx, text, px, weight, maxW) {
    var s = px;
    ctx.font = sc(s, weight);
    while (s > 20 && ctx.measureText(text).width > maxW) {
      s -= 2;
      ctx.font = sc(s, weight);
    }
    return s;
  }
  function cover(ctx, src, dx, dy, dw, dh, zoom, fx, fy) {
    if (!src) return;
    var vw = src.videoWidth || src.width || 1080;
    var vh = src.videoHeight || src.height || 1920;
    var z = zoom || 1;
    var scale = Math.max(dw / vw, dh / vh) * z;
    var sw = dw / scale;
    var sh = dh / scale;
    var sx = (vw - sw) * (fx == null ? 0.5 : fx);
    var sy = (vh - sh) * (fy == null ? 0.42 : fy);
    ctx.drawImage(src, sx, sy, sw, sh, dx, dy, dw, dh);
  }
  function pip(ctx, src, x, y, w, h, zoom) {
    ctx.save();
    rr(ctx, x, y, w, h, 24);
    ctx.clip();
    cover(ctx, src, x, y, w, h, zoom || 1.15, 0.5, 0.32);
    ctx.restore();
    ctx.strokeStyle = '#FFFDF6';
    ctx.lineWidth = 6;
    rr(ctx, x, y, w, h, 24);
    ctx.stroke();
  }

  function timeline(ctx, w, h, u) {
    var fade = 1 - eOut(P(u, 4.35, 4.65));
    if (u < 0.2 || fade <= 0.01) return;
    var nodes = [
      ['2018', say('学会剪映', 'Learned to cut')],
      ['2021', say('开始接单', 'First clients')],
      ['2024', say('用上 AI', 'Added AI')],
      ['2026', say('一人出片', 'One-person films')]
    ];
    var grow = P(u, 0.35, 3.9);
    var x = 96;
    var y0 = 1000;
    var step = 110;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.strokeStyle = 'rgba(22,22,28,0.25)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x, y0 + step * 3);
    ctx.stroke();
    ctx.strokeStyle = '#FF5A2C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x, y0 + step * 3 * grow);
    ctx.stroke();
    var i;
    for (i = 0; i < 4; i++) {
      var ny = y0 + step * i;
      var hit = clamp((grow * 3 - i + 0.15) / 0.35, 0, 1);
      var pop = eOut(hit);
      ctx.beginPath();
      ctx.arc(x, ny, 14, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFDF6';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = pop > 0.2 ? '#FF5A2C' : '#16161c';
      ctx.stroke();
      if (pop > 0) {
        ctx.beginPath();
        ctx.arc(x, ny, 7 * pop, 0, Math.PI * 2);
        ctx.fillStyle = '#FF5A2C';
        ctx.fill();
        ctx.globalAlpha = fade * pop;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        var lx = 140 + (1 - pop) * 16;
        ctx.font = sc(40, 800);
        var yearW = ctx.measureText(nodes[i][0]).width;
        fit(ctx, nodes[i][1], 36, 700, 620);
        var eventW = ctx.measureText(nodes[i][1]).width;
        fillRR(ctx, lx - 12, ny - 28, yearW + 24 + eventW + 28, 56, 12, 'rgba(255,253,246,0.94)');
        ctx.fillStyle = '#FF5A2C';
        ctx.font = sc(40, 800);
        ctx.fillText(nodes[i][0], lx, ny);
        ctx.fillStyle = '#16161c';
        fit(ctx, nodes[i][1], 36, 700, 620);
        ctx.fillText(nodes[i][1], lx + yearW + 18, ny);
        ctx.globalAlpha = fade;
      }
    }
    ctx.restore();
  }

  function karaoke(ctx, w, h, u) {
    var lines = [
      say('真正拉开差距的，从来不是工具', 'The gap is never the tool.'),
      say('而是你剪辑的节奏感', 'It is your sense of pace.')
    ];
    if (u < 0.25) return;
    var chars = [];
    var li;
    for (li = 0; li < lines.length; li++) {
      var text = lines[li];
      var c;
      for (c = 0; c < text.length; c++) chars.push({ ch: text.charAt(c), line: li });
    }
    var lit = P(u, 0.35, 3.9) * chars.length;
    var fade = 1 - eOut(P(u, 4.3, 4.6));
    ctx.save();
    ctx.globalAlpha = fade;
    fillRR(ctx, 72, 1168, 828, 250, 24, 'rgba(22,22,28,0.72)');
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = sc(52, 800);
    var widths = lines.map(function (line) { return ctx.measureText(line).width; });
    var i;
    var cursor = [0, 0];
    for (i = 0; i < chars.length; i++) {
      var item = chars[i];
      var y = 1248 + item.line * 76;
      var x = 96 + cursor[item.line];
      var on = i < lit ? 1 : clamp(lit - i, 0, 1);
      ctx.fillStyle = on > 0.5 ? '#FFE55C' : 'rgba(255,253,246,0.4)';
      ctx.fillText(item.ch, x, y);
      cursor[item.line] += ctx.measureText(item.ch).width;
    }
    void widths;
    ctx.restore();
  }

  function stacking(ctx, w, h, u) {
    var titles = [
      say('先讲结论', 'Lead with the point'),
      say('再给证据', 'Then the proof'),
      say('最后给行动', 'End with a move')
    ];
    var starts = [0.35, 1.45, 2.65];
    var shown = 0;
    if (u >= starts[0]) shown = 1;
    if (u >= starts[1]) shown = 2;
    if (u >= starts[2]) shown = 3;
    var fade = 1 - eOut(P(u, 4.3, 4.6));
    if (!shown || fade <= 0.01) return;
    var i;
    ctx.save();
    ctx.globalAlpha = fade;
    for (i = 0; i < shown; i++) {
      var depth = shown - 1 - i;
      var enter = eOut(P(u, starts[i], starts[i] + 0.8));
      var y = lerp(1420, 1000 + depth * 48, enter);
      var scale = 1 - depth * 0.045;
      ctx.save();
      ctx.translate(452, y);
      ctx.scale(scale, scale);
      ctx.translate(-452, -y);
      fillRR(ctx, 72, y, 760, 250, 28, i === 0 ? '#FFE55C' : i === 1 ? '#FFFDF6' : '#DDE6FF');
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 4;
      rr(ctx, 72, y, 760, 250, 28);
      ctx.stroke();
      if (depth > 0) {
        ctx.fillStyle = 'rgba(22,22,28,' + (0.16 * depth) + ')';
        rr(ctx, 72, y, 760, 250, 28);
        ctx.fill();
      }
      ctx.fillStyle = '#0047AB';
      ctx.font = sc(40, 800);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), 110, y + 125);
      ctx.fillStyle = '#16161c';
      fit(ctx, titles[i], 44, 800, 620);
      ctx.fillText(titles[i], 170, y + 125);
      ctx.restore();
    }
    ctx.restore();
  }

  function colorShift(ctx, w, h, u) {
    var stops = [
      { t: 0.25, color: '#FFEBD9', ink: '#16161c', name: say('开场', 'Open') },
      { t: 1.7, color: '#1E2A4A', ink: '#FFFDF6', name: say('方法', 'Method') },
      { t: 3.15, color: '#DDE6FF', ink: '#16161c', name: say('行动', 'Action') }
    ];
    var idx = 0;
    if (u >= stops[1].t) idx = 1;
    if (u >= stops[2].t) idx = 2;
    var fade = eIO(P(u, stops[idx].t, stops[idx].t + 0.75));
    var cur = stops[idx];
    function bands(color, alpha) {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 72, h);
      ctx.fillRect(1008, 0, 72, h);
      ctx.fillRect(0, 1520, w, 400);
      ctx.restore();
    }
    if (idx === 0) bands(cur.color, 0.32 * fade);
    else {
      bands(stops[idx - 1].color, 0.32 * (1 - fade));
      bands(cur.color, 0.32 * fade);
    }
    ctx.save();
    ctx.globalAlpha = idx === 0 ? fade : 1;
    ctx.fillStyle = cur.ink;
    ctx.font = sc(40, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cur.name, 540, 1680);
    ctx.restore();
  }

  function hideBar(ctx, w, h, u) {
    var enter = eOut(P(u, 0.15, 0.45));
    var away = eIO(P(u, 1.55, 1.9));
    var back = eIO(P(u, 3.15, 3.5));
    var shown = enter * (1 - away) * (away < 1 || back > 0 ? 1 : 1);
    var slide = away * (1 - back);
    var alpha = enter * (1 - slide);
    if (alpha <= 0.02) return;
    var y = 296 - slide * 80;
    ctx.save();
    ctx.globalAlpha = alpha;
    fillRR(ctx, 72, y, 828, 64, 18, 'rgba(255,253,246,0.94)');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 3;
    rr(ctx, 72, y, 828, 64, 18);
    ctx.stroke();
    ctx.fillStyle = '#16161c';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    var label = slide > 0.4 ? say('案例细节', 'The case') : say('口播剪辑 · 主线', 'Talking head · Main line');
    fit(ctx, label, 34, 700, 740);
    ctx.fillText(label, 100, y + 32);
    ctx.restore();
  }

  function scrollspy(ctx, w, h, u) {
    var items = [
      say('痛点', 'Pain'),
      say('方法', 'Method'),
      say('案例', 'Cases'),
      say('行动', 'Action')
    ];
    var marks = [0.4, 1.5, 2.6, 3.7];
    var on = 0;
    var i;
    for (i = 0; i < marks.length; i++) if (u >= marks[i]) on = i;
    var local = eOut(P(u, marks[on], marks[on] + 0.25));
    ctx.save();
    fillRR(ctx, 72, 1000, 340, 280, 20, '#FFFDF6');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 3;
    rr(ctx, 72, 1000, 340, 280, 20);
    ctx.stroke();
    for (i = 0; i < 4; i++) {
      var y = 1008 + i * 66;
      var hot = i === on ? local : 0;
      if (hot > 0) fillRR(ctx, 84, y, 250, 56, 12, 'rgba(255,90,44,' + (0.18 * hot) + ')');
      ctx.fillStyle = '#FF5A2C';
      ctx.fillRect(84, y + 8, 4, 40 * (i === on ? hot : 0));
      ctx.fillStyle = i === on && hot > 0.4 ? '#FF5A2C' : '#8A8A93';
      ctx.font = sc(36, i === on ? 800 : 500);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(items[i], 108, y + 28);
    }
    ctx.restore();
  }

  function backTop(ctx, w, h, u) {
    var cards = [say('第一步', 'Step 1'), say('第二步', 'Step 2'), say('第三步', 'Step 3')];
    var show = eOut(P(u, 0.9, 1.3));
    var press = 1 - clamp(Math.abs(u - 2.15) / 0.2, 0, 1);
    var back = eIO(P(u, 2.3, 2.95));
    if (show <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = show;
    var i;
    for (i = 0; i < 3; i++) {
      var y = 1040 + i * 88 - back * 48;
      ctx.globalAlpha = show * (1 - back * 0.35);
      fillRR(ctx, 200, y, 520, 72, 16, '#FFFDF6');
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 3;
      rr(ctx, 200, y, 520, 72, 16);
      ctx.stroke();
      ctx.fillStyle = '#16161c';
      ctx.font = sc(32, 700);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(cards[i], 228, y + 36);
    }
    ctx.globalAlpha = show;
    var by = 1384 - show * 10;
    fillRR(ctx, 72, by, 96, 96, 48, press > 0.2 ? '#D9431C' : '#FF5A2C');
    ctx.fillStyle = '#FFFDF6';
    ctx.font = sc(48, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('↑', 120, by + 48);
    ctx.restore();
  }

  function zoomFrame(ctx, w, h, u, extras) {
    if (u < 0.35 || u > 4.3) return;
    var grow = eIO(P(u, 0.45, 1.4));
    var back = eIO(P(u, 3.3, 4.15));
    var p = grow * (1 - back);
    var title = eOut(P(u, 1.5, 1.9)) * (1 - back);
    var src = videoOf(extras);
    var fw = lerp(560, 1080, p);
    var fh = lerp(330, 1920, p);
    var fx = lerp(260, 0, p);
    var fy = lerp(1040, 0, p);
    ctx.save();
    fillRR(ctx, fx, fy, fw, fh, lerp(20, 0, p), '#0047AB');
    ctx.fillStyle = '#FFE55C';
    ctx.font = sc(64, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.globalAlpha = title;
    ctx.fillText(say('最终效果', 'The final look'), 540, lerp(1200, 760, p));
    ctx.restore();
    var pipA = eOut(P(u, 0.35, 0.7)) * (1 - eOut(P(u, 3.9, 4.25)));
    if (pipA > 0.02 && src) {
      ctx.save();
      ctx.globalAlpha = pipA;
      pip(ctx, src, 72, 1080, 280, 380, 1.45);
      ctx.restore();
    }
  }

  function tiltCard(ctx, w, h, u) {
    if (u < 0.25) return;
    var ang = Math.sin((u / 2.4) * Math.PI * 2);
    var rx = Math.sin(ang * Math.PI) * 0.18;
    var ry = Math.cos(ang * Math.PI) * 0.12;
    var x = 280;
    var y = 1020;
    var cw = 500;
    var ch = 420;
    ctx.save();
    ctx.translate(x + cw / 2, y + ch / 2);
    ctx.transform(1, ry * 0.35, rx * 0.45, 1 - Math.abs(ry) * 0.15, rx * 40, ry * 24);
    ctx.translate(-(x + cw / 2), -(y + ch / 2));
    fillRR(ctx, x, y, cw, ch, 28, '#16161c');
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.arc(x + cw * (0.5 + rx), y + ch * (0.35 + ry), 90, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDF6';
    ctx.font = sc(40, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('封面模板', 'Cover template'), x + cw / 2, y + ch - 70);
    ctx.restore();
  }

  function spotlight(ctx, w, h, u) {
    var names = [
      say('口播模板', 'Talking head'),
      say('字幕模板', 'Captions'),
      say('封面模板', 'Covers')
    ];
    var which = u < 1.5 ? 0 : u < 2.8 ? 1 : 2;
    var local = (u - (which === 0 ? 0.3 : which === 1 ? 1.5 : 2.8));
    var sweep = eIO(clamp(local / 1.1, 0, 1));
    ctx.save();
    var i;
    for (i = 0; i < 3; i++) {
      var y = 1000 + i * 165;
      fillRR(ctx, 72, y, 760, 150, 20, '#1C2333');
      if (i === which) {
        ctx.save();
        rr(ctx, 72, y, 760, 150, 20);
        ctx.clip();
        var gx = 72 + 80 + sweep * 600;
        var g = ctx.createRadialGradient(gx, y + 75, 10, gx, y + 75, 150);
        g.addColorStop(0, 'rgba(255,253,246,0.55)');
        g.addColorStop(1, 'rgba(255,253,246,0)');
        ctx.fillStyle = g;
        ctx.fillRect(72, y, 760, 150);
        ctx.restore();
        ctx.strokeStyle = '#FF5A2C';
        ctx.lineWidth = 6;
        rr(ctx, 72, y, 760, 150, 20);
        ctx.stroke();
      }
      ctx.fillStyle = '#FFFDF6';
      ctx.font = sc(40, 800);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(names[i], 110, y + 75);
    }
    ctx.restore();
  }

  function sweater(ctx, x, y, w, h, back) {
    ctx.fillStyle = back ? '#0047AB' : '#F4EFE4';
    rr(ctx, x + w * 0.22, y + h * 0.28, w * 0.56, h * 0.62, 18);
    ctx.fill();
    ctx.fillStyle = back ? '#FFE55C' : '#E7E0D2';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.38, y + h * 0.28);
    ctx.lineTo(x + w * 0.5, y + h * 0.48);
    ctx.lineTo(x + w * 0.62, y + h * 0.28);
    ctx.closePath();
    ctx.fill();
    if (back) {
      ctx.fillStyle = '#FFE55C';
      ctx.font = sc(48, 800);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(say('亮点', 'Mark'), x + w / 2, y + h * 0.62);
    }
  }
  function imageSwap(ctx, w, h, u) {
    var toBack = eOut(P(u, 1.15, 1.5));
    var toFront = eOut(P(u, 2.85, 3.2));
    var mix = toBack * (1 - toFront);
    if (u < 0.3) return;
    var x = 72;
    var y = 1000;
    ctx.save();
    rr(ctx, x, y, 600, 420, 24);
    ctx.clip();
    ctx.globalAlpha = 1 - mix;
    sweater(ctx, x, y, 600, 420, false);
    ctx.globalAlpha = mix;
    sweater(ctx, x, y, 600, 420, true);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    rr(ctx, x, y, 600, 420, 24);
    ctx.stroke();
    ctx.fillStyle = mix > 0.5 ? '#FF5A2C' : '#16161c';
    ctx.font = sc(40, 800);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(mix > 0.5 ? say('背面亮点', 'The back is the point') : say('正面简洁', 'A clean front'), x, y + 480);
    ctx.restore();
  }

  function textRoll(ctx, w, h, u) {
    var from = say('手动', 'Manual');
    var to = say('全自动', 'Automatic');
    var t0 = 1.2;
    ctx.save();
    fillRR(ctx, 72, 1180, 620, 110, 18, 'rgba(22,22,28,0.82)');
    ctx.beginPath();
    ctx.rect(72, 1180, 620, 110);
    ctx.clip();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = sc(72, 800);
    function paint(word, color, dir) {
      var x = 100;
      var i;
      for (i = 0; i < word.length; i++) {
        var local = eOut(P(u, t0 + i * 0.035, t0 + i * 0.035 + 0.36));
        var dy = dir < 0 ? -70 * local : 70 * (1 - local);
        var alpha = dir < 0 ? 1 - local : local;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.fillText(word.charAt(i), x, 1235 + dy);
        x += ctx.measureText(word.charAt(i)).width;
      }
    }
    paint(from, '#FFFDF6', -1);
    paint(to, '#FFE55C', 1);
    ctx.restore();
  }

  function rowPop(ctx, w, h, u) {
    var rows = [
      say('找灵感', 'Find ideas'),
      say('找配乐', 'Find music'),
      say('找音效', 'Find effects'),
      say('找字体', 'Find type')
    ];
    var colors = ['#FFE55C', '#0047AB', '#FF5A2C', '#1E2A4A'];
    var marks = [0.35, 1.3, 2.3, 3.3];
    var on = 0;
    var i;
    for (i = 0; i < 4; i++) if (u >= marks[i]) on = i;
    var pop = eOut(P(u, marks[on], marks[on] + 0.25));
    ctx.save();
    for (i = 0; i < 4; i++) {
      var hot = i === on ? pop : 0;
      var x = 72 + hot * 8;
      var y = 1020 + i * 84;
      ctx.fillStyle = hot > 0.4 ? '#FF5A2C' : '#16161c';
      ctx.font = sc(40, hot > 0.4 ? 800 : 600);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(rows[i], x, y + 28);
    }
    if (pop > 0) {
      ctx.globalAlpha = pop;
      var iy = 1000 + on * 84 - 20;
      fillRR(ctx, 600, iy, 220, 140, 16, colors[on]);
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 4;
      rr(ctx, 600, iy, 220, 140, 16);
      ctx.stroke();
      ctx.fillStyle = on === 1 || on === 3 ? '#FFFDF6' : '#16161c';
      ctx.font = sc(32, 800);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(on + 1), 710, iy + 70);
    }
    ctx.restore();
  }

  function promptBox(ctx, w, h, u) {
    if (u < 0.3) return;
    var focus = eOut(P(u, 0.7, 0.95));
    var text = say('帮我剪一条 30 秒的口播', 'Cut a 30 second talking head');
    var count = Math.floor(P(u, 1.0, 3.4) * (text.length + 1));
    var typed = text.slice(0, count);
    var label = say('你的需求', 'Your prompt');
    ctx.save();
    ctx.strokeStyle = focus > 0.5 ? '#0047AB' : '#16161c';
    ctx.lineWidth = 4;
    rr(ctx, 72, 1220, 760, 110, 18);
    ctx.stroke();
    ctx.fillStyle = '#0047AB';
    ctx.font = sc(lerp(30, 24, focus), 700);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 96, lerp(1275, 1210, focus));
    ctx.fillStyle = '#16161c';
    ctx.font = sc(36, 700);
    fit(ctx, typed || ' ', 36, 700, 700);
    ctx.fillText(typed, 96, 1284);
    ctx.restore();
  }

  function validate(ctx, w, h, u) {
    if (u < 0.25) return;
    var bad = say('帮我剪一下', 'Cut this');
    var good = say('帮我把口播剪成 30 秒，加字幕', 'Cut a 30s talking head, add captions');
    var phase = P(u, 0.4, 2.2);
    var fixed = eOut(P(u, 2.35, 2.6));
    var shown = fixed > 0.5 ? good : bad.slice(0, Math.max(1, Math.ceil(phase * bad.length)));
    var ok = fixed > 0.5;
    ctx.save();
    ctx.strokeStyle = ok ? '#1E9E5A' : '#E5383B';
    ctx.lineWidth = 5;
    rr(ctx, 72, 1220, 760, 120, 18);
    ctx.stroke();
    ctx.fillStyle = ok ? '#1E9E5A' : '#E5383B';
    ctx.font = sc(28, 700);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(ok ? say('可以，这样写', 'That works') : say('太笼统', 'Too vague'), 96, 1252);
    ctx.fillStyle = '#16161c';
    fit(ctx, shown, 32, 700, 620);
    ctx.fillText(shown, 96, 1300);
    if (ok) {
      ctx.beginPath();
      ctx.arc(780, 1280, 22, 0, Math.PI * 2);
      ctx.fillStyle = '#1E9E5A';
      ctx.fill();
      ctx.strokeStyle = '#FFFDF6';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(768, 1280);
      ctx.lineTo(776, 1290);
      ctx.lineTo(794, 1268);
      ctx.stroke();
    }
    ctx.restore();
  }

  function loadButton(ctx, w, h, u) {
    if (u < 0.35 || u > 4.4) return;
    var press = P(u, 0.5, 0.8);
    var spin = P(u, 0.8, 2.15);
    var done = eOut(P(u, 2.15, 2.45));
    var open = eOut(P(u, 2.45, 2.85));
    var fade = 1 - eOut(P(u, 4.0, 4.35));
    var wide = press < 1 ? lerp(360, 96, eIO(press)) : lerp(96, 280, open);
    var x = 72;
    var y = 1260;
    var color = done > 0.5 ? '#1E9E5A' : '#FF5A2C';
    ctx.save();
    ctx.globalAlpha = fade;
    fillRR(ctx, x, y, wide, 96, 48, color);
    ctx.fillStyle = '#FFFDF6';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (press < 0.95 && open < 0.2) {
      ctx.font = sc(40, 800);
      ctx.fillText(say('开始剪', 'Start'), x + wide / 2, y + 48);
    } else if (open < 0.55) {
      ctx.save();
      ctx.translate(x + wide / 2, y + 48);
      ctx.rotate(((u - 0.8) / 0.7) * Math.PI * 2);
      ctx.strokeStyle = '#FFFDF6';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 1.3);
      ctx.stroke();
      ctx.restore();
      if (done > 0.05) {
        ctx.strokeStyle = '#FFFDF6';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(x + wide / 2 - 16, y + 48);
        ctx.lineTo(x + wide / 2 - 4, y + 62);
        ctx.lineTo(x + wide / 2 + 18, y + 34);
        ctx.stroke();
      }
    } else {
      ctx.font = sc(40, 800);
      ctx.fillText(say('完成', 'Done'), x + wide / 2, y + 48);
    }
    void spin;
    ctx.restore();
  }

  function viewSwap(ctx, w, h, u, extras) {
    if (u < 0.4 || u > 4.2) return;
    var go = eIO(P(u, 0.55, 1.2));
    var back = eIO(P(u, 3.3, 3.95));
    var p = go * (1 - back);
    var src = stillOf(extras, 3.5);
    var x = lerp(72, 72, p);
    var y = lerp(1080, 1000, p);
    var bw = lerp(360, 560, p);
    var bh = lerp(200, 380, p);
    ctx.save();
    rr(ctx, x, y, bw, bh, lerp(16, 24, p));
    ctx.clip();
    cover(ctx, src, x, y, bw, bh, lerp(1.8, 1.25, p), 0.5, 0.2);
    ctx.restore();
    ctx.strokeStyle = '#FFFDF6';
    ctx.lineWidth = 6;
    rr(ctx, x, y, bw, bh, lerp(16, 24, p));
    ctx.stroke();
    ctx.save();
    ctx.globalAlpha = p;
    ctx.fillStyle = '#16161c';
    ctx.font = sc(40, 800);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(say('案例详情', 'Case detail'), 72, 1420);
    ctx.restore();
  }

  function lightbox(ctx, w, h, u, extras) {
    var open = eIO(P(u, 1.15, 1.6));
    var shut = eIO(P(u, 3.5, 3.95));
    var p = open * (1 - shut);
    var src = videoOf(extras);
    if (p < 0.98) {
      var i;
      for (i = 0; i < 4; i++) {
        var x = 72 + i * 212;
        ctx.save();
        ctx.globalAlpha = i === 2 ? 1 - p : 1;
        rr(ctx, x, 1320, 190, 150, 12);
        ctx.clip();
        cover(ctx, src, x, 1320, 190, 150, 1.6 + i * 0.15, 0.3 + i * 0.15, 0.35);
        ctx.restore();
      }
    }
    if (p > 0.02) {
      ctx.save();
      ctx.globalAlpha = 0.55 * p;
      ctx.fillStyle = '#0E121C';
      ctx.fillRect(0, 1040, w, h - 1040);
      ctx.restore();
      var bw = lerp(190, 756, p);
      var bh = lerp(150, 420, p);
      var bx = lerp(72 + 2 * 212, 72, p);
      var by = lerp(1320, 1020, p);
      ctx.save();
      ctx.globalAlpha = p;
      rr(ctx, bx, by, bw, bh, 16);
      ctx.clip();
      cover(ctx, src, bx, by, bw, bh, 1.9, 0.55, 0.38);
      ctx.restore();
      ctx.fillStyle = '#FFFDF6';
      ctx.font = sc(36, 700);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.globalAlpha = p;
      ctx.fillText('3 / 4', 540, 1460);
      ctx.globalAlpha = 1;
    }
  }

  function backpack(ctx, x, y) {
    ctx.fillStyle = '#0047AB';
    rr(ctx, x, y + 80, 280, 320, 36);
    ctx.fill();
    ctx.strokeStyle = '#FFE55C';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(x + 50, y + 100);
    ctx.quadraticCurveTo(x + 40, y, x + 110, y + 20);
    ctx.moveTo(x + 230, y + 100);
    ctx.quadraticCurveTo(x + 240, y, x + 170, y + 20);
    ctx.stroke();
    ctx.fillStyle = '#FFE55C';
    rr(ctx, x + 70, y + 250, 140, 28, 8);
    ctx.fill();
  }
  function hotspots(ctx, w, h, u) {
    if (u < 0.3) return;
    var pulse = (u % 1.57) / 1.57;
    var which = u < 2.2 ? 0 : 1;
    var pop = eOut(P(u, which === 0 ? 0.7 : 2.25, which === 0 ? 0.95 : 2.5));
    backpack(ctx, 360, 1000);
    var pts = [{ x: 470, y: 1280, zh: '防水拉链', en: 'Waterproof zip' }, { x: 560, y: 1420, zh: '隐藏口袋', en: 'Hidden pocket' }];
    var i;
    for (i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y, 8 + pulse * 14, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,253,246,' + (0.75 * (1 - pulse)) + ')';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#FF5A2C';
      ctx.fill();
    }
    if (pop > 0.02) {
      var tip = pts[which];
      ctx.save();
      ctx.globalAlpha = pop;
      fillRR(ctx, tip.x - 300, tip.y - 110, 280, 84, 16, '#FFFDF6');
      ctx.fillStyle = '#16161c';
      ctx.font = sc(32, 700);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(say(tip.zh, tip.en), tip.x - 160, tip.y - 68);
      ctx.restore();
    }
  }

  function countdown(ctx, w, h, u) {
    if (u < 0.2) return;
    var fade = 1 - eOut(P(u, 4.4, 4.7));
    var base = 2 * 3600 + 15 * 60 + 4;
    var step = Math.floor(u / 0.7);
    var flip = eOut(P(u % 0.7, 0, 0.32));
    var now = base + step;
    var prev = base + Math.max(0, step - 1);
    function parts(sec) {
      var h1 = Math.floor(sec / 3600);
      var m1 = Math.floor((sec % 3600) / 60);
      var s1 = sec % 60;
      return [h1, m1, s1];
    }
    var a = parts(prev);
    var b = parts(now);
    ctx.save();
    ctx.globalAlpha = fade;
    var cap = say('距活动结束', 'Offer ends in');
    ctx.font = sc(32, 700);
    var capW = Math.min(520, ctx.measureText(cap).width + 36);
    fillRR(ctx, 72, 1016, capW, 52, 14, 'rgba(255,253,246,0.94)');
    ctx.fillStyle = '#16161c';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(cap, 90, 1042);
    var labels = [say('时', 'h'), say('分', 'm'), say('秒', 's')];
    var i;
    for (i = 0; i < 3; i++) {
      var x = 72 + i * 230;
      var changed = a[i] !== b[i];
      var p = changed ? flip : 0;
      fillRR(ctx, x, 1120, 96, 128, 12, '#FF5A2C');
      fillRR(ctx, x + 108, 1120, 96, 128, 12, '#FF5A2C');
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, 1120, 210, 128);
      ctx.clip();
      ctx.fillStyle = '#FFFDF6';
      ctx.font = sc(72, 800);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var pa = ('0' + a[i]).slice(-2);
      var pb = ('0' + b[i]).slice(-2);
      ctx.fillText(pa, x + 102, 1184 - p * 90);
      ctx.fillText(pb, x + 102, 1184 + 90 - p * 90);
      ctx.restore();
      ctx.font = sc(22, 700);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fillRR(ctx, x + 62, 1262, 80, 32, 8, 'rgba(255,253,246,0.94)');
      ctx.fillStyle = '#16161c';
      ctx.fillText(labels[i], x + 102, 1278);
    }
    ctx.restore();
  }

  function wave(ctx, w, h, u) {
    var fade = 1 - eOut(P(u, 4.3, 4.6));
    if (fade <= 0.02) return;
    function wavePath(amp, length, speed, y) {
      ctx.beginPath();
      var x;
      for (x = 0; x <= w; x += 12) {
        var yy = y + Math.sin((x / length + u * speed) * Math.PI * 2) * amp;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
    }
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = '#0047AB';
    wavePath(24, 520, 0.35, 980);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,229,92,0.85)';
    wavePath(12, 260, 0.55, 1000);
    ctx.fill();
    ctx.fillStyle = '#FFFDF6';
    ctx.font = sc(40, 800);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('下半屏是资料', 'Notes sit below'), 96, 1180);
    ctx.restore();
  }

  function likeBurst(ctx, w, h, u) {
    var t = u - 1.45;
    if (t < -0.2 || u > 4.2) return;
    var fade = 1 - eOut(P(u, 3.8, 4.15));
    var scale = 1;
    if (t < 0) scale = lerp(1, 0.78, clamp((t + 0.1) / 0.1, 0, 1));
    else scale = 1 + 0.45 * Math.exp(-7 * t) * Math.cos(15 * t);
    var countP = eOut(clamp(t / 0.32, 0, 1));
    ctx.save();
    ctx.globalAlpha = fade;
    if (t > 0 && t < 0.45) {
      ctx.beginPath();
      ctx.arc(136, 1300, lerp(20, 70, t / 0.45), 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(229,56,59,' + (1 - t / 0.45) + ')';
      ctx.lineWidth = 4;
      ctx.stroke();
      var i;
      for (i = 0; i < 6; i++) {
        var a = i / 6 * Math.PI * 2;
        var dist = lerp(24, 64, clamp(t / 0.35, 0, 1));
        ctx.beginPath();
        ctx.arc(136 + Math.cos(a) * dist, 1300 + Math.sin(a) * dist, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#E5383B';
        ctx.globalAlpha = fade * (1 - clamp(t / 0.4, 0, 1));
        ctx.fill();
      }
      ctx.globalAlpha = fade;
    }
    ctx.save();
    ctx.translate(136, 1300);
    ctx.scale(scale, scale);
    ctx.fillStyle = t > 0.05 ? '#E5383B' : 'rgba(0,0,0,0)';
    ctx.strokeStyle = '#E5383B';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 28);
    ctx.bezierCurveTo(-48, -10, -20, -48, 0, -18);
    ctx.bezierCurveTo(20, -48, 48, -10, 0, 28);
    ctx.closePath();
    if (t > 0.05) ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.rect(200, 1240, 160, 80);
    ctx.clip();
    ctx.fillStyle = '#16161c';
    ctx.font = sc(56, 800);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('128', 210, 1288 - countP * 48);
    ctx.fillText('129', 210, 1288 + 48 - countP * 48);
    ctx.restore();
    ctx.restore();
  }

  function scrollCue(ctx, w, h, u) {
    if (u < 0.8 || u > 4.3) return;
    var beat = (u % 1.57) / 1.57;
    var fade = eOut(P(u, 0.8, 1.1)) * (1 - eOut(P(u, 4.0, 4.3)));
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = '#16161c';
    ctx.font = sc(36, 700);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('看评论区', 'See the comments'), 540, 1360);
    ctx.strokeStyle = '#FF5A2C';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(500, 1410);
    ctx.lineTo(540, 1450 + beat * 16);
    ctx.lineTo(580, 1410);
    ctx.stroke();
    ctx.globalAlpha = fade * (1 - beat);
    ctx.beginPath();
    ctx.arc(540, 1430 + beat * 24, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#FF5A2C';
    ctx.fill();
    ctx.restore();
  }

  function ambient(ctx, w, h, u) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 1480, w, 440);
    ctx.clip();
    ctx.fillStyle = '#1E2A4A';
    ctx.fillRect(0, 1480, w, 440);
    var i;
    for (i = 0; i < 4; i++) {
      var x = ((u * (36 + i * 18) + i * 260) % (w + 200)) - 100;
      ctx.fillStyle = i % 2 ? 'rgba(255,229,92,0.35)' : 'rgba(255,253,246,0.28)';
      ctx.beginPath();
      ctx.ellipse(x, 1620 + i * 28, 90, 28, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#0047AB';
    ctx.beginPath();
    var x2;
    ctx.moveTo(0, 1760);
    for (x2 = 0; x2 <= w; x2 += 16) {
      ctx.lineTo(x2, 1760 + Math.sin((x2 / 180 + u * 0.8) * Math.PI * 2) * 16);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();
    ctx.restore();
  }

  window.CutcipeLp2 = {
    points: [timeline, stacking, scrollspy, spotlight, rowPop, promptBox, validate],
    caption: [karaoke],
    transition: [colorShift, viewSwap],
    titlebar: [hideBar],
    sticker: [backTop, loadButton, hotspots, scrollCue],
    layout: [zoomFrame, tiltCard, imageSwap, lightbox, wave, ambient],
    keyword: [textRoll],
    cta: [countdown, likeBurst]
  };
})();
