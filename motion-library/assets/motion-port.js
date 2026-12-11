/* Adapted from motion-prompt pack "motion". MIT License (c) 2026 Shohei Ohtaki.
   https://github.com/showheyohtaki/motion-prompt
   Parallax is omitted. Type is Smiley Sans, Bricolage Grotesque, or Noto Sans Mono. */
(function () {
  'use strict';

  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var P = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var eIO = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var eIOs = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  var eOut = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
  var eOut5 = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 5); };
  var eIn = function (x) { x = clamp(x, 0, 1); return x * x * x; };
  var smooth = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  var backOut = function (x, s) {
    s = s == null ? 1.70158 : s;
    x = clamp(x, 0, 1);
    return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
  };
  var backIn = function (x, s) {
    s = s == null ? 1.70158 : s;
    x = clamp(x, 0, 1);
    return (s + 1) * x * x * x - s * x * x;
  };
  var spring = function (t, w, d) {
    if (t <= 0) return 0;
    return 1 - Math.exp(-d * t) * Math.cos(w * t);
  };
  function bez(x1, y1, x2, y2) {
    var cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    var cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    var sx = function (t) { return ((ax * t + bx) * t + cx) * t; };
    var sy = function (t) { return ((ay * t + by) * t + cy) * t; };
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x, i;
      for (i = 0; i < 40; i++) {
        if (sx(t) < x) lo = t;
        else hi = t;
        t = (lo + hi) / 2;
      }
      return sy(t);
    };
  }
  var EZ = bez(0.86, 0, 0.14, 1);
  var LQ = bez(0.7, 0, 0.2, 1);
  function rand(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function say(zh, en) { return window.CUTCIPE_LANG === 'en' ? en : zh; }
  function face(size, weight) {
    var family = window.CUTCIPE_LANG === 'en'
      ? '"Bricolage Grotesque", "Noto Sans Mono", sans-serif'
      : '"Smiley Sans", "Bricolage Grotesque", "Noto Sans Mono", sans-serif';
    return (weight || 800) + ' ' + size + 'px ' + family;
  }
  function mono(size, weight) {
    return (weight || 800) + ' ' + size + 'px "Noto Sans Mono", "Bricolage Grotesque", monospace';
  }
  function ink(ctx, text, x, y, font, color, align) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align || 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  }
  function rr(ctx, x, y, w, h, r) { window.CutcipeKit.rr(ctx, x, y, w, h, r); }
  function videoOf(extras) { return extras && extras.video; }
  function drawLive(ctx, w, h, extras) { window.CutcipeKit.drawVideo(ctx, videoOf(extras), w, h, {}); }
  function drawPlate(ctx, source, w, h) {
    if (source && source.getContext) {
      ctx.drawImage(source, 0, 0, w, h);
      return;
    }
    window.CutcipeKit.drawVideo(ctx, source, w, h, {});
  }

  var bags = {};
  function canvasBag(key, w, h) {
    var bag = bags[key];
    if (!bag || bag.w !== w || bag.h !== h) {
      var a = document.createElement('canvas');
      var b = document.createElement('canvas');
      a.width = b.width = w;
      a.height = b.height = h;
      bag = {
        w: w,
        h: h,
        a: a,
        b: b,
        ga: a.getContext('2d', { willReadFrequently: true }),
        gb: b.getContext('2d', { willReadFrequently: true })
      };
      bags[key] = bag;
    }
    return bag;
  }
  // blurPx is in the offscreen buffer's pixels. Threshold matches the original: 112 transparent, 144 solid.
  function goo(key, w, h, blurPx, draw, paint) {
    var bag = canvasBag(key, w, h);
    var ga = bag.ga;
    var gb = bag.gb;
    ga.setTransform(1, 0, 0, 1, 0, 0);
    ga.clearRect(0, 0, w, h);
    ga.fillStyle = '#fff';
    draw(ga);
    gb.setTransform(1, 0, 0, 1, 0, 0);
    gb.globalCompositeOperation = 'source-over';
    gb.clearRect(0, 0, w, h);
    gb.filter = 'blur(' + blurPx + 'px)';
    gb.drawImage(bag.a, 0, 0);
    gb.filter = 'none';
    var im = gb.getImageData(0, 0, w, h);
    var d = im.data;
    var i;
    for (i = 3; i < d.length; i += 4) {
      var a = d[i];
      d[i] = a < 112 ? 0 : a > 144 ? 255 : (a - 112) * 8;
    }
    gb.putImageData(im, 0, 0);
    gb.globalCompositeOperation = 'source-atop';
    paint(gb);
    gb.globalCompositeOperation = 'source-over';
    return bag.b;
  }

  function popIn(ctx, w, h, u) {
    var lu = u - 1.15;
    var sc = spring(lu, 15, 6.5) * (1 - backIn(P(u, 4.15, 4.45), 2.2));
    var rot = (1 - spring(lu, 11, 6)) * -0.35;
    var x = 760;
    var y = 1180;
    var s = 220;
    if (sc > 0.02) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#0047AB';
      rr(ctx, -s / 2, -s / 2, s, s, 48);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#111';
      ctx.stroke();
      ink(ctx, say('AI自动剪', 'AI CUT'), 0, 8, face(say(64, 54), 800), '#fff');
      ctx.restore();
      var bs = spring(lu - 0.35, 17, 7) * (1 - backIn(P(u, 4.15, 4.45), 2.2));
      if (bs > 0.02) {
        ctx.save();
        ctx.translate(x + 96 * Math.min(sc, 1.2), y - 96 * Math.min(sc, 1.2));
        ctx.scale(bs, bs);
        ctx.fillStyle = '#FFE55C';
        ctx.beginPath();
        ctx.arc(0, 0, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#111';
        ctx.stroke();
        ink(ctx, 'NEW', 0, 2, face(28, 800), '#111');
        ctx.restore();
      }
    }
  }

  function stagger(ctx, w, h, u) {
    var rows = [
      say('上传口播', 'Upload'),
      say('AI 自动剪', 'AI cut'),
      say('一键出片', 'Export')
    ];
    var i;
    for (i = 0; i < rows.length; i++) {
      var t0 = 0.35 + i * 0.12;
      var g = backOut(P(u, t0, t0 + 0.5), 2.6) * (1 - eIn(P(u, 4.2 + i * 0.045, 4.5)));
      if (g <= 0.01) continue;
      var y = 1060 + i * 134;
      var bw = 780;
      var x = 96 + (1 - Math.min(g, 1)) * -40;
      ctx.save();
      ctx.globalAlpha = clamp(g, 0, 1);
      ctx.translate(x + bw / 2, y + 55);
      ctx.scale(lerp(0.8, 1, Math.min(g, 1)), Math.min(g, 1.08));
      ctx.fillStyle = i === 1 ? '#0047AB' : '#FFFDF6';
      rr(ctx, -bw / 2, -55, bw, 110, 28);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#111';
      ctx.stroke();
      ctx.fillStyle = i === 1 ? '#FFE55C' : '#0047AB';
      ctx.beginPath();
      ctx.arc(-bw / 2 + 56, 0, 28, 0, Math.PI * 2);
      ctx.fill();
      ink(ctx, String(i + 1), -bw / 2 + 56, 2, face(32, 800), i === 1 ? '#111' : '#fff');
      ink(ctx, rows[i], 20, 2, face(44, 800), i === 1 ? '#fff' : '#16161c');
      ctx.restore();
    }
  }

  function burst(ctx, w, h, u) {
    var t0 = 2.55;
    var tt = u - t0;
    var text = say('太香了！', 'So good!');
    var cx = 486;
    var cy = 1200;
    var ant = eIOs(P(u, t0 - 0.2, t0));
    var sc = tt < 0 ? 1 - 0.3 * ant : 0.7 + 0.3 * spring(tt, 16, 6.5);
    if (u < t0 - 0.25 || u > t0 + 1.6) return;
    if (tt > 0 && tt < 0.7) {
      var q = eOut5(tt / 0.6);
      var fade = 1 - P(tt, 0.3, 0.7);
      ctx.save();
      ctx.strokeStyle = '#FFE55C';
      ctx.lineWidth = Math.max(2, 28 * (1 - q));
      ctx.beginPath();
      ctx.arc(cx, cy, 80 + 140 * q, 0, Math.PI * 2);
      if (q < 0.98) ctx.stroke();
      ctx.lineCap = 'round';
      var i;
      for (i = 0; i < 10; i++) {
        var a = i / 10 * Math.PI * 2 - Math.PI / 2;
        var r1 = 120 + 100 * q;
        var len = 70 * (1 - P(tt, 0.22, 0.7));
        if (len > 1) {
          ctx.strokeStyle = i % 2 ? '#0047AB' : '#FFE55C';
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * (r1 - len), cy + Math.sin(a) * (r1 - len));
          ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.stroke();
        }
        var a2 = a + Math.PI / 10;
        var r2 = 90 + 130 * q;
        ctx.globalAlpha = fade;
        ctx.fillStyle = i % 2 ? '#0047AB' : '#7AA2E3';
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a2) * r2, cy + Math.sin(a2) * r2, 14 * (1 - q * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }
    if (sc > 0.05 && u < t0 + 1.45) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);
      ink(ctx, text, 0, 0, face(96, 800), '#0047AB');
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#FFFDF6';
      ctx.strokeText(text, 0, 0);
      ctx.fillStyle = '#0047AB';
      ctx.fillText(text, 0, 0);
      ctx.restore();
    }
  }

  function smoothPath(pts) {
    var out = [];
    var i, j;
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)];
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (j = 0; j < 12; j++) {
        var t = j / 12;
        var t2 = t * t;
        var t3 = t2 * t;
        out.push([
          0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
        ]);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  function pathLen(pts) {
    var c = [0];
    var i;
    for (i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return c;
  }
  function ptAt(pts, cum, f) {
    var L = cum[cum.length - 1] * clamp(f, 0, 1);
    var i = 1;
    while (i < cum.length - 1 && cum[i] < L) i++;
    var t = (L - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    return [
      lerp(pts[i - 1][0], pts[i][0], t),
      lerp(pts[i - 1][1], pts[i][1], t),
      Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])
    ];
  }
  function trim(ctx, pts, cum, f0, f1) {
    if (f1 - f0 <= 0.001) return;
    var L = cum[cum.length - 1];
    var a = L * f0;
    var b = L * f1;
    var s = ptAt(pts, cum, f0);
    ctx.beginPath();
    ctx.moveTo(s[0], s[1]);
    var i;
    for (i = 1; i < pts.length - 1; i++) if (cum[i] > a && cum[i] < b) ctx.lineTo(pts[i][0], pts[i][1]);
    var e = ptAt(pts, cum, f1);
    ctx.lineTo(e[0], e[1]);
    ctx.stroke();
  }
  var LINE = (function () {
    function map(p) {
      return [96 + (p[0] - 70) * (764 / 416), 1040 + (p[1] - 26) * (400 / 152)];
    }
    var raw = [[84, 158], [150, 126], [212, 146], [284, 86], [346, 108], [410, 60], [468, 34]].map(map);
    var axis = [[70, 26], [70, 178], [486, 178]].map(map);
    var a = smoothPath(raw);
    return { a: a, ac: pathLen(a), ax: axis, axc: pathLen(axis), peak: map([284, 86]) };
  })();
  function lineDraw(ctx, w, h, u) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.save();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 10;
    trim(ctx, LINE.ax, LINE.axc, 0, eIO(P(u, 0.15, 0.75)));
    var f1 = eIO(P(u, 0.45, 1.9));
    var f0 = eIO(P(u, 3.7, 4.5));
    ctx.strokeStyle = '#0047AB';
    ctx.lineWidth = 16;
    trim(ctx, LINE.a, LINE.ac, f0, f1);
    var ah = backOut(P(u, 1.9, 2.25), 2.5) * (1 - P(u, 4.2, 4.45));
    if (ah > 0.05) {
      var tip = ptAt(LINE.a, LINE.ac, 1);
      ctx.save();
      ctx.translate(tip[0], tip[1]);
      ctx.rotate(tip[2]);
      ctx.strokeStyle = '#0047AB';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(-36 * ah, -22 * ah);
      ctx.lineTo(8, 0);
      ctx.lineTo(-36 * ah, 22 * ah);
      ctx.stroke();
      ctx.restore();
    }
    if (f1 > 0.02 && f1 < 0.98) {
      var head = ptAt(LINE.a, LINE.ac, f1);
      ctx.fillStyle = '#FFE55C';
      ctx.beginPath();
      ctx.arc(head[0], head[1], 16, 0, Math.PI * 2);
      ctx.fill();
    }
    var cf = eIO(P(u, 2.15, 2.8));
    var cb = eIO(P(u, 3.55, 4.15));
    if (cf > cb) {
      ctx.strokeStyle = '#FFE55C';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(LINE.peak[0], LINE.peak[1], 46, -Math.PI / 2 + cb * Math.PI * 2, -Math.PI / 2 + cf * Math.PI * 2);
      ctx.stroke();
      ink(ctx, say('爆款点', 'The hit'), LINE.peak[0], LINE.peak[1] - 64, face(32, 700), '#111');
    }
    ctx.restore();
  }

  function maskReveal(ctx, w, h, u) {
    var lineY = 1240;
    var show = eIO(P(u, 0.35, 0.75)) * (1 - eIO(P(u, 4.2, 4.55)));
    var up = (1 - eOut5(P(u, 0.45, 1.1))) * 160 + backIn(P(u, 4.05, 4.4), 1.2) * -180;
    var dn = (1 - eOut5(P(u, 0.65, 1.3))) * -90 + eIn(P(u, 4.1, 4.45)) * 90;
    var title = say('AI 自动剪口播', 'AI cuts the talk');
    var sub = say('3 秒出一条爆款', 'A hook in 3 seconds');
    ctx.save();
    ctx.beginPath();
    ctx.rect(72, lineY + 8, 828, 220);
    ctx.clip();
    ink(ctx, title, 486, lineY + 90 + up, face(78, 800), '#16161c');
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.rect(72, lineY - 120, 828, 112);
    ctx.clip();
    ink(ctx, sub, 486, lineY - 48 + dn, face(42, 700), '#0047AB');
    ctx.restore();
    if (show > 0.01) {
      ctx.fillStyle = '#0047AB';
      rr(ctx, 486 - 340 * show, lineY - 6, 680 * show, 12, 6);
      ctx.fill();
    }
  }

  function typewriter(ctx, w, h, u) {
    var text = say('把这段口播剪成爆款', 'Cut this into a hook');
    var chars = Array.from(text);
    var t0 = 0.45;
    var dt = Math.min(0.22, 1.7 / chars.length);
    var done = t0 + chars.length * dt;
    var n = u < t0 ? 0 : Math.min(chars.length, Math.floor((u - t0) / dt) + 1);
    var x0 = 96;
    var y = 1188;
    var bw = 780;
    var bh = 150;
    var fade = P(u, 4.15, 4.6);
    ctx.save();
    ctx.globalAlpha = 1 - fade;
    ctx.translate(0, -70 * fade);
    ctx.fillStyle = 'rgba(22,22,28,0.82)';
    rr(ctx, x0, y, bw, bh, 32);
    ctx.fill();
    var font = face(56, 700);
    ctx.font = font;
    var cursorX = x0 + 36;
    var i;
    for (i = 0; i < n; i++) {
      var ch = chars[i];
      var age = u - (t0 + i * dt);
      var pop = 1 + 0.35 * Math.exp(-age * 16);
      var cw = ctx.measureText(ch).width;
      ctx.save();
      ctx.translate(cursorX + cw / 2, y + bh / 2);
      ctx.scale(pop, pop);
      ink(ctx, ch, 0, 0, font, '#FFFDF6');
      ctx.restore();
      cursorX += cw + 2;
    }
    var typing = u >= t0 - 0.05 && u < done + 0.15;
    var blink = typing ? 1 : (((u % 0.94) + 0.94) % 0.94 < 0.47 ? 1 : 0);
    if (blink && fade < 0.98) {
      ctx.fillStyle = '#FFE55C';
      rr(ctx, Math.min(cursorX + 8, x0 + bw - 28), y + 42, 6, 66, 3);
      ctx.fill();
    }
    ctx.restore();
  }

  function countUp(ctx, w, h, u) {
    var target = 2480;
    var p = P(u, 0.4, 2.7);
    var v = Math.round(target * (1 - Math.pow(1 - p, 4)));
    var landed = u - 2.7;
    var pop = 1 + (landed > 0 && landed < 1.2 ? 0.07 * Math.exp(-7 * landed) * Math.cos(15 * landed) : 0);
    var label = v.toLocaleString('en-US');
    var full = target.toLocaleString('en-US');
    var font = mono(150, 800);
    ctx.font = font;
    var dw = ctx.measureText('0').width;
    var cw = ctx.measureText(',').width;
    var tot = 0;
    var ch;
    for (ch of full) tot += ch === ',' ? cw : dw;
    var speed = p < 1 ? Math.pow(1 - p, 3) : 0;
    var cx = 520;
    var cy = 1160;
    var ar = spring(u - 0.35, 14, 7) * (1 - P(u, 4.3, 4.6));
    if (ar > 0.05) {
      ctx.save();
      ctx.translate(cx - tot / 2 - 80, cy + speed * 8 * Math.sin(u * 30));
      ctx.scale(ar, ar);
      ctx.fillStyle = '#0047AB';
      ctx.beginPath();
      ctx.arc(0, 0, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFE55C';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 16);
      ctx.lineTo(0, -16);
      ctx.moveTo(-14, -4);
      ctx.lineTo(0, -18);
      ctx.lineTo(14, -4);
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pop, pop);
    var x = tot / 2;
    var rev = Array.from(label).reverse();
    var i;
    for (i = 0; i < rev.length; i++) {
      var glyph = rev[i];
      var gw = glyph === ',' ? cw : dw;
      x -= gw;
      ink(ctx, glyph, x + gw / 2, 0, font, landed > 0 ? '#0047AB' : '#16161c');
    }
    ctx.restore();
    ink(ctx, say('条口播已自动剪完', 'talks cut'), 520, 1288, face(40, 700), '#16161c');
    var bar = 560 * (v / target);
    ctx.fillStyle = 'rgba(17,17,17,0.15)';
    rr(ctx, 240, 1348, 560, 18, 9);
    ctx.fill();
    ctx.fillStyle = '#0047AB';
    rr(ctx, 240, 1348, Math.max(18, bar), 18, 9);
    ctx.fill();
  }

  function kinetic(ctx, w, h, u) {
    var slot = 1.15;
    var n = Math.min(3, Math.floor(u / slot));
    var lu = u - n * slot;
    var words = [
      [say('拉满', 'PULL'), '#0047AB'],
      [say('弹起来', 'BOUNCE'), '#16161c'],
      [say('转一圈', 'SPIN'), '#0047AB'],
      [say('咚！', 'BOOM'), '#16161c']
    ];
    var out = P(lu, slot - 0.22, slot - 0.02);
    ctx.save();
    ctx.translate(486, 1200 - 50 * eIn(out));
    ctx.globalAlpha = 1 - out;
    var text = words[n][0];
    var col = words[n][1];
    var font = face(120, 800);
    if (n === 0) {
      var sp = spring(lu - 0.05, 12, 4.2);
      var sx = 0.3 + 0.7 * sp;
      ctx.scale(sx, 1 / Math.sqrt(Math.max(0.75, sx)));
      ink(ctx, text, 0, 0, font, col);
    } else if (n === 1) {
      var chars = Array.from(text);
      ctx.font = font;
      var widths = chars.map(function (ch) { return ctx.measureText(ch).width + 8; });
      var total = widths.reduce(function (s, v) { return s + v; }, 0);
      var x = -total / 2;
      chars.forEach(function (ch, i) {
        var tt = lu - 0.06 - i * 0.1;
        if (tt < 0) { x += widths[i]; return; }
        var y = -78 * Math.abs(Math.sin(Math.PI * tt / 0.4)) * Math.exp(-2.6 * tt);
        var near = Math.abs(Math.sin(Math.PI * tt / 0.4)) < 0.25 ? 1 : 0;
        var sq = 1 - 0.16 * near * Math.exp(-2.6 * tt);
        ctx.save();
        ctx.translate(x + widths[i] / 2, y);
        ctx.scale(2 - sq, sq);
        ink(ctx, ch, 0, 0, font, '#0047AB');
        ctx.restore();
        x += widths[i];
      });
    } else if (n === 2) {
      var spinChars = Array.from(text);
      ctx.font = font;
      var sw = spinChars.map(function (ch) { return ctx.measureText(ch).width + 6; });
      var st = sw.reduce(function (s, v) { return s + v; }, 0);
      var sx0 = -st / 2;
      spinChars.forEach(function (ch, i) {
        var tt = lu - 0.05 - i * 0.12;
        if (tt >= 0) {
          var q = backOut(P(tt, 0, 0.62), 1.3);
          ctx.save();
          ctx.translate(sx0 + sw[i] / 2, 0);
          ctx.rotate((1 - q) * -Math.PI * 2);
          ctx.scale(eOut(P(tt, 0, 0.25)), eOut(P(tt, 0, 0.25)));
          ink(ctx, ch, 0, 0, font, col);
          ctx.restore();
        }
        sx0 += sw[i];
      });
    } else {
      var hit = 0.18;
      var tt = lu - hit;
      var sc = tt < 0 ? lerp(3.4, 1, eIn(P(lu, 0.02, hit))) : 1;
      var dx = tt > 0 ? 14 * Math.exp(-9 * tt) * Math.sin(38 * tt) : 0;
      var sy = tt > 0 ? 1 - 0.2 * Math.exp(-11 * tt) : 1;
      if (tt > 0 && tt < 0.4) {
        var q = eOut(tt / 0.4);
        ctx.strokeStyle = '#FFE55C';
        ctx.lineWidth = 10 * (1 - q);
        ctx.lineCap = 'round';
        var i;
        for (i = 0; i < 8; i++) {
          var a = i / 8 * Math.PI * 2;
          var r0 = 150 + 80 * q;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * 0.55);
          ctx.lineTo(Math.cos(a) * (r0 + 36), Math.sin(a) * (r0 + 36) * 0.55);
          if (q < 0.97) ctx.stroke();
        }
      }
      ctx.translate(dx, 0);
      ctx.scale(sc * (2 - sy), sc * sy);
      ink(ctx, text, 0, 0, font, '#0047AB');
    }
    ctx.restore();
  }

  function flyIn(ctx, w, h, u) {
    var text = say('3 秒出片！', '3 seconds!');
    var font = face(88, 800);
    var tIn0 = 2.55;
    var tIn1 = 3.15;
    var tOut0 = 4.35;
    var tOut1 = 4.65;
    var rest = 430;
    var travel = 760;
    var moving = 0;
    var p = 0;
    var pos = 0;
    if (u < tIn0) pos = 0;
    else if (u < tIn1) { p = P(u, tIn0, tIn1); pos = EZ(p); moving = 1; }
    else if (u < tOut0) pos = 1;
    else if (u < tOut1) { p = P(u, tOut0, tOut1); pos = 1 - EZ(p); moving = -1; }
    else return;
    var vel = 0;
    if (moving) vel = Math.abs(EZ(Math.min(1, p + 0.01)) - EZ(Math.max(0, p - 0.01))) / 0.02;
    var vn = clamp(vel / 3.6, 0, 1);
    var x = rest - travel + pos * travel;
    var y = 1200;
    ctx.save();
    ctx.font = font;
    var i;
    if (vn > 0.05) {
      ctx.lineCap = 'round';
      [[-28, '#FFE55C', 1], [0, '#0047AB', 1.15], [28, '#FFE55C', 0.8]].forEach(function (row) {
        ctx.strokeStyle = row[1];
        ctx.globalAlpha = 0.9 * vn;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(x - moving * 80, y + row[0]);
        ctx.lineTo(x - moving * (80 + 150 * vn * row[2]), y + row[0]);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }
    for (i = 4; i >= 1; i--) {
      var gp = 0;
      var gu = u - i * 0.035;
      if (gu >= tIn0 && gu < tIn1) gp = EZ(P(gu, tIn0, tIn1));
      else if (gu >= tIn1 && gu < tOut0) gp = 1;
      else if (gu >= tOut0 && gu < tOut1) gp = 1 - EZ(P(gu, tOut0, tOut1));
      var gx = rest - travel + gp * travel;
      if (Math.abs(gx - x) > 4) {
        ctx.globalAlpha = 0.06 + 0.04 * (5 - i);
        ink(ctx, text, gx, y, font, '#0047AB');
      }
    }
    ctx.globalAlpha = 1;
    var sx = 1 + 0.5 * vn;
    var sy = 1 - 0.2 * vn;
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#FFFDF6';
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText(text, 0, 0);
    ctx.fillStyle = '#0047AB';
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  function overshoot(ctx, w, h, u) {
    var cx = 486;
    var cy = 1400;
    var R = 250;
    var goal = 0.72;
    var v;
    if (u < 0.35) v = 0;
    else if (u < 3.6) v = goal * (1 - Math.exp(-4.6 * (u - 0.35)) * Math.cos(10.5 * (u - 0.35)));
    else v = goal * Math.exp(-7.5 * (u - 3.6)) * Math.cos(8.5 * (u - 3.6));
    var ang = function (x) { return Math.PI + x * Math.PI; };
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(17,17,17,0.18)';
    ctx.lineWidth = 36;
    ctx.beginPath();
    ctx.arc(cx, cy, R, ang(0), ang(1));
    ctx.stroke();
    if (v > 0.01) {
      ctx.strokeStyle = '#0047AB';
      ctx.beginPath();
      ctx.arc(cx, cy, R, ang(0), ang(Math.max(0, Math.min(v, goal))));
      ctx.stroke();
    }
    if (v > goal + 0.004) {
      ctx.strokeStyle = '#FFE55C';
      ctx.beginPath();
      ctx.arc(cx, cy, R, ang(goal), ang(v));
      ctx.stroke();
    }
    var ta = ang(goal);
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ta) * (R - 28), cy + Math.sin(ta) * (R - 28));
    ctx.lineTo(cx + Math.cos(ta) * (R + 18), cy + Math.sin(ta) * (R + 18));
    ctx.stroke();
    var a = ang(v);
    ctx.strokeStyle = '#16161c';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * (R - 36), cy + Math.sin(a) * (R - 36));
    ctx.stroke();
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 6;
    ctx.stroke();
    ink(ctx, '100%', cx, cy + 78, face(42, 800), '#16161c');
    ctx.restore();
  }

  function squash(ctx, w, h, u) {
    var T = 1.175;
    var q = ((u % T) + T) % T / T;
    var c = 0.1;
    var floor = 1400;
    var R = 70;
    var hop = 150;
    var x = 486 + 100 * Math.sin(u / 5 * Math.PI * 2);
    var sy;
    var yb;
    if (q < c || q > 1 - c) {
      var d = (q < c ? q : 1 - q) / c;
      sy = lerp(0.52, 1.28, d * d);
      yb = floor;
    } else {
      var qq = (q - c) / (1 - 2 * c);
      var sp = Math.abs(2 * qq - 1);
      yb = floor - hop * (1 - sp * sp);
      sy = 1 + 0.28 * Math.pow(sp, 3);
    }
    var sx = 1 / sy;
    ctx.save();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(180, floor);
    ctx.lineTo(820, floor);
    ctx.stroke();
    var dq = q < 0.5 ? q : q - 1;
    if (Math.abs(dq) < 0.16 && dq > -0.02) {
      var t = (dq + 0.02) / 0.18;
      ctx.strokeStyle = '#FFE55C';
      ctx.lineWidth = 8 * (1 - t);
      ctx.lineCap = 'round';
      [-1, 1].forEach(function (s) {
        ctx.beginPath();
        ctx.moveTo(x + s * (70 + 30 * t), floor - 8 - 12 * t);
        ctx.lineTo(x + s * (96 + 48 * t), floor - 16 - 24 * t);
        if (t < 0.97) ctx.stroke();
      });
    }
    ctx.translate(x, yb);
    ctx.scale(sx, sy);
    ctx.fillStyle = '#0047AB';
    ctx.beginPath();
    ctx.arc(0, -R, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ctx.restore();
    ink(ctx, say('节奏感拉满！', 'Full bounce!'), 486, 1280, face(40, 800), '#16161c');
  }

  var MORPH = (function () {
    var N = 160;
    var R = 130;
    function mk(fn) {
      var a = [];
      var i;
      for (i = 0; i < N; i++) a.push(fn(i / N));
      return a;
    }
    var play = mk(function (t) {
      var a = t * Math.PI * 2 - Math.PI / 2;
      var c = Math.cos(a);
      var s = Math.sin(a);
      var ring = R * 0.92;
      var tri = 1 / Math.max(Math.abs(c * 0.85), Math.abs(s));
      return [c * lerp(ring, Math.min(tri, R * 1.05) * 0.72, 0.35), s * lerp(ring, Math.min(tri, R * 1.05) * 0.72, 0.35)];
    });
    var star = mk(function (t) {
      var seg = 1 / 10;
      var j = Math.floor(t / seg);
      var f = (t - j * seg) / seg;
      var ro = R * 1.15;
      var ri = R * 0.5;
      var a0 = j * Math.PI / 5 - Math.PI / 2;
      var a1 = (j + 1) * Math.PI / 5 - Math.PI / 2;
      var r0 = j % 2 ? ri : ro;
      var r1 = j % 2 ? ro : ri;
      return [lerp(Math.cos(a0) * r0, Math.cos(a1) * r1, f), lerp(Math.sin(a0) * r0, Math.sin(a1) * r1, f)];
    });
    var heart = mk(function (t) {
      var a = t * Math.PI * 2;
      var s = R / 17;
      return [16 * Math.pow(Math.sin(a), 3) * s, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s];
    });
    return [play, star, heart];
  })();
  function shapeMorph(ctx, w, h, u) {
    var T = 5 / 3;
    var i = Math.min(2, Math.floor(u / T));
    var lu = u - i * T;
    var pr = P(lu, T - 0.58, T - 0.04);
    var p = backOut(pr, 1.6);
    var A = MORPH[i];
    var B = MORPH[(i + 1) % 3];
    var pulse = 1 + 0.07 * Math.sin(Math.PI * pr);
    ctx.save();
    ctx.translate(486, 1220);
    ctx.scale(pulse, pulse);
    ctx.beginPath();
    var j;
    for (j = 0; j < A.length; j++) {
      var x = lerp(A[j][0], B[j][0], p);
      var y = lerp(A[j][1], B[j][1], p);
      if (j) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = '#0047AB';
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function liquidPos(uu) {
    var u = ((uu % 5) + 5) % 5;
    var p;
    var mvp = 0;
    if (u < 0.35) p = 0;
    else if (u < 1.45) { mvp = P(u, 0.35, 1.45); p = LQ(mvp); }
    else if (u < 2.7) p = 1;
    else if (u < 3.8) { mvp = P(u, 2.7, 3.8); p = 1 - LQ(mvp); }
    else p = 0;
    return [80 + p * 400, 150 - 34 * Math.sin(Math.PI * mvp)];
  }
  function liquidMotion(ctx, w, h, u) {
    var blobs = [];
    var i;
    for (i = 0; i < 8; i++) {
      var pos = liquidPos(u - i * 0.065);
      blobs.push([pos[0], pos[1] + (i ? 8 * Math.sin(u * 2.6 + i) : 0), lerp(52, 16, i / 7)]);
    }
    for (i = 0; i < 3; i++) {
      var head = liquidPos(u - 0.1);
      var a = i * 2.2 + 0.6;
      var d = 40 + 36 * (0.5 - 0.5 * Math.cos(u / 5 * Math.PI * 4 + i * 2.1));
      blobs.push([head[0] + Math.cos(a) * d, head[1] + Math.sin(a) * d * 0.75, 16 - i * 3]);
    }
    var painted = goo('liquid-motion', 760, 300, 9, function (g) {
      blobs.forEach(function (b) {
        g.beginPath();
        g.arc(b[0], b[1], b[2], 0, Math.PI * 2);
        g.fill();
      });
    }, function (g) {
      var gr = g.createLinearGradient(0, 0, 760, 300);
      gr.addColorStop(0, '#7AA2E3');
      gr.addColorStop(0.55, '#0047AB');
      gr.addColorStop(1, '#001E4D');
      g.fillStyle = gr;
      g.fillRect(0, 0, 760, 300);
    });
    ctx.drawImage(painted, 140, 1080);
  }

  function trail(ctx, w, h, u) {
    var x0 = 140;
    var x1 = 860;
    var y0 = 1360;
    var y1 = 1100;
    var th = (u / 5) * Math.PI * 2;
    var pt = function (a) {
      var f = (Math.sin(a) + 1) / 2;
      return [lerp(x0, x1, f), lerp(y0, y1, f) + 36 * Math.sin(2 * a)];
    };
    var i;
    for (i = 12; i >= 1; i--) {
      var p = pt(th - i * 0.11);
      var f = i / 12;
      ctx.globalAlpha = 0.85 * (1 - f) + 0.05;
      ctx.fillStyle = '#0047AB';
      ctx.beginPath();
      ctx.arc(p[0], p[1], lerp(28, 8, f), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    var head = pt(th);
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.arc(head[0], head[1], 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
  }

  var PARTS = (function () {
    var R = rand(15);
    var a = [];
    var i;
    for (i = 0; i < 70; i++) {
      a.push({
        T: 1.6 + R() * 0.6,
        ph: R() * 5,
        vx: (R() - 0.5) * 380,
        vy: -(420 + R() * 180),
        sz: 10 + R() * 12,
        kind: i % 3,
        spin: (R() - 0.5) * 8
      });
    }
    return a;
  })();
  function particles(ctx, w, h, u) {
    var X = 486;
    var Y = 1460;
    var G = 470;
    ctx.save();
    PARTS.forEach(function (p) {
      var t = ((u + p.ph) % p.T + p.T) % p.T;
      var life = Math.min(p.T, 1.35);
      if (t > life) return;
      var x = X + p.vx * t;
      var y = Y + p.vy * t + 0.5 * G * t * t;
      if (y < 1120 || x < 80 || x > 900) return;
      var alpha = Math.min(1, t / 0.06) * (1 - smooth(P(t, life * 0.7, life)));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(t * p.spin);
      ctx.fillStyle = p.kind === 1 ? '#FFE55C' : '#0047AB';
      if (p.kind === 0) {
        ctx.beginPath();
        ctx.arc(0, 0, p.sz, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 1) ctx.fillRect(-p.sz, -p.sz, p.sz * 2, p.sz * 2);
      else {
        ctx.beginPath();
        ctx.moveTo(0, -p.sz * 1.2);
        ctx.lineTo(p.sz, p.sz);
        ctx.lineTo(-p.sz, p.sz);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    });
    ctx.restore();
    ctx.fillStyle = 'rgba(22,22,28,0.88)';
    rr(ctx, 120, 1128, 760, 120, 28);
    ctx.fill();
    ink(ctx, say('关注我，每天学一招', 'Follow for one tip a day'), 500, 1188, face(40, 800), '#FFFDF6');
  }

  function scenePair(extras) {
    return {
      a: (extras && extras.plateA) || videoOf(extras),
      b: videoOf(extras)
    };
  }
  function runTrans(ctx, w, h, u, extras, fn) {
    if (u < 3 || u > 4.45) {
      drawLive(ctx, w, h, extras);
      return;
    }
    var pair = scenePair(extras);
    fn(ctx, w, h, P(u, 3, 4.35), pair.a, pair.b);
  }

  function maskTrans(ctx, w, h, u, extras) {
    runTrans(ctx, w, h, u, extras, function (k, w, h, p, A, B) {
      var e = eIO(p);
      drawPlate(k, A, w, h);
      if (e <= 0) return;
      var cx = 540;
      var cy = 1100;
      var r = lerp(8, 1400, e);
      k.save();
      k.beginPath();
      k.arc(cx, cy, r, 0, Math.PI * 2);
      k.clip();
      drawPlate(k, B, w, h);
      k.restore();
      if (e < 0.98) {
        k.strokeStyle = '#fff';
        k.lineWidth = 7;
        k.beginPath();
        k.arc(cx, cy, r, 0, Math.PI * 2);
        k.stroke();
      }
    });
  }

  function shapeTrans(ctx, w, h, u, extras) {
    runTrans(ctx, w, h, u, extras, function (k, w, h, p, A, B) {
      var p1 = P(p, 0, 0.48);
      var p2 = P(p, 0.5, 1);
      drawPlate(k, p1 >= 1 ? B : A, w, h);
      var N = 6;
      var cols = ['#0047AB', '#FFE55C', '#7AA2E3', '#111111', '#0047AB', '#FFE55C'];
      var sk = 160;
      var i;
      for (i = 0; i < N; i++) {
        var d = i * 0.14;
        var e1 = eIO(clamp((p1 - d) / 0.7, 0, 1));
        var e2 = eIO(clamp((p2 - d) / 0.7, 0, 1));
        if (e1 <= 0 || e2 >= 1) continue;
        var bh = h / N + 2;
        var y = i * h / N;
        var span = w + sk + 40;
        var xa = -sk + e2 * span;
        var xb = -sk + e1 * span;
        k.fillStyle = cols[i];
        k.beginPath();
        k.moveTo(xa + sk, y);
        k.lineTo(xb + sk, y);
        k.lineTo(xb, y + bh);
        k.lineTo(xa, y + bh);
        k.closePath();
        k.fill();
      }
    });
  }

  var DRIPS = (function () {
    return [0, 1].map(function (s) {
      var R = rand(190 + s * 7);
      var a = [];
      var i;
      for (i = 0; i < 7; i++) a.push({ x: 80 + i * 140 + (R() - 0.5) * 40, len: 60 + R() * 160, wd: 20 + R() * 35 });
      return a;
    });
  })();
  function liquidShape(g, p, set, u) {
    g.save();
    g.setTransform(0.5, 0, 0, 0.5, 0, 0);
    var w = 1080;
    var h = 1920;
    var base = lerp(-200, 2100, p);
    var amp = Math.sin(Math.PI * clamp(p * 1.1, 0, 1));
    g.beginPath();
    g.moveTo(-20, -40);
    var x;
    for (x = -20; x <= w + 20; x += 16) {
      g.lineTo(x, base + amp * (28 * Math.sin(x * 0.01 + u * 3 + set) + 16 * Math.sin(x * 0.024 + u * 4)));
    }
    g.lineTo(w + 20, -40);
    g.closePath();
    g.fill();
    DRIPS[set].forEach(function (d) {
      var L = d.len * (0.25 + amp);
      g.beginPath();
      g.rect(d.x - d.wd, base - 20, d.wd * 2, L);
      g.fill();
      g.beginPath();
      g.arc(d.x, base + L, d.wd, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();
  }
  function liquidTrans(ctx, w, h, u, extras) {
    runTrans(ctx, w, h, u, extras, function (k, w, h, p, A, B) {
      var p1 = eIOs(P(p, 0, 0.78));
      var p2 = eIOs(P(p, 0.22, 1));
      drawPlate(k, A, w, h);
      if (p1 > 0 && p2 < 1) {
        var dye = goo('liquid-a', 540, 960, 3.5, function (g) { liquidShape(g, p1, 0, u); }, function (g) {
          g.fillStyle = '#0047AB';
          g.fillRect(0, 0, 540, 960);
        });
        k.drawImage(dye, 0, 0, w, h);
      }
      if (p2 >= 1) drawPlate(k, B, w, h);
      else if (p2 > 0) {
        var next = goo('liquid-b', 540, 960, 3.5, function (g) { liquidShape(g, p2, 1, u + 1); }, function (g) {
          if (B && B.readyState >= 2) g.drawImage(B, 0, 0, 540, 960);
          else g.fillStyle = '#16161c', g.fillRect(0, 0, 540, 960);
        });
        k.drawImage(next, 0, 0, w, h);
      }
    });
  }

  function zoomThrough(ctx, w, h, u, extras) {
    var cx = 540;
    var cy = 1150;
    var hole = 70;
    if (u < 3 || u > 4.45) {
      drawLive(ctx, w, h, extras);
      ctx.save();
      ctx.strokeStyle = '#FFE55C';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, hole, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0047AB';
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy - 28);
      ctx.lineTo(cx + 30, cy);
      ctx.lineTo(cx - 16, cy + 28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }
    var pair = scenePair(extras);
    var p = eIn(P(u, 3, 3.9)) * 0.8 + eOut(P(u, 3.9, 4.4)) * 0.2;
    var Smax = 14;
    var s = Math.pow(Smax, p);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.translate(-cx, -cy);
    drawPlate(ctx, pair.a, w, h);
    ctx.beginPath();
    ctx.arc(cx, cy, hole, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(cx, cy);
    ctx.scale(1 / Smax, 1 / Smax);
    ctx.translate(-cx, -cy);
    drawPlate(ctx, pair.b, w, h);
    ctx.restore();
  }

  function flip(ctx, w, h, u) {
    var pr = P(u, 2.3, 3.3);
    var th = Math.PI * backOut(pr, 1.5);
    var c = Math.cos(th);
    var front = c >= 0;
    var faceA = front ? say('剪辑前', 'Before') : say('剪辑后', 'After');
    var faceB = front ? say('手动剪 2 小时', '2 hours by hand') : say('AI 3 分钟', '3 minutes with AI');
    var FW = 780;
    var FH = 360;
    var bag = canvasBag('flip', FW, FH);
    var g = bag.ga;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, FW, FH);
    g.fillStyle = front ? '#FFFDF6' : '#0047AB';
    window.CutcipeKit.rr(g, 0, 0, FW, FH, 36);
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = '#111';
    g.stroke();
    g.font = face(72, 800);
    g.fillStyle = front ? '#16161c' : '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(faceA, FW / 2, 130);
    g.font = face(48, 700);
    g.fillText(faceB, FW / 2, 230);
    var ww = FW * Math.abs(c) * (1 + 0.08 * Math.sin(Math.PI * pr));
    var lift = 8 * Math.sin(Math.PI * pr);
    var per = 0.2 * Math.sin(th) * (front ? 1 : -1);
    var X = 486;
    var Y = 1240;
    var step = 4;
    var sx;
    for (sx = 0; sx < FW; sx += step) {
      var f = sx / FW;
      var dx = X - ww / 2 + f * ww;
      var hh = FH * (1 + 0.08 * Math.sin(Math.PI * pr)) * (1 + per * (f - 0.5) * 2);
      ctx.drawImage(bag.a, sx, 0, step, FH, dx, Y - hh / 2 - lift, Math.max(1, ww / FW * step + 0.5), hh);
    }
  }

  function lightSweep(ctx, w, h, u) {
    var lu = u % 2.4;
    var p = eIOs(P(lu, 0.35, 1.35));
    var x = 120;
    var y = 1120;
    var bw = 760;
    var bh = 150;
    ctx.save();
    ctx.fillStyle = '#0047AB';
    rr(ctx, x, y, bw, bh, 32);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ink(ctx, say('AI 自动剪口播', 'AI cuts the talk'), x + bw / 2 - 10, y + bh / 2, face(52, 800), '#fff');
    if (p > 0 && p < 1) {
      ctx.save();
      rr(ctx, x, y, bw, bh, 32);
      ctx.clip();
      ctx.translate(lerp(x - 160, x + bw + 160, p), y + bh / 2);
      ctx.rotate(0.42);
      var gr = ctx.createLinearGradient(-90, 0, 90, 0);
      gr.addColorStop(0, 'rgba(255,255,255,0)');
      gr.addColorStop(0.5, 'rgba(255,255,255,0.72)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(-90, -200, 180, 400);
      ctx.restore();
    }
    var spark = lu - 1.4;
    if (spark > 0 && spark < 0.6) {
      var q = spark / 0.6;
      var sc = Math.sin(Math.PI * q);
      ctx.save();
      ctx.translate(x + bw - 28, y + 18);
      ctx.rotate(q);
      ctx.fillStyle = '#FFE55C';
      ctx.beginPath();
      var i;
      for (i = 0; i < 8; i++) {
        var a = i / 8 * Math.PI * 2;
        var r = i % 2 ? 8 * sc : 28 * sc;
        var px = Math.cos(a) * r;
        var py = Math.sin(a) * r;
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  var GLITCH = (function () {
    var R = rand(231);
    var st = [];
    var s, i;
    for (s = 0; s < 8; s++) {
      var slices = [];
      var n = 2 + Math.floor(R() * 3);
      for (i = 0; i < n; i++) slices.push({ y: Math.floor(R() * 220), h: 16 + Math.floor(R() * 36), dx: Math.round((R() < 0.5 ? -1 : 1) * (24 + R() * 76)) });
      var bars = [];
      for (i = 0; i < 3; i++) bars.push({ x: 80 + R() * 700, y: 20 + R() * 200, w: 40 + R() * 120, h: 8 + R() * 10 });
      st.push({ slices: slices, bars: bars, rgb: 10 + Math.round(R() * 12) });
    }
    return st;
  })();
  function glitch(ctx, w, h, u) {
    var text = say('卡？不存在的！', 'No lag!');
    var step = 0.14;
    var si = -1;
    if (u >= 2.55 && u < 2.55 + step * 5) si = Math.floor((u - 2.55) / step);
    var bag = canvasBag('glitch', 860, 280);
    var g = bag.ga;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, 860, 280);
    g.font = face(100, 800);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 12;
    g.strokeStyle = '#FFFDF6';
    g.strokeText(text, 430, 150);
    g.fillStyle = '#16161c';
    g.fillText(text, 430, 150);
    ctx.save();
    if (si < 0) {
      ctx.drawImage(bag.a, 110, 1080);
      ctx.restore();
      return;
    }
    var S = GLITCH[si % GLITCH.length];
    var tint = bag.gb;
    function stamp(color, dx, dy) {
      tint.setTransform(1, 0, 0, 1, 0, 0);
      tint.clearRect(0, 0, 860, 280);
      tint.drawImage(bag.a, 0, 0);
      tint.globalCompositeOperation = 'source-in';
      tint.fillStyle = color;
      tint.fillRect(0, 0, 860, 280);
      tint.globalCompositeOperation = 'source-over';
      ctx.drawImage(bag.b, 110 + dx, 1080 + dy);
    }
    stamp('#0047AB', -S.rgb, 3);
    stamp('#1AA6B8', S.rgb, -3);
    ctx.drawImage(bag.a, 110, 1080);
    S.slices.forEach(function (sl) {
      ctx.drawImage(bag.a, 0, sl.y, 860, sl.h, 110 + sl.dx, 1080 + sl.y, 860, sl.h);
    });
    S.bars.forEach(function (b, i) {
      ctx.fillStyle = i === 1 ? '#1AA6B8' : '#FFE55C';
      ctx.fillRect(b.x, 1080 + b.y, b.w, b.h);
    });
    ctx.restore();
  }

  function impact(ctx, w, h, u, extras) {
    var tI = 2.7;
    var tau = u - tI;
    var y;
    if (u < 2.35) y = 700;
    else if (u < tI) y = lerp(700, 1180, eIn(P(u, 2.35, tI)));
    else y = 1180;
    var dx = 0;
    var dy = 0;
    var rot = 0;
    if (tau > 0 && tau < 1.1) {
      var e = Math.exp(-5 * tau);
      var ph = Math.PI * 2 * 5 * tau;
      dx = 30 * e * Math.sin(ph);
      dy = 22 * e * Math.cos(ph * 1.3);
      rot = 0.019 * e * Math.sin(ph + 0.6);
    }
    ctx.save();
    ctx.translate(w / 2 + dx, h / 2 + dy);
    ctx.rotate(rot);
    ctx.scale(1.04, 1.04);
    ctx.translate(-w / 2, -h / 2);
    drawLive(ctx, w, h, extras);
    ctx.restore();
    var sq = tau > 0 && tau < 0.28 ? 1 - 0.22 * Math.sin(tau / 0.28 * Math.PI) : (u < tI && u > 2.35 ? 1.12 : 1);
    var text = say('重磅！', 'DROP!');
    ctx.save();
    ctx.translate(486, y + 120);
    ctx.scale(2 - sq, sq);
    ctx.fillStyle = '#FFE55C';
    rr(ctx, -320, -120, 640, 240, 32);
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ink(ctx, text, 0, -8, face(120, 800), '#16161c');
    ctx.restore();
    if (tau > 0 && tau < 0.5) {
      var q = eOut(tau / 0.5);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 8 * (1 - q);
      ctx.lineCap = 'round';
      var i;
      for (i = 0; i < 6; i++) {
        var s = i % 2 ? 1 : -1;
        var a = -0.2 - Math.floor(i / 2) * 0.28;
        var r0 = 180 + 70 * q;
        ctx.beginPath();
        ctx.moveTo(486 + s * Math.cos(a) * r0, y + 200 + Math.sin(a) * 30);
        ctx.lineTo(486 + s * Math.cos(a) * (r0 + 40), y + 210 + Math.sin(a) * 40);
        if (q < 0.97) ctx.stroke();
      }
    }
  }

  window.CutcipeMotion = {
    caption: [typewriter],
    keyword: [burst, kinetic, flyIn, glitch, impact],
    titlebar: [maskReveal, lightSweep],
    transition: [maskTrans, shapeTrans, liquidTrans, zoomThrough],
    sticker: [popIn, squash, shapeMorph, liquidMotion, trail],
    data: [lineDraw, countUp, overshoot],
    points: [stagger, flip],
    cta: [particles]
  };
})();
