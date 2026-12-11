/* Adapted from motion-prompt pack "motion2". MIT License (c) 2026 Shohei Ohtaki.
   https://github.com/showheyohtaki/motion-prompt
   Chinese type is Noto Sans SC (OFL). No playbars, sliders, or other demo UI. */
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
  var backOut = function (x, s) {
    s = s == null ? 1.4 : s;
    x = clamp(x, 0, 1);
    return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
  };
  var backIn = function (x, s) {
    s = s == null ? 1.4 : s;
    x = clamp(x, 0, 1);
    return (s + 1) * x * x * x - s * x * x;
  };
  function rand(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function hash(n) {
    var s = (Math.imul(n | 0, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  }
  function say(zh, en) { return window.CUTCIPE_LANG === 'en' ? en : zh; }
  function sc(size, weight) {
    var family = window.CUTCIPE_LANG === 'en'
      ? '"Bricolage Grotesque", sans-serif'
      : '"Noto Sans SC", sans-serif';
    return (weight || 700) + ' ' + size + 'px ' + family;
  }
  function ink(ctx, text, x, y, font, color) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  }
  function rr(ctx, x, y, w, h, r) { window.CutcipeKit.rr(ctx, x, y, w, h, r); }
  function videoOf(extras) { return extras && extras.video; }
  function drawLive(ctx, w, h, extras) { window.CutcipeKit.drawVideo(ctx, videoOf(extras), w, h, {}); }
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

  var bags = {};
  function canvasBag(key, w, h) {
    var bag = bags[key];
    if (!bag || bag.w !== w || bag.h !== h) {
      var canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      bag = { w: w, h: h, canvas: canvas, g: canvas.getContext('2d', { willReadFrequently: true }) };
      bags[key] = bag;
    }
    return bag;
  }

  var BOUNCE = (function () {
    var dt = 1 / 200;
    var n = Math.ceil(5 / dt) + 2;
    var y = new Float64Array(n);
    var x = new Float64Array(n);
    var vy = new Float64Array(n);
    var lands = [];
    var yy = 300;
    var v = 0;
    var xx = 400;
    var g = 8400;
    var ground = 1150;
    var start = 1.05;
    var drifting = true;
    var i;
    for (i = 0; i < n; i++) {
      var t = i * dt;
      if (t < start) {
        yy = 300;
        v = 0;
        xx = 400;
      } else {
        v += g * dt;
        yy += v * dt;
        if (drifting) xx = Math.min(510, 400 + (t - start) * 230);
        if (yy >= ground && v > 0) {
          yy = ground;
          lands.push({ t: t, sp: v });
          drifting = false;
          v = v < 35 ? 0 : -v * 0.56;
        }
      }
      y[i] = yy;
      x[i] = xx;
      vy[i] = v;
    }
    return { dt: dt, n: n, y: y, x: x, vy: vy, lands: lands };
  })();

  function bounceAt(t) {
    var i = clamp(Math.floor(t / BOUNCE.dt), 0, BOUNCE.n - 1);
    return { y: BOUNCE.y[i], x: BOUNCE.x[i], vy: BOUNCE.vy[i] };
  }

  var FOLLOW = (function () {
    var dt = 1 / 120;
    var n = Math.ceil(5 / dt) + 2;
    var xs = new Float64Array(n);
    var ang = new Float64Array(n);
    var tail = [];
    var s;
    for (s = 0; s < 6; s++) tail.push(new Float64Array(n));
    var x = -160;
    var vx = 0;
    var th = 0;
    var wth = 0;
    var ta = [0, 0, 0, 0, 0, 0];
    var tw = [0, 0, 0, 0, 0, 0];
    var i;
    for (i = 0; i < n; i++) {
      var t = i * dt;
      var target = t < 0.4 ? -160 : (t < 0.85 ? lerp(-160, 300, eOut5(P(t, 0.4, 0.85))) : 300);
      var nv = (target - x) / dt;
      var ax = (nv - vx) / dt;
      vx = nv;
      x = target;
      var drive = clamp(-ax / 14000, -1.2, 1.2);
      wth += (-121 * th - 6.2 * wth + drive * 90) * dt;
      th += wth * dt;
      th = clamp(th, -1.05, 1.05);
      var goal = th;
      for (s = 0; s < 6; s++) {
        var lag = goal;
        var ow = 8.5 - s * 0.7;
        tw[s] += (-ow * ow * (ta[s] - lag) - (3.4 + s * 0.25) * tw[s]) * dt;
        ta[s] += tw[s] * dt;
        goal = ta[s];
        tail[s][i] = ta[s];
      }
      xs[i] = x;
      ang[i] = th;
    }
    return { dt: dt, n: n, xs: xs, ang: ang, tail: tail };
  })();

  function followAt(t) {
    var i = clamp(Math.floor(t / FOLLOW.dt), 0, FOLLOW.n - 1);
    var tail = [];
    var s;
    for (s = 0; s < 6; s++) tail.push(FOLLOW.tail[s][i]);
    return { x: FOLLOW.xs[i], ang: FOLLOW.ang[i], tail: tail };
  }

  function anticipation(ctx, w, h, u) {
    var text = say('3秒出片！', '3 seconds!');
    var t0 = 1.12;
    var tw = 1.42;
    var tp = 1.78;
    var tf0 = 4.35;
    var tf1 = 4.65;
    if (u < t0 || u > tf1) return;
    var fade = u > tf0 ? 1 - P(u, tf0, tf1) : P(u, t0, t0 + 0.06);
    var restX = 486;
    var restY = 1180;
    var x = restX - 72;
    var rot = -0.15;
    var sx = 1.2;
    var sy = 0.78;
    var vn = 0;
    if (u < tw) {
      var p = P(u, t0, tw);
      x = restX - 72 * p;
      rot = -0.15 * p;
      sx = lerp(1, 1.2, p);
      sy = lerp(1, 0.78, p);
    } else if (u < tp) {
      var q = P(u, tw, tp);
      var b = backOut(q, 1.25);
      var prev = backOut(Math.max(0, q - 0.04), 1.25);
      vn = clamp(Math.abs(b - prev) / 0.04, 0, 1);
      x = lerp(restX - 72, restX, b);
      rot = lerp(-0.15, 0, clamp(b, 0, 1));
      sx = 1 + 0.5 * vn;
      sy = 1 - 0.28 * vn;
    } else {
      var s = P(u, tp, tp + 0.2);
      var squash = Math.exp(-7 * s) * Math.cos(16 * s);
      sx = 1 + 0.12 * squash;
      sy = 1 - 0.16 * squash;
      x = restX;
      rot = 0;
    }
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.font = sc(118, 900);
    var twid = Math.min(700, ctx.measureText(text).width + 72);
    var half = twid / 2;
    var maxSx = (900 - x) / half;
    var minSx = (x - 72) / half;
    sx = clamp(sx, 0.4, Math.max(0.4, Math.min(maxSx, minSx)));
    ctx.translate(x, restY);
    ctx.rotate(rot);
    ctx.scale(sx, sy);
    if (vn > 0.08) {
      ctx.strokeStyle = '#FFE55C';
      ctx.lineCap = 'round';
      ctx.lineWidth = 12;
      var li;
      for (li = 0; li < 3; li++) {
        ctx.globalAlpha = fade * (0.85 - li * 0.2);
        ctx.beginPath();
        ctx.moveTo(-half - 20, (li - 1) * 28);
        ctx.lineTo(-half - 20 - 150 * vn, (li - 1) * 28);
        ctx.stroke();
      }
      ctx.globalAlpha = fade;
    }
    rr(ctx, -half, -78, twid, 156, 36);
    ctx.fillStyle = '#FFE55C';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ink(ctx, text, 0, 4, sc(118, 900), '#16161c');
    ctx.restore();
  }

  function followThrough(ctx, w, h, u) {
    if (u < 0.35 || u > 4.85) return;
    var pose = followAt(u);
    var fade = (1 - P(u, 4.55, 4.85)) * P(u, 0.35, 0.48);
    var text = say('全自动！', 'Auto!');
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(pose.x, 1220);
    rr(ctx, -180, -70, 360, 140, 32);
    ctx.fillStyle = '#FFE55C';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ink(ctx, text, 0, 4, sc(52, 900), '#16161c');
    ctx.save();
    ctx.translate(0, -70);
    ctx.rotate(pose.ang);
    ctx.fillStyle = '#0047AB';
    ctx.fillRect(-5, -90, 10, 90);
    ctx.beginPath();
    ctx.moveTo(5, -90);
    ctx.lineTo(78, -62);
    ctx.lineTo(5, -34);
    ctx.closePath();
    ctx.fillStyle = '#FFE55C';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    var prevX = 150;
    var prevY = 54;
    var i;
    for (i = 0; i < 6; i++) {
      var a = pose.tail[i];
      var nx = prevX + Math.cos(a) * 22;
      var ny = prevY + Math.sin(a) * 16;
      ctx.strokeStyle = '#0047AB';
      ctx.lineWidth = 8 - i;
      ctx.beginPath();
      ctx.moveTo(prevX, prevY);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      ctx.fillStyle = i % 2 ? '#FFE55C' : '#0047AB';
      ctx.beginPath();
      ctx.arc(nx, ny, 8 - i * 0.6, 0, Math.PI * 2);
      ctx.fill();
      prevX = nx;
      prevY = ny;
    }
    ctx.restore();
  }

  function bounce(ctx, w, h, u) {
    if (u < 1.02 || u > 4.85) return;
    var pose = bounceAt(u);
    var text = say('省下 2 小时', 'Save 2 hours');
    var sx = 1;
    var sy = 1;
    var i;
    for (i = 0; i < BOUNCE.lands.length; i++) {
      var land = BOUNCE.lands[i];
      var dt = Math.abs(u - land.t);
      if (dt < 0.045) {
        var impact = clamp(land.sp / 2200, 0, 1) * (1 - dt / 0.045);
        sy = 1 - 0.4 * impact;
        sx = 1 / sy;
      }
    }
    var out = P(u, 4.5, 4.85);
    var shrink = out > 0 ? 1 - backIn(out, 1.4) : 1;
    ctx.save();
    ctx.globalAlpha = 1 - out;
    ctx.translate(pose.x, pose.y);
    ctx.scale(sx * shrink, sy * shrink);
    if (sx > 1.08) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-250, 10);
      ctx.lineTo(-330, 10);
      ctx.moveTo(250, 10);
      ctx.lineTo(330, 10);
      ctx.stroke();
    }
    rr(ctx, -280, -150, 560, 170, 36);
    ctx.fillStyle = '#0047AB';
    ctx.fill();
    ink(ctx, text, 0, -64, sc(64, 900), '#FFFDF6');
    ctx.restore();
  }

  function wiggle(ctx, w, h, u) {
    var t0 = 2.75;
    var t1 = 4.45;
    if (u < t0 || u > t1 + 0.25) return;
    var fade = P(u, t0, t0 + 0.12) * (1 - P(u, t1, t1 + 0.25));
    var local = u - t0;
    var wave = Math.sin(local * 5 * Math.PI * 2) * 0.42
      + Math.sin(local * 7 * Math.PI * 2) * 0.28
      + Math.sin(local * 9 * Math.PI * 2) * 0.18
      + Math.sin(local * 13 * Math.PI * 2) * 0.12;
    var ang = wave * 0.42;
    var jx = Math.sin(local * 5 * Math.PI * 2) * 4;
    var jy = Math.sin(local * 9 * Math.PI * 2) * 2;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(280 + jx, 1200 + jy);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(-70, 0, 54, Math.PI * 0.75, Math.PI * 1.25, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(70, 0, 54, -Math.PI * 0.25, Math.PI * 0.25);
    ctx.stroke();
    ctx.rotate(ang);
    ctx.fillStyle = '#FFE55C';
    ctx.beginPath();
    ctx.moveTo(-52, -20);
    ctx.quadraticCurveTo(-58, -78, 0, -78);
    ctx.quadraticCurveTo(58, -78, 52, -20);
    ctx.lineTo(46, 36);
    ctx.quadraticCurveTo(0, 62, -46, 36);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ctx.rotate(-ang * 1.6);
    ctx.fillStyle = '#FF5C5C';
    ctx.beginPath();
    ctx.arc(0, 18, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = fade;
    ink(ctx, say('关注不迷路', 'Follow along'), 520, 1200, sc(40, 800), '#16161c');
    ctx.restore();
  }

  function gauss(x) { return Math.exp(-x * x); }

  function pulse(ctx, w, h, u) {
    if (u < 1.15 || u > 4.7) return;
    var fade = (1 - P(u, 4.35, 4.7)) * P(u, 1.15, 1.3);
    var period = 1.16;
    var local = (u - 1.15) % period;
    var beat = 1 + 0.26 * gauss((local - 0.2) / 0.055) + 0.15 * gauss((local - 0.44) / 0.05);
    var cx = 300;
    var cy = 1220;
    ctx.save();
    ctx.globalAlpha = fade;
    var k;
    for (k = 0; k < 2; k++) {
      var age = local - (k === 0 ? 0.2 : 0.44);
      if (age < 0 || age > 0.8) continue;
      var ring = lerp(1.2, 2.4, age / 0.8);
      ctx.globalAlpha = fade * lerp(0.75, 0, age / 0.8);
      ctx.strokeStyle = '#FF5C5C';
      ctx.lineWidth = 8;
      heartPath(ctx, cx, cy, 80 * ring);
      ctx.stroke();
    }
    ctx.globalAlpha = fade;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(beat, beat);
    ctx.fillStyle = '#FF5C5C';
    heartPath(ctx, 0, 0, 80);
    ctx.fill();
    ctx.restore();
    ink(ctx, say('点个赞', 'Like this'), 520, cy, sc(44, 800), '#16161c');
    ctx.restore();
  }

  function heartPath(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.35);
    ctx.bezierCurveTo(x - s, y - s * 0.35, x - s * 0.45, y - s * 0.95, x, y - s * 0.4);
    ctx.bezierCurveTo(x + s * 0.45, y - s * 0.95, x + s, y - s * 0.35, x, y + s * 0.35);
    ctx.closePath();
  }

  function pathAt(p) {
    var cx = 500;
    var cy = 1200;
    var r = 78;
    var a0 = Math.PI * 0.85;
    var a1 = a0 + Math.PI * 2;
    if (p < 0.34) {
      var t = p / 0.34;
      var x1 = cx + Math.cos(a0) * r;
      var y1 = cy + Math.sin(a0) * r;
      return {
        x: lerp(120, x1, t),
        y: lerp(1340, y1, t),
        a: Math.atan2(y1 - 1340, x1 - 120)
      };
    }
    if (p < 0.66) {
      var t2 = (p - 0.34) / 0.32;
      var a = lerp(a0, a1, t2);
      return {
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        a: a + Math.PI / 2
      };
    }
    var t3 = (p - 0.66) / 0.34;
    var x0 = cx + Math.cos(a1) * r;
    var y0 = cy + Math.sin(a1) * r;
    return {
      x: lerp(x0, 840, t3),
      y: lerp(y0, 1340, t3),
      a: Math.atan2(1340 - y0, 840 - x0)
    };
  }

  function motionPath(ctx, w, h, u) {
    if (u < 0.9 || u > 4.7) return;
    var fade = P(u, 0.9, 1.1) * (1 - P(u, 4.4, 4.7));
    var fly = P(u, 1.25, 3.05);
    ctx.save();
    ctx.globalAlpha = fade * 0.9;
    ctx.strokeStyle = '#0047AB';
    ctx.lineWidth = 8;
    ctx.setLineDash([3, 20]);
    ctx.lineCap = 'round';
    ctx.beginPath();
    var i;
    for (i = 0; i <= 80; i++) {
      var q = pathAt(i / 80);
      if (i === 0) ctx.moveTo(q.x, q.y);
      else ctx.lineTo(q.x, q.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    var now = pathAt(fly);
    for (i = 20; i >= 1; i--) {
      var g = pathAt(clamp(fly - i * 0.012, 0, 1));
      ctx.globalAlpha = fade * (0.08 + (20 - i) * 0.02);
      ctx.strokeStyle = '#3DDC97';
      ctx.lineWidth = lerp(4, 16, (20 - i) / 20);
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      var n2 = pathAt(clamp(fly - (i - 1) * 0.012, 0, 1));
      ctx.lineTo(n2.x, n2.y);
      ctx.stroke();
    }
    ctx.globalAlpha = fade;
    ctx.save();
    ctx.translate(now.x, now.y);
    ctx.rotate(now.a);
    ctx.scale(1.25, 1.25);
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(34, 0);
    ctx.lineTo(-26, 16);
    ctx.lineTo(-10, 0);
    ctx.lineTo(-26, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    var pop = fly > 0.92 ? backOut(P(fly, 0.92, 1), 1.5) : 0.2;
    ink(ctx, say('原片', 'Raw'), 150, 1420, sc(36, 800), '#16161c');
    ctx.save();
    ctx.translate(820, 1420);
    ctx.scale(Math.max(0.2, pop), Math.max(0.2, pop));
    ink(ctx, say('成片', 'Cut'), 0, 0, sc(40, 900), '#0047AB');
    ctx.restore();
    ctx.restore();
  }

  function pingPong(ctx, w, h, u) {
    var t0 = 0.55;
    if (u < t0 || u > 4.45) return;
    var fade = (1 - P(u, 4.15, 4.45)) * P(u, t0, t0 + 0.12);
    var cycle = 1.8;
    var trips = (u - t0) / cycle;
    if (trips > 2) return;
    function pose(time) {
      var local = ((time - t0) % cycle + cycle) % cycle;
      var forward = local < 0.9;
      var p = forward ? local / 0.9 : 1 - (local - 0.9) / 0.9;
      var x = lerp(190, 800, p);
      var y = 1310 - Math.sin(p * Math.PI * 3) * 90;
      var rot = p * Math.PI * 2 * (forward ? 1 : -1);
      return { x: x, y: y, rot: rot };
    }
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = '#0047AB';
    ctx.fillRect(168, 1240, 14, 150);
    ctx.fillRect(786, 1240, 14, 150);
    ink(ctx, say('剪辑', 'Edit'), 175, 1430, sc(32, 800), '#16161c');
    ink(ctx, say('修改', 'Revise'), 793, 1430, sc(32, 800), '#16161c');
    var g;
    for (g = 4; g >= 1; g--) {
      var ghost = pose(u - g * 0.045);
      ctx.globalAlpha = fade * (0.1 + (4 - g) * 0.08);
      ctx.save();
      ctx.translate(ghost.x, ghost.y);
      ctx.rotate(ghost.rot);
      rr(ctx, -40, -40, 80, 80, 18);
      ctx.fillStyle = '#3DDC97';
      ctx.fill();
      ctx.restore();
    }
    var now = pose(u);
    ctx.globalAlpha = fade;
    ctx.save();
    ctx.translate(now.x, now.y);
    ctx.rotate(now.rot);
    rr(ctx, -45, -45, 90, 90, 20);
    ctx.fillStyle = '#3DDC97';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  var smFrames = [];
  var smJitter = [];
  var smCursor = 0;
  var smBucket = -999;
  (function () {
    var i;
    for (i = 0; i < 3; i++) {
      var canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      smFrames.push(canvas);
      smJitter.push({ x: 0, y: 0, r: 0, s: 1 });
    }
  })();

  function stopMotion(ctx, w, h, u, extras) {
    var t0 = 1.55;
    var t1 = 3.95;
    if (u < t0 || u > t1) {
      drawLive(ctx, w, h, extras);
      return;
    }
    var video = videoOf(extras);
    var bucket = Math.floor(u / 0.125);
    if (bucket !== smBucket) {
      smCursor = (smCursor + 1) % 3;
      var g = smFrames[smCursor].getContext('2d');
      g.setTransform(1, 0, 0, 1, 0, 0);
      if (video && video.readyState >= 2) g.drawImage(video, 0, 0, w, h);
      else { g.fillStyle = '#16161c'; g.fillRect(0, 0, w, h); }
      var rnd = rand(bucket * 131 + 7);
      smJitter[smCursor] = {
        x: (rnd() - 0.5) * 18,
        y: (rnd() - 0.5) * 16,
        r: (rnd() - 0.5) * 0.3,
        s: 1 + (rnd() - 0.5) * 0.1
      };
      smBucket = bucket;
    }
    var edge = P(u, t0, t0 + 0.1) * (1 - P(u, t1 - 0.1, t1));
    drawLive(ctx, w, h, extras);
    var order = [(smCursor + 1) % 3, (smCursor + 2) % 3, smCursor];
    var alphas = [0.12, 0.28, 1];
    var i;
    for (i = 0; i < 3; i++) {
      var jit = smJitter[order[i]];
      ctx.save();
      ctx.globalAlpha = edge * alphas[i];
      ctx.translate(w / 2 + jit.x, h / 2 + jit.y);
      ctx.rotate(jit.r);
      ctx.scale(jit.s, jit.s);
      ctx.translate(-w / 2, -h / 2);
      ctx.drawImage(smFrames[order[i]], 0, 0, w, h);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha = edge;
    rr(ctx, 96, 1320, 220, 72, 20);
    ctx.fillStyle = 'rgba(22,22,28,0.82)';
    ctx.fill();
    ink(ctx, say('8 帧/秒', '8 fps'), 206, 1356, sc(32, 700), '#FFE55C');
    ctx.restore();
  }

  var GLYPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&@?';

  function textScramble(ctx, w, h, u) {
    var text = say('AI自动剪辑', 'AICLIP');
    var chars = Array.from(text);
    var n = chars.length;
    var fade = P(u, 0.3, 0.45) * (1 - P(u, 4.55, 4.9));
    if (fade <= 0) return;
    var lock0 = 0.75;
    ctx.save();
    ctx.globalAlpha = fade;
    var size = 112;
    var gap = 128;
    var total = gap * n;
    var x0 = 540 - total / 2 + gap / 2;
    var i;
    for (i = 0; i < n; i++) {
      var lockAt = lock0 + i * 0.15;
      var locked = u >= lockAt;
      var age = u - lockAt;
      var ch = locked ? chars[i] : GLYPH.charAt(Math.floor(hash(Math.floor(u / 0.06) * 50 + i * 17) * GLYPH.length) % GLYPH.length);
      var pop = locked && age < 0.45 ? 1 + 0.2 * Math.exp(-14 * age) : 1;
      var color = !locked ? 'rgba(61,220,151,0.75)' : (age < 0.2 ? '#FFE55C' : '#FFFDF6');
      ctx.save();
      ctx.translate(x0 + i * gap, 1180);
      ctx.scale(pop, pop);
      ink(ctx, ch, 0, 0, sc(size, 900), color);
      ctx.restore();
      ctx.fillStyle = locked ? (i === n - 1 || u >= lock0 + (i + 1) * 0.15 ? '#0047AB' : '#FFE55C') : 'rgba(61,220,151,0.45)';
      if (!locked && u >= lock0 + (i - 1) * 0.15) ctx.fillStyle = '#FFE55C';
      rr(ctx, x0 + i * gap - 36, 1260, 72, 10, 5);
      ctx.fill();
    }
    ctx.restore();
  }

  function waveText(ctx, w, h, u) {
    var fade = P(u, 0.25, 0.45) * (1 - P(u, 4.5, 4.8));
    if (fade <= 0) return;
    var chars = Array.from(say('太！好！用！了！', 'So! Fun!'));
    var size = 108;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.font = sc(size, 900);
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width + 8; });
    var total = widths.reduce(function (sum, item) { return sum + item; }, 0);
    rr(ctx, 540 - total / 2 - 28, 1100, total + 56, 200, 28);
    ctx.fillStyle = 'rgba(22,22,28,0.78)';
    ctx.fill();
    var phase = u * (Math.PI * 2 / 1.5);
    var x = 540 - total / 2;
    var i;
    for (i = 0; i < chars.length; i++) {
      var off = -40 * Math.sin(phase - 0.62 * i);
      var rising = Math.cos(phase - 0.62 * i) < 0;
      var y = 1180 + off;
      ctx.save();
      ctx.translate(x + widths[i] / 2, y);
      ctx.scale(1, rising ? 1.06 : 1);
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#111';
      ctx.font = sc(size, 900);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.strokeText(chars[i], 0, 0);
      var lift = clamp(-off / 40, 0, 1);
      ink(ctx, chars[i], 0, 0, sc(size, 900), lift > 0.5 ? '#FFE55C' : '#FFFDF6');
      ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,' + (0.28 * (1 - lift)) + ')';
      ctx.beginPath();
      ctx.ellipse(x + widths[i] / 2, 1310, 18 * (1 - 0.45 * lift), 8 * (1 - 0.45 * lift), 0, 0, Math.PI * 2);
      ctx.fill();
      x += widths[i];
    }
    ctx.restore();
  }

  var pathPts = (function () {
    var pts = [];
    var acc = 0;
    var prev = null;
    var x;
    for (x = -500; x <= 1600; x += 4) {
      var y = 1260 + 50 * Math.sin((Math.PI * 2 * x) / 420);
      if (prev) acc += Math.hypot(x - prev.x, y - prev.y);
      pts.push({ x: x, y: y, s: acc });
      prev = { x: x, y: y };
    }
    return pts;
  })();

  function pointOnWave(s) {
    var lo = 0;
    var hi = pathPts.length - 1;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (pathPts[mid].s < s) lo = mid + 1;
      else hi = mid;
    }
    return pathPts[clamp(lo, 0, pathPts.length - 1)];
  }

  function textOnPath(ctx, w, h, u) {
    var fade = P(u, 0, 0.3) * (1 - P(u, 4.7, 5));
    if (fade <= 0) return;
    var text = say('AI自动剪口播 • 一键出片 • ', 'Auto cut • One tap • ');
    var chars = Array.from(text);
    ctx.save();
    ctx.globalAlpha = fade * 0.85;
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    var i;
    for (i = 0; i < pathPts.length; i += 2) {
      var pt = pathPts[i];
      if (pt.x < -20 || pt.x > 1100) continue;
      if (i === 0) ctx.moveTo(pt.x, pt.y + 8);
      else ctx.lineTo(pt.x, pt.y + 8);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = sc(56, 700);
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width + 4; });
    var copy = widths.reduce(function (sum, item) { return sum + item; }, 0);
    var scroll = (u / 3) * copy;
    var cursor = 0;
    for (i = 0; i < chars.length * 4; i++) {
      var ch = chars[i % chars.length];
      var cw = widths[i % chars.length];
      var s = cursor - scroll;
      var span = pathPts[pathPts.length - 1].s;
      var wrapped = ((s % span) + span) % span;
      var p0 = pointOnWave(wrapped);
      var p1 = pointOnWave(wrapped + 6);
      if (p0.x > -80 && p0.x < 1160) {
        ctx.save();
        ctx.translate(p0.x, p0.y);
        ctx.rotate(Math.atan2(p1.y - p0.y, p1.x - p0.x));
        ctx.globalAlpha = fade;
        var dot = ch === '•';
        ink(ctx, ch, 0, 0, sc(56, 700), dot ? '#FFE55C' : '#FFFDF6');
        ctx.restore();
      }
      cursor += cw;
    }
    ctx.restore();
  }

  function variableFont(ctx, w, h, u) {
    if (u < 0.45 || u > 4.7) return;
    var fade = (1 - P(u, 4.35, 4.7)) * P(u, 0.45, 0.6);
    var p = eIOs(P(u, 1.15, 1.95));
    var hold = u >= 1.95 && u < 2.75;
    var back = P(u, 2.75, 3.45);
    var weight = hold ? 900 : (back > 0 ? lerp(900, 200, eIOs(back)) : lerp(100, 900, p));
    var text = say('超快！', 'Fast!');
    var grow = 0.94 + 0.08 * ((weight - 100) / 800);
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(540, 1160);
    ctx.scale(grow, grow);
    if (window.CUTCIPE_LANG === 'en') {
      var stops = [400, 600, 700];
      var mapped = lerp(400, 700, (weight - 100) / 800);
      var idx = mapped < 600 ? 0 : 1;
      var span = idx === 0 ? 200 : 100;
      var mix = clamp((mapped - stops[idx]) / span, 0, 1);
      ctx.globalAlpha = fade * (1 - mix);
      ink(ctx, text, 0, 0, sc(200, stops[idx]), '#0047AB');
      ctx.globalAlpha = fade * mix;
      ink(ctx, text, 0, 0, sc(200, stops[idx + 1]), '#0047AB');
    } else {
      ctx.lineWidth = 16;
      ctx.strokeStyle = '#FFFDF6';
      ctx.font = sc(200, weight);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.strokeText(text, 0, 0);
      ink(ctx, text, 0, 0, sc(200, weight), '#0047AB');
    }
    ctx.restore();
  }

  function textMask(ctx, w, h, u, extras) {
    if (u < 0.15) return;
    var fade = 1 - P(u, 4.7, 5);
    var reveal = 0;
    if (u >= 3.45 && u < 3.85) reveal = P(u, 3.45, 3.85);
    else if (u >= 3.85 && u < 4.25) reveal = 1;
    else if (u >= 4.25 && u < 4.65) reveal = 1 - P(u, 4.25, 4.65);
    var dim = 0.12 * (1 - reveal) * fade;
    if (dim > 0.001) {
      ctx.fillStyle = 'rgba(0,0,0,' + dim + ')';
      ctx.fillRect(0, 0, w, h);
    }
    var text = say('AI剪辑', 'AI CUT');
    var bag = canvasBag('mask', w, h);
    var g = bag.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, w, h);
    g.font = sc(220, 900);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#fff';
    g.fillText(text, 540, 1240);
    g.globalCompositeOperation = 'source-in';
    var video = videoOf(extras);
    g.save();
    g.translate(540, 1240);
    g.scale(1.7, 1.7);
    g.translate(-540, -640);
    if (video && video.readyState >= 2) g.drawImage(video, 0, 0, w, h);
    else { g.fillStyle = '#0047AB'; g.fillRect(0, 0, w, h); }
    g.restore();
    g.globalCompositeOperation = 'source-over';
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.drawImage(bag.canvas, 0, 0);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#fff';
    ctx.font = sc(220, 900);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeText(text, 540, 1240);
    ctx.restore();
  }

  function repeater(ctx, w, h, u) {
    if (u < 0.55 || u > 4.75) return;
    var fade = P(u, 0.55, 0.7) * (1 - P(u, 4.45, 4.75));
    var retract = P(u, 4.0, 4.6);
    var cx = 300;
    var cy = 1200;
    var colors = ['#0047AB', '#FF5C5C', '#FFE55C', '#3DDC97'];
    ctx.save();
    ctx.globalAlpha = fade;
    var i;
    for (i = 0; i < 12; i++) {
      var appear = 0.7 + i * 0.09;
      var k = backOut(P(u, appear, appear + 0.28), 1.4);
      k *= 1 - retract;
      if (k <= 0.02) continue;
      var ang = -Math.PI / 2 + i * (Math.PI * 2 / 12) + u * (Math.PI * 2 / 4.6);
      var rad = 110 * k;
      var wob = 1 + 0.22 * Math.sin(u * 3.2 + i * 0.55);
      ctx.save();
      ctx.translate(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad);
      ctx.rotate(ang + Math.PI / 2);
      ctx.scale(wob, wob);
      rr(ctx, -18, -45, 36, 90, 12);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.lineWidth = i === 0 ? 6 : 3;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
      ctx.restore();
    }
    ink(ctx, say('×12 批量出片', 'x12 batch'), 620, 1200, sc(40, 800), '#16161c');
    ctx.restore();
  }

  function kaleidoscope(ctx, w, h, u, extras) {
    drawLive(ctx, w, h, extras);
    var t0 = 2.4;
    var t1 = 3.35;
    if (u < t0 || u > t1) return;
    var p = (u - t0) / (t1 - t0);
    var open = p < 0.21 ? eOut(p / 0.21) : (p > 0.79 ? 1 - eIn((p - 0.79) / 0.21) : 1);
    var R = lerp(8, 1500, open);
    var cx = 540;
    var cy = 960;
    var spin = (u / 4.7) * (Math.PI / 2);
    var slices = 8;
    var ang = Math.PI * 2 / slices;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    var i;
    for (i = 0; i < slices; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(spin + i * ang);
      if (i % 2) ctx.scale(1, -1);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, R + 4, -ang / 2, ang / 2);
      ctx.closePath();
      ctx.clip();
      ctx.rotate(-spin);
      ctx.translate(-cx, -cy);
      drawLive(ctx, w, h, extras);
      ctx.restore();
    }
    ctx.restore();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(spin);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    for (i = 0; i < 16; i++) {
      var a = i / 16 * Math.PI * 2;
      var rad = i % 2 ? 16 * open : 36 * open;
      var px = Math.cos(a) * rad;
      var py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function boilPts(pts, frame, seed, closed) {
    var out = [];
    var i;
    var amp = 11;
    for (i = 0; i < pts.length; i++) {
      out.push([
        pts[i][0] + (hash(frame * 97 + i * 13 + seed) - 0.5) * amp,
        pts[i][1] + (hash(frame * 97 + i * 13 + seed + 41) - 0.5) * amp
      ]);
    }
    return { pts: out, closed: closed };
  }

  function strokeBoil(ctx, shape, portion) {
    var pts = shape.pts;
    var n = pts.length;
    var limit = Math.max(2, Math.floor(n * portion));
    ctx.beginPath();
    var i;
    for (i = 0; i < limit - 1; i++) {
      var a = pts[i];
      var b = pts[i + 1];
      var mx = (a[0] + b[0]) / 2;
      var my = (a[1] + b[1]) / 2;
      if (i === 0) ctx.moveTo(mx, my);
      ctx.quadraticCurveTo(b[0], b[1], (b[0] + (pts[Math.min(n - 1, i + 2)][0])) / 2, (b[1] + pts[Math.min(n - 1, i + 2)][1]) / 2);
    }
    ctx.stroke();
  }

  var boilCircle = (function () {
    var pts = [];
    var n = 48;
    var i;
    for (i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2;
      pts.push([620 + Math.cos(a) * 110, 1240 + Math.sin(a) * 110]);
    }
    return pts;
  })();

  var boilArrow = [[180, 1320], [280, 1280], [390, 1250], [470, 1236], [500, 1268], [470, 1236], [520, 1188]];

  function lineBoil(ctx, w, h, u) {
    var t0 = 1.05;
    var drawn = 1.35;
    var t1 = 3.5;
    if (u < t0 || u > t1 + 0.3) return;
    var fade = 1 - P(u, t1, t1 + 0.3);
    var portion = P(u, t0, drawn);
    var frame = Math.floor(u / 0.1);
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#FFE55C';
    strokeBoil(ctx, boilPts(boilArrow, frame, 3, false), portion);
    ctx.strokeStyle = '#0047AB';
    strokeBoil(ctx, boilPts(boilCircle, frame, 9, true), portion);
    ctx.restore();
  }

  function inTrans(u, t0, t1) { return u >= t0 && u <= t1; }

  function pushTrans(ctx, w, h, u, extras) {
    var t0 = 3.75;
    var t1 = 4.3;
    if (!inTrans(u, t0, t1)) { drawLive(ctx, w, h, extras); return; }
    var p = eIO(P(u, t0, t1));
    var x = -p * w;
    ctx.save();
    ctx.translate(x, 0);
    blit(ctx, stillOf(extras, 1), w, h);
    ctx.translate(w, 0);
    blit(ctx, stillOf(extras, 3.5), w, h);
    ctx.fillStyle = '#141414';
    ctx.fillRect(-3, 0, 6, h);
    ctx.restore();
  }

  function blindsTrans(ctx, w, h, u, extras) {
    var t0 = 3.7;
    var t1 = 4.3;
    if (!inTrans(u, t0, t1)) { drawLive(ctx, w, h, extras); return; }
    var p = eIOs(P(u, t0, t1));
    blit(ctx, stillOf(extras, 1), w, h);
    var n = 11;
    var sh = h / n;
    var i;
    for (i = 0; i < n; i++) {
      var open = Math.max(0, sh * p);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, i * sh, w, open);
      ctx.clip();
      blit(ctx, stillOf(extras, 3.5), w, h);
      ctx.restore();
      if (open > 2 && open < sh - 2) {
        ctx.fillStyle = 'rgba(8,14,40,0.55)';
        ctx.fillRect(0, i * sh + open - 5, w, 6);
      }
    }
  }

  function paintFace(ctx, src, w, h, ang, dark) {
    var cam = 3400;
    var step = 2;
    var x;
    for (x = 0; x < w; x += step) {
      var local = (x + step / 2) - w / 2;
      var z = local * Math.sin(ang);
      var xs = local * Math.cos(ang);
      var denom = cam + z;
      if (denom < 120) continue;
      var persp = cam / denom;
      var dx = w / 2 + xs * persp;
      var dh = h * persp;
      var dy = (h - dh) / 2;
      var dw = step * Math.abs(persp) + 0.7;
      ctx.drawImage(src, x, 0, step, h, dx - dw / 2, dy, dw, dh);
      if (dark > 0.02) {
        ctx.fillStyle = 'rgba(8,14,40,' + (0.55 * dark) + ')';
        ctx.fillRect(dx - dw / 2, dy, dw, dh);
      }
    }
  }

  function cubeTrans(ctx, w, h, u, extras) {
    var t0 = 3.65;
    var t1 = 4.35;
    if (!inTrans(u, t0, t1)) { drawLive(ctx, w, h, extras); return; }
    var theta = eIO(P(u, t0, t1)) * (Math.PI / 2);
    var A = stillOf(extras, 1);
    var B = stillOf(extras, 3.5);
    ctx.fillStyle = '#070b18';
    ctx.fillRect(0, 0, w, h);
    if (!A || !B) { drawLive(ctx, w, h, extras); return; }
    var incoming = theta - Math.PI / 2;
    var outgoing = -theta;
    if (theta < Math.PI / 4) {
      paintFace(ctx, B, w, h, incoming, Math.cos(theta));
      paintFace(ctx, A, w, h, outgoing, Math.sin(theta));
    } else {
      paintFace(ctx, A, w, h, outgoing, Math.sin(theta));
      paintFace(ctx, B, w, h, incoming, Math.cos(theta));
    }
  }

  function pageCurl(ctx, w, h, u, extras) {
    var t0 = 3.6;
    var t1 = 4.4;
    if (!inTrans(u, t0, t1)) { drawLive(ctx, w, h, extras); return; }
    var p = eIOs(P(u, t0, t1));
    blit(ctx, stillOf(extras, 1), w, h);
    var dx = -1;
    var dy = -0.42;
    var len = Math.hypot(dx, dy);
    dx /= len;
    dy /= len;
    var travel = p * 2200;
    var fx = w + dx * travel;
    var fy = h + dy * travel;
    ctx.save();
    var edge = clipHalf(ctx, w, h, fx, fy, dx, dy, false);
    if (edge) blit(ctx, stillOf(extras, 3.5), w, h);
    ctx.restore();
    if (!edge || edge.length < 2) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(0,0,0,0.38)';
    ctx.lineWidth = 50;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(edge[0][0] - dx * 24, edge[0][1] - dy * 24);
    ctx.lineTo(edge[1][0] - dx * 24, edge[1][1] - dy * 24);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#e4e4df';
    ctx.beginPath();
    var r0 = reflectPt(edge[0], fx, fy, dx, dy);
    var r1 = reflectPt(edge[1], fx, fy, dx, dy);
    ctx.moveTo(edge[0][0], edge[0][1]);
    ctx.lineTo(edge[1][0], edge[1][1]);
    ctx.lineTo(r1[0], r1[1]);
    ctx.lineTo(r0[0], r0[1]);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    ctx.restore();
  }

  function reflectPt(pt, fx, fy, nx, ny) {
    var s = (pt[0] - fx) * nx + (pt[1] - fy) * ny;
    return [pt[0] - 2 * s * nx, pt[1] - 2 * s * ny];
  }

  function clipHalf(ctx, w, h, px, py, nx, ny, keepPos) {
    var poly = [[0, 0], [w, 0], [w, h], [0, h]];
    function side(pt) { return (pt[0] - px) * nx + (pt[1] - py) * ny; }
    function inside(pt) {
      var s = side(pt);
      return keepPos ? s >= -0.5 : s <= 0.5;
    }
    function hit(a, b) {
      var sa = side(a);
      var sb = side(b);
      var t = sa / (sa - sb || 1e-6);
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    var out = [];
    var i;
    for (i = 0; i < poly.length; i++) {
      var a = poly[i];
      var b = poly[(i + 1) % poly.length];
      var ain = inside(a);
      var bin = inside(b);
      if (bin) {
        if (!ain) out.push(hit(a, b));
        out.push(b);
      } else if (ain) out.push(hit(a, b));
    }
    if (out.length < 3) return null;
    ctx.beginPath();
    ctx.moveTo(out[0][0], out[0][1]);
    for (i = 1; i < out.length; i++) ctx.lineTo(out[i][0], out[i][1]);
    ctx.closePath();
    ctx.clip();
    var folds = [];
    for (i = 0; i < out.length; i++) {
      if (Math.abs(side(out[i])) < 1.5) folds.push(out[i]);
    }
    if (folds.length < 2) return [out[0], out[1]];
    return [folds[0], folds[1]];
  }

  function pixelate(ctx, src, w, h, block) {
    var bw = Math.max(1, Math.round(w / block));
    var bh = Math.max(1, Math.round(h / block));
    var bag = canvasBag('pix', bw, bh);
    bag.g.imageSmoothingEnabled = true;
    bag.g.setTransform(1, 0, 0, 1, 0, 0);
    bag.g.clearRect(0, 0, bw, bh);
    if (src) bag.g.drawImage(src, 0, 0, bw, bh);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(bag.canvas, 0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
  }

  function pixelTrans(ctx, w, h, u, extras) {
    var t0 = 3.65;
    var t1 = 4.35;
    if (!inTrans(u, t0, t1)) { drawLive(ctx, w, h, extras); return; }
    var steps = [2, 4, 6, 8, 12, 16, 22, 30, 40, 54, 72];
    var n = steps.length;
    var phase = P(u, t0, t1) * (n * 2 - 2);
    var idx = Math.floor(phase);
    var block = idx < n ? steps[idx] : steps[Math.max(0, n * 2 - 2 - idx)];
    var src = idx >= n - 1 ? stillOf(extras, 3.5) : stillOf(extras, 1);
    pixelate(ctx, src, w, h, block);
  }

  function shatter(ctx, w, h, u, extras) {
    var t0 = 3.5;
    var crackEnd = 3.75;
    var t1 = 4.45;
    if (!inTrans(u, t0, t1)) { drawLive(ctx, w, h, extras); return; }
    var cx = 720;
    var cy = 400;
    if (u < crackEnd) {
      blit(ctx, stillOf(extras, 1), w, h);
      var p = P(u, t0, crackEnd);
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 3;
      var i;
      for (i = 0; i < 13; i++) {
        var a = i / 13 * Math.PI * 2 + 0.2;
        var reach = p * (900 + (i % 3) * 80);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * reach, cy + Math.sin(a) * reach);
        ctx.stroke();
      }
      var ring;
      for (ring = 1; ring <= 3; ring++) {
        var rr0 = ring * 220;
        if (p * 900 < rr0) continue;
        ctx.beginPath();
        ctx.arc(cx, cy, rr0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#fff';
      star(ctx, cx, cy, 18 * (1 - p), 8 * (1 - p));
      ctx.restore();
      return;
    }
    blit(ctx, stillOf(extras, 3.5), w, h);
    var A = stillOf(extras, 1);
    if (!A) return;
    var t = u - crackEnd;
    var life = t / (t1 - crackEnd);
    var rays = 13;
    var rings = 4;
    var ri;
    var ai;
    for (ri = 0; ri < rings; ri++) {
      for (ai = 0; ai < rays; ai++) {
        var a0 = (ai / rays) * Math.PI * 2;
        var a1 = ((ai + 1) / rays) * Math.PI * 2;
        var r0 = ri * 280;
        var r1 = (ri + 1) * 280;
        var amid = (a0 + a1) / 2;
        var gx = cx + Math.cos(amid) * (r0 + r1) / 2;
        var gy = cy + Math.sin(amid) * (r0 + r1) / 2;
        var speed = 400 + hash(ri * 20 + ai) * 500;
        var vx = Math.cos(amid) * speed;
        var vy = Math.sin(amid) * speed * 0.7;
        var spin = (hash(ri * 20 + ai + 5) - 0.5) * 8;
        var sca = lerp(1, 0.65, clamp(life, 0, 1));
        var alpha = life < 0.55 ? 1 : 1 - P(life, 0.55, 1);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(gx + vx * t, gy + vy * t + 0.5 * 2400 * t * t);
        ctx.rotate(spin * t);
        ctx.scale(sca, sca);
        ctx.translate(-gx, -gy);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0);
        ctx.lineTo(cx + Math.cos(a0) * r1, cy + Math.sin(a0) * r1);
        ctx.lineTo(cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1);
        ctx.lineTo(cx + Math.cos(a1) * r0, cy + Math.sin(a1) * r0);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(A, 0, 0, w, h);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function star(ctx, x, y, r0, r1) {
    ctx.beginPath();
    var i;
    for (i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2 - Math.PI / 2;
      var rad = i % 2 ? r1 : r0;
      var px = x + Math.cos(a) * rad;
      var py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function exploded(ctx, w, h, u) {
    if (u < 0.4 || u > 4.8) return;
    var fade = P(u, 0.4, 0.55) * (1 - P(u, 4.55, 4.8));
    var labels = [
      say('剪气口', 'Trim'),
      say('加字幕', 'Captions'),
      say('配乐', 'Music'),
      say('封面', 'Cover')
    ];
    var fills = ['#FFE55C', '#FFFDF6', '#0047AB', '#111'];
    var inks = ['#16161c', '#16161c', '#FFFDF6', '#FFFDF6'];
    ctx.save();
    ctx.globalAlpha = fade;
    var i;
    for (i = 0; i < 4; i++) {
      var open = backOut(P(u, 1.0 + i * 0.08, 1.7 + i * 0.08), 1.35);
      var shut = P(u, 4.0 + (3 - i) * 0.06, 4.5);
      var spread = open * (1 - shut);
      var y = 1405 - spread * i * 145;
      var x = 330 - i * 10 * spread;
      rr(ctx, x - 210, y - 50, 420, 100, 22);
      ctx.fillStyle = fills[i];
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#111';
      ctx.stroke();
      ink(ctx, labels[i], x, y, sc(36, 800), inks[i]);
      if (spread > 0.35) {
        ctx.strokeStyle = '#0047AB';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + 210, y);
        ctx.lineTo(620, y);
        ctx.stroke();
        ink(ctx, labels[i], 760, y, sc(40, 700), '#16161c');
      }
    }
    ctx.restore();
  }

  function splitScreen(ctx, w, h, u, extras) {
    var p2 = eIO(P(u, 1.0, 1.4));
    var p3 = eIO(P(u, 1.6, 2.0));
    var back = eIO(P(u, 4.2, 4.7));
    var two = p2 * (1 - back);
    var three = p3 * (1 - back);
    if (two < 0.02 && three < 0.02) {
      drawLive(ctx, w, h, extras);
      return;
    }
    var gap = 8 * Math.max(two, three);
    var topH = lerp(h, lerp((h - gap) / 2, (h - gap * 2) / 3, three), two);
    var midH = lerp(0, (h - gap * 2) / 3, three) * two;
    var botY = topH + gap + (three > 0 ? midH + gap * three : 0);
    var botH = h - botY;
    function cover(src, dx, dy, dw, dh, zoom, fx, fy) {
      if (dh < 2 || dw < 2) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(dx, dy, dw, dh);
      ctx.clip();
      ctx.translate(dx + dw / 2, dy + dh / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-fx, -fy);
      blit(ctx, src, w, h);
      ctx.restore();
    }
    var A = stillOf(extras, 0.5);
    var M = stillOf(extras, 2.5);
    var B = stillOf(extras, 4.5);
    cover(A, 0, 0, w, topH, 1, 540, 960);
    if (midH > 2) cover(M, 0, topH + gap, w, midH, 1.3, 540, 640);
    cover(B, 0, botY, w, botH, 1, 540, 960);
    ctx.fillStyle = '#fff';
    if (two > 0.05) ctx.fillRect(0, topH, w, gap);
    if (three > 0.05 && midH > 2) ctx.fillRect(0, topH + gap + midH, w, gap);
  }

  window.CutcipeMotion2 = {
    keyword: [anticipation, bounce, textScramble, variableFont],
    sticker: [followThrough, wiggle, motionPath, pingPong, repeater, lineBoil],
    cta: [pulse],
    beat: [stopMotion, kaleidoscope],
    caption: [waveText, textOnPath],
    titlebar: [textMask],
    transition: [pushTrans, blindsTrans, cubeTrans, pageCurl, pixelTrans, shatter],
    points: [exploded],
    layout: [splitScreen]
  };
})();
