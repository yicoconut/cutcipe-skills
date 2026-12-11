/* Adapted from motion-prompt pack "lp". MIT License (c) 2026 Shohei Ohtaki.
   https://github.com/showheyohtaki/motion-prompt
   Web UI is redrawn as talking-head overlays. Chinese type is Noto Sans SC.
   Latin type is Bricolage Grotesque. Chinese type is Noto Sans SC. */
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
  function blit(ctx, src, w, h) {
    if (!src) return;
    ctx.drawImage(src, 0, 0, w, h);
  }
  function frame(ctx, src, w, h, opts) {
    if (!src) return;
    opts = opts || {};
    var zoom = opts.zoom == null ? 1 : opts.zoom;
    var x = opts.x || 0;
    var y = opts.y || 0;
    var fx = opts.fx == null ? w / 2 : opts.fx;
    var fy = opts.fy == null ? h / 2 : opts.fy;
    if (zoom >= 1) {
      var hx = w / (2 * zoom);
      var hy = h / (2 * zoom);
      fx = clamp(fx, hx, w - hx);
      fy = clamp(fy, hy, h - hy);
    }
    ctx.save();
    if (opts.alpha != null) ctx.globalAlpha *= opts.alpha;
    ctx.translate(fx + x, fy + y);
    ctx.scale(zoom, zoom);
    ctx.translate(-fx, -fy);
    blit(ctx, src, w, h);
    ctx.restore();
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
    while (s > 22 && ctx.measureText(text).width > maxW) {
      s -= 2;
      ctx.font = sc(s, weight);
    }
    return s;
  }
  function cover(ctx, src, dx, dy, dw, dh, zoom) {
    if (!src) return;
    var vw = src.videoWidth || src.width || 1080;
    var vh = src.videoHeight || src.height || 1920;
    var z = zoom || 1;
    var scale = Math.max(dw / vw, dh / vh) * z;
    var sw = dw / scale;
    var sh = dh / scale;
    ctx.drawImage(src, (vw - sw) / 2, (vh - sh) / 2, sw, sh, dx, dy, dw, dh);
  }
  function finger(ctx, x, y, s) {
    s = s || 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = '#FFE55C';
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    rr(ctx, -18, -8, 36, 48, 16);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(8, -40);
    ctx.lineCap = 'round';
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#FFE55C';
    ctx.stroke();
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }
  function springBack(x) {
    x = Math.max(0, x);
    return Math.pow(2, -10 * x) * Math.sin((x - 0.075) * (Math.PI * 2) / 0.3) + 1;
  }

  function parallax(ctx, w, h, u) {
    var fade = 1 - eOut(P(u, 3.7, 4.05));
    if (fade <= 0.01 || u < 0.15) return;
    var rise = lerp(120, 0, eOut(P(u, 0.22, 1.02)));
    var x = 100;
    var y = 980;
    ctx.save();
    ctx.globalAlpha = fade;
    rr(ctx, x, y, 760, 280, 28);
    ctx.clip();
    ctx.fillStyle = '#0047AB';
    ctx.fillRect(x, y - 20 + rise * 0.15, 760, 320);
    ctx.fillStyle = '#FFE55C';
    ctx.fillRect(x, y + 190 + rise * 0.15, 760, 110);
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.arc(x + 128, y + 86 + rise * 0.4, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#16161c';
    ctx.beginPath();
    ctx.moveTo(x + 430, y + 230 + rise * 0.7);
    ctx.lineTo(x + 530, y + 78 + rise * 0.7);
    ctx.lineTo(x + 640, y + 230 + rise * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7EB0FF';
    ctx.beginPath();
    ctx.moveTo(x + 560, y + 236 + rise * 0.7);
    ctx.lineTo(x + 680, y + 110 + rise * 0.7);
    ctx.lineTo(x + 800, y + 236 + rise * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFFDF6';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    var title = say('AI 剪辑，一个人就是一支团队', 'One person. A whole team.');
    fit(ctx, title, 56, 900, 700);
    ctx.fillText(title, x + 36, y + 92 + rise);
    ctx.font = sc(32, 600);
    ctx.fillText(say('3 个我每天都在用的工作流', 'Three workflows I use daily'), x + 36, y + 148 + rise);
    ctx.restore();
  }

  function fadeUp(ctx, w, h, u) {
    var lines = [
      say('先定风格', 'Set the look'),
      say('再切节奏', 'Cut the pace'),
      say('最后加包装', 'Wrap the edit')
    ];
    var fade = 1 - eOut(P(u, 4.15, 4.45));
    if (fade <= 0.01) return;
    var i;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.textBaseline = 'middle';
    for (i = 0; i < 3; i++) {
      var p = eOut(P(u, 0.35 + i * 0.85, 1.05 + i * 0.85));
      if (p <= 0) continue;
      var x = 72;
      var y = 1000 + i * 144 + (1 - p) * 40;
      ctx.globalAlpha = fade * p;
      fillRR(ctx, x, y, 760, 120, 24, '#FFFDF6');
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 4;
      rr(ctx, x, y, 760, 120, 24);
      ctx.stroke();
      fillRR(ctx, x + 22, y + 28, 64, 64, 18, '#0047AB');
      ctx.fillStyle = '#FFE55C';
      ctx.font = sc(36, 800);
      ctx.textAlign = 'center';
      ctx.fillText(String(i + 1), x + 54, y + 60);
      ctx.fillStyle = '#16161c';
      ctx.textAlign = 'left';
      fit(ctx, lines[i], 44, 800, 620);
      ctx.fillText(lines[i], x + 112, y + 60);
    }
    ctx.restore();
  }

  function sticky(ctx, w, h, u) {
    var enter = eOut(P(u, 0.18, 0.48));
    var exit = eOut(P(u, 4.45, 4.75));
    var alpha = enter * (1 - exit);
    if (alpha <= 0.02) return;
    var topics = [
      say('口播剪辑 · 第 2 步：去口癖', 'Talking head · Step 2: cut filler'),
      say('口播剪辑 · 第 3 步：放大词', 'Talking head · Step 3: pop a word'),
      say('口播剪辑 · 收在关注', 'Talking head · Close on a follow')
    ];
    var which = u < 2.15 ? 0 : (u < 3.45 ? 1 : 2);
    var y = 296 + (1 - enter) * -80 + exit * -40;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = 'rgba(22,22,28,' + (0.28 * enter) + ')';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 8;
    fillRR(ctx, 72, y, 828, 64, 18, 'rgba(255,253,246,0.92)');
    ctx.shadowColor = 'transparent';
    fillRR(ctx, 88, y + 12, 40, 40, 10, '#0047AB');
    ctx.fillStyle = '#FFE55C';
    ctx.font = sc(22, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('剪', 'C'), 108, y + 32);
    ctx.fillStyle = '#16161c';
    ctx.textAlign = 'left';
    fit(ctx, topics[which], 34, 700, 680);
    ctx.fillText(topics[which], 146, y + 32);
    ctx.restore();
  }

  function pinning(ctx, w, h, u) {
    var marks = [0.4, 1.7, 3.05];
    var shown = 1;
    var prev = 1;
    var roll = 0;
    if (u < marks[0]) {
      prev = 0;
      shown = 1;
      roll = eOut(P(u, 0.08, 0.4));
    } else if (u < marks[1]) {
      shown = 1;
    } else if (u < marks[1] + 0.35) {
      prev = 1;
      shown = 2;
      roll = eOut(P(u, marks[1], marks[1] + 0.35));
    } else if (u < marks[2]) {
      shown = 2;
    } else if (u < marks[2] + 0.35) {
      prev = 2;
      shown = 3;
      roll = eOut(P(u, marks[2], marks[2] + 0.35));
    } else {
      shown = 3;
    }
    var labels = [
      say('录素材', 'Record'),
      say('粗剪', 'Rough cut'),
      say('加字幕', 'Add captions')
    ];
    var current = roll > 0 ? (roll > 0.55 ? shown : (prev > 0 ? prev : shown)) : shown;
    var filled = clamp((shown - 1 + (roll > 0 ? roll : 1)) / 3, 0, 1);
    var bx = 72;
    var by = 1100;
    ctx.save();
    ctx.fillStyle = 'rgba(22,22,28,0.18)';
    ctx.fillRect(bx, by, 6, 200);
    ctx.fillStyle = '#FF5A2C';
    ctx.fillRect(bx, by + 200 * (1 - filled), 6, 200 * filled);
    fillRR(ctx, bx + 16, by, 184, 200, 28, '#FFFDF6');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    rr(ctx, bx + 16, by, 184, 200, 28);
    ctx.stroke();
    ctx.save();
    rr(ctx, bx + 16, by, 184, 200, 28);
    ctx.clip();
    ctx.fillStyle = '#0047AB';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = sc(108, 900);
    if (roll <= 0) {
      ctx.fillText(String(shown), bx + 108, by + 100);
    } else {
      if (prev > 0) ctx.fillText(String(prev), bx + 108, by + 100 - roll * 52);
      ctx.fillText(String(shown), bx + 108, by + 100 + 52 - roll * 52);
    }
    ctx.restore();
    ctx.save();
    ctx.translate(300, by + 40);
    ctx.strokeStyle = '#FF5A2C';
    ctx.fillStyle = '#FF5A2C';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    if (current === 1) {
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
    } else if (current === 2) {
      ctx.beginPath();
      ctx.moveTo(-14, -10);
      ctx.lineTo(14, 10);
      ctx.moveTo(14, -10);
      ctx.lineTo(-14, 10);
      ctx.stroke();
    } else {
      ctx.strokeRect(-14, -10, 28, 20);
    }
    ctx.restore();
    ctx.fillStyle = '#16161c';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    var label = say('第 ' + current + ' 步：', 'Step ' + current + ': ') + labels[current - 1];
    fit(ctx, label, 40, 800, 500);
    var lw = ctx.measureText(label).width;
    fillRR(ctx, 320, by + 78, lw + 36, 64, 16, '#FFFDF6');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 3;
    rr(ctx, 320, by + 78, lw + 36, 64, 16);
    ctx.stroke();
    ctx.fillStyle = '#16161c';
    ctx.fillText(label, 338, by + 110);
    ctx.restore();
  }

  function carousel(ctx, w, h, u) {
    var fade = 1 - eOut(P(u, 4.35, 4.65));
    if (u < 0.25 || fade <= 0.01) return;
    var names = [
      [say('粗剪台', 'Rough cut'), say('先把气口剪掉', 'Trim the pauses')],
      [say('字幕器', 'Captions'), say('关键词自动放大', 'Pop the keyword')],
      [say('封面台', 'Covers'), say('一张图说完', 'One frame, the point')],
      [say('数字人', 'Avatar'), say('同一个人出镜', 'Same person on camera')]
    ];
    var travel = lerp(0, 708, P(u, 0.35, 4.25));
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.beginPath();
    ctx.rect(72, 1050, 828, 300);
    ctx.clip();
    var i;
    for (i = 0; i < 4; i++) {
      var x = 72 - travel + i * 392;
      fillRR(ctx, x, 1050, 360, 300, 24, i % 2 ? '#0047AB' : '#FFE55C');
      ctx.fillStyle = i % 2 ? '#FFE55C' : '#0047AB';
      ctx.font = sc(28, 800);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(String(i + 1).padStart(2, '0'), x + 28, 1110);
      ctx.fillStyle = i % 2 ? '#FFFDF6' : '#16161c';
      fit(ctx, names[i][0], 40, 800, 300);
      ctx.fillText(names[i][0], x + 28, 1188);
      fit(ctx, names[i][1], 32, 500, 300);
      ctx.fillText(names[i][1], x + 28, 1248);
    }
    ctx.restore();
  }

  function scrollSnap(ctx, w, h, u, extras) {
    var A = stillOf(extras, 1);
    var B = stillOf(extras, 3.5);
    var lift = eOut(P(u, 2.05, 2.4));
    var push = eOut(P(u, 2.4, 3.15));
    var yOff = -34 * lift - h * push;
    frame(ctx, A, w, h, { y: yOff });
    frame(ctx, B, w, h, { y: yOff + h, zoom: 1.06, fy: 640 });
  }

  function progress(ctx, w, h, u) {
    var fade = 1 - eOut(P(u, 4.4, 4.7));
    if (fade <= 0.01 || u < 0.12) return;
    var acc = 0;
    var t = u - 0.3;
    var i;
    for (i = 0; i < 4; i++) {
      var move = clamp(t, 0, 0.45) / 0.45;
      acc += 0.25 * eOut(move);
      t -= 0.85;
    }
    acc = clamp(acc, 0, 1);
    ctx.save();
    ctx.globalAlpha = fade;
    fillRR(ctx, 72, 296, 828, 8, 4, 'rgba(22,22,28,0.28)');
    fillRR(ctx, 72, 296, 828 * acc, 8, 4, '#FF5A2C');
    for (i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(72 + 828 * (i / 4), 300, 7, 0, Math.PI * 2);
      ctx.fillStyle = acc + 0.01 >= i / 4 ? '#FFE55C' : '#FFFDF6';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#16161c';
      ctx.stroke();
    }
    ctx.restore();
  }

  function highlighter(ctx, w, h, u) {
    var rows = [
      {
        t0: 0.85,
        text: say('这个方法能让剪辑效率提升 3 倍', 'This method makes the edit 3x faster'),
        key: say('提升 3 倍', '3x faster')
      },
      {
        t0: 2.55,
        text: say('下一句先把废话剪干净', 'Next, cut the filler out'),
        key: say('废话', 'filler')
      }
    ];
    var fade = 1 - eOut(P(u, 4.2, 4.5));
    if (fade <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    var i;
    for (i = 0; i < rows.length; i++) {
      var row = rows[i];
      var y = 1220 + i * 110;
      var grow = eOut(P(u, row.t0, row.t0 + 0.8));
      fit(ctx, row.text, 56, 800, 800);
      var pre = row.text.split(row.key)[0];
      var x0 = 96 + ctx.measureText(pre).width;
      var kw = ctx.measureText(row.key).width;
      if (grow > 0) {
        ctx.fillStyle = '#FFD84D';
        ctx.fillRect(x0, y - 8, kw * grow, 22);
      }
      ctx.fillStyle = '#16161c';
      ctx.fillText(row.text, 96, y);
    }
    ctx.restore();
  }

  function hoverLift(ctx, w, h, u) {
    var names = [
      [say('A 单人快剪', 'A Solo cut'), say('一个人干完', 'One person')],
      [say('B 团队协作', 'B Team'), say('我最推荐', 'My pick')],
      [say('C 全自动', 'C Auto'), say('交给模板', 'Hand it to a template')]
    ];
    var on = u < 1.55 ? 0 : (u < 3.05 ? 1 : 2);
    var liftIn = eOut(P(u, on === 0 ? 0.25 : (on === 1 ? 1.55 : 3.05), on === 0 ? 0.55 : (on === 1 ? 1.85 : 3.35)));
    ctx.save();
    var i;
    for (i = 0; i < 3; i++) {
      var hot = i === on;
      var y = 1080 - (hot ? 14 * liftIn : 0);
      ctx.save();
      ctx.globalAlpha = hot ? 1 : 0.6;
      ctx.shadowColor = 'rgba(22,22,28,0.35)';
      ctx.shadowBlur = hot ? lerp(6, 22, liftIn) : 6;
      ctx.shadowOffsetY = hot ? 14 : 6;
      fillRR(ctx, 72 + i * 260, y, 236, 300, 24, hot ? '#FFE55C' : '#FFFDF6');
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 4;
      rr(ctx, 72 + i * 260, y, 236, 300, 24);
      ctx.stroke();
      ctx.fillStyle = '#0047AB';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      fit(ctx, names[i][0], 36, 800, 190);
      ctx.fillText(names[i][0], 92 + i * 260, y + 120);
      ctx.fillStyle = '#16161c';
      fit(ctx, names[i][1], 28, 600, 190);
      ctx.fillText(names[i][1], 92 + i * 260, y + 176);
      ctx.restore();
    }
    ctx.restore();
  }

  function imageZoom(ctx, w, h, u, extras) {
    var enter = eOut(P(u, 0.2, 0.5));
    var leave = 1 - eOut(P(u, 4.05, 4.4));
    var alpha = enter * leave;
    if (alpha <= 0.02) return;
    var zoom = lerp(1, 1.15, eOut(P(u, 0.45, 0.95)));
    var src = videoOf(extras);
    ctx.save();
    ctx.globalAlpha = alpha;
    rr(ctx, 72, 1040, 560, 420, 20);
    ctx.clip();
    cover(ctx, src, 72, 1040, 560, 420, zoom);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#FFFDF6';
    ctx.lineWidth = 8;
    rr(ctx, 72, 1040, 560, 420, 20);
    ctx.stroke();
    var chip = say('素材', 'Source');
    ctx.font = sc(28, 700);
    var chipW = ctx.measureText(chip).width + 36;
    fillRR(ctx, 96, 1064, chipW, 48, 12, '#0047AB');
    ctx.fillStyle = '#FFE55C';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(chip, 96 + chipW / 2, 1088);
    ctx.restore();
  }

  function pointerAt(t) {
    var pts = [
      { t: 0.35, x: 180, y: 1160 },
      { t: 1.15, x: 460, y: 1260 },
      { t: 2.15, x: 760, y: 1360 },
      { t: 3.2, x: 300, y: 1200 }
    ];
    if (t <= pts[0].t) return { x: pts[0].x, y: pts[0].y };
    var i;
    for (i = 0; i < pts.length - 1; i++) {
      if (t <= pts[i + 1].t) {
        var p = eIO((t - pts[i].t) / (pts[i + 1].t - pts[i].t));
        return { x: lerp(pts[i].x, pts[i + 1].x, p), y: lerp(pts[i].y, pts[i + 1].y, p) };
      }
    }
    return { x: pts[3].x, y: pts[3].y };
  }
  function cursorFollow(ctx, w, h, u) {
    var fade = 1 - eOut(P(u, 4.15, 4.45));
    if (u < 0.3 || fade <= 0.01) return;
    var rx = 180;
    var ry = 1160;
    var n = Math.round(u * 30);
    var i;
    var f = pointerAt(0);
    for (i = 0; i <= n; i++) {
      f = pointerAt(i / 30);
      rx += (f.x - rx) * 0.12;
      ry += (f.y - ry) * 0.12;
    }
    f = pointerAt(u);
    ctx.save();
    ctx.globalAlpha = fade * 0.88;
    ctx.fillStyle = '#FF5A2C';
    ctx.beginPath();
    ctx.arc(rx, ry, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = fade;
    finger(ctx, f.x, f.y, 1);
    ctx.restore();
  }

  function fingerPath(t) {
    if (t < 0.3) return { x: -30, y: 1328 };
    if (t < 1.15) return { x: lerp(-30, 190, eIO((t - 0.3) / 0.85)), y: 1328 };
    if (t < 1.65) {
      var p = (t - 1.15) / 0.5;
      return { x: lerp(190, 320, p), y: 1328 - Math.sin(p * Math.PI) * 80 };
    }
    if (t < 2.45) return { x: lerp(320, 720, eIO((t - 1.65) / 0.8)), y: 1328 };
    return { x: 720, y: 1328 };
  }
  function magnetOffset(u) {
    var ox = 0;
    var oy = 0;
    var leave = null;
    var lx = 0;
    var ly = 0;
    var n = Math.round(Math.min(u, 5) * 30);
    var i;
    var f = fingerPath(0);
    for (i = 0; i <= n; i++) {
      var t = i / 30;
      f = fingerPath(t);
      var dx = f.x - 252;
      var dy = f.y - 1328;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        leave = null;
        ox += (dx * 0.35 - ox) * 0.18;
        oy += (dy * 0.35 - oy) * 0.18;
        lx = ox;
        ly = oy;
      } else if (leave == null && (Math.abs(ox) > 0.4 || Math.abs(oy) > 0.4)) {
        leave = t;
        lx = ox;
        ly = oy;
      }
      if (leave != null) {
        var s = springBack((t - leave) / 1.1);
        ox = lx * (1 - s);
        oy = ly * (1 - s);
      }
    }
    return { ox: ox, oy: oy, finger: fingerPath(u) };
  }
  function magnetic(ctx, w, h, u) {
    if (u < 0.2) return;
    var m = magnetOffset(u);
    var fade = 1 - eOut(P(u, 4.2, 4.5));
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.shadowColor = 'rgba(22,22,28,0.3)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    fillRR(ctx, 72 + m.ox, 1280 + m.oy, 360, 96, 28, '#FF5A2C');
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#FFFDF6';
    ctx.font = sc(40, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('点一下关注', 'Tap follow'), 252 + m.ox, 1328 + m.oy);
    finger(ctx, m.finger.x, m.finger.y - 78, 1);
    ctx.restore();
  }

  function ripple(ctx, w, h, u) {
    var fade = 1 - eOut(P(u, 4.25, 4.55));
    if (u < 0.4 || fade <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = fade;
    fillRR(ctx, 72, 1280, 360, 96, 28, '#FF5A2C');
    ctx.save();
    rr(ctx, 72, 1280, 360, 96, 28);
    ctx.clip();
    var taps = [1.05, 2.85];
    var i;
    for (i = 0; i < taps.length; i++) {
      var age = u - taps[i];
      if (age < 0 || age > 0.6) continue;
      var p = age / 0.6;
      var rad = eOut(p) * 210;
      var a = p < 0.3 ? 0.4 : 0.4 * (1 - (p - 0.3) / 0.5);
      ctx.beginPath();
      ctx.arc(200, 1328, rad, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,253,246,' + a + ')';
      ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = '#FFFDF6';
    ctx.font = sc(44, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('关注', 'Follow'), 252, 1328);
    var tapT = u < 2 ? 1.05 : 2.85;
    var press = 1 - clamp(Math.abs(u - tapT) / 0.18, 0, 1);
    finger(ctx, 168, 1240 + press * 18, 1.05);
    ctx.restore();
  }

  function underline(ctx, w, h, u) {
    var jobs = [
      { t0: 0.7, t1: 2.3, text: say('先别急着加特效', 'Do not rush the effects'), key: say('特效', 'effects'), y: 1240 },
      { t0: 2.45, t1: 4.05, text: say('先把节奏剪对', 'Cut the pace right'), key: say('节奏', 'pace'), y: 1360 }
    ];
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    var i;
    for (i = 0; i < jobs.length; i++) {
      var job = jobs[i];
      if (u < job.t0 - 0.05) continue;
      var grow = eOut(P(u, job.t0, job.t0 + 0.3));
      var retract = eOut(P(u, job.t1, job.t1 + 0.3));
      var alpha = 1 - eOut(P(u, job.t1 + 0.25, job.t1 + 0.55));
      if (alpha <= 0.02) continue;
      ctx.globalAlpha = alpha;
      fit(ctx, job.text, 52, 800, 800);
      var pre = job.text.split(job.key)[0];
      var x0 = 96 + ctx.measureText(pre).width;
      var kw = ctx.measureText(job.key).width;
      var left = x0 + kw * retract;
      var width = kw * grow * (1 - retract);
      ctx.fillStyle = '#FF5A2C';
      if (width > 1) ctx.fillRect(left, job.y + 12, width, 6);
      ctx.fillStyle = '#16161c';
      ctx.fillText(job.text, 96, job.y);
    }
    ctx.restore();
  }

  function beforeAfter(ctx, w, h, u, extras) {
    var enter = eOut(P(u, 0.25, 0.55));
    var leave = 1 - eOut(P(u, 4.05, 4.4));
    var alpha = enter * leave;
    if (alpha <= 0.02) return;
    var src = videoOf(extras);
    var x = 72;
    var y = 1000;
    var bw = 828;
    var bh = 460;
    var split = 0.5;
    var a = P(u, 0.55, 1.3);
    var b = P(u, 1.3, 2.4);
    var c = P(u, 2.4, 3.3);
    if (u < 1.3) split = lerp(0.5, 0.2, eIO(a));
    else if (u < 2.4) split = lerp(0.2, 0.82, eIO(b));
    else split = lerp(0.82, 0.5, eIO(c));
    var cut = x + bw * split;
    ctx.save();
    ctx.globalAlpha = alpha;
    rr(ctx, x, y, bw, bh, 24);
    ctx.clip();
    ctx.save();
    ctx.filter = 'grayscale(1)';
    cover(ctx, src, x, y, bw, bh, 1.05);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.rect(cut, y, x + bw - cut, bh);
    ctx.clip();
    cover(ctx, src, x, y, bw, bh, 1.05);
    ctx.restore();
    ctx.fillStyle = '#FFFDF6';
    ctx.fillRect(cut - 2, y, 4, bh);
    ctx.beginPath();
    ctx.arc(cut, y + bh / 2, 32, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDF6';
    ctx.fill();
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cut - 14, y + bh / 2);
    ctx.lineTo(cut - 4, y + bh / 2 - 8);
    ctx.lineTo(cut - 4, y + bh / 2 + 8);
    ctx.closePath();
    ctx.moveTo(cut + 14, y + bh / 2);
    ctx.lineTo(cut + 4, y + bh / 2 - 8);
    ctx.lineTo(cut + 4, y + bh / 2 + 8);
    ctx.closePath();
    ctx.fillStyle = '#16161c';
    ctx.fill();
    function tag(text, right) {
      ctx.font = sc(32, 800);
      var tw = ctx.measureText(text).width;
      var tx = right ? x + bw - 28 - tw : x + 28;
      fillRR(ctx, tx - 14, y + 18, tw + 28, 48, 12, 'rgba(22,22,28,0.72)');
      ctx.fillStyle = '#FFFDF6';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, tx, y + 42);
    }
    tag(say('原片', 'Before'), false);
    tag(say('调后', 'After'), true);
    ctx.restore();
  }

  function popup(ctx, w, h, u) {
    var enter = eOut(P(u, 1.35, 1.75));
    var leave = eOut(P(u, 3.7, 4.0));
    var alpha = enter * (1 - leave);
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = alpha * 0.5;
    ctx.fillStyle = '#16161c';
    ctx.fillRect(0, 1040, w, h - 1040);
    ctx.restore();
    var scale = lerp(0.9, 1, enter);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(540, 1190);
    ctx.scale(scale, scale);
    ctx.translate(-540, -1190);
    ctx.shadowColor = 'rgba(22,22,28,0.28)';
    ctx.shadowBlur = 18;
    fillRR(ctx, 180, 1060, 720, 260, 28, '#FFFDF6');
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    rr(ctx, 180, 1060, 720, 260, 28);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#16161c';
    fit(ctx, say('限时福利', 'A short offer'), 40, 800, 640);
    ctx.fillText(say('限时福利', 'A short offer'), 214, 1140);
    ctx.fillStyle = '#FF5A2C';
    fit(ctx, say('评论区回复「模板」', 'Reply template in the comments'), 36, 700, 640);
    ctx.fillText(say('评论区回复「模板」', 'Reply template in the comments'), 214, 1200);
    fillRR(ctx, 214, 1236, 220, 56, 16, '#0047AB');
    ctx.fillStyle = '#FFE55C';
    ctx.font = sc(32, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('去领取', 'Get it'), 324, 1264);
    ctx.restore();
  }

  function preloader(ctx, w, h, u, extras) {
    if (u > 2.45) return;
    var count = eOut(P(u, 0.05, 1.75));
    var leave = eOut(P(u, 1.75, 2.3));
    var zoom = lerp(0.5, 1, leave);
    var src = videoOf(extras);
    ctx.save();
    ctx.fillStyle = '#16161c';
    ctx.fillRect(0, 0, w, h);
    frame(ctx, src, w, h, { zoom: zoom, fy: 560, y: lerp(0, -14, leave) });
    ctx.globalAlpha = 1 - leave;
    ctx.fillStyle = '#FFE55C';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = sc(96, 900);
    ctx.fillText(Math.round(count * 100) + '%', 540, 1408);
    ctx.fillStyle = 'rgba(255,253,246,0.25)';
    fillRR(ctx, 240, 1460, 600, 8, 4, 'rgba(255,253,246,0.25)');
    fillRR(ctx, 240, 1460, 600 * count, 8, 4, '#FFE55C');
    ctx.fillStyle = '#FFFDF6';
    ctx.font = sc(32, 700);
    ctx.fillText(say('正在生成你的第一支剪辑', 'Building your first cut'), 540, 1296);
    ctx.restore();
  }

  function lazy(ctx, w, h, u, extras) {
    var src = videoOf(extras);
    var fade = 1 - eOut(P(u, 4.2, 4.5));
    if (fade <= 0.01) return;
    var i;
    ctx.save();
    ctx.globalAlpha = fade;
    for (i = 0; i < 3; i++) {
      var x = 72 + i * 260;
      var y = 1080;
      var start = 0.35 + i * 0.7;
      fillRR(ctx, x, y, 236, 300, 22, '#D9D4C8');
      var spin = P(u, start, start + 0.45);
      var reveal = eOut(P(u, start + 0.45, start + 0.8));
      if (spin > 0 && reveal < 1) {
        ctx.save();
        ctx.translate(x + 118, y + 140);
        ctx.rotate(((u - start) / 0.8) * Math.PI * 2);
        ctx.strokeStyle = '#0047AB';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 1.4);
        ctx.stroke();
        ctx.restore();
      }
      if (reveal > 0) {
        ctx.save();
        ctx.globalAlpha = fade * reveal;
        rr(ctx, x, y, 236, 300, 22);
        ctx.clip();
        cover(ctx, src, x, y, 236, 300, 1.4 + i * 0.15);
        ctx.restore();
        ctx.fillStyle = '#FFFDF6';
        ctx.font = sc(28, 800);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(say('图 ' + (i + 1), 'Shot ' + (i + 1)), x + 20, y + 260);
      }
    }
    ctx.restore();
  }

  function infinite(ctx, w, h, u) {
    var items = [
      say('案例 01 口播粗剪', 'Case 01 Rough cut'),
      say('案例 02 字幕包装', 'Case 02 Captions'),
      say('案例 03 封面标题', 'Case 03 Cover line'),
      say('案例 04 数字人', 'Case 04 Avatar'),
      say('案例 05 节奏条', 'Case 05 Pace bar'),
      say('案例 06 关注结尾', 'Case 06 Follow end')
    ];
    var fade = 1 - eOut(P(u, 4.3, 4.6));
    if (fade <= 0.01) return;
    var extra = eOut(P(u, 2.55, 2.9));
    var shift = 300 * extra;
    var shown = extra > 0 ? 6 : 3;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.beginPath();
    ctx.rect(72, 1000, 760, 440);
    ctx.clip();
    var i;
    for (i = 0; i < shown; i++) {
      var rise = i >= 3 ? (1 - extra) * 10 : 0;
      var y = 1000 + i * 100 - shift + rise;
      var a = i >= 3 ? extra : 1;
      ctx.globalAlpha = fade * a;
      fillRR(ctx, 72, y, 760, 84, 18, '#FFFDF6');
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 3;
      rr(ctx, 72, y, 760, 84, 18);
      ctx.stroke();
      ctx.fillStyle = '#16161c';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fit(ctx, items[i], 40, 700, 700);
      ctx.fillText(items[i], 100, y + 42);
    }
    var spinY = 1000 + (extra > 0 ? 6 : 3) * 100 - shift - 30;
    if (u > 1.7 && u < 3.15) {
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(452, Math.min(1420, spinY));
      ctx.rotate((u / 0.8) * Math.PI * 2);
      ctx.strokeStyle = '#FF5A2C';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 1.35);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function pageWipe(ctx, w, h, u, extras) {
    var t0 = 2.3;
    var t1 = 3.35;
    if (u < t0 || u > t1) return;
    var p = (u - t0) / (t1 - t0);
    var src = p < 0.46 ? stillOf(extras, 1) : stillOf(extras, 3.5);
    var enter = eIO(Math.min(1, p / 0.4));
    var exit = p < 0.5 ? 0 : eIO((p - 0.5) / 0.5);
    var panelX = p < 0.46 ? lerp(-w, 0, enter) : lerp(0, w, exit);
    frame(ctx, src, w, h, { zoom: p < 0.46 ? 1 : 1.04, fy: 640 });
    ctx.save();
    ctx.fillStyle = '#FF7A1A';
    ctx.fillRect(panelX, 0, w, h);
    ctx.beginPath();
    ctx.rect(panelX, 0, w, h);
    ctx.clip();
    frame(ctx, src, w, h, { zoom: 0.5, fy: 620 });
    ctx.fillStyle = '#FFFDF6';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = sc(42, 800);
    ctx.fillText(say('剪辑配方', 'Cutcipe'), w / 2, 1500);
    ctx.restore();
  }

  function smoothScroll(ctx, w, h, u) {
    var enter = eOut(P(u, 0.25, 0.55));
    if (enter <= 0.02) return;
    var down = eIO(P(u, 0.9, 1.95));
    var back = eIO(P(u, 3.05, 4.1));
    var scroll = 296 * down * (1 - back);
    var x = 72;
    var y = 1020;
    ctx.save();
    ctx.globalAlpha = enter;
    fillRR(ctx, x, y, 760, 400, 24, '#FFFDF6');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    rr(ctx, x, y, 760, 400, 24);
    ctx.stroke();
    ctx.save();
    rr(ctx, x, y, 760, 400, 24);
    ctx.clip();
    var blocks = [
      [say('功能', 'Features'), say('钩子、节奏、包装', 'Hook, pace, wrap')],
      [say('价格', 'Price'), say('模板包 99', 'Template pack 99')],
      [say('案例', 'Cases'), say('一条口播讲完', 'One talking-head take')]
    ];
    var i;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y + 64, 760, 336);
    ctx.clip();
    for (i = 0; i < 3; i++) {
      var by = y + 80 + i * 220 - scroll;
      fillRR(ctx, x + 24, by, 712, 180, 18, i === 1 ? '#FFE55C' : '#F4F0E4');
      ctx.fillStyle = '#16161c';
      ctx.font = sc(36, 800);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(blocks[i][0], x + 52, by + 70);
      ctx.font = sc(30, 500);
      ctx.fillText(blocks[i][1], x + 52, by + 124);
    }
    ctx.restore();
    var tabs = [say('功能', 'Features'), say('价格', 'Price'), say('案例', 'Cases')];
    var on = down > 0.55 && back < 0.4 ? 1 : 0;
    for (i = 0; i < 3; i++) {
      ctx.fillStyle = i === on ? '#FF5A2C' : '#16161c';
      ctx.font = sc(32, 700);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(tabs[i], x + 28 + i * 160, y + 34);
    }
    if (scroll > 60) {
      ctx.globalAlpha = enter * clamp((scroll - 60) / 40, 0, 1);
      fillRR(ctx, x + 680, y + 320, 56, 56, 28, '#0047AB');
      ctx.fillStyle = '#FFE55C';
      ctx.font = sc(28, 800);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('↑', x + 708, y + 348);
    }
    ctx.restore();
    ctx.restore();
  }

  function marquee(ctx, w, h, u) {
    var fade = eOut(P(u, 0.3, 0.6)) * (1 - eOut(P(u, 4.4, 4.7)));
    if (fade <= 0.02) return;
    var text = say('口播剪辑   ·   字幕包装   ·   数字人   ·   模板   ·   AI 工具', 'Talking head   ·   Captions   ·   Avatar   ·   Templates   ·   AI tools');
    ctx.save();
    ctx.font = sc(40, 800);
    var tw = ctx.measureText(text).width + 80;
    var offset = (u % 4.8) / 4.8 * tw;
    ctx.beginPath();
    ctx.rect(72, 1020, 828, 72);
    ctx.clip();
    ctx.globalAlpha = fade;
    fillRR(ctx, 72, 1020, 828, 72, 0, '#16161c');
    ctx.fillStyle = '#FFFDF6';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    var x = 72 - offset;
    var i;
    for (i = 0; i < 3; i++) ctx.fillText(text, x + i * tw, 1056);
    ctx.restore();
  }

  function gradient(ctx, w, h, u) {
    var fade = eOut(P(u, 0.2, 0.5));
    if (fade <= 0.02) return;
    var colors = ['#0047AB', '#FFE55C', '#7EB0FF', '#FF5A2C'];
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.beginPath();
    ctx.rect(0, 0, 180, h);
    ctx.rect(900, 0, 180, h);
    ctx.rect(0, 1500, w, 420);
    ctx.clip();
    ctx.globalCompositeOperation = 'screen';
    var i;
    for (i = 0; i < 4; i++) {
      var ang = (u / 4.8) * Math.PI * 2 + i * 1.4;
      var cx = i < 2 ? 90 : 990;
      var cy = i < 2 ? 700 + Math.sin(ang) * 220 : 1700 + Math.cos(ang) * 80;
      if (i >= 2) {
        cx = 200 + i * 220 + Math.cos(ang) * 80;
        cy = 1720 + Math.sin(ang) * 60;
      }
      var g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 160);
      g.addColorStop(0, colors[i]);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.globalAlpha = fade * 0.35;
      ctx.beginPath();
      ctx.arc(cx, cy, 160, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function floating(ctx, w, h, u) {
    var fade = eOut(P(u, 0.25, 0.55)) * (1 - eOut(P(u, 4.2, 4.5)));
    if (fade <= 0.02) return;
    var bob = Math.sin((u / 2.4) * Math.PI * 2) * 8;
    var bob2 = Math.sin((u / 1.6) * Math.PI * 2 + 1.2) * 6;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = 'rgba(22,22,28,0.22)';
    ctx.beginPath();
    ctx.ellipse(150, 1160 + bob * 0.3, 60 - bob * 0.3, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(0, bob);
    fillRR(ctx, 78, 980, 140, 140, 32, '#FFE55C');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    rr(ctx, 78, 980, 140, 140, 32);
    ctx.stroke();
    ctx.fillStyle = '#16161c';
    ctx.beginPath();
    ctx.arc(124, 1030, 8, 0, Math.PI * 2);
    ctx.arc(172, 1030, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(148, 1064, 26, 0.2, Math.PI - 0.2);
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(0, bob2);
    fillRR(ctx, 72, 1160, 200, 52, 16, '#FFFDF6');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 3;
    rr(ctx, 72, 1160, 200, 52, 16);
    ctx.stroke();
    ctx.fillStyle = '#FF5A2C';
    ctx.font = sc(26, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('5 星好评', '5 stars'), 172, 1186);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = fade;
    var heartY = 1120 + bob2;
    var hx = 830;
    ctx.fillStyle = 'rgba(22,22,28,0.2)';
    ctx.beginPath();
    ctx.ellipse(hx, heartY + 48, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF5A2C';
    ctx.beginPath();
    ctx.moveTo(hx, heartY + 28);
    ctx.bezierCurveTo(hx - 40, heartY - 10, hx - 60, heartY + 20, hx, heartY + 48);
    ctx.bezierCurveTo(hx + 60, heartY + 20, hx + 40, heartY - 10, hx, heartY + 28);
    ctx.fill();
    ctx.restore();
  }

  window.CutcipeLp = {
    titlebar: [parallax, sticky, marquee],
    points: [fadeUp, pinning, carousel, hoverLift, popup, lazy, infinite, smoothScroll],
    transition: [scrollSnap, pageWipe],
    beat: [progress],
    keyword: [highlighter, underline],
    layout: [imageZoom, beforeAfter, gradient],
    sticker: [cursorFollow, magnetic, ripple, floating],
    cta: [preloader]
  };
})();
