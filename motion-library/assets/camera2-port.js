/* Adapted from motion-prompt pack "camera2". MIT License (c) 2026 Shohei Ohtaki.
   https://github.com/showheyohtaki/motion-prompt
   Pedestal, hyperlapse, long take, follow, locked-off, fly-through, low angle,
   high angle, over-the-shoulder, bird's-eye, deep focus, establishing, cutaway,
   cross-cutting and bullet time are omitted. Chinese type is Noto Sans SC. */
(function () {
  'use strict';

  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var P = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var eIO = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var eIOs = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  var FACE_X = 540;
  var FACE_Y = 560;
  var ROLL = 2.76;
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
    if (!src) {
      ctx.fillStyle = '#141418';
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
  function plate(ctx, text, x, y, size, maxW) {
    var s = size;
    var font = sc(s, 800);
    ctx.font = font;
    while (s > 32 && ctx.measureText(text).width > maxW) {
      s -= 2;
      font = sc(s, 800);
      ctx.font = font;
    }
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#141418';
    ctx.fillStyle = '#FFFDF6';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText(text, x, y);
    ctx.fillText(text, x, y);
  }
  function chip(ctx, text, x, y, size) {
    var font = sc(size, 800);
    ctx.font = font;
    var tw = ctx.measureText(text).width;
    var bw = tw + 28;
    var bh = size + 18;
    window.CutcipeKit.rr(ctx, x, y, bw, bh, 12);
    ctx.fillStyle = 'rgba(255,253,246,0.94)';
    ctx.fill();
    ctx.fillStyle = '#16161c';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font;
    ctx.fillText(text, x + 14, y + bh / 2);
  }

  function barrelRoll(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var p = eIO(P(u, 0.4, 3.4));
    var rot = p * Math.PI * 2;
    frame(ctx, video, w, h, { zoom: ROLL, fx: FACE_X, fy: FACE_Y, rot: rot });
    if (p < 0.08 || p > 0.92) {
      plate(ctx, say('思路一转，全片都活了！', 'The whole idea turns over'), 486, 1400, 56, 780);
    }
  }

  function steadicam(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var zoom = lerp(1.08, 1.145, u / 5);
    var y = Math.sin(u * Math.PI * 4 / 5) * 14;
    var x = Math.sin(u * Math.PI * 2 / 5) * 10;
    var rot = Math.sin(u * Math.PI * 4 / 5 + 0.7) * 0.35 * Math.PI / 180;
    frame(ctx, video, w, h, { zoom: zoom, x: x, y: y, rot: rot });
    plate(ctx, say('稳稳地，跟着你的节奏走', 'Steady, on your rhythm'), 486, 1240, 52, 780);
  }

  function povShot(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var bob = Math.sin(u * 1.3 * Math.PI * 2);
    frame(ctx, video, w, h, {
      zoom: 1.06,
      y: bob * 8,
      rot: Math.sin(u * 1.3 * Math.PI * 2 + 0.6) * 0.4 * Math.PI / 180
    });
    plate(ctx, say('POV：你第一次用 AI 剪口播', 'POV: your first AI edit'), 486, 340, 52, 800);
  }

  function extremeCloseUp(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var p = eIO(P(u, 0.3, 2.9));
    var zoom = lerp(1, 2.8, p);
    frame(ctx, video, w, h, { zoom: zoom, fx: FACE_X, fy: 520 });
    if (p > 0.55) plate(ctx, say('中近景 → 大特写', 'MCU to ECU'), 720, 336, 32, 360);
    if (p < 0.25) plate(ctx, say('盯住这个细节', 'Watch this detail'), 486, 1240, 56, 760);
  }

  function insertShot(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var detail = u >= 2 && u < 3.2;
    if (!detail) {
      frame(ctx, video, w, h, {});
      return;
    }
    var zoom = 2.8;
    var sx = 470;
    var sy = 1280;
    var dx = 540;
    var dy = 900;
    if (!video || video.readyState < 2) {
      ctx.fillStyle = '#141418';
      ctx.fillRect(0, 0, w, h);
    } else {
      var sw = w / zoom;
      var sh = h / zoom;
      var left = sx - dx / zoom;
      var top = sy - dy / zoom;
      ctx.drawImage(video, left, top, sw, sh, 0, 0, w, h);
    }
    chip(ctx, say('看这里：领夹麦', 'Look: the lav mic'), 84, 308, 36);
  }

  function morphCut(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var A = stillOf(extras, 1);
    var B = stillOf(extras, 3.5);
    if (u < 2.2 || u > 2.6) {
      frame(ctx, video, w, h, {});
      plate(ctx, say('停顿自动抹平，接缝看不见', 'The pause is smoothed out'), 486, 1240, 48, 780);
      return;
    }
    var p = eIOs(P(u, 2.2, 2.6));
    frame(ctx, A || video, w, h, { x: lerp(16, 0, p), alpha: 1 });
    ctx.save();
    ctx.filter = 'blur(4px)';
    frame(ctx, B || video, w, h, { x: lerp(28, -22, p), zoom: 1.04, alpha: p, fx: FACE_X, fy: 640 });
    ctx.filter = 'none';
    ctx.restore();
  }

  function fadeToBlack(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var A = stillOf(extras, 1) || video;
    var B = stillOf(extras, 3.5) || video;
    var black = 0;
    var src = A;
    var zoom = 1;
    var line = say('手动剪 2 小时？', 'Two hours by hand?');
    if (u < 1.2) {
      black = 0;
    } else if (u < 2) {
      black = eIOs(P(u, 1.2, 2));
    } else if (u < 2.3) {
      black = 1;
      src = null;
    } else if (u < 3.1) {
      black = 1 - eIOs(P(u, 2.3, 3.1));
      src = B;
      zoom = 1.1;
      line = say('现在 3 分钟搞定！', 'Three minutes now');
    } else {
      src = B;
      zoom = 1.1;
      line = say('现在 3 分钟搞定！', 'Three minutes now');
    }
    if (black >= 0.995 || !src) {
      ctx.fillStyle = '#141418';
      ctx.fillRect(0, 0, w, h);
      return;
    }
    frame(ctx, src, w, h, { zoom: zoom });
    if (black > 0) {
      ctx.fillStyle = '#141418';
      ctx.globalAlpha = black;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }
    if (black < 0.22) plate(ctx, line, 486, 1180, 64, 780);
  }

  function irisOut(ctx, w, h, u, extras) {
    var video = videoOf(extras);
    var A = stillOf(extras, 1) || video;
    var B = stillOf(extras, 3.5) || video;
    var radius = 1500;
    var src = A;
    var zoom = 1;
    var fullBlack = false;
    if (u < 1.2) {
      radius = 1500;
    } else if (u < 2.4) {
      radius = lerp(1500, 0, eIOs(P(u, 1.2, 2.4)));
    } else if (u < 2.7) {
      fullBlack = true;
    } else if (u < 3.8) {
      radius = lerp(0, 1500, eIOs(P(u, 2.7, 3.8)));
      src = B;
      zoom = 1.1;
    } else {
      radius = 1500;
      src = B;
      zoom = 1.1;
    }
    if (fullBlack || radius < 1) {
      ctx.fillStyle = '#141418';
      ctx.fillRect(0, 0, w, h);
      return;
    }
    frame(ctx, src, w, h, { zoom: zoom, fx: FACE_X, fy: FACE_Y });
    ctx.save();
    ctx.fillStyle = '#141418';
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.arc(FACE_X, FACE_Y, radius, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
    ctx.restore();
    if (radius < 1480 && radius > 6) {
      ctx.beginPath();
      ctx.arc(FACE_X, FACE_Y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = '#FFFDF6';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    if (radius > 720) plate(ctx, say('关注我，下期继续！', 'Follow for the next one'), 486, 1180, 64, 780);
  }

  function montage(ctx, w, h, u, extras) {
    var cuts = [0, 0.83, 1.67, 2.5, 3.33, 4.17];
    var marks = [0.5, 1, 2.5, 3.5, 4.5, 0.5];
    var days = [
      say('第 1 天', 'Day 1'),
      say('第 3 天', 'Day 3'),
      say('第 7 天', 'Day 7'),
      say('第 12 天', 'Day 12'),
      say('第 20 天', 'Day 20'),
      say('第 30 天', 'Day 30')
    ];
    var setups = [
      { zoom: 1, fx: 540, fy: 960, x: 0 },
      { zoom: 1.3, fx: 540, fy: 640, x: 0 },
      { zoom: 1.15, fx: 420, fy: 700, x: 0 },
      { zoom: 1.6, fx: 540, fy: 520, x: 0 },
      { zoom: 1.1, fx: 540, fy: 1100, x: 0 },
      { zoom: 1.4, fx: 700, fy: 640, x: 0 }
    ];
    var i = 0;
    var n;
    for (n = 0; n < cuts.length; n++) if (u >= cuts[n]) i = n;
    var setup = setups[i];
    frame(ctx, stillOf(extras, marks[i]), w, h, setup);
    plate(ctx, days[i], 750, 336, 44, 280);
  }

  window.CutcipeCamera2 = {
    camera: [barrelRoll, steadicam, extremeCloseUp],
    layout: [povShot],
    transition: [insertShot, morphCut, fadeToBlack, irisOut],
    beat: [montage]
  };
})();
