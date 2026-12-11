/* Adapted from motion-prompt pack "camera". MIT License (c) 2026 Shohei Ohtaki.
   https://github.com/showheyohtaki/motion-prompt
   Tracking, orbit, crane, dolly zoom, rack focus, FPV, time-lapse, match cut,
   J-cut and L-cut are omitted. Chinese type is Noto Sans SC. Mono is Noto Sans Mono. */
(function () {
  'use strict';

  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var P = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var eIO = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var eIOs = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  var eOut = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
  function say(zh, en) { return window.CUTCIPE_LANG === 'en' ? en : zh; }
  function sc(size, weight) {
    var family = window.CUTCIPE_LANG === 'en'
      ? '"Bricolage Grotesque", sans-serif'
      : '"Noto Sans SC", sans-serif';
    return (weight || 700) + ' ' + size + 'px ' + family;
  }
  function mono(size, weight) {
    return (weight || 600) + ' ' + size + 'px "Noto Sans Mono", "Bricolage Grotesque", monospace';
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
  function stillOf(extras, mark) {
    var bag = extras && extras.stills;
    if (bag && bag[mark]) return bag[mark];
    var video = videoOf(extras);
    if (video && video.readyState >= 2) return video;
    return null;
  }
  function blit(ctx, src, w, h) {
    if (!src) {
      ctx.fillStyle = '#16161c';
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.drawImage(src, 0, 0, w, h);
  }
  function frame(ctx, src, w, h, opts) {
    opts = opts || {};
    var zoom = opts.zoom || 1;
    var x = opts.x || 0;
    var y = opts.y || 0;
    var rot = opts.rot || 0;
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
    ctx.rotate(rot);
    ctx.scale(zoom, zoom);
    ctx.translate(-fx, -fy);
    blit(ctx, src, w, h);
    ctx.restore();
  }
  function tag(ctx, text, x, y, font, color) {
    ctx.font = font;
    var tw = ctx.measureText(text).width;
    var th = 48;
    rr(ctx, x, y, tw + 28, th, 12);
    ctx.fillStyle = 'rgba(22,22,28,0.82)';
    ctx.fill();
    ink(ctx, text, x + 14 + tw / 2, y + th / 2, font, color || '#FFE55C');
  }

  var TAPE_N = 48;
  var tape = [];
  var tapeI = 0;
  var tapeLast = -1;
  (function () {
    var i;
    for (i = 0; i < TAPE_N; i++) {
      var canvas = document.createElement('canvas');
      canvas.width = 540;
      canvas.height = 960;
      tape.push({ canvas: canvas, g: canvas.getContext('2d'), t: -1 });
    }
  })();
  function noteTape(video, t) {
    if (!video || video.readyState < 2 || !video.videoWidth) return;
    if (tapeLast >= 0 && Math.abs(t - tapeLast) < 0.028) return;
    tapeLast = t;
    var slot = tape[tapeI % TAPE_N];
    tapeI += 1;
    slot.g.setTransform(1, 0, 0, 1, 0, 0);
    slot.g.drawImage(video, 0, 0, 540, 960);
    slot.t = t;
  }
  function blendAt(ctx, w, h, sourceT, video) {
    var prev = null;
    var next = null;
    var i;
    for (i = 0; i < TAPE_N; i++) {
      var slot = tape[i];
      if (slot.t < 0) continue;
      if (slot.t <= sourceT && (!prev || slot.t > prev.t)) prev = slot;
      if (slot.t >= sourceT && (!next || slot.t < next.t)) next = slot;
    }
    if (!prev && !next) {
      frame(ctx, video, w, h, {});
      return;
    }
    var base = prev || next;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(base.canvas, 0, 0, w, h);
    if (prev && next && next !== prev && next.t > prev.t) {
      var alpha = clamp((sourceT - prev.t) / (next.t - prev.t), 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(next.canvas, 0, 0, w, h);
      ctx.restore();
    }
  }

  function pan(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var p = eIO(P(u, 0.85, 2.15));
    var x = lerp(-60, 60, p);
    frame(ctx, video, w, h, { zoom: 1.12, x: x, y: 0 });
    if (p > 0.02) tag(ctx, say('横摇 Pan', 'Pan'), 84, 308, sc(36, 700), '#FFE55C');
  }

  function tilt(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var p = eIO(P(u, 2.35, 3.55));
    var y = lerp(-50, 50, p);
    frame(ctx, video, w, h, { zoom: 1.1, x: 0, y: y });
    if (u > 2.3 && u < 4.3) tag(ctx, say('竖摇 Tilt', 'Tilt'), 84, 308, sc(36, 700), '#FFE55C');
  }

  function dollyIn(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var p = eIO(P(u, 1.05, 2.35));
    var zoom = lerp(1, 1.32, p);
    frame(ctx, video, w, h, { zoom: zoom, fx: 540, fy: 640 });
    if (p > 0.02 && p < 0.92) {
      var slide = eOut(P(p, 0.05, 0.7));
      ctx.save();
      ctx.globalAlpha = 0.38 * (1 - slide);
      ctx.fillStyle = '#FFE55C';
      ctx.filter = 'blur(16px)';
      rr(ctx, lerp(20, -240, slide), 420, 150, 1100, 36);
      ctx.fill();
      ctx.filter = 'none';
      ctx.restore();
    }
    if (p > 0.15) tag(ctx, say('越推越近，重点来了', 'Closer on the point'), 96, 1120, sc(40, 800), '#FFE55C');
  }

  function zoomIn(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var p = eOut(P(u, 2.55, 3.25));
    var zoom = lerp(1, 1.3, p);
    frame(ctx, video, w, h, { zoom: zoom, fx: 540, fy: 640 });
    if (p > 0.05) tag(ctx, '24mm → 87mm', 84, 308, mono(32, 700), '#FFE55C');
  }

  function handheld(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var t = u;
    var x = Math.sin(t * 1.7) * 11 + Math.sin(t * 3.1 + 1.2) * 6 + Math.sin(t * 5.3 + 0.4) * 3;
    var y = Math.sin(t * 1.3 + 0.7) * 9 + Math.sin(t * 2.7 + 2.1) * 5 + Math.sin(t * 4.9) * 2.5;
    var rot = (Math.sin(t * 1.1 + 0.3) * 0.9 + Math.sin(t * 2.3 + 1.1) * 0.45 + Math.sin(t * 3.7) * 0.22) * Math.PI / 180;
    frame(ctx, video, w, h, { zoom: 1.08, x: x, y: y, rot: rot });
    tag(ctx, say('手持 Handheld', 'Handheld'), 84, 308, sc(34, 700), '#FFE55C');
  }

  function dutch(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var deg = 12 * eIO(P(u, 0.9, 2.0)) * (1 - eIO(P(u, 4.15, 4.7)));
    var th = deg * Math.PI / 180;
    var c = Math.abs(Math.cos(th));
    var s = Math.abs(Math.sin(th));
    var cover = Math.max(c + s * (h / w), c + s * (w / h)) * 1.03;
    frame(ctx, video, w, h, { zoom: Math.max(1.04, cover), rot: -th });
    if (deg > 0.4) tag(ctx, '∠ ' + Math.round(deg) + '°', 84, 308, sc(34, 700), '#FFE55C');
  }

  function slowMotion(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var t0 = 2.15;
    var t1 = 3.45;
    if (video) noteTape(video, video.currentTime || u);
    if (u < t0 || u > t1) {
      frame(ctx, video, w, h, {});
      return;
    }
    var source = t0 + (u - t0) * 0.5;
    blendAt(ctx, w, h, source, video);
    tag(ctx, say('慢动作 ×0.5', 'Slow ×0.5'), 560, 308, sc(32, 700), '#FFE55C');
  }

  function speedAt(u) {
    if (u < 1.15) return 1;
    if (u < 1.7) return 2.4;
    if (u < 2.45) return lerp(2.4, 0.25, eIOs(P(u, 1.7, 2.45)));
    if (u < 3.45) return 0.25;
    if (u < 4.05) return lerp(0.25, 1, eIOs(P(u, 3.45, 4.05)));
    return 1;
  }

  function speedRamp(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    if (video) noteTape(video, video.currentTime || u);
    var rate = speedAt(u);
    if (u >= 1.7 && u < 3.5) {
      var source = 1.7 + (u - 1.7) * 0.35;
      blendAt(ctx, w, h, source, video);
    } else frame(ctx, video, w, h, {});
    var x0 = 96;
    var y0 = 1188;
    var gw = 280;
    var gh = 150;
    rr(ctx, x0, y0, gw, gh, 18);
    ctx.fillStyle = 'rgba(22,22,28,0.82)';
    ctx.fill();
    ctx.strokeStyle = '#FFE55C';
    ctx.lineWidth = 5;
    ctx.beginPath();
    var i;
    for (i = 0; i <= 24; i++) {
      var tu = lerp(1.1, 4.1, i / 24);
      var sp = speedAt(tu);
      var px = x0 + 16 + (gw - 32) * (i / 24);
      var py = y0 + gh - 28 - (sp / 2.4) * (gh - 52);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    var here = clamp((u - 1.1) / 3, 0, 1);
    var hx = x0 + 16 + (gw - 32) * here;
    var hy = y0 + gh - 28 - (rate / 2.4) * (gh - 52);
    ctx.fillStyle = '#0047AB';
    ctx.beginPath();
    ctx.arc(hx, hy, 10, 0, Math.PI * 2);
    ctx.fill();
    ink(ctx, '×' + rate.toFixed(2), x0 + gw / 2, y0 + 22, mono(22, 700), '#FFFDF6');
  }

  function freezeFrame(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    if (video) noteTape(video, video.currentTime || u);
    var t0 = 2.25;
    var t1 = 3.35;
    var on = u >= t0 && u <= t1;
    if (on) blendAt(ctx, w, h, t0, video);
    else frame(ctx, video, w, h, {});
    if (!on) return;
    var fade = P(u, t0, t0 + 0.12) * (1 - P(u, t1 - 0.12, t1));
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.strokeStyle = '#0047AB';
    ctx.lineWidth = 12;
    ctx.strokeRect(78, 294, 816, 1180);
    rr(ctx, 84, 308, 92, 92, 20);
    ctx.fillStyle = 'rgba(255,253,246,0.94)';
    ctx.fill();
    ctx.fillStyle = '#0047AB';
    ctx.fillRect(112, 330, 14, 48);
    ctx.fillRect(136, 330, 14, 48);
    var text = say('就是这一刻！', 'This moment!');
    ctx.font = sc(96, 900);
    var tw = ctx.measureText(text).width + 48;
    rr(ctx, 540 - tw / 2, 1264, tw, 120, 28);
    ctx.fillStyle = '#FFE55C';
    ctx.fill();
    ink(ctx, text, 540, 1324, sc(88, 900), '#16161c');
    ctx.restore();
  }

  function jumpCut(ctx, w, h, u, extras) {
    var marks = [0.5, 1, 2.5, 3.5, 4.5];
    var idx = clamp(Math.floor((u - 0.2) / 0.9), 0, marks.length - 1);
    var zoom = idx % 2 ? 1.08 : 1;
    frame(ctx, stillOf(extras, marks[idx]), w, h, { zoom: zoom });
    var codes = ['00:02', '00:17', '00:41', '01:06', '01:22'];
    tag(ctx, codes[idx], 620, 308, mono(32, 700), '#FFE55C');
  }

  function whipPan(ctx, w, h, u, extras) {
    var t0 = 3.9;
    var t1 = 4.4;
    if (u < t0 || u > t1) {
      frame(ctx, videoOf(extras), w, h, {});
      return;
    }
    var p = eIOs(P(u, t0, t1));
    var travel = w * 0.72;
    var blur = Math.sin(p * Math.PI) * 64;
    var A = stillOf(extras, 0.5);
    var B = stillOf(extras, 3.5);
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, w, h);
    function smear(src, x, alpha) {
      var steps = [-1.4, -0.7, 0, 0.7, 1.4];
      var i;
      for (i = 0; i < steps.length; i++) {
        frame(ctx, src, w, h, { x: x + steps[i] * blur, alpha: alpha * (i === 2 ? 0.42 : 0.12), zoom: 1.06 });
      }
    }
    if (p < 0.68) smear(A, p * travel, 1 - p * 0.85);
    if (p > 0.32) smear(B, (p - 1) * travel, 0.15 + p * 0.85);
  }

  function crossDissolve(ctx, w, h, u, extras) {
    var t0 = 3.5;
    var t1 = 4.3;
    var A = stillOf(extras, 1);
    var B = stillOf(extras, 3.5);
    if (u < t0 || u > t1) {
      frame(ctx, videoOf(extras), w, h, {});
      return;
    }
    var p = eIOs(P(u, t0, t1));
    frame(ctx, A, w, h, { zoom: 1 });
    frame(ctx, B, w, h, { zoom: lerp(1.02, 1.12, p), alpha: p, fx: 540, fy: 640 });
  }

  function wipe(ctx, w, h, u, extras) {
    var t0 = 3.55;
    var t1 = 4.25;
    var A = stillOf(extras, 0.5);
    var B = stillOf(extras, 3.5);
    if (u < t0 || u > t1) {
      frame(ctx, videoOf(extras), w, h, {});
      return;
    }
    var p = eIO(P(u, t0, t1));
    var x = lerp(-20, w + 20, p);
    frame(ctx, A, w, h, {});
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, x, h);
    ctx.clip();
    frame(ctx, B, w, h, { zoom: 1.08 });
    ctx.restore();
    if (p > 0.02 && p < 0.98) {
      ctx.fillStyle = '#0047AB';
      ctx.fillRect(x - 5, 0, 10, h);
    }
  }

  function smashCut(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var cut = 2.7;
    if (u < cut) {
      ctx.fillStyle = '#d9d3c4';
      ctx.fillRect(0, 0, w, h);
      frame(ctx, stillOf(extras, 0.5) || video, w, h, { zoom: 0.9, fx: w / 2, fy: h / 2 });
      ctx.fillStyle = 'rgba(90,90,80,0.28)';
      ctx.fillRect(0, 0, w, h);
      var before = say('以前要 2 小时', 'It took 2 hours');
      tag(ctx, before, 160, 1180, sc(44, 800), '#FFE55C');
      return;
    }
    var shake = Math.exp(-(u - cut) * 6) * Math.sin((u - cut) * 48);
    frame(ctx, stillOf(extras, 3.5) || video, w, h, {
      zoom: 1.36,
      fx: 540,
      fy: 620,
      rot: -7 * Math.PI / 180 + shake * 0.03,
      x: shake * 10,
      y: shake * 6
    });
    ctx.save();
    ctx.strokeStyle = 'rgba(0,71,171,0.85)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    var i;
    var faceX = 470;
    var faceY = 560;
    for (i = 0; i < 16; i++) {
      var a = i / 16 * Math.PI * 2;
      if (Math.sin(a) > 0.85) continue;
      ctx.beginPath();
      ctx.moveTo(540 + Math.cos(a) * faceX, 640 + Math.sin(a) * faceY);
      ctx.lineTo(540 + Math.cos(a) * (faceX + 280), 640 + Math.sin(a) * (faceY + 340));
      ctx.stroke();
    }
    ctx.restore();
    var bars = 4;
    for (i = 0; i < bars; i++) {
      ctx.fillStyle = i > 2 ? '#FFE55C' : '#0047AB';
      rr(ctx, 96, 1368 + i * 22, 40 + (bars - i) * 22, 14, 4);
      ctx.fill();
    }
    var after = say('现在 3 分钟！', 'Now 3 minutes!');
    tag(ctx, after, 300, 1288, sc(40, 900), '#FFE55C');
  }

  window.CutcipeCamera = {
    camera: [pan, tilt, dollyIn, zoomIn, handheld, dutch],
    beat: [slowMotion, speedRamp, freezeFrame],
    transition: [jumpCut, whipPan, crossDissolve, wipe, smashCut]
  };
})();
