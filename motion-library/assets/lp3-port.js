/* Adapted from motion-prompt pack "lp3". MIT License (c) 2026 Shohei Ohtaki.
   https://github.com/showheyohtaki/motion-prompt
   Web UI is redrawn as talking-head overlays. Chinese type is Noto Sans SC.
   Latin type is Bricolage Grotesque. Digits on the split-flap use Noto Sans Mono. */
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
  function mono(size) {
    return '700 ' + size + 'px "Noto Sans Mono", monospace';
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
    while (s > 18 && ctx.measureText(text).width > maxW) {
      s -= 2;
      ctx.font = sc(s, weight);
    }
    return s;
  }
  function blit(ctx, src, w, h) {
    if (!src || (src.readyState != null && src.readyState < 2)) {
      ctx.fillStyle = '#16161c';
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.drawImage(src, 0, 0, w, h);
  }
  function frame(ctx, src, w, h, zoom, fx, fy) {
    if (window.CutcipeKit && src && src.readyState != null) {
      window.CutcipeKit.drawVideo(ctx, src, w, h, { zoom: zoom || 1, fx: fx, fy: fy });
      return;
    }
    blit(ctx, src, w, h);
  }
  function finger(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#FFE55C';
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    rr(ctx, -16, -4, 32, 42, 14);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(7, -34);
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#FFE55C';
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#16161c';
    ctx.stroke();
    ctx.restore();
  }
  function clipBand(ctx, y, h) {
    ctx.beginPath();
    ctx.rect(0, y, 1080, h);
    ctx.clip();
  }

  function skyMix(phase) {
    var stops = ['#E4ECFE', '#9DB8F6', '#2F6BEB'];
    var i = clamp(Math.floor(phase), 0, 1);
    var t = phase - i;
    function hex(s) { return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)]; }
    var a = hex(stops[i]);
    var b = hex(stops[i + 1]);
    return 'rgb(' + Math.round(lerp(a[0], b[0], t)) + ',' + Math.round(lerp(a[1], b[1], t)) + ',' + Math.round(lerp(a[2], b[2], t)) + ')';
  }

  function scrolly(ctx, w, h, u) {
    var phase = clamp((u - 0.25) / 1.35, 0, 2);
    var on = Math.round(clamp(phase, 0, 2));
    var lines = [
      say('早上起号', 'Morning post'),
      say('中午互动', 'Noon replies'),
      say('晚上复盘', 'Night review')
    ];
    ctx.save();
    var i;
    for (i = 0; i < 3; i++) {
      var y = 1040 + i * 110;
      fillRR(ctx, 72, y - 28, 420, 64, 16, 'rgba(255,253,246,0.94)');
      ctx.fillStyle = i === on ? '#16161c' : '#8A8A93';
      ctx.font = sc(36, i === on ? 800 : 600);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(lines[i], 96, y + 4);
    }
    var ix = 560;
    var iy = 1040;
    fillRR(ctx, ix, iy, 300, 300, 28, skyMix(phase));
    ctx.save();
    rr(ctx, ix, iy, 300, 300, 28);
    ctx.clip();
    var sun = 1 - clamp(phase, 0, 1);
    var moon = clamp(phase - 1, 0, 1);
    ctx.globalAlpha = sun;
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.arc(ix + 90, iy + 200 - sun * 40, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = moon;
    ctx.fillStyle = '#FFFDF6';
    ctx.beginPath();
    ctx.arc(ix + 200, iy + 90, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = skyMix(phase);
    ctx.beginPath();
    ctx.arc(ix + 212, iy + 82, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = moon;
    ctx.fillStyle = '#FFFDF6';
    for (i = 0; i < 5; i++) {
      ctx.fillRect(ix + 40 + i * 48, iy + 40 + (i % 2) * 28, 6, 6);
    }
    ctx.restore();
    ctx.restore();
  }

  function productSpin(ctx, w, h, u) {
    var frameN = 36;
    var fwd = P(u, 0.25, 2.25);
    var back = P(u, 2.35, 3.85);
    var idx = u < 2.3 ? Math.floor(fwd * frameN) : Math.max(0, frameN - 1 - Math.floor(back * frameN));
    idx = clamp(idx, 0, frameN - 1);
    var ang = idx * 10 * Math.PI / 180;
    ctx.save();
    clipBand(ctx, 960, 520);
    ctx.fillStyle = 'rgba(22,22,28,0.2)';
    ctx.fillRect(72, 1000, 8, 400);
    ctx.fillStyle = '#FF5A2C';
    ctx.fillRect(72, 1000, 8, 400 * (idx / (frameN - 1)));
    var cx = 540;
    var cy = 1220;
    var sway = Math.sin(ang) * 70;
    fillRR(ctx, 330, 980, 420, 480, 24, 'rgba(255,253,246,0.88)');
    ctx.fillStyle = '#0047AB';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 150, 90 + sway * 0.15, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    var body = ctx.createLinearGradient(cx - 90, 0, cx + 90, 0);
    body.addColorStop(0, '#1E2A4A');
    body.addColorStop(0.45 + sway / 400, '#2F6BEB');
    body.addColorStop(1, '#0047AB');
    ctx.fillStyle = body;
    ctx.fillRect(cx - 90, cy - 150, 180, 280);
    ctx.fillStyle = '#FFE55C';
    ctx.fillRect(cx - 90 + 70 + sway * 0.35, cy - 120, 28, 220);
    ctx.fillStyle = '#0047AB';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 130, 90, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#16161c';
    ctx.font = mono(28);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(idx + 1), cx, cy + 10);
    ctx.restore();
  }

  function skewWall(ctx, w, h, u) {
    var bursts = [0.25, 1.7, 3.15];
    var travel = 0;
    var speed = 0;
    var b;
    for (b = 0; b < 3; b++) {
      var p0 = eIO(P(u, bursts[b], bursts[b] + 1));
      var p1 = eIO(P(u + 0.05, bursts[b], bursts[b] + 1));
      travel += p0;
      speed += (p1 - p0) / 0.05;
    }
    var skew = clamp(speed * 240 / 40, -9, 9) * Math.PI / 180;
    var colors = ['#FFE55C', '#0047AB', '#FF5A2C', '#FFFDF6', '#2F6BEB', '#1E2A4A'];
    ctx.save();
    ctx.beginPath();
    ctx.rect(72, 960, 728, 500);
    ctx.clip();
    var col;
    for (col = 0; col < 3; col++) {
      var dir = col === 1 ? -1 : 1;
      var x = 84 + col * 250;
      ctx.save();
      ctx.translate(x + 115, 1200);
      ctx.transform(1, Math.tan(skew * dir), 0, 1, 0, 0);
      ctx.translate(-(x + 115), -1200);
      var shift = (travel * 240 * dir) % 190;
      var row;
      for (row = -1; row < 5; row++) {
        var y = 980 + row * 190 + shift;
        fillRR(ctx, x, y, 230, 160, 16, colors[(row + col * 2 + 6) % colors.length]);
        ctx.fillStyle = colors[(row + col) % 2] ? '#16161c' : '#FFFDF6';
        ctx.fillRect(x + 24, y + 36, 120, 16);
        ctx.fillRect(x + 24, y + 64, 80, 10);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function multiScroll(ctx, w, h, u) {
    var bursts = [0.3, 1.7, 3.1];
    var travel = 0;
    var b;
    for (b = 0; b < bursts.length; b++) travel += eIO(P(u, bursts[b], bursts[b] + 0.8));
    var shift = travel * 480;
    var words = [
      ['01', say('颜色', 'Color'), '#FFE55C'],
      ['02', say('形状', 'Shape'), '#0047AB'],
      ['03', say('动效', 'Motion'), '#FF5A2C']
    ];
    ctx.save();
    ctx.beginPath();
    ctx.rect(72, 960, 828, 480);
    ctx.clip();
    var i;
    for (i = -1; i < 4; i++) {
      var yL = 960 + i * 480 - (shift % 1440);
      var yR = 960 + i * 480 + (shift % 1440);
      var item = words[((i % 3) + 3) % 3];
      fillRR(ctx, 72, yL + 80, 390, 300, 24, '#FFFDF6');
      ctx.fillStyle = '#FF5A2C';
      ctx.font = sc(28, 700);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(item[0], 100, yL + 150);
      ctx.fillStyle = '#16161c';
      ctx.font = sc(48, 800);
      ctx.fillText(item[1], 100, yL + 220);
      fillRR(ctx, 500, yR + 80, 380, 300, 24, item[2]);
      ctx.fillStyle = item[2] === '#FFE55C' ? '#16161c' : '#FFFDF6';
      ctx.beginPath();
      if (item[0] === '01') ctx.arc(690, yR + 230, 70, 0, Math.PI * 2);
      else if (item[0] === '02') ctx.rect(620, yR + 160, 140, 140);
      else {
        ctx.moveTo(690, yR + 150);
        ctx.lineTo(760, yR + 300);
        ctx.lineTo(620, yR + 300);
        ctx.closePath();
      }
      ctx.fill();
    }
    ctx.restore();
  }

  function shrinkBar(ctx, w, h, u) {
    var enter = eOut(P(u, 0.2, 0.5));
    var shrink = eIO(P(u, 2.4, 3.3));
    if (enter <= 0.02) return;
    var bw = lerp(828, 520, shrink);
    var bh = lerp(80, 60, shrink);
    var x = lerp(72, 280, shrink);
    var y = 1020;
    var dark = shrink;
    ctx.save();
    ctx.globalAlpha = enter;
    fillRR(ctx, x, y, bw, bh, lerp(18, 30, shrink), dark > 0.5 ? '#16161c' : '#FFFDF6');
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 3;
    rr(ctx, x, y, bw, bh, lerp(18, 30, shrink));
    ctx.stroke();
    ctx.fillStyle = dark > 0.5 ? '#FFFDF6' : '#16161c';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = sc(lerp(40, 32, shrink), 800);
    ctx.fillText(say('张三', 'Alex'), x + 28, y + bh / 2);
    ctx.globalAlpha = enter * (1 - shrink);
    ctx.font = sc(28, 600);
    ctx.textAlign = 'right';
    ctx.fillText(say('AI 剪辑', 'AI editor'), x + bw - 28, y + bh / 2);
    ctx.globalAlpha = enter * shrink;
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.arc(x + bw - 36, y + bh / 2, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function revealFooter(ctx, w, h, u, extras) {
    var p = eIO(P(u, 3.05, 4.55));
    var video = videoOf(extras);
    ctx.save();
    ctx.fillStyle = '#0047AB';
    ctx.fillRect(0, 1480, w, 440);
    var slide = (1 - p) * 26;
    ctx.globalAlpha = Math.max(p, 0.001);
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.arc(140, 1680 + slide, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#16161c';
    ctx.font = sc(36, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('林', 'A'), 140, 1680 + slide);
    fillRR(ctx, 220, 1648 + slide, 280, 72, 36, '#FFE55C');
    ctx.fillStyle = '#16161c';
    ctx.font = sc(36, 800);
    ctx.fillText(say('关注', 'Follow'), 360, 1684 + slide);
    ctx.strokeStyle = '#FFFDF6';
    ctx.lineWidth = 4;
    ctx.strokeRect(760, 1620 + slide, 120, 120);
    ctx.restore();
    ctx.save();
    var s = lerp(1, 0.74, p);
    ctx.translate(w / 2, 600);
    ctx.scale(s, s);
    ctx.translate(-w / 2, -600 - 80 * p);
    rr(ctx, 0, 0, w, h, 28 * p);
    ctx.clip();
    frame(ctx, video, w, h, 1, 540, 640);
    ctx.restore();
    if (p > 0.05) {
      ctx.save();
      ctx.globalAlpha = 0.35 * p;
      ctx.fillStyle = '#16161c';
      ctx.fillRect(80, 1460, 920, 18);
      ctx.restore();
    }
  }

  function coverFlow(ctx, w, h, u) {
    var titles = [
      [say('节奏感', 'Pace'), '#FFE55C'],
      [say('粗剪', 'The cut'), '#0047AB'],
      [say('声音', 'Sound'), '#FF5A2C'],
      [say('封面', 'Covers'), '#2F6BEB']
    ];
    var marks = [0.45, 1.35, 2.25, 3.15];
    var slot = 0;
    var i;
    for (i = 0; i < marks.length; i++) if (u >= marks[i]) slot = i + 1;
    slot = Math.min(slot, 3);
    var focus = 0;
    if (slot > 0) focus = slot - 1 + eOut(P(u, marks[slot - 1], marks[slot - 1] + 0.5));
    if (u >= 4.0) focus = lerp(3, 0, eOut(P(u, 4.0, 4.55)));
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 980, w, 500);
    ctx.clip();
    var order = [0, 1, 2, 3].sort(function (a, b) {
      return Math.abs(a - focus) - Math.abs(b - focus);
    }).reverse();
    for (i = 0; i < order.length; i++) {
      var n = order[i];
      var rel = n - focus;
      var x = 540 + rel * 190;
      var rot = clamp(rel, -1, 1) * 62 * Math.PI / 180;
      ctx.save();
      ctx.translate(x, 1160);
      ctx.transform(Math.cos(rot), 0, Math.sin(rot) * 0.35, 1, 0, 0);
      ctx.translate(-110, -140);
      fillRR(ctx, 0, 0, 220, 280, 16, titles[n][1]);
      ctx.fillStyle = titles[n][1] === '#FFE55C' ? '#16161c' : '#FFFDF6';
      ctx.font = sc(40, 800);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(titles[n][0], 110, 140);
      if (Math.abs(rel) > 0.35) {
        ctx.fillStyle = 'rgba(255,253,246,0.45)';
        ctx.fillRect(0, 0, 220, 280);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function infiniteWall(ctx, w, h, u) {
    var loop = (u % 4.7) / 4.7;
    var pan = loop < 0.5 ? loop * 2 : 1;
    var pan2 = loop < 0.5 ? 0 : (loop - 0.5) * 2;
    var ox = (pan + pan2) * 300;
    var oy = pan * 168 + Math.sin(pan2 * Math.PI) * 14;
    var colors = ['#FFE55C', '#0047AB', '#FF5A2C', '#DDE6FF', '#2F6BEB', '#FFFDF6'];
    ctx.save();
    ctx.beginPath();
    ctx.rect(72, 960, 828, 480);
    ctx.clip();
    var col;
    var row;
    for (row = -1; row < 5; row++) {
      for (col = -1; col < 7; col++) {
        var x = 72 + col * 165 - (ox % 165) + (row % 2) * 75;
        var y = 960 + row * 140 - (oy % 140);
        fillRR(ctx, x, y, 150, 120, 12, colors[(col + row * 2 + 12) % colors.length]);
      }
    }
    var fx = 540 + Math.sin(loop * Math.PI * 2) * 180;
    var fy = 1180 + Math.cos(loop * Math.PI * 2) * 80;
    finger(ctx, fx, fy);
    ctx.restore();
  }

  function dockIcon(ctx, kind, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#16161c';
    ctx.fillStyle = '#16161c';
    ctx.lineWidth = Math.max(4, s * 0.08);
    ctx.lineCap = 'round';
    if (kind === 0) {
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, -s * 0.2);
      ctx.lineTo(s * 0.28, s * 0.28);
      ctx.moveTo(s * 0.2, -s * 0.2);
      ctx.lineTo(-s * 0.28, s * 0.28);
      ctx.stroke();
    } else if (kind === 1) {
      ctx.fillRect(-s * 0.28, -s * 0.32, s * 0.56, s * 0.12);
      ctx.fillRect(-s * 0.08, -s * 0.32, s * 0.16, s * 0.64);
    } else if (kind === 2) {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FF5A2C';
      ctx.beginPath();
      ctx.arc(s * 0.1, -s * 0.08, s * 0.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 3) {
      ctx.beginPath();
      ctx.arc(0, s * 0.05, s * 0.22, 0, Math.PI * 1.4);
      ctx.stroke();
    } else if (kind === 4) {
      ctx.fillRect(-s * 0.3, -s * 0.18, s * 0.6, s * 0.08);
      ctx.fillRect(-s * 0.3, s * 0.02, s * 0.4, s * 0.08);
    } else if (kind === 5) {
      ctx.beginPath();
      ctx.moveTo(-s * 0.1, -s * 0.28);
      ctx.lineTo(-s * 0.1, s * 0.12);
      ctx.lineTo(-s * 0.28, s * 0.12);
      ctx.lineTo(0, s * 0.34);
      ctx.lineTo(s * 0.28, s * 0.12);
      ctx.lineTo(s * 0.1, s * 0.12);
      ctx.lineTo(s * 0.1, -s * 0.28);
      ctx.closePath();
      ctx.fill();
    } else {
      rr(ctx, -s * 0.28, -s * 0.28, s * 0.56, s * 0.56, s * 0.08);
      ctx.stroke();
    }
    ctx.restore();
  }

  function dock(ctx, w, h, u) {
    var names = [
      say('剪辑', 'Cut'),
      say('字幕', 'Type'),
      say('调色', 'Grade'),
      say('音频', 'Audio'),
      say('标题', 'Titles'),
      say('导出', 'Export'),
      say('封面', 'Cover')
    ];
    var marks = [0.35, 0.95, 1.55, 2.15, 2.75, 3.35, 3.95];
    var active = 0;
    var i;
    for (i = 0; i < marks.length; i++) if (u >= marks[i]) active = i;
    var mags = [];
    for (i = 0; i < 7; i++) {
      var d = (i - active) * 106;
      mags.push(1 + 0.85 * Math.exp(-(d / 90) * (d / 90)));
    }
    ctx.save();
    fillRR(ctx, 72, 1288, 756, 150, 28, 'rgba(255,253,246,0.9)');
    var order = [0, 1, 2, 3, 4, 5, 6].sort(function (a, b) { return mags[a] - mags[b]; });
    for (i = 0; i < order.length; i++) {
      var n = order[i];
      var s = 90 * mags[n];
      var x = 160 + n * 106;
      var y = 1360;
      fillRR(ctx, x - s / 2, y - s / 2, s, s, 18, n === active ? '#FFE55C' : '#FFFDF6');
      dockIcon(ctx, n, x, y, s);
      if (n === active) {
        ctx.font = sc(32, 800);
        var label = names[n];
        var tw = ctx.measureText(label).width + 28;
        var ly = y - s / 2 - 56;
        fillRR(ctx, x - tw / 2, ly, tw, 42, 12, 'rgba(255,253,246,0.96)');
        ctx.fillStyle = '#16161c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x, ly + 21);
      }
    }
    ctx.restore();
  }

  function holo(ctx, w, h, u) {
    var a = u / 4.7 * Math.PI * 2;
    var rx = Math.sin(a) * 0.18;
    var ry = Math.sin(a * 2) * 0.1;
    var x = 120;
    var y = 980;
    var cw = 360;
    var ch = 460;
    ctx.save();
    ctx.translate(x + cw / 2, y + ch / 2);
    ctx.transform(1, ry * 0.4, rx * 0.45, 1, rx * 16, ry * 10);
    ctx.translate(-(x + cw / 2), -(y + ch / 2));
    var foil = ctx.createLinearGradient(x, y + Math.sin(a) * 80, x + cw, y + ch);
    foil.addColorStop(0, '#0047AB');
    foil.addColorStop(0.35 + 0.1 * Math.sin(a), '#FFE55C');
    foil.addColorStop(0.62, '#FFFDF6');
    foil.addColorStop(1, '#2F6BEB');
    fillRR(ctx, x, y, cw, ch, 28, '#16161c');
    ctx.save();
    rr(ctx, x + 16, y + 16, cw - 32, ch - 32, 20);
    ctx.clip();
    ctx.fillStyle = foil;
    ctx.fillRect(x, y, cw, ch);
    ctx.fillStyle = 'rgba(255,253,246,0.45)';
    ctx.beginPath();
    ctx.moveTo(x + cw * (0.2 + 0.3 * Math.sin(a)), y);
    ctx.lineTo(x + cw * (0.45 + 0.3 * Math.sin(a)), y);
    ctx.lineTo(x + cw * (0.2 + 0.3 * Math.sin(a)), y + ch);
    ctx.lineTo(x + cw * (-0.05 + 0.3 * Math.sin(a)), y + ch);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#16161c';
    ctx.font = sc(48, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('限量', 'Limited'), x + cw / 2, y + ch - 70);
    ctx.restore();
  }

  function imageTrail(ctx, w, h, u) {
    if (u < 0.35 || u > 4.4) return;
    var colors = ['#FFE55C', '#0047AB', '#FF5A2C', '#DDE6FF', '#2F6BEB'];
    var life = 0.85;
    var step = 0.12;
    var t0 = 0.4;
    var count = Math.floor((Math.min(u, 3.6) - t0) / step);
    ctx.save();
    clipBand(ctx, 980, 500);
    var i;
    var fx = 0;
    var fy = 0;
    for (i = Math.max(0, count - 8); i <= count; i++) {
      var born = t0 + i * step;
      var age = (u - born) / life;
      if (age < 0 || age > 1) continue;
      var pop = age < 0.12 ? eOut(age / 0.12) : 1;
      var shrink = age > 0.55 ? 1 - (age - 0.55) / 0.45 : 1;
      var along = i * 0.55;
      var x = 480 + Math.sin(along) * 280;
      var y = 1180 + Math.sin(along * 2) * 80;
      fx = x;
      fy = y;
      var s = 160 * pop * shrink;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(((i % 2 ? 1 : -1) * 0.12) * pop);
      ctx.fillStyle = '#FFFDF6';
      ctx.fillRect(-s / 2 - 6, -s * 0.62 - 6, s + 12, s * 1.25 + 12);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(-s / 2, -s * 0.62, s, s * 1.25);
      ctx.restore();
    }
    if (u < 3.7) finger(ctx, fx + 30, fy + 20);
    ctx.restore();
  }

  function fluid(ctx, w, h, u, extras) {
    var cover = eIO(P(u, 1.05, 2.15));
    var clear = eIO(P(u, 2.25, 3.4));
    var src = u < 2.2 ? stillOf(extras, 1) : stillOf(extras, 3.5);
    var smoke = u < 2.2 ? cover : (1 - clear);
    blit(ctx, src, w, h);
    ctx.save();
    ctx.filter = 'blur(18px)';
    var i;
    for (i = 0; i < 16; i++) {
      var age = (u * 0.85 + i * 0.15) % 1.4;
      var alpha = Math.exp(-2.1 * age) * Math.max(smoke, 0.15 * P(u, 0.4, 1));
      var r = 18 + 90 * age;
      var x = 120 + (i * 130) % 860 + Math.sin(u * 2 + i) * 30;
      var y = h - 80 - age * (900 + smoke * 700);
      ctx.globalAlpha = Math.min(0.85, alpha);
      ctx.fillStyle = i % 2 ? '#2F6BEB' : '#0047AB';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.filter = 'none';
    ctx.restore();
    if (smoke > 0.02) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.9, smoke * 0.72);
      var g = ctx.createLinearGradient(0, h, 0, h * (1 - smoke));
      g.addColorStop(0, '#0047AB');
      g.addColorStop(1, 'rgba(47,107,235,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, h * (1 - smoke), w, h * smoke + 40);
      ctx.restore();
    }
  }

  function scratch(ctx, w, h, u) {
    var t = P(u, 0.45, 2.45);
    var fadeCoat = eOut(P(u, 2.45, 2.8));
    var leave = 1 - eOut(P(u, 4.15, 4.55));
    if (u < 0.3 || leave <= 0.02) return;
    var x = 72;
    var y = 1080;
    var bw = 760;
    var bh = 280;
    var layer = scratch.layer || (scratch.layer = document.createElement('canvas'));
    if (layer.width !== bw) layer.width = bw;
    if (layer.height !== bh) layer.height = bh;
    var g = layer.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, bw, bh);
    var coat = g.createLinearGradient(0, 0, bw, bh);
    coat.addColorStop(0, '#2F6BEB');
    coat.addColorStop(1, '#0047AB');
    g.fillStyle = coat;
    g.fillRect(0, 0, bw, bh);
    g.fillStyle = 'rgba(255,253,246,0.35)';
    var s;
    for (s = -bh; s < bw; s += 36) {
      g.beginPath();
      g.moveTo(s, 0);
      g.lineTo(s + 16, 0);
      g.lineTo(s + 16 + bh, bh);
      g.lineTo(s + bh, bh);
      g.fill();
    }
    g.globalCompositeOperation = 'destination-out';
    g.strokeStyle = '#000';
    g.lineWidth = 70;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    var n = 36;
    var i;
    var coin = { x: 48, y: bh / 2 };
    var drawn = Math.max(1, Math.floor(t * n));
    for (i = 0; i <= drawn; i++) {
      var tt = i / n;
      var px = 48 + tt * 660;
      var py = bh / 2 + Math.sin(tt * Math.PI * 5) * (bh * 0.28);
      coin = { x: px, y: py };
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
    if (fadeCoat > 0) {
      g.fillStyle = 'rgba(0,0,0,' + fadeCoat + ')';
      g.fillRect(0, 0, bw, bh);
    }
    g.globalCompositeOperation = 'source-over';
    ctx.save();
    ctx.globalAlpha = leave;
    fillRR(ctx, x, y, bw, bh, 24, '#FFFDF6');
    ctx.fillStyle = '#FF5A2C';
    ctx.font = sc(64, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var pop = 1 + 0.05 * Math.sin(Math.min(1, fadeCoat) * Math.PI);
    ctx.save();
    ctx.translate(x + bw / 2, y + bh / 2 - 16);
    ctx.scale(pop, pop);
    ctx.fillText(say('福利', 'A perk'), 0, -24);
    ctx.fillStyle = '#16161c';
    ctx.font = sc(48, 800);
    ctx.fillText(say('立减 30', '30 off'), 0, 40);
    ctx.restore();
    ctx.drawImage(layer, x, y);
    if (t > 0.02 && t < 0.98 && fadeCoat < 0.9) {
      ctx.fillStyle = '#FFE55C';
      ctx.beginPath();
      ctx.arc(x + coin.x, y + coin.y, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.restore();
  }

  function swipeCards(ctx, w, h, u) {
    var cards = [
      [say('方案 C', 'Plan C'), say('只给清单', 'A checklist')],
      [say('方案 B', 'Plan B'), say('堆功能', 'A feature list')],
      [say('方案 A', 'Plan A'), say('先讲结论', 'Lead with the point')]
    ];
    var flyA = eIO(P(u, 0.85, 1.65)) * 90 + eOut(P(u, 1.65, 2.05)) * 420;
    var flyB = -(eIO(P(u, 2.35, 3.15)) * 90 + eOut(P(u, 3.15, 3.55)) * 420);
    var goneA = eOut(P(u, 1.65, 2.05));
    var goneB = eOut(P(u, 3.15, 3.55));
    ctx.save();
    var i;
    for (i = 0; i < 3; i++) {
      var depth = (2 - i) - goneA * (i < 2 ? 1 : 0) - goneB * (i < 1 ? 1 : 0);
      depth = Math.max(0, depth);
      var x = 240;
      var rot = 0;
      var stamp = 0;
      var stampYes = true;
      if (i === 2) {
        x += flyA;
        rot = flyA * 0.0016;
        stamp = clamp(flyA / 90, 0, 1);
        stampYes = true;
      } else if (i === 1) {
        x += flyB;
        rot = flyB * 0.0016;
        stamp = clamp(-flyB / 90, 0, 1);
        stampYes = false;
      }
      var y = 1000 + depth * 16;
      var sca = 1 - depth * 0.06;
      ctx.save();
      ctx.translate(x + 300, y + 180);
      ctx.rotate(rot);
      ctx.scale(sca, sca);
      ctx.translate(-300, -180);
      fillRR(ctx, 0, 0, 600, 360, 24, i === 2 ? '#FFE55C' : '#FFFDF6');
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 4;
      rr(ctx, 0, 0, 600, 360, 24);
      ctx.stroke();
      ctx.fillStyle = '#16161c';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = sc(40, 800);
      ctx.fillText(cards[i][0], 36, 120);
      ctx.font = sc(36, 600);
      ctx.fillText(cards[i][1], 36, 190);
      if (stamp > 0.05 && depth < 0.2) {
        ctx.save();
        ctx.translate(430, 90);
        ctx.rotate(stampYes ? -0.2 : 0.2);
        ctx.globalAlpha = stamp;
        ctx.strokeStyle = stampYes ? '#1E9E5A' : '#E5383B';
        ctx.lineWidth = 8;
        ctx.strokeRect(-80, -28, 170, 64);
        ctx.fillStyle = stampYes ? '#1E9E5A' : '#E5383B';
        ctx.font = sc(32, 800);
        ctx.textAlign = 'center';
        ctx.fillText(stampYes ? say('推荐', 'Yes') : say('不推荐', 'No'), 5, 6);
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function splitFlap(ctx, w, h, u) {
    var seq = ['  399 ', '  299 ', '  199 ', '   99 '];
    var marks = [0.45, 1.9, 3.4];
    var from = seq[0];
    var to = seq[0];
    var start = 0;
    var k;
    for (k = 0; k < marks.length; k++) {
      if (u >= marks[k]) {
        from = seq[k];
        to = seq[k + 1];
        start = marks[k];
      }
    }
    var glyphs = ' 0123456789';
    ctx.save();
    var cap = say('价格', 'Price');
    ctx.font = sc(32, 700);
    var capW = ctx.measureText(cap).width + 32;
    fillRR(ctx, 72, 1004, capW, 48, 12, 'rgba(255,253,246,0.94)');
    ctx.fillStyle = '#16161c';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(cap, 88, 1028);
    var i;
    for (i = 0; i < 6; i++) {
      var local = P(u, start + i * 0.045, start + i * 0.045 + 0.36);
      var ch = from.charAt(i);
      if (from.charAt(i) !== to.charAt(i) && local > 0 && local < 1) {
        var step = Math.floor(local * 4);
        var ia = glyphs.indexOf(from.charAt(i));
        ch = step >= 3 ? to.charAt(i) : glyphs.charAt((ia + 1 + step) % glyphs.length);
      } else if (local >= 1) ch = to.charAt(i);
      var x = 72 + i * 98;
      fillRR(ctx, x, 1088, 90, 130, 8, '#16161c');
      ctx.fillStyle = '#333';
      ctx.fillRect(x, 1148, 90, 4);
      ctx.fillStyle = '#FFFDF6';
      ctx.font = mono(64);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch === ' ' ? '' : ch, x + 45, 1153);
    }
    ctx.restore();
  }

  function flipGrid(ctx, w, h, u) {
    var cards = [
      { zh: '街拍', en: 'Street', photo: true },
      { zh: '口播', en: 'Talk', photo: false },
      { zh: '桌面', en: 'Desk', photo: true },
      { zh: '转场', en: 'Wipe', photo: false },
      { zh: '字幕', en: 'Type', photo: true },
      { zh: '封面', en: 'Cover', photo: false }
    ];
    var photo = eIO(P(u, 1.1, 1.7)) * (1 - eIO(P(u, 2.45, 3.0)));
    var motion = eIO(P(u, 3.15, 3.75));
    var labels = [say('全部', 'All'), say('写真', 'Photo'), say('动效', 'Motion')];
    var active = motion > 0.55 ? 2 : (photo > 0.55 ? 1 : 0);
    ctx.save();
    var i;
    for (i = 0; i < 3; i++) {
      var on = i === active;
      fillRR(ctx, 72 + i * 180, 968, 160, 52, 26, on ? '#FFE55C' : '#FFFDF6');
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 3;
      rr(ctx, 72 + i * 180, 968, 160, 52, 26);
      ctx.stroke();
      ctx.fillStyle = '#16161c';
      ctx.font = sc(28, 700);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[i], 152 + i * 180, 994);
    }
    var photoN = 0;
    var motionN = 0;
    for (i = 0; i < cards.length; i++) {
      var homeC = i % 2;
      var homeR = Math.floor(i / 2);
      var n = cards[i].photo ? photoN : motionN;
      if (cards[i].photo) photoN += 1;
      else motionN += 1;
      var filtC = n % 2;
      var filtR = Math.floor(n / 2);
      var blend = cards[i].photo ? photo : motion;
      var alpha = cards[i].photo ? (1 - motion) : (1 - photo);
      var col = lerp(homeC, filtC, blend);
      var row = lerp(homeR, filtR, blend);
      var scale = 1 - 0.25 * (1 - alpha);
      if (alpha < 0.04) continue;
      var x = 72 + col * 400;
      var y = 1044 + row * 136;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x + 180, y + 56);
      ctx.scale(scale, scale);
      ctx.translate(-180, -56);
      fillRR(ctx, 0, 0, 360, 112, 16, cards[i].photo ? '#FFE55C' : '#FFFDF6');
      ctx.strokeStyle = '#16161c';
      ctx.lineWidth = 3;
      rr(ctx, 0, 0, 360, 112, 16);
      ctx.stroke();
      ctx.fillStyle = '#16161c';
      ctx.font = sc(36, 800);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(say(cards[i].zh, cards[i].en), 24, 56);
      ctx.restore();
    }
    ctx.restore();
  }

  function liquidGlass(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    frame(ctx, video, w, h, 1, 540, 640);
    var x = 250 + 90 * Math.sin(u / 4.7 * Math.PI * 2);
    var y = 1120 + 36 * Math.sin(u / 4.7 * Math.PI * 4);
    ctx.save();
    rr(ctx, x, y, 560, 140, 70);
    ctx.clip();
    frame(ctx, video, w, h, 1.45, x + 280, y + 70);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = 'rgba(255,253,246,0.9)';
    ctx.lineWidth = 6;
    rr(ctx, x, y, 560, 140, 70);
    ctx.stroke();
    ctx.globalAlpha = 0.7;
    ctx.strokeStyle = '#FFFDF6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 80, y + 28);
    ctx.lineTo(x + 280, y + 28);
    ctx.stroke();
    ctx.restore();
  }

  function fluted(ctx, w, h, u, extras) {
    var pass = eIO(P(u, 0.65, 1.9));
    var back = eIO(P(u, 2.2, 3.45));
    var cover = pass * (1 - back);
    var src = cover > 0.62 ? stillOf(extras, 3.5) : stillOf(extras, 1);
    blit(ctx, src, w, h);
    if (!src || cover < 0.02) return;
    var edge = cover * (w + 24);
    var sh = src.videoHeight || src.height || h;
    var sw = src.videoWidth || src.width || w;
    var x;
    for (x = 0; x < edge; x += 24) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, 0, 24, h);
      ctx.clip();
      ctx.filter = 'blur(2px)';
      ctx.drawImage(src, (x / w) * sw, 0, (40 / w) * sw, sh, x - 8, 0, 40, h);
      ctx.filter = 'none';
      ctx.restore();
    }
  }

  function metal(ctx, w, h, u) {
    var fade = eOut(P(u, 0.3, 0.7)) * (1 - eOut(P(u, 4.25, 4.6)));
    if (fade <= 0.02) return;
    var a = u / 4.7 * Math.PI * 2;
    var word = say('流量', 'FLOW');
    ctx.save();
    ctx.globalAlpha = fade;
    var g = ctx.createLinearGradient(200 + Math.sin(a) * 160, 1100, 860, 1240);
    g.addColorStop(0, '#1E1E21');
    g.addColorStop(clamp(0.35 + 0.12 * Math.sin(a), 0.05, 0.9), '#2F6BEB');
    g.addColorStop(clamp(0.58 + 0.08 * Math.cos(a), 0.1, 0.95), '#FFFDF6');
    g.addColorStop(1, '#1E1E21');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(820, 1160, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = sc(140, 800);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fit(ctx, word, 140, 800, 640);
    ctx.fillStyle = g;
    ctx.fillText(word, 96, 1180);
    ctx.restore();
  }

  function caustics(ctx, w, h, u) {
    var fade = eOut(P(u, 0.15, 0.55)) * (1 - eOut(P(u, 4.4, 4.8)));
    if (fade <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.beginPath();
    ctx.rect(0, 1480, w, 440);
    ctx.clip();
    var g = ctx.createLinearGradient(0, 1480, 0, h);
    g.addColorStop(0, '#1E2A4A');
    g.addColorStop(1, '#0047AB');
    ctx.fillStyle = g;
    ctx.fillRect(0, 1480, w, 440);
    ctx.globalCompositeOperation = 'screen';
    var i;
    for (i = 0; i < 22; i++) {
      var x = (i * 90 + Math.sin(u * 1.4 + i) * 40) % (w + 80) - 40;
      var y = 1580 + (i % 4) * 70 + Math.sin(u * 2.1 + i * 0.8) * 16;
      ctx.fillStyle = 'rgba(255,253,246,0.34)';
      ctx.beginPath();
      ctx.ellipse(x, y, 80, 12, Math.sin(u + i) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function dappled(ctx, w, h, u) {
    var sway = Math.sin(u / 4.7 * Math.PI * 2);
    var branch = Math.sin(u / 2.35 * Math.PI * 2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, 380);
    ctx.rect(0, 380, 280, 540);
    ctx.rect(800, 380, 280, 540);
    ctx.rect(0, 920, w, 140);
    ctx.clip();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = '#FFEBD9';
    ctx.beginPath();
    ctx.moveTo(20 + sway * 30, 0);
    ctx.lineTo(560 + sway * 40, 0);
    ctx.lineTo(420 + sway * 20, 980);
    ctx.lineTo(40, 980);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = 'multiply';
    ctx.filter = 'blur(4px)';
    ctx.fillStyle = 'rgba(40,60,30,0.55)';
    var i;
    for (i = 0; i < 7; i++) {
      ctx.save();
      ctx.translate(120 + i * 130, 180 + (i % 3) * 90);
      ctx.rotate(-0.4 + sway * 0.22 + branch * 0.06);
      ctx.beginPath();
      ctx.ellipse(0, 0, 54, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.filter = 'none';
    ctx.restore();
  }

  function fieldAt(x, y, u) {
    var peaks = [
      [300 + Math.cos(u * 1.33) * 22, 1120 + Math.sin(u * 1.33) * 14],
      [540 + Math.cos(u * 1.33 + 1.4) * 22, 1300 + Math.sin(u * 1.33 + 1.4) * 14],
      [760 + Math.cos(u * 1.33 + 2.4) * 22, 1140 + Math.sin(u * 1.33 + 2.2) * 14],
      [460 + Math.cos(u * 1.33 + 3.2) * 22, 1420 + Math.sin(u * 1.33 + 3) * 14]
    ];
    var v = 0;
    var i;
    for (i = 0; i < 4; i++) {
      var dx = x - peaks[i][0];
      var dy = y - peaks[i][1];
      v += Math.exp(-(dx * dx + dy * dy) / 26000);
    }
    return v;
  }

  function topo(ctx, w, h, u) {
    var fade = eOut(P(u, 0.2, 0.55));
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.beginPath();
    ctx.rect(60, 980, 860, 480);
    ctx.clip();
    ctx.strokeStyle = 'rgba(0,71,171,0.45)';
    ctx.lineWidth = 1.4;
    var step = 18;
    var levels = 8;
    var x;
    var y;
    for (y = 980; y < 1460; y += step) {
      for (x = 60; x < 920; x += step) {
        var v00 = fieldAt(x, y, u);
        var v10 = fieldAt(x + step, y, u);
        var v11 = fieldAt(x + step, y + step, u);
        var v01 = fieldAt(x, y + step, u);
        var L;
        for (L = 1; L <= levels; L++) {
          var level = L / (levels + 2);
          var m = (v00 > level ? 8 : 0) + (v10 > level ? 4 : 0) + (v11 > level ? 2 : 0) + (v01 > level ? 1 : 0);
          if (!m || m === 15) continue;
          ctx.beginPath();
          ctx.moveTo(x + step * 0.5, y + (m & 1 || m & 8 ? step * 0.25 : step * 0.75));
          ctx.lineTo(x + (m & 4 || m & 2 ? step * 0.75 : step * 0.25), y + step * 0.5);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = fade;
    fillRR(ctx, 160, 1120, 760, 180, 24, 'rgba(255,253,246,0.92)');
    ctx.fillStyle = '#16161c';
    ctx.font = sc(48, 800);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(say('趋势在这里', 'The trend is here'), 540, 1210);
    ctx.restore();
  }

  function halftone(ctx, w, h, u, extras) {
    var up = eIO(P(u, 0.4, 1.35));
    var down = eIO(P(u, 2.15, 3.25));
    var amount = u < 1.75 ? up : (1 - down);
    var src = u < 1.75 ? stillOf(extras, 1) : stillOf(extras, 3.5);
    if (amount < 0.98) blit(ctx, src, w, h);
    if (amount < 0.04 || !src) return;
    var step = 12;
    var sw = Math.ceil(w / step);
    var sh = Math.ceil(h / step);
    var layer = halftone.layer || (halftone.layer = document.createElement('canvas'));
    if (layer.width !== sw) layer.width = sw;
    if (layer.height !== sh) layer.height = sh;
    var g = layer.getContext('2d', { willReadFrequently: true });
    g.drawImage(src, 0, 0, sw, sh);
    var data = g.getImageData(0, 0, sw, sh).data;
    ctx.save();
    ctx.globalAlpha = amount;
    ctx.fillStyle = '#0E121C';
    ctx.fillRect(0, 0, w, h);
    var y;
    var x;
    for (y = 0; y < sh; y++) {
      for (x = 0; x < sw; x++) {
        var i = (y * sw + x) * 4;
        var lum = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
        var r = Math.min(5, 4.6 * Math.sqrt(lum)) * amount;
        if (r < 0.45) continue;
        ctx.beginPath();
        ctx.fillStyle = lum > 0.6 ? '#DDE6FF' : '#2F6BEB';
        ctx.arc(x * step + step / 2, y * step + (x % 2) * 2, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function crt(ctx, w, h, u, extras) {
    var fade = eOut(P(u, 0.15, 0.45)) * (1 - eOut(P(u, 4.4, 4.75)));
    var video = videoOf(extras);
    var flick = 0.93 + 0.07 * (0.5 + 0.5 * Math.sin(u * 12));
    ctx.save();
    ctx.fillStyle = '#0E121C';
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = fade * flick;
    rr(ctx, 28, 28, w - 56, h - 56, 48);
    ctx.clip();
    frame(ctx, video, w, h, 1, 540, 640);
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = 'rgba(255,60,40,0.18)';
    ctx.fillRect(-2, 0, w, h);
    ctx.fillStyle = 'rgba(40,180,255,0.16)';
    ctx.fillRect(2, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    var y;
    for (y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    var by = ((u * 320) % (h + 160)) - 80;
    var band = ctx.createLinearGradient(0, by, 0, by + 90);
    band.addColorStop(0, 'rgba(255,255,255,0)');
    band.addColorStop(0.5, 'rgba(255,255,255,0.2)');
    band.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = band;
    ctx.fillRect(0, by, w, 90);
    ctx.fillStyle = '#FFFDF6';
    ctx.font = mono(42);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255,80,60,0.8)';
    ctx.fillText('PLAY', 88, 1188);
    ctx.fillStyle = 'rgba(80,200,255,0.8)';
    ctx.fillText('PLAY', 92, 1188);
    ctx.fillStyle = '#FFFDF6';
    ctx.fillText('PLAY', 90, 1188);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.45 * fade;
    var vig = ctx.createRadialGradient(w / 2, h / 2, 500, w / 2, h / 2, 1100);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  window.CutcipeLp3 = {
    points: [scrolly, coverFlow, dock, swipeCards, flipGrid],
    layout: [productSpin, skewWall, multiScroll, infiniteWall, holo, caustics, dappled, topo, crt],
    titlebar: [shrinkBar],
    cta: [revealFooter, scratch],
    beat: [imageTrail],
    transition: [fluid, fluted, halftone],
    data: [splitFlap],
    camera: [liquidGlass],
    keyword: [metal]
  };
})();
