/* Cutcipe shotcraft pack. Podcast-scene overlays and footage treatments.
   Adapted from video-shotcraft (Apache-2.0, Vincentwei1021). No Remotion,
   audio, textures, or third-party marks. Chinese: Noto Sans SC. Latin: Bricolage. */
(function () {
  var CREAM = "#fffdf6";
  var INK = "#1c1915";
  var BLUE = "#0047AB";
  var ACCENT = ["#0047AB", "#E24A3B", "#1F8A4C", "#7C5CFF", "#E08A00", "#0E8A8A"];

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function P(u, a, b) { return clamp((u - a) / Math.max(0.001, b - a), 0, 1); }
  function eOut(t) { return 1 - Math.pow(1 - t, 3); }
  function eIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function clock(t) { return typeof t === "number" ? t : (t && t.u) || 0; }
  function en() { return window.CUTCIPE_LANG === "en"; }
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
  function panel(ctx, x, y, w, h) {
    ctx.save();
    ctx.shadowColor = "rgba(28,25,21,0.16)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    fillRR(ctx, x, y, w, h, 22, CREAM);
    ctx.restore();
  }
  function accent(rec) { return ACCENT[(rec.salt || 0) % ACCENT.length]; }
  function chunks(rec) {
    var s = en() ? rec.en : rec.zh;
    if (en()) return String(s).split(/\s+/).filter(Boolean).slice(0, 6);
    var parts = String(s).split(/[，、。；：:·…\s]+/).filter(Boolean);
    if (parts.length >= 2) return parts.slice(0, 6);
    var out = [];
    var raw = String(s);
    for (var i = 0; i < raw.length && out.length < 6; i += 4) out.push(raw.slice(i, i + 4));
    return out.length ? out : [en() ? "Line" : "这句"];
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
  function text(ctx, str, x, y, px, color, align, maxW) {
    fit(ctx, str, px, 800, maxW || 760);
    ctx.fillStyle = color || INK;
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
  }
  function plate(ex, mark) {
    var bag = ex && ex.stills;
    if (bag && bag[mark]) return bag[mark];
    return ex && ex.video;
  }
  function drawPlate(ctx, src, w, h, zoom, fx, fy, dx, dy) {
    if (!src) {
      ctx.fillStyle = "#16161c";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    if (src.readyState != null && window.CutcipeKit) {
      window.CutcipeKit.drawVideo(ctx, src, w, h, {
        zoom: zoom || 1,
        fx: fx == null ? 540 : fx,
        fy: fy == null ? 560 : fy,
        x: dx || 0,
        y: dy || 0
      });
      return;
    }
    ctx.save();
    ctx.translate(dx || 0, dy || 0);
    var cx = fx == null ? 540 : fx;
    var cy = fy == null ? 560 : fy;
    ctx.translate(cx, cy);
    ctx.scale(zoom || 1, zoom || 1);
    ctx.translate(-cx, -cy);
    ctx.drawImage(src, 0, 0, src.width || w, src.height || h, 0, 0, w, h);
    ctx.restore();
  }
  function chipLine(ctx, rec, y) {
    var parts = chunks(rec);
    var s = parts.slice(0, 3).join(en() ? " " : " · ");
    panel(ctx, 96, y, 888, 88);
    text(ctx, s, 540, y + 44, 36, INK, "center", 820);
  }

  function words(ctx, w, h, u, ex, rec, style) {
    var parts = chunks(rec);
    var y0 = 1080;
    panel(ctx, 72, 1040, 936, 400);
    if (style === "aurora") {
      var dark = eOut(P(u, 2.0, 2.36));
      ctx.save();
      var g = ctx.createRadialGradient(540, 1500, 40, 540, 1300, 520);
      g.addColorStop(0, "rgba(124,92,255," + (0.45 - dark * 0.25) + ")");
      g.addColorStop(1, "rgba(255,154,92,0)");
      ctx.fillStyle = g;
      ctx.fillRect(72, 1040, 936, 400);
      ctx.restore();
      var which = u < 2.15 ? 0 : 1;
      var a = u < 2.15 ? eOut(P(u, 0.3, 1.2)) : eOut(P(u, 2.4, 3.2));
      ctx.globalAlpha = a;
      text(ctx, parts[which] || parts[0], 540, 1220, 48, dark > 0.5 ? "#fff" : INK, "center", 840);
      ctx.globalAlpha = 1;
      if (dark > 0.02) {
        ctx.fillStyle = "rgba(12,10,18," + (dark * 0.45) + ")";
        ctx.fillRect(72, 1040, 936, 400);
      }
      return;
    }
    if (style === "brace") {
      var open = eOut(P(u, 0.2, 1.1));
      var span = lerp(40, 720, open);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(540 - span / 2, 1160);
      ctx.quadraticCurveTo(540 - span / 2 - 28, 1240, 540 - span / 2, 1320);
      ctx.moveTo(540 + span / 2, 1160);
      ctx.quadraticCurveTo(540 + span / 2 + 28, 1240, 540 + span / 2, 1320);
      ctx.stroke();
      ctx.save();
      ctx.beginPath();
      ctx.rect(540 - span / 2, 1160, span, 160);
      ctx.clip();
      text(ctx, parts.join(en() ? " " : ""), 540, 1240, 42, INK, "center", span - 16);
      ctx.restore();
      return;
    }
    if (style === "glitch") {
      var n = Math.min(parts.length, 1 + Math.floor(P(u, 0.3, 3.2) * parts.length));
      var s = parts.slice(0, n).join(en() ? " " : "");
      var j = Math.sin(u * 40) * (u % 0.7 < 0.08 ? 8 : 1);
      ctx.globalAlpha = 0.7;
      text(ctx, s, 540 + j, 1220, 48, "#E24A3B", "center", 840);
      text(ctx, s, 540 - j, 1228, 48, BLUE, "center", 840);
      ctx.globalAlpha = 1;
      text(ctx, s, 540, 1224, 48, INK, "center", 840);
      return;
    }
    if (style === "roll") {
      var idx = Math.min(parts.length - 1, Math.floor(u / 0.9));
      var shift = (u % 0.9) / 0.9;
      text(ctx, parts[idx], 540, 1220 - shift * 30, 52, INK, "center", 840);
      return;
    }
    if (style === "column") {
      parts.forEach(function (p, i) {
        var x = lerp(i % 2 === 0 ? 80 : 1000, 540, eOut(P(u, 0.3 + i * 0.25, 1.2 + i * 0.25)));
        text(ctx, p, x, 1140 + i * 48, 36, INK, "center", 400);
      });
      return;
    }
    if (style === "outline" || style === "stroke") {
      var p = eOut(P(u, 0.3, 2.2));
      ctx.font = sc(56, 800);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 3;
      ctx.strokeStyle = accent(rec);
      ctx.strokeText(parts[0], 540, 1220);
      ctx.save();
      ctx.beginPath();
      ctx.rect(120, 1160, 840 * p, 120);
      ctx.clip();
      ctx.fillStyle = accent(rec);
      ctx.fillText(parts[0], 540, 1220);
      ctx.restore();
      return;
    }
    if (style === "marker") {
      text(ctx, parts[0], 540, 1200, 48, INK, "center", 840);
      var p = eOut(P(u, 0.6, 1.6));
      ctx.fillStyle = "rgba(255,229,92,0.85)";
      ctx.fillRect(160, 1224, 760 * p, 14);
      return;
    }
    if (style === "hash") {
      var p = eOut(P(u, 0.4, 1.4));
      fillRR(ctx, 180, 1160, lerp(80, 720, p), 88, 44, p > 0.7 ? accent(rec) : CREAM);
      text(ctx, (p < 0.5 ? "#" : "") + parts[0], 540, 1204, 36, p > 0.7 ? "#fff" : INK, "center", 680);
      return;
    }
    if (style === "pill" || style === "type") {
      var shown = "";
      var full = parts.join(en() ? " " : "");
      var n = Math.floor(P(u, 0.3, 3.4) * full.length);
      shown = full.slice(0, n);
      fillRR(ctx, 120, 1160, 840, 100, 50, "rgba(255,253,246,0.96)");
      ctx.strokeStyle = accent(rec);
      ctx.lineWidth = 3;
      rr(ctx, 120, 1160, 840, 100, 50);
      ctx.stroke();
      text(ctx, shown || " ", 540, 1210, 36, INK, "center", 780);
      if (Math.floor(u * 2) % 2 === 0) {
        ctx.fillStyle = accent(rec);
        ctx.fillRect(540 + Math.min(360, n * 14), 1184, 4, 48);
      }
      return;
    }
    if (style === "rhythm") {
      var beats = [0.4, 0.9, 1.4, 2.0, 2.7, 3.4];
      var n = 0;
      beats.forEach(function (b) { if (u >= b) n += 1; });
      var s = parts.slice(0, Math.max(1, n)).join(en() ? " " : "");
      var pop = 1 + 0.08 * (1 - P(u, beats[Math.max(0, n - 1)] || 0, (beats[Math.max(0, n - 1)] || 0) + 0.2));
      ctx.save();
      ctx.translate(540, 1220);
      ctx.scale(pop, pop);
      text(ctx, s, 0, 0, 46, INK, "center", 800);
      ctx.restore();
      return;
    }
    if (style === "fly" || style === "zoom" || style === "assembly" || style === "entrance" || style === "space" || style === "sweep" || style === "gradient" || style === "riso" || style === "geometry" || style === "demote" || style === "beat") {
      parts.forEach(function (p, i) {
        var delay = 0.25 + i * (style === "beat" ? 0.6 : 0.28);
        var k = eOut(P(u, delay, delay + 0.55));
        var x = 540;
        var y = 1120 + i * 58;
        if (style === "fly") x = lerp(i % 2 ? 980 : 100, 540, k);
        if (style === "zoom") {
          ctx.save();
          ctx.translate(540, 1240);
          ctx.scale(lerp(1.4, 1, k), lerp(1.4, 1, k));
          ctx.globalAlpha = k;
          text(ctx, p, 0, (i - 1) * 56, i === 0 ? 56 : 36, INK, "center", 760);
          ctx.restore();
          return;
        }
        if (style === "sweep" || style === "gradient") {
          ctx.save();
          ctx.globalAlpha = k;
          text(ctx, p, x, y, 42, i === Math.floor(u) % parts.length ? accent(rec) : INK, "center", 800);
          ctx.restore();
          return;
        }
        if (style === "riso") {
          ctx.globalAlpha = 0.45;
          text(ctx, p, x + 4, y + 3, 40, "#E24A3B", "center", 800);
          ctx.globalAlpha = 0.45;
          text(ctx, p, x - 3, y - 2, 40, BLUE, "center", 800);
          ctx.globalAlpha = k;
          text(ctx, p, x, y, 40, INK, "center", 800);
          ctx.globalAlpha = 1;
          return;
        }
        if (style === "geometry") {
          ctx.strokeStyle = accent(rec);
          ctx.lineWidth = 3;
          ctx.strokeRect(160 + i * 20, y - 22, 760 - i * 40, 44);
          ctx.globalAlpha = k;
          text(ctx, p, x, y, 32, INK, "center", 700);
          ctx.globalAlpha = 1;
          return;
        }
        if (style === "demote") {
          var late = u > 2.2;
          text(ctx, p, late ? 180 : 540, late ? 1120 + i * 36 : 1220, late ? 28 : 48, late ? "#5c564e" : INK, late ? "left" : "center", 760);
          return;
        }
        if (style === "space") {
          ctx.save();
          ctx.globalAlpha = k;
          text(ctx, p.split("").join(lerp(12, 1, k) > 4 ? " " : ""), x, y, 40, INK, "center", 840);
          ctx.restore();
          return;
        }
        ctx.save();
        ctx.globalAlpha = k;
        var dy = style === "entrance" ? (1 - k) * 24 : style === "assembly" ? (1 - k) * -30 : 0;
        text(ctx, p, x, y + dy, 40, style === "beat" && i === Math.floor(u / 0.6) % parts.length ? "#fff" : INK, "center", 820);
        if (style === "beat" && i === Math.floor(u / 0.6) % parts.length) {
          fillRR(ctx, 160, y - 28, 760, 56, 28, accent(rec));
          text(ctx, p, 540, y, 36, "#fff", "center", 720);
        }
        ctx.restore();
      });
      return;
    }
    parts.forEach(function (p, i) {
      var k = eOut(P(u, 0.25 + i * 0.22, 0.9 + i * 0.22));
      ctx.save();
      ctx.globalAlpha = k;
      ctx.filter = "blur(" + ((1 - k) * 10) + "px)";
      text(ctx, p, 540, 1140 + i * 56 + (1 - k) * 16, 40, INK, "center", 820);
      ctx.restore();
    });
  }

  function cards(ctx, w, h, u, ex, rec, style) {
    var parts = chunks(rec);
    var col = accent(rec);
    if (style === "gap") {
      var gap = lerp(8, 28, eIO(P(u, 0.6, 2.4)));
      if (u > 3.1) gap = lerp(28, 10, eOut(P(u, 3.1, 3.8)));
      var bw = 150;
      var total = 4 * bw + 3 * gap;
      var x = (1080 - total) / 2;
      for (var i = 0; i < 4; i++) {
        fillRR(ctx, x, 1180, bw, 72, 16, i === 1 ? col : CREAM);
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        rr(ctx, x, 1180, bw, 72, 16);
        ctx.stroke();
        text(ctx, parts[i % parts.length], x + bw / 2, 1216, 26, i === 1 ? "#fff" : INK, "center", bw - 12);
        x += bw + gap;
      }
      text(ctx, String(Math.round(gap)), 540, 1120, 36, col, "center", 200);
      return;
    }
    if (style === "fan" || style === "flourish" || style === "deal") {
      var n = style === "deal" ? 6 : 7;
      var fan = eIO(P(u, 2.0, 3.2));
      for (var c = 0; c < n; c++) {
        var k = eOut(P(u, 0.2 + c * 0.12, 0.7 + c * 0.12));
        var ang = (c - (n - 1) / 2) * 0.11 * fan;
        var x = 540 + (c - (n - 1) / 2) * 70 * fan;
        var y = lerp(1500, 1180, k) - Math.abs(c - (n - 1) / 2) * 10 * fan;
        ctx.save();
        ctx.globalAlpha = k;
        ctx.translate(x, y);
        ctx.rotate(ang);
        fillRR(ctx, -70, -90, 140, 180, 16, c === Math.floor(n / 2) && u > 3.2 ? "#FFE55C" : CREAM);
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.strokeRect(-70, -90, 140, 180);
        text(ctx, String(c + 1), 0, -20, 36, col, "center", 100);
        text(ctx, parts[c % parts.length], 0, 30, 22, INK, "center", 120);
        ctx.restore();
      }
      return;
    }
    if (style === "orbit" || style === "ring") {
      var R = style === "ring" ? lerp(40, 280, eOut(P(u, 0.3, 1.6))) : 280;
      var spin = u * (style === "ring" ? 0.6 : 0.9);
      var n = 8;
      var order = [];
      for (var i = 0; i < n; i++) {
        var th = spin + i * Math.PI * 2 / n;
        order.push({ i: i, z: Math.cos(th), th: th });
      }
      order.sort(function (a, b) { return a.z - b.z; });
      order.forEach(function (o) {
        var x = 540 + Math.sin(o.th) * R;
        var y = 1240 + Math.cos(o.th) * R * 0.22;
        var s = 0.72 + 0.28 * ((o.z + 1) / 2);
        ctx.save();
        ctx.globalAlpha = 0.45 + 0.55 * ((o.z + 1) / 2);
        ctx.translate(x, y);
        ctx.scale(s, s);
        fillRR(ctx, -60, -36, 120, 72, 14, o.z > 0.6 ? col : CREAM);
        text(ctx, parts[o.i % parts.length], 0, 0, 22, o.z > 0.6 ? "#fff" : INK, "center", 108);
        ctx.restore();
      });
      return;
    }
    if (style === "tree" || style === "build") {
      text(ctx, parts[0], 540, 1088, 28, INK, "center", 760);
      var nodes = [[540, 1160], [280, 1280], [540, 1280], [800, 1280], [220, 1400], [400, 1400], [680, 1400], [860, 1400]];
      nodes.forEach(function (nd, i) {
        var k = eOut(P(u, 0.4 + i * 0.22, 0.9 + i * 0.22));
        if (i > 0) {
          ctx.strokeStyle = col;
          ctx.globalAlpha = k;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(nodes[i < 4 ? 0 : 1 + (i - 4) % 3][0], nodes[i < 4 ? 0 : 1 + (i - 4) % 3][1]);
          ctx.lineTo(nd[0], nd[1]);
          ctx.stroke();
        }
        ctx.globalAlpha = k;
        fillRR(ctx, nd[0] - 70, nd[1] - 22, 140, 44, 12, CREAM);
        text(ctx, parts[i % parts.length], nd[0], nd[1], 20, INK, "center", 124);
        ctx.globalAlpha = 1;
      });
      return;
    }
    if (style === "chips" || style === "slot" || style === "slot2" || style === "filter") {
      var labels = parts.slice(0, 5);
      while (labels.length < 4) labels.push(labels[0]);
      var pick = u < 1.5 ? -1 : 1;
      labels.forEach(function (p, i) {
        var coln = i < 3 ? i : i - 3;
        var row = i < 3 ? 0 : 1;
        var x = 140 + coln * 250;
        var y = 1120 + row * 90;
        var on = i === pick;
        var fade = on || pick < 0 ? 1 : (u < 2.8 ? 0.22 : 0);
        if (fade < 0.02) return;
        ctx.globalAlpha = fade;
        fillRR(ctx, x, y, 230, 68, 34, on ? INK : CREAM);
        ctx.strokeStyle = on ? INK : col;
        ctx.lineWidth = 2;
        rr(ctx, x, y, 230, 68, 34);
        ctx.stroke();
        text(ctx, p, x + 115, y + 34, 26, on ? "#fff" : INK, "center", 200);
        ctx.globalAlpha = 1;
      });
      if (u > 2.6) text(ctx, parts[1] || parts[0], 540, 1360, 32, col, "center", 760);
      return;
    }
    if (style === "list" || style === "press" || style === "row" || style === "embed" || style === "scan" || style === "brake" || style === "scroll" || style === "hero" || style === "picker" || style === "doc" || style === "body" || style === "slam" || style === "wall" || style === "assemble" || style === "progressive") {
      var n = Math.min(4, parts.length);
      var shift = style === "scroll" || style === "brake" ? Math.min(2, u * 0.5) : 0;
      for (var i = 0; i < n; i++) {
        var k = eOut(P(u, 0.2 + i * 0.18, 0.7 + i * 0.18));
        var y = 1080 + ((i - shift + 4) % 4) * 90;
        var x = 96;
        if (style === "slam") x = lerp(1100, 96, k);
        if (style === "wall") x = lerp(-400, 96 + (i % 2) * 460, k);
        ctx.save();
        ctx.globalAlpha = k;
        panel(ctx, style === "wall" ? x : 96, y, style === "wall" ? 420 : 888, 76);
        if (style === "assemble" && k < 0.85) {
          ctx.strokeStyle = col;
          ctx.strokeRect(120, y + 16, 200, 16);
          ctx.strokeRect(120, y + 42, 420, 12);
        } else {
          text(ctx, parts[i], style === "wall" ? x + 210 : 180, y + 38, 30, INK, "left", style === "wall" ? 360 : 760);
        }
        if (style === "hero" && i === Math.floor(u / 1.2) % n) {
          ctx.strokeStyle = col;
          ctx.lineWidth = 4;
          rr(ctx, 96, y, 888, 76, 18);
          ctx.stroke();
        }
        ctx.restore();
      }
      return;
    }
    words(ctx, w, h, u, ex, rec, "blur");
  }

  function chart(ctx, w, h, u, ex, rec, style) {
    panel(ctx, 80, 1040, 920, 400);
    var col = accent(rec);
    if (style === "bezier" || style === "hub") {
      var pts = [[160, 1120], [160, 1220], [160, 1320], [160, 1420]];
      var end = [860, 1240];
      pts.forEach(function (p, i) {
        var k = eOut(P(u, 0.2 + i * 0.15, 1.1 + i * 0.1));
        ctx.strokeStyle = col;
        ctx.globalAlpha = k;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.bezierCurveTo(400, p[1], 620, end[1], end[0], end[1]);
        ctx.stroke();
        ctx.globalAlpha = 1;
        fillRR(ctx, p[0] - 18, p[1] - 18, 36, 36, 18, CREAM);
        ctx.strokeStyle = col;
        ctx.stroke();
        var t = P(u, 1.2 + i * 0.15, 2.8);
        var x = lerp(p[0], end[0], t);
        var y = lerp(p[1], end[1], eIO(t));
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#FFE55C";
        ctx.fill();
      });
      ctx.beginPath();
      ctx.arc(end[0], end[1], 28, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      return;
    }
    if (style === "gauge" || style === "count") {
      var p = eOut(P(u, 0.3, 3.2));
      ctx.strokeStyle = "#e4dfd6";
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.arc(540, 1280, 120, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = col;
      ctx.beginPath();
      ctx.arc(540, 1280, 120, Math.PI, Math.PI + Math.PI * p);
      ctx.stroke();
      text(ctx, String(Math.round(p * (style === "count" ? 10 : 100))), 540, 1260, 48, INK, "center", 160);
      return;
    }
    if (style === "wave" || style === "sakuga") {
      var table = [0.2, 0.8, 0.4, 1, 0.3, 0.9, 0.5, 0.7, 0.35, 0.95, 0.45, 0.75, 0.25, 0.85, 0.55, 1, 0.4, 0.7, 0.3, 0.6];
      table.forEach(function (amp, i) {
        var ph = style === "wave" ? Math.abs(Math.sin(u * 3 + i)) : amp * (0.4 + 0.6 * Math.sin(u * 2 + i));
        var bh = 20 + ph * 180;
        fillRR(ctx, 120 + i * 42, 1380 - bh, 24, bh, 8, col);
      });
      return;
    }
    if (style === "time") {
      ctx.strokeStyle = col;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(140, 1240);
      ctx.lineTo(940, 1240);
      ctx.stroke();
      var x = lerp(140, 940, eIO((u % 4) / 4));
      ctx.beginPath();
      ctx.arc(x, 1240, 16, 0, Math.PI * 2);
      ctx.fillStyle = "#FFE55C";
      ctx.fill();
      text(ctx, chunks(rec)[0], 540, 1140, 32, INK, "center", 760);
      return;
    }
    if (style === "stagger") {
      chunks(rec).forEach(function (p, i) {
        var k = eOut(P(u, 0.3 + i * 0.35, 1.0 + i * 0.35));
        var bh = 40 + k * (80 + i * 30);
        fillRR(ctx, 160 + i * 180, 1400 - bh, 120, bh, 12, col);
        text(ctx, p, 220 + i * 180, 1430, 22, INK, "center", 140);
      });
      return;
    }
    var vals = [0.3, 0.55, 0.4, 0.8, 0.5, 0.95, 0.7];
    var spike = u > 2.0 && u < 2.8 ? 1 : 0;
    vals.forEach(function (v, i) {
      var grow = eOut(P(u, 0.2, 1.2 + i * 0.05));
      var hgt = (v + (i === 4 ? spike * 0.4 : 0)) * 240 * grow;
      fillRR(ctx, 140 + i * 110, 1380 - hgt, 70, hgt, 10, col);
    });
    text(ctx, chunks(rec)[0], 540, 1100, 28, INK, "center", 760);
  }

  function hud(ctx, w, h, u, ex, rec, style) {
    var parts = chunks(rec);
    var col = accent(rec);
    if (style === "brackets" || style === "scan" || style === "note" || style === "neon") {
      var idx = Math.min(parts.length - 1, Math.floor(P(u, 0.6, 3.6) * parts.length));
      var breathe = 1 + 0.06 * Math.sin(u * 8);
      var x = 300;
      var y = 1140;
      ctx.save();
      ctx.translate(540, 1240);
      ctx.scale(breathe, breathe);
      ctx.translate(-540, -1240);
      ctx.strokeStyle = col;
      ctx.lineWidth = 4;
      [[x, y, 1, 1], [x + 480, y, -1, 1], [x, y + 180, 1, -1], [x + 480, y + 180, -1, -1]].forEach(function (c) {
        ctx.beginPath();
        ctx.moveTo(c[0], c[1] + c[3] * 28);
        ctx.lineTo(c[0], c[1]);
        ctx.lineTo(c[0] + c[2] * 28, c[1]);
        ctx.stroke();
      });
      ctx.restore();
      text(ctx, parts[idx], 540, 1230, 36, INK, "center", 420);
      if (style === "scan" || style === "note") {
        var sy = lerp(y, y + 180, (u * 0.7) % 1);
        ctx.strokeStyle = "rgba(0,71,171,0.8)";
        ctx.beginPath();
        ctx.moveTo(x, sy);
        ctx.lineTo(x + 480, sy);
        ctx.stroke();
      }
      return;
    }
    if (style === "cursor" || style === "flyline") {
      var pts = [[180, 1120], [420, 1280], [700, 1160], [860, 1360]];
      ctx.strokeStyle = col;
      ctx.lineWidth = 3;
      ctx.beginPath();
      pts.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      });
      ctx.stroke();
      var t = (u * 0.35) % 1;
      var seg = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1)));
      var local = (t * (pts.length - 1)) % 1;
      var a = pts[seg];
      var b = pts[seg + 1];
      var x = lerp(a[0], b[0], local);
      var y = lerp(a[1], b[1], local);
      fillRR(ctx, x - 16, y - 16, 32, 32, 8, "#FFE55C");
      text(ctx, parts[seg % parts.length], x + 40, y - 28, 24, INK, "left", 220);
      return;
    }
    if (style === "fui" || style === "thumb") {
      panel(ctx, 96, 1100, 888, 280);
      for (var i = 0; i < 3; i++) {
        var k = eOut(P(u, 0.3 + i * 0.4, 1 + i * 0.4));
        fillRR(ctx, 140, 1160 + i * 64, 760 * k, 28, 8, i === Math.floor(u) % 3 ? col : "#e7e1d6");
        text(ctx, parts[i % parts.length], 160, 1174 + i * 64, 20, INK, "left", 300);
      }
      return;
    }
    if (style === "icons" || style === "bounce") {
      for (var n = 0; n < 8; n++) {
        var k = eOut(P(u, 0.2 + n * 0.08, 0.8 + n * 0.08));
        var x = 140 + (n % 4) * 210;
        var y = 1120 + Math.floor(n / 4) * 140 - (style === "bounce" ? Math.sin(u * 6 + n) * 10 : 0);
        ctx.globalAlpha = 0.35 + 0.65 * k;
        ctx.fillStyle = n === Math.floor(u * 2) % 8 ? col : CREAM;
        ctx.beginPath();
        ctx.arc(x, y, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.stroke();
        text(ctx, parts[n % parts.length].slice(0, 1), x, y, 22, INK, "center", 40);
        ctx.globalAlpha = 1;
      }
      return;
    }
    if (style === "ink" || style === "lockup" || style === "flash" || style === "paper" || style === "morph") {
      var k = eOut(P(u, 0.3, 1.4));
      ctx.save();
      ctx.globalAlpha = k;
      ctx.strokeStyle = "#f2ece0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(540, 1100);
      ctx.lineTo(540, 1380);
      ctx.moveTo(360, 1240);
      ctx.lineTo(720, 1240);
      ctx.stroke();
      panel(ctx, 180, 1160, 720, 160);
      var full = parts.join(en() ? " " : "");
      var n = Math.max(1, Math.floor(k * full.length));
      text(ctx, style === "morph" && u > 2.2 ? parts[0] : full.slice(0, n), 540, 1240, style === "lockup" ? lerp(72, 40, k) : 40, INK, "center", 660);
      ctx.restore();
      if (style === "flash" && u > 1.2 && u < 1.45) {
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fillRect(180, 1160, 720, 160);
      }
      return;
    }
    if (style === "marquee") {
      var s = parts.join(en() ? "  ·  " : "  ·  ");
      for (var row = 0; row < 3; row++) {
        var x = ((row % 2 ? u : -u) * 120) % 600;
        text(ctx, s + "   " + s, 540 - x, 1100 + row * 70, 32, row === 1 ? col : INK, "left", 2000);
      }
      return;
    }
    if (style === "grain") {
      panel(ctx, 96, 1100, 888, 280);
      for (var i = 0; i < 80; i++) {
        var gx = 120 + ((i * 97 + Math.floor(u * 12) * 13) % 820);
        var gy = 1120 + ((i * 53 + Math.floor(u * 9) * 17) % 240);
        ctx.fillStyle = "rgba(28,25,21," + (0.15 + (i % 5) * 0.08) + ")";
        ctx.fillRect(gx, gy, 3, 3);
      }
      text(ctx, parts[0], 540, 1240, 36, INK, "center", 760);
      return;
    }
    if (style === "radial" || style === "ripple" || style === "light") {
      var p = (u * 0.6) % 1;
      for (var r = 0; r < 4; r++) {
        ctx.beginPath();
        ctx.arc(540, 1240, 40 + ((p + r / 4) % 1) * 220, 0, Math.PI * 2);
        ctx.strokeStyle = col;
        ctx.globalAlpha = 1 - ((p + r / 4) % 1);
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      text(ctx, parts[0], 540, 1240, 32, INK, "center", 300);
      return;
    }
    if (style === "trace") {
      var p = eOut(P(u, 0.3, 2.4));
      ctx.strokeStyle = col;
      ctx.lineWidth = 4;
      ctx.setLineDash([800, 800]);
      ctx.lineDashOffset = 800 * (1 - p);
      ctx.beginPath();
      ctx.moveTo(160, 1120);
      ctx.bezierCurveTo(300, 1400, 700, 1080, 920, 1360);
      ctx.stroke();
      ctx.setLineDash([]);
      text(ctx, parts[0], 540, 1240, 32, INK, "center", 500);
      return;
    }
    if (style === "outro" || style === "strip") {
      var k = eOut(P(u, 0.4, 1.6));
      var rows = style === "strip" ? (1 - eOut(P(u, 2.2, 3.4))) : 1;
      for (var i = 0; i < 3; i++) {
        ctx.globalAlpha = rows * k;
        fillRR(ctx, 140, 1100 + i * 80, 800, 60, 14, i === 1 ? col : CREAM);
        text(ctx, parts[i % parts.length], 540, 1130 + i * 80, 28, i === 1 ? "#fff" : INK, "center", 720);
      }
      ctx.globalAlpha = 1;
      return;
    }
    if (style === "film") {
      var x = lerp(1000, 80, (u % 3) / 3);
      for (var i = 0; i < 4; i++) {
        fillRR(ctx, x + i * 230, 1160, 200, 140, 12, i === 1 ? "#FFE55C" : CREAM);
        text(ctx, parts[i % parts.length], x + i * 230 + 100, 1230, 24, INK, "center", 170);
      }
      return;
    }
    words(ctx, w, h, u, ex, rec, "blur");
  }

  function footage(ctx, w, h, u, ex, rec) {
    var mode = rec.mode;
    var A = plate(ex, 1) || (ex && ex.video);
    var B = plate(ex, 3.5) || A;
    if (mode === "theme") {
      var cold = u >= 2.15;
      ctx.save();
      if (cold) ctx.filter = "brightness(0.62) contrast(1.18) saturate(0.32) hue-rotate(200deg)";
      drawPlate(ctx, cold ? B : A, w, h, cold ? 1.06 : 1, 540, 560, 0, 0);
      ctx.restore();
    } else if (mode === "zoom-beat") {
      var z = 1;
      if (u >= 1.5) z = lerp(1.8, 1.74, eOut(P(u, 1.5, 2.2)));
      else if (u >= 1.0) z = 1.35;
      else if (u >= 0.5) z = 1;
      else z = 1;
      if (u >= 0.5 && u < 1.0) z = 1.35;
      drawPlate(ctx, A, w, h, z, 540, 560, 0, 0);
      [0.5, 1.0, 1.5].forEach(function (t0) {
        var f = 1 - P(u, t0, t0 + 0.08);
        if (f > 0 && u >= t0) {
          ctx.fillStyle = "rgba(255,255,255," + (f * 0.9) + ")";
          ctx.fillRect(0, 0, w, h);
        }
      });
    } else if (mode === "zoom-punch" || mode === "zoom-crane" || mode === "zoom-tension" || mode === "zoom-interrupt" || mode === "trailer") {
      var z1 = 1;
      if (mode === "zoom-punch") z1 = 1 + eOut(P(u, 0.8, 1.15)) * 0.7 * (1 - eOut(P(u, 1.15, 1.8)));
      if (mode === "zoom-crane") z1 = lerp(1.3, 1, eIO(P(u, 0.4, 2.6)));
      if (mode === "zoom-tension") z1 = lerp(1, 1.18, eIO(P(u, 0.2, 4)));
      if (mode === "zoom-interrupt") z1 = u > 1.4 && u < 1.7 ? 1.45 : 1;
      if (mode === "trailer") z1 = [1, 1.2, 1.05, 1.4][Math.min(3, Math.floor(u / 1.1))];
      var dy = mode === "zoom-crane" ? lerp(80, 0, eIO(P(u, 0.4, 2.6))) : 0;
      drawPlate(ctx, A, w, h, z1, 540, 520, 0, dy);
    } else if (mode === "freeze") {
      var slow = u > 1.2 && u < 2.4;
      drawPlate(ctx, slow ? B : A, w, h, slow ? 1.25 : 1, 540, 560, 0, 0);
      if (slow) {
        ctx.fillStyle = "rgba(255,253,246,0.18)";
        ctx.fillRect(0, 0, w, h);
      }
    } else if (mode === "split-x") {
      drawPlate(ctx, A, w, h, 1, 540, 560, 0, 0);
      ctx.save();
      ctx.filter = "grayscale(0.85) contrast(0.75) brightness(0.9)";
      drawPlate(ctx, A, w, h, 1, 540, 560, 0, 0);
      ctx.restore();
      var x = u < 1.2 ? lerp(0, 760, eOut(P(u, 0.3, 0.9))) : lerp(760, 80, P(u, 1.4, 4));
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, 0, w - x, h);
      ctx.clip();
      drawPlate(ctx, A, w, h, 1, 540, 560, 0, 0);
      ctx.restore();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, 1120, 28, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
    } else if (mode === "flip") {
      var th = eIO(P(u, 0.45, 1.9)) * Math.PI;
      var sx = Math.max(0.04, Math.abs(Math.cos(th)));
      ctx.save();
      ctx.translate(540, 960);
      ctx.scale(sx, 1);
      ctx.translate(-540, -960);
      drawPlate(ctx, th < Math.PI / 2 ? A : B, w, h, 1.04, 540, 560, 0, 0);
      ctx.restore();
      ctx.fillStyle = "rgba(255,255,255," + (Math.sin(th) * 0.65) + ")";
      ctx.fillRect(540 - 6, 0, 12, h);
    } else if (mode === "iris") {
      var rad = lerp(70, 1400, eOut(P(u, 1.5, 2.6)));
      drawPlate(ctx, A, w, h, 1, 540, 560, 0, 0);
      ctx.save();
      ctx.beginPath();
      ctx.arc(540, 1200, rad, 0, Math.PI * 2);
      ctx.clip();
      drawPlate(ctx, B, w, h, 1, 540, 560, 0, 0);
      ctx.restore();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(540, 1200, Math.min(rad, 900), 0, Math.PI * 2);
      ctx.stroke();
    } else if (mode === "wipe-up" || mode === "wipe-line" || mode === "wipes" || mode === "travel" || mode === "tear" || mode === "pageturn" || mode === "shots" || mode === "hidden") {
      var p = eIO(P(u, 1.5, 2.3));
      if (mode === "shots") p = eIO(P(u, 0.8 + (Math.floor(u) % 3) * 0.2, 1.3 + (Math.floor(u) % 3) * 0.2));
      if (mode === "hidden") p = u > 2.0 ? 1 : 0;
      drawPlate(ctx, A, w, h, 1, 540, 560, 0, 0);
      ctx.save();
      if (mode === "wipe-up" || mode === "pageturn") {
        ctx.beginPath();
        ctx.rect(0, lerp(h, 0, p), w, h);
        ctx.clip();
        drawPlate(ctx, B, w, h, 1.08, 540, 560, mode === "pageturn" ? lerp(40, 0, p) : 0, mode === "wipe-up" ? lerp(h, 0, p) - (h - lerp(h, 0, p)) : 0);
      } else if (mode === "travel") {
        var wx = lerp(-200, 900, p);
        ctx.beginPath();
        rr(ctx, wx, 980, 360, 420, 28);
        ctx.clip();
        drawPlate(ctx, B, w, h, 1.2, 540, 700, 0, 0);
      } else {
        ctx.beginPath();
        ctx.rect(0, 0, lerp(0, w, p), h);
        ctx.clip();
        drawPlate(ctx, B, w, h, 1.08, 540, 620, 0, 0);
      }
      ctx.restore();
      if (mode === "wipe-line" || mode === "tear") {
        ctx.fillStyle = "#ffd24a";
        ctx.fillRect(mode === "tear" ? lerp(0, w, p) - 6 : 0, mode === "wipe-up" ? lerp(h, 0, p) : 1000, mode === "tear" ? 8 : w, 6);
      }
    } else if (mode === "frame") {
      var z = lerp(1, 0.9, eOut(P(u, 0.3, 1.1)));
      var color = u < 2.4 ? "#2f6bff" : "#20c27b";
      drawPlate(ctx, A, w, h, z, 540, 560, 0, 0);
      ctx.strokeStyle = color;
      ctx.lineWidth = 36;
      rr(ctx, 28, 28, w - 56, h - 56, 28);
      ctx.stroke();
    } else if (mode === "echo") {
      drawPlate(ctx, A, w, h, 1, 540, 560, 0, 0);
      ctx.save();
      ctx.globalAlpha = 0.35;
      drawPlate(ctx, A, w, h, 1.08, 540, 560, Math.sin(u) * 24, 18);
      ctx.globalAlpha = 0.2;
      drawPlate(ctx, A, w, h, 1.16, 540, 560, Math.sin(u + 1) * 40, 36);
      ctx.restore();
    } else if (mode === "mosaic" || mode === "quad" || mode === "panels") {
      var n = mode === "quad" ? 2 : mode === "panels" ? 3 : 4;
      var tile = Math.floor(u * 2) % (n * n);
      for (var r = 0; r < n; r++) {
        for (var c = 0; c < n; c++) {
          var i = r * n + c;
          ctx.save();
          ctx.beginPath();
          ctx.rect(c * w / n, r * h / n, w / n + 1, h / n + 1);
          ctx.clip();
          var zoom = 1 + (i === tile ? 0.18 : 0);
          drawPlate(ctx, i % 2 ? B : A, w, h, zoom, 540, 560, 0, 0);
          ctx.restore();
        }
      }
    } else if (mode === "fracture" || mode === "print" || mode === "sweep" || mode === "impact" || mode === "mask") {
      drawPlate(ctx, A, w, h, mode === "impact" && u > 1 && u < 1.3 ? 1.08 : 1, 540, 560, mode === "impact" ? Math.sin(u * 50) * 8 : 0, 0);
      if (mode === "fracture") {
        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 3;
        for (var i = 0; i < 6; i++) {
          var shift = eOut(P(u, 1.2, 2.2)) * (i - 3) * 18;
          ctx.beginPath();
          ctx.moveTo(0, 200 + i * 280 + shift);
          ctx.lineTo(w, 360 + i * 240);
          ctx.stroke();
        }
      }
      if (mode === "print") {
        ctx.fillStyle = "rgba(0,71,171," + (0.08 + 0.08 * Math.sin(u * 3)) + ")";
        for (var y = 0; y < h; y += 8) ctx.fillRect(0, y, w, 2);
      }
      if (mode === "sweep") {
        var sx = lerp(-200, w, (u * 0.4) % 1);
        var g = ctx.createLinearGradient(sx, 0, sx + 180, 0);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.5, "rgba(255,255,255,0.45)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(sx, 0, 180, h);
      }
      if (mode === "mask") {
        ctx.save();
        ctx.globalCompositeOperation = "destination-in";
        ctx.font = sc(90 + 50 * eOut(P(u, 0.4, 2.2)), 800);
        ctx.textAlign = "center";
        ctx.fillStyle = "#fff";
        ctx.fillText(chunks(rec)[0], 540, 1180 + 80 * eOut(P(u, 0.4, 2.2)));
        ctx.restore();
        ctx.save();
        ctx.globalCompositeOperation = "destination-over";
        drawPlate(ctx, B, w, h, 1.1, 540, 700, 0, 0);
        ctx.restore();
      }
    } else {
      drawPlate(ctx, A, w, h, 1 + u * 0.02, 540, 560, 0, 0);
    }
    if (mode !== "mask" && mode !== "split-x") chipLine(ctx, rec, 1360);
  }

  function show(ctx, w, h, u, ex, rec) {
    if (rec.kind === "footage") {
      footage(ctx, w, h, u, ex, rec);
      return;
    }
    var bits = String(rec.mode).split("-");
    var family = bits[0];
    var style = bits.slice(1).join("-") || "blur";
    if (family === "words") words(ctx, w, h, u, ex, rec, style);
    else if (family === "cards") cards(ctx, w, h, u, ex, rec, style);
    else if (family === "chart") chart(ctx, w, h, u, ex, rec, style);
    else if (family === "hud") hud(ctx, w, h, u, ex, rec, style);
    else words(ctx, w, h, u, ex, rec, "blur");
  }

  var RECIPES = [
{"id": "assemble-then-type-flyin", "pack": "points", "kind": "overlay", "mode": "cards-assemble", "zh": "先搭骨架，再填内容：标题、要点、结论", "en": "Assemble Then Type Flyin", "salt": 0},
{"id": "aurora-bloom-bg-flip", "pack": "caption", "kind": "overlay", "mode": "words-aurora", "zh": "多年以来，剪辑都很慢……现在，一切都变了", "en": "Aurora Bloom Bg Flip", "salt": 1},
{"id": "autolayout-gap-dial", "pack": "points", "kind": "overlay", "mode": "cards-gap", "zh": "间距从 8 拉到 24，整排自己让开", "en": "Autolayout Gap Dial", "salt": 2},
{"id": "avatar-bracket-carousel", "pack": "layout", "kind": "overlay", "mode": "hud-brackets", "zh": "这一期的嘉宾，可以是：导演、剪辑师、配音师", "en": "Avatar Bracket Carousel", "salt": 3},
{"id": "beat-cut-moves", "pack": "camera", "kind": "footage", "mode": "zoom-beat", "zh": "一、二、三，重点来了", "en": "Beat Cut Moves", "salt": 4},
{"id": "beat-step-list-theme-cycle", "pack": "beat", "kind": "overlay", "mode": "words-beat", "zh": "轻快 · 沉稳 · 热烈 · 克制", "en": "Beat Step List Theme Cycle", "salt": 5},
{"id": "before-after-slider-scrub", "pack": "layout", "kind": "footage", "mode": "split-x", "zh": "用之前，用之后，一眼看出差别", "en": "Before After Slider Scrub", "salt": 6},
{"id": "bezier-source-converge-merge", "pack": "data", "kind": "overlay", "mode": "chart-bezier", "zh": "四个来源，合成同一期节目", "en": "Bezier Source Converge Merge", "salt": 7},
{"id": "blur-slide", "pack": "caption", "kind": "overlay", "mode": "words-blur", "zh": "今天，我们聊聊口播怎么剪", "en": "Blur Slide", "salt": 8},
{"id": "bottom-push-stack-wipe", "pack": "transition", "kind": "footage", "mode": "wipe-up", "zh": "下一章", "en": "Bottom Push Stack Wipe", "salt": 9},
{"id": "brace-expand", "pack": "titlebar", "kind": "overlay", "mode": "words-brace", "zh": "{ 本期主题：AI 剪辑 }", "en": "Brace Expand", "salt": 10},
{"id": "brand-frame-snap", "pack": "layout", "kind": "footage", "mode": "frame", "zh": "模式 A：对话　→　模式 B：剪辑", "en": "Brand Frame Snap", "salt": 11},
{"id": "brand-ink-open", "pack": "cta", "kind": "overlay", "mode": "hud-ink", "zh": "「剪辑聊天室」第 12 期：AI 怎么剪口播", "en": "Brand Ink Open", "salt": 12},
{"id": "canvas-materialize-moves", "pack": "points", "kind": "overlay", "mode": "cards-tree", "zh": "输入一句话：一期播客的大纲", "en": "Canvas Materialize Moves", "salt": 13},
{"id": "card-flip-reveal", "pack": "transition", "kind": "footage", "mode": "flip", "zh": "翻过去，才是答案", "en": "Card Flip Reveal", "salt": 14},
{"id": "card-stack", "pack": "points", "kind": "overlay", "mode": "cards-fan", "zh": "九种玩法，先摞起来再摊开", "en": "Card Stack", "salt": 15},
{"id": "carousel-3d", "pack": "points", "kind": "overlay", "mode": "cards-orbit", "zh": "八期精选，一圈看完", "en": "Carousel 3D", "salt": 16},
{"id": "chart-live-moves", "pack": "data", "kind": "overlay", "mode": "chart-live", "zh": "本期播放量，已经冲到 3.8 万", "en": "Chart Live Moves", "salt": 17},
{"id": "chip-grid-single-select-blackout", "pack": "points", "kind": "overlay", "mode": "cards-chips", "zh": "时长选哪个？十分钟，刚刚好", "en": "Chip Grid Single Select Blackout", "salt": 18},
{"id": "circle-match-iris", "pack": "transition", "kind": "footage", "mode": "iris", "zh": "圈出重点，直接带你进去", "en": "Circle Match Iris", "salt": 19},
{"id": "cloner-depth-echo", "pack": "layout", "kind": "footage", "mode": "echo", "zh": "一个人，一期节目，十个平台", "en": "Cloner Depth Echo", "salt": 20},
{"id": "collab-cursor-moves", "pack": "sticker", "kind": "overlay", "mode": "hud-cursor", "zh": "这一期，大家都在场", "en": "Collab Cursor Moves", "salt": 21},
{"id": "countdown-arc-scatter", "pack": "data", "kind": "overlay", "mode": "chart-count", "zh": "5 分钟，学会一个新剪法", "en": "Countdown Arc Scatter", "salt": 22},
{"id": "crane-rise-reveal", "pack": "camera", "kind": "footage", "mode": "zoom-crane", "zh": "你看到的这一句，只是整期节目的一小格", "en": "Crane Rise Reveal", "salt": 23},
{"id": "crash-zoom-punch", "pack": "camera", "kind": "footage", "mode": "zoom-punch", "zh": "注意！就是这一句！", "en": "Crash Zoom Punch", "salt": 24},
{"id": "deck-deal-flyin", "pack": "points", "kind": "overlay", "mode": "cards-deal", "zh": "本月所有选题，一次发给你", "en": "Deck Deal Flyin", "salt": 25},
{"id": "doc-park-left-pill-deal", "pack": "points", "kind": "overlay", "mode": "cards-doc", "zh": "结论一：先讲故事；结论二：再给数据；结论三：最后给行动", "en": "Doc Park Left Pill Deal", "salt": 26},
{"id": "document-typewriter-reveal", "pack": "points", "kind": "overlay", "mode": "words-type", "zh": "提纲：一、先听；二、再剪；三、后加字幕", "en": "Document Typewriter Reveal", "salt": 27},
{"id": "draw-svg-trace", "pack": "layout", "kind": "overlay", "mode": "hud-trace", "zh": "就这一句，最关键", "en": "Draw SVG Trace", "salt": 28},
{"id": "element-body-moves", "pack": "points", "kind": "overlay", "mode": "cards-body", "zh": "这张卡，被我拎起来讲", "en": "Element Body Moves (Contact Shadow Lift)", "salt": 29},
{"id": "flying-words", "pack": "keyword", "kind": "overlay", "mode": "words-fly", "zh": "剪辑 · 节奏 · 转场 · 字幕 · 音效 · 封面", "en": "Flying Words", "salt": 30},
{"id": "fracture", "pack": "transition", "kind": "footage", "mode": "fracture", "zh": "先拆开，再拼回来，这才是剪辑的乐趣", "en": "Fracture", "salt": 31},
{"id": "fui-hud-moves", "pack": "sticker", "kind": "overlay", "mode": "hud-fui", "zh": "就是这位：本期嘉宾", "en": "FUI HUD Moves", "salt": 32},
{"id": "gauge-readout-moves", "pack": "data", "kind": "overlay", "mode": "chart-gauge", "zh": "热度指数 87", "en": "Gauge Readout Moves", "salt": 33},
{"id": "glass-pill-dictation-typing", "pack": "caption", "kind": "overlay", "mode": "words-pill", "zh": "你好，今天我们聊聊怎么剪口播", "en": "Glass Pill Dictation Typing", "salt": 34},
{"id": "glitch-cycle", "pack": "caption", "kind": "overlay", "mode": "words-glitch", "zh": "正在转写 → 正在剪辑 → 正在配字幕 → 完成", "en": "Glitch Cycle", "salt": 35},
{"id": "glow-flyline-moves", "pack": "sticker", "kind": "overlay", "mode": "hud-flyline", "zh": "想法，从这里飞到那里", "en": "Glow Flyline Moves", "salt": 36},
{"id": "gradient-transition", "pack": "titlebar", "kind": "overlay", "mode": "words-gradient", "zh": "这一期，三件事", "en": "Gradient Transition", "salt": 37},
{"id": "gradient-word-sweep", "pack": "keyword", "kind": "overlay", "mode": "words-sweep", "zh": "让剪辑，更快", "en": "Gradient Word Sweep", "salt": 38},
{"id": "grain-dissolve", "pack": "cta", "kind": "overlay", "mode": "hud-grain", "zh": "这一期的全部内容，归结为一个词：节奏", "en": "Grain Dissolve", "salt": 39},
{"id": "hashtag-to-pill-materialize", "pack": "keyword", "kind": "overlay", "mode": "words-hash", "zh": "#剪辑聊天室", "en": "Hashtag To Pill Materialize", "salt": 40},
{"id": "icon-field-colorize", "pack": "cta", "kind": "overlay", "mode": "hud-icons", "zh": "一期节目，七种玩法", "en": "Icon Field Colorize", "salt": 41},
{"id": "icon-performance-moves", "pack": "cta", "kind": "overlay", "mode": "hud-bounce", "zh": "点一下小铃铛，不错过下一期", "en": "Icon Performance Moves", "salt": 42},
{"id": "impact-feedback", "pack": "beat", "kind": "footage", "mode": "impact", "zh": "砰！就是这一句", "en": "Impact Feedback", "salt": 43},
{"id": "integration-hub-map", "pack": "sticker", "kind": "overlay", "mode": "chart-hub", "zh": "一个入口，连起五个平台", "en": "Integration Hub Map", "salt": 44},
{"id": "lead-word-zoom-assemble", "pack": "caption", "kind": "overlay", "mode": "words-zoom", "zh": "现在，开始，重新定义，口播剪辑", "en": "Lead Word Zoom Assemble", "salt": 45},
{"id": "letterspace-materialize", "pack": "cta", "kind": "overlay", "mode": "words-space", "zh": "剪 辑 聊 天 室", "en": "Letterspace Materialize", "salt": 46},
{"id": "light-play-moves", "pack": "keyword", "kind": "overlay", "mode": "hud-light", "zh": "光到哪里，重点就到哪里", "en": "Light Play Moves", "salt": 47},
{"id": "line-carry-transition", "pack": "transition", "kind": "footage", "mode": "wipe-line", "zh": "先到这里，再往下走", "en": "Line Carry Transition", "salt": 48},
{"id": "list-reveal", "pack": "points", "kind": "overlay", "mode": "cards-list", "zh": "本期六个看点：开场、对话、案例、工具、总结、预告", "en": "List Reveal", "salt": 49},
{"id": "list-stack-press", "pack": "points", "kind": "overlay", "mode": "cards-press", "zh": "今天又攒了五个新点子", "en": "List Stack Press", "salt": 50},
{"id": "logo-shrink-wordmark-lockup", "pack": "cta", "kind": "overlay", "mode": "hud-lockup", "zh": "剪辑聊天室 · 下期再见", "en": "Logo Shrink Wordmark Lockup", "salt": 51},
{"id": "magician-card-flourish", "pack": "points", "kind": "overlay", "mode": "cards-flourish", "zh": "本期要点：一句话讲清楚什么叫节奏", "en": "Magician Card Flourish", "salt": 52},
{"id": "marker-underline-title", "pack": "keyword", "kind": "overlay", "mode": "words-marker", "zh": "这是真正免费的 AI 剪辑", "en": "Marker Underline Title", "salt": 53},
{"id": "mosaic-reframe", "pack": "layout", "kind": "footage", "mode": "mosaic", "zh": "同一批画面，三种看法", "en": "Mosaic Reframe", "salt": 54},
{"id": "neon-frame-forerun", "pack": "layout", "kind": "overlay", "mode": "hud-neon", "zh": "请看这一块", "en": "Neon Frame Forerun", "salt": 55},
{"id": "neon-triple-marquee", "pack": "cta", "kind": "overlay", "mode": "hud-marquee", "zh": "剪 · 辑 · 聊 · 天", "en": "Neon Triple Marquee", "salt": 56},
{"id": "orbit-ring-title-open", "pack": "points", "kind": "overlay", "mode": "cards-ring", "zh": "一整套剪辑玩法，都在这一期", "en": "Orbit Ring Title Open", "salt": 57},
{"id": "outline-word-fill", "pack": "keyword", "kind": "overlay", "mode": "words-outline", "zh": "就是它", "en": "Outline Word Fill", "salt": 58},
{"id": "outro-group-photo-launch", "pack": "cta", "kind": "overlay", "mode": "hud-outro", "zh": "这一期的所有玩法，都在这里了", "en": "Outro Group Photo Launch", "salt": 59},
{"id": "page-turn-transitions", "pack": "transition", "kind": "footage", "mode": "pageturn", "zh": "翻篇，进入下一段", "en": "Page Turn Transitions (Barn Door Split)", "salt": 60},
{"id": "panel-grid-moves", "pack": "layout", "kind": "footage", "mode": "panels", "zh": "三个角度，一个重点", "en": "Panel Grid Moves", "salt": 61},
{"id": "paper-title-card", "pack": "titlebar", "kind": "overlay", "mode": "hud-paper", "zh": "接下来，我们看看它到底值不值", "en": "Paper Title Card", "salt": 62},
{"id": "picker-carousel-feature-cycle", "pack": "points", "kind": "overlay", "mode": "cards-picker", "zh": "这一期，我们讲：转写、剪辑、字幕、封面", "en": "Picker Carousel Feature Cycle", "salt": 63},
{"id": "pill-chip-slot-cycle-handled", "pack": "keyword", "kind": "overlay", "mode": "cards-slot", "zh": "你的 剪辑 我们搞定", "en": "Pill Chip Slot Cycle", "salt": 64},
{"id": "pill-slot-cycle", "pack": "points", "kind": "overlay", "mode": "cards-slot2", "zh": "一个技能，做到：转写、剪辑、字幕、封面", "en": "Pill Slot Cycle", "salt": 65},
{"id": "print-texture-transitions", "pack": "transition", "kind": "footage", "mode": "print", "zh": "墨染开来，换一页", "en": "Print Texture Transitions (Ink Bleed)", "salt": 66},
{"id": "product-card-progressive-assemble", "pack": "points", "kind": "overlay", "mode": "cards-build", "zh": "本期节目卡：标题、分类、时长，逐项填好", "en": "Product Card Progressive Assemble", "salt": 67},
{"id": "quad-split-parallel-scenes", "pack": "layout", "kind": "footage", "mode": "quad", "zh": "四件事，同时发生", "en": "Quad Split Parallel Scenes", "salt": 68},
{"id": "radial-ripple-phone-chips", "pack": "layout", "kind": "overlay", "mode": "hud-ripple", "zh": "在手机上，也能一键搞定", "en": "Radial Ripple Phone Chips", "salt": 69},
{"id": "radial-wave", "pack": "beat", "kind": "overlay", "mode": "hud-radial", "zh": "节奏一起，全场通电", "en": "Radial Wave", "salt": 70},
{"id": "research-card-stack-scroll", "pack": "points", "kind": "overlay", "mode": "cards-scroll", "zh": "这一期，我们读了十三篇资料", "en": "Research Card Stack Scroll", "salt": 71},
{"id": "rhythm-interrupt-moves", "pack": "camera", "kind": "footage", "mode": "zoom-interrupt", "zh": "再近一点，再近一点，就是这里", "en": "Rhythm Interrupt Moves (Jump Cut Punch-in)", "salt": 72},
{"id": "riso-print-hits", "pack": "keyword", "kind": "overlay", "mode": "words-riso", "zh": "就是这一句！", "en": "Riso Print Hits", "salt": 73},
{"id": "row-embed", "pack": "points", "kind": "overlay", "mode": "cards-row", "zh": "三件事，一条条嵌进来", "en": "Row Embed", "salt": 74},
{"id": "sakuga-timing-shift", "pack": "beat", "kind": "overlay", "mode": "chart-sakuga", "zh": "慢慢走……突然冲刺！", "en": "Sakuga Timing Shift", "salt": 75},
{"id": "scan-bracket-sweep", "pack": "sticker", "kind": "overlay", "mode": "hud-scan", "zh": "正在逐行读一遍这份提纲", "en": "Scan Bracket Sweep", "salt": 76},
{"id": "scanline-annotate-focus", "pack": "sticker", "kind": "overlay", "mode": "hud-note", "zh": "正在读取：标题、要点、结论、引用", "en": "Scanline Annotate Focus", "salt": 77},
{"id": "scanline-assemble-flyin", "pack": "points", "kind": "overlay", "mode": "cards-scan", "zh": "边扫描，边搭起来", "en": "Scanline Assemble Flyin", "salt": 78},
{"id": "scroll-brake-moves", "pack": "points", "kind": "overlay", "mode": "cards-brake", "zh": "一年更新了上百次，今天这条最重要", "en": "Scroll Brake Moves", "salt": 79},
{"id": "segmented-thumb-hero", "pack": "sticker", "kind": "overlay", "mode": "hud-thumb", "zh": "从「对话」切到「剪辑」", "en": "Segmented Thumb Hero", "salt": 80},
{"id": "shot-transitions", "pack": "transition", "kind": "footage", "mode": "shots", "zh": "快进到下一幕", "en": "Shot Transitions", "salt": 81},
{"id": "slam-entrance-moves", "pack": "points", "kind": "overlay", "mode": "cards-slam", "zh": "重点，砸在这里", "en": "Slam Entrance Moves", "salt": 82},
{"id": "speed-ramp-freeze", "pack": "sticker", "kind": "footage", "mode": "freeze", "zh": "停一下，请看这里", "en": "Speed Ramp Freeze", "salt": 83},
{"id": "spotlight-hero-card", "pack": "points", "kind": "overlay", "mode": "cards-hero", "zh": "这一条，是整期最值钱的一句", "en": "Spotlight Hero Card", "salt": 84},
{"id": "spotlight-sweep-moves", "pack": "cta", "kind": "footage", "mode": "sweep", "zh": "灯亮之前，什么都看不见", "en": "Spotlight Sweep Moves", "salt": 85},
{"id": "stroke-segment-build", "pack": "keyword", "kind": "overlay", "mode": "words-stroke", "zh": "答案是：节奏", "en": "Stroke Segment Build", "salt": 86},
{"id": "tear-streak-transitions", "pack": "transition", "kind": "footage", "mode": "tear", "zh": "错位一下，切过去", "en": "Tear Streak Transitions", "salt": 87},
{"id": "tension-camera-moves", "pack": "camera", "kind": "footage", "mode": "zoom-tension", "zh": "最后，只剩这一件事。", "en": "Tension Camera Moves (Pull-back Isolation)", "salt": 88},
{"id": "text-as-mask", "pack": "transition", "kind": "footage", "mode": "mask", "zh": "进入正题", "en": "Text As Mask", "salt": 89},
{"id": "text-column-converge", "pack": "keyword", "kind": "overlay", "mode": "words-column", "zh": "新 · 声音　新 · 画面　新 · 节奏　新 · 剪辑", "en": "Text Column Converge", "salt": 90},
{"id": "theme-switch-moves", "pack": "transition", "kind": "footage", "mode": "theme", "zh": "同一个画面，换一种心情", "en": "Theme Switch Moves", "salt": 91},
{"id": "timeline-travel", "pack": "data", "kind": "overlay", "mode": "chart-time", "zh": "2023 起步，2024 增长，2026 到今天", "en": "Timeline Travel", "salt": 92},
{"id": "title-demote-to-label", "pack": "titlebar", "kind": "overlay", "mode": "words-demote", "zh": "第二部分：怎么剪", "en": "Title Demote To Label", "salt": 93},
{"id": "trailer-grammar-moves", "pack": "cta", "kind": "footage", "mode": "trailer", "zh": "先给你三个镜头，然后正片开始", "en": "Trailer Grammar Moves (Bumper)", "salt": 94},
{"id": "transition-hidden-cut", "pack": "transition", "kind": "footage", "mode": "hidden", "zh": "下一秒，已经是另一个画面", "en": "Transition Hidden Cut", "salt": 95},
{"id": "transition-travel", "pack": "transition", "kind": "footage", "mode": "travel", "zh": "穿过去，就是新的一段", "en": "Transition Travel", "salt": 96},
{"id": "type-and-filter", "pack": "points", "kind": "overlay", "mode": "cards-filter", "zh": "搜一下：剪辑", "en": "Type And Filter", "salt": 97},
{"id": "type-assembly-moves", "pack": "caption", "kind": "overlay", "mode": "words-assembly", "zh": "先拆，再合：好节奏都是拼出来的", "en": "Type Assembly Moves", "salt": 98},
{"id": "type-entrance-moves", "pack": "caption", "kind": "overlay", "mode": "words-entrance", "zh": "哎呀，这个字掉下来了", "en": "Type Entrance Moves (Letter Drop)", "salt": 99},
{"id": "type-rhythm-sync", "pack": "caption", "kind": "overlay", "mode": "words-rhythm", "zh": "这一句，我们逐字念出来", "en": "Type Rhythm Sync", "salt": 100},
{"id": "typewriter-moves", "pack": "caption", "kind": "overlay", "mode": "words-type", "zh": "这只是一个普通工具……不，是你的剪辑搭子", "en": "Typewriter Error Retype", "salt": 101},
{"id": "ui-strip-away-outro", "pack": "cta", "kind": "overlay", "mode": "hud-strip", "zh": "点一下「关注」，剩下的交给我们", "en": "UI Strip Away Outro", "salt": 102},
{"id": "ui-to-brand-morph", "pack": "cta", "kind": "overlay", "mode": "hud-morph", "zh": "这就是我们的名字", "en": "UI To Brand Morph", "salt": 103},
{"id": "value-stagger-gradient", "pack": "beat", "kind": "overlay", "mode": "chart-stagger", "zh": "节奏，是一排会呼吸的柱子", "en": "Value Stagger Gradient", "salt": 104},
{"id": "vertical-word-roll-blur-cycle", "pack": "points", "kind": "overlay", "mode": "words-roll", "zh": "为 创作者 · 剪辑师 · 主播 打造", "en": "Vertical Word Roll Blur Cycle", "salt": 105},
{"id": "voice-waveform-live", "pack": "beat", "kind": "overlay", "mode": "chart-wave", "zh": "（边说边亮）嗯，我们接着往下聊", "en": "Voice Waveform Live", "salt": 106},
{"id": "wall-reveal-moves", "pack": "points", "kind": "overlay", "mode": "cards-wall", "zh": "六块内容，一次亮相", "en": "Wall Reveal Moves", "salt": 107},
{"id": "white-flash-logo-simplify-cut", "pack": "cta", "kind": "overlay", "mode": "hud-flash", "zh": "关注我们，下期见", "en": "White Flash Logo Simplify Cut", "salt": 108},
{"id": "wipe-transitions", "pack": "transition", "kind": "footage", "mode": "wipes", "zh": "换一页，往下看", "en": "Wipe Transitions (Blinds Slice)", "salt": 109},
{"id": "word-relay-filmstrip", "pack": "layout", "kind": "overlay", "mode": "hud-film", "zh": "一个人，会剪、会写、会讲", "en": "Word Relay Filmstrip", "salt": 110},
{"id": "word-relay-geometry", "pack": "keyword", "kind": "overlay", "mode": "words-geometry", "zh": "更快 · 更紧 · 更强", "en": "Word Relay Geometry", "salt": 111}
];
  var GROUP = {
    caption: [], keyword: [], titlebar: [], transition: [], camera: [],
    sticker: [], data: [], points: [], layout: [], beat: [], cta: []
  };
  RECIPES.forEach(function (rec) {
    GROUP[rec.pack].push(function (ctx, w, h, t, ex) {
      show(ctx, w, h, clock(t), ex || {}, rec);
    });
  });
  window.CutcipeShot = GROUP;
})();
