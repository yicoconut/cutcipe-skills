/* Cutcipe lumreels pack. Vertical-scene overlays and footage treatments.
   Adapted from LumReels (MIT, Lumtek). No GSAP, HyperFrames, three.js,
   music, or third-party pictures. Chinese faces are the OFL families named
   on each card. Latin falls back to Bricolage Grotesque (OFL). */
(function () {
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function P(u, a, b) { return clamp((u - a) / Math.max(0.001, b - a), 0, 1); }
  function eOut(t) { return 1 - Math.pow(1 - t, 3); }
  function eIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function clock(t) { return typeof t === "number" ? t : (t && t.u) || 0; }
  function en() { return window.CUTCIPE_LANG === "en"; }
  function fam(rec, px, weight) {
    var name = en() ? (rec.enFont || "Bricolage Grotesque") : (rec.zhFont || "Noto Sans SC");
    return (weight || 700) + " " + px + "px \"" + name + "\", \"Bricolage Grotesque\", \"Noto Sans SC\", sans-serif";
  }
  function bits(rec) {
    var s = String(en() ? rec.en : rec.zh);
    var parts = en() ? s.split(/\s+/) : s.split(/[，、。；：:？！?!\s「」""]+/);
    parts = parts.filter(Boolean);
    if (parts.length >= 2) return parts.slice(0, 8);
    var out = [];
    for (var i = 0; i < s.length && out.length < 6; i += 4) out.push(s.slice(i, i + 4));
    return out.length ? out : [en() ? "Line" : "这句"];
  }
  function ink(ctx, rec, str, x, y, px, color, align, maxW) {
    var size = px;
    ctx.font = fam(rec, size, 800);
    var limit = maxW || 760;
    while (size > 16 && ctx.measureText(str).width > limit) {
      size -= 2;
      ctx.font = fam(rec, size, 800);
    }
    ctx.fillStyle = color || "#16120e";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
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
        zoom: zoom || 1, fx: fx == null ? 540 : fx, fy: fy == null ? 560 : fy, x: dx || 0, y: dy || 0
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
    try { ctx.drawImage(src, 0, 0, src.width || w, src.height || h, 0, 0, w, h); } catch (err) {}
    ctx.restore();
  }
  function pixels(src, cols, rows) {
    var cv = document.createElement("canvas");
    cv.width = cols;
    cv.height = rows;
    var g = cv.getContext("2d", { willReadFrequently: true });
    try { g.drawImage(src, 0, 0, cols, rows); } catch (err) { return null; }
    return g.getImageData(0, 0, cols, rows).data;
  }
  function lum(data, i) { return (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255; }
  function heat(t) {
    var s = [[18, 6, 38], [91, 26, 158], [176, 32, 142], [224, 50, 74], [245, 122, 31], [255, 201, 58], [255, 246, 200]];
    var x = clamp(t, 0, 0.999) * (s.length - 1);
    var i = Math.floor(x);
    var f = x - i;
    var a = s[i];
    var b = s[Math.min(s.length - 1, i + 1)];
    return "rgb(" + Math.round(lerp(a[0], b[0], f)) + "," + Math.round(lerp(a[1], b[1], f)) + "," + Math.round(lerp(a[2], b[2], f)) + ")";
  }

  function bubbles(ctx, w, h, u, ex, rec) {
    var parts = bits(rec);
    var n = Math.min(parts.length, 1 + Math.floor(P(u, 0.2, 3.2) * parts.length));
    var base = 1280 - (n - 1) * 78;
    for (var i = 0; i < n; i++) {
      var k = eOut(P(u, 0.15 + i * 0.45, 0.55 + i * 0.45));
      var mine = i % 2 === 1;
      var bw = Math.min(520, 180 + parts[i].length * 28);
      var x = mine ? 900 - bw : 120;
      var y = base + i * 78;
      ctx.save();
      ctx.globalAlpha = k;
      ctx.translate(mine ? x + bw : x, y + 28);
      ctx.scale(lerp(0.6, 1, k), lerp(0.6, 1, k));
      ctx.translate(-(mine ? x + bw : x), -(y + 28));
      fillRR(ctx, x, y, bw, 64, 28, mine ? "#3B82F6" : "#2A2438");
      ctx.beginPath();
      if (mine) { ctx.moveTo(x + bw - 18, y + 50); ctx.lineTo(x + bw + 14, y + 70); ctx.lineTo(x + bw - 36, y + 62); }
      else { ctx.moveTo(x + 18, y + 50); ctx.lineTo(x - 14, y + 70); ctx.lineTo(x + 36, y + 62); }
      ctx.fill();
      ink(ctx, rec, parts[i], x + bw / 2, y + 32, 28, "#fff", "center", bw - 28);
      ctx.restore();
    }
    if (u > 3.4) ink(ctx, rec, en() ? "Read" : "已读", 760, base + n * 78 + 10, 22, "#8aa0c8", "right", 160);
  }

  function terminal(ctx, w, h, u, ex, rec) {
    fillRR(ctx, 80, 1040, 860, 400, 18, "rgba(5,11,8,0.88)");
    ctx.strokeStyle = "#0E1F16";
    ctx.lineWidth = 1;
    for (var x = 100; x < 900; x += 54) { ctx.beginPath(); ctx.moveTo(x, 1100); ctx.lineTo(x, 1400); ctx.stroke(); }
    for (var y = 1120; y < 1400; y += 40) { ctx.beginPath(); ctx.moveTo(100, y); ctx.lineTo(900, y); ctx.stroke(); }
    var prompt = en() ? "> compound --years 10" : "每月存 1000，十年后";
    ink(ctx, rec, prompt.slice(0, Math.floor(P(u, 0.2, 1.2) * prompt.length)) + (Math.floor(u * 3) % 2 ? "_" : ""), 110, 1080, 26, "#F2C94C", "left", 780);
    var grow = eOut(P(u, 1.1, 3.6));
    ctx.beginPath();
    ctx.moveTo(120, 1360);
    for (var i = 0; i <= 16; i++) {
      var t = i / 16;
      ctx.lineTo(120 + t * 700 * grow, 1360 - Math.pow(t, 1.6) * 200 * grow);
    }
    ctx.strokeStyle = "#22E27A";
    ctx.lineWidth = 4;
    ctx.stroke();
    if (grow > 0.05) {
      ctx.lineTo(120 + 700 * grow, 1380);
      ctx.lineTo(120, 1380);
      ctx.fillStyle = "rgba(15,107,60,0.55)";
      ctx.fill();
    }
    ink(ctx, rec, en() ? "160k" : "¥16万", 820, 1120, 32, "#F2F7F3", "right", 200);
  }

  function pixelHud(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    var scan = eOut(P(u, 0.4, 2.2));
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h * scan);
    ctx.clip();
    ctx.imageSmoothingEnabled = false;
    var small = document.createElement("canvas");
    small.width = 90;
    small.height = 160;
    var g = small.getContext("2d");
    if (src) {
      try { g.drawImage(src, 0, 0, 90, 160); } catch (err) {}
    }
    ctx.drawImage(small, 0, 0, w, h);
    ctx.restore();
    var parts = bits(rec);
    var shown = parts[0].slice(0, Math.max(1, Math.floor(P(u, 0.1, 1.1) * parts[0].length)));
    ink(ctx, rec, shown, 540, 1180 + Math.sin(u * 8) * 4, 42, "#ffe14a", "center", 800);
    ink(ctx, rec, "SCORE " + String(100 + Math.floor(u * 80)).padStart(5, "0"), 100, 330, 28, "#fff", "left", 360);
  }

  function vhs(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    var z = u > 2.2 && u < 3.2 ? 1.18 : 1;
    ctx.save();
    ctx.filter = "saturate(0.25) contrast(1.15) sepia(0.35)";
    drawPlate(ctx, src, w, h, z, 540, 560, Math.sin(u * 18) * (u > 4 ? 8 : 1), 0);
    ctx.restore();
    ctx.fillStyle = "rgba(94,106,94,0.28)";
    ctx.fillRect(0, 0, w, h);
    var band = (u * 420) % (h + 40) - 20;
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(0, band, w, 8);
    for (var y = 0; y < h; y += 4) {
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, y, w, 1);
    }
    var blink = Math.floor(u * 2) % 2 ? "#ff2a2a" : "#5a1010";
    ctx.fillStyle = blink;
    ctx.beginPath();
    ctx.arc(140, 340, 10, 0, Math.PI * 2);
    ctx.fill();
    ink(ctx, rec, "REC  " + (2 + Math.floor(u)) + ":47:" + String(10 + Math.floor((u % 1) * 24)).padStart(2, "0"), 168, 340, 28, "#d7e2c8", "left", 420);
  }

  function material(ctx, w, h, u, ex, rec, kind) {
    var A = plate(ex, 1);
    var B = plate(ex, 3.5) || A;
    var p = eIO(P(u, 1.6, 2.8));
    drawPlate(ctx, A, w, h, 1, 540, 560, 0, 0);
    ctx.save();
    if (kind === "grid") {
      var n = 8;
      for (var r = n - 1; r >= 0; r--) {
        var k = eOut(P(p, (n - 1 - r) / n, (n - r) / n));
        if (k <= 0) continue;
        ctx.save();
        ctx.globalAlpha = k;
        ctx.beginPath();
        ctx.rect(0, r * h / n, w, h / n + 1);
        ctx.clip();
        ctx.filter = "contrast(1.4) saturate(1.6)";
        drawPlate(ctx, B, w, h, 1, 540, 560, 0, 0);
        ctx.restore();
      }
    } else {
      ctx.beginPath();
      ctx.rect(0, 0, w, h * p);
      ctx.clip();
      ctx.filter = kind === "dots" ? "contrast(1.8) grayscale(0.2)" : "contrast(1.3) saturate(0.4)";
      drawPlate(ctx, B, w, h, 1.04, 540, 560, 0, 0);
      ctx.filter = "none";
      if (kind === "dots") {
        var data = pixels(B, 36, 64);
        if (data) {
          for (var i = 0; i < 36 * 64; i++) {
            var c = i % 36;
            var r2 = Math.floor(i / 36);
            ctx.fillStyle = "rgba(20,16,12," + (1 - lum(data, i * 4)) + ")";
            ctx.beginPath();
            ctx.arc(c * 30 + 15, r2 * 30 + 15, 6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    ctx.restore();
    var label = bits(rec)[0];
    ctx.globalAlpha = eOut(P(u, 2.4, 3.2));
    fillRR(ctx, 80, 300, 280, 56, 28, "rgba(0,0,0,0.72)");
    ink(ctx, rec, label, 220, 328, 24, "#F2A03A", "center", 250);
    ctx.globalAlpha = 1;
  }

  function trailer(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    ctx.save();
    ctx.filter = "contrast(1.15) saturate(1.25) sepia(0.25)";
    drawPlate(ctx, src, w, h, 1.04, 540, 520, 0, 0);
    ctx.restore();
    ctx.fillStyle = "rgba(14,58,60,0.28)";
    ctx.fillRect(0, 0, w, h * 0.45);
    ctx.fillStyle = "rgba(247,168,58,0.18)";
    ctx.fillRect(0, h * 0.45, w, h);
    var bar = eOut(P(u, 0.15, 0.7)) * 90;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, bar);
    ctx.fillRect(0, h - bar, w, bar);
    var parts = bits(rec);
    var idx = Math.min(parts.length - 1, Math.floor(P(u, 0.8, 3.2) * parts.length));
    var pop = u > 2.4 ? lerp(1.4, 1, eOut(P(u, 2.4, 3.1))) : 1;
    ctx.save();
    ctx.translate(540, 1240);
    ctx.scale(pop, pop);
    ink(ctx, rec, parts[idx], 0, 0, 64, "#fff6e4", "center", 860);
    ctx.restore();
    var sx = lerp(-200, w, (u * 0.35) % 1);
    var g = ctx.createLinearGradient(sx, 0, sx + 160, 0);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.5, "rgba(180,240,255,0.35)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(sx, 0, 160, h);
  }

  function bauhaus(ctx, w, h, u, ex, rec) {
    var parts = bits(rec);
    fillRR(ctx, 140, 1060, 800, 380, 8, "#EDE6D6");
    ctx.fillStyle = "#D63A34";
    ctx.beginPath();
    ctx.arc(220, 1140, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2D55A5";
    ctx.fillRect(760, 1088, 70, 70);
    ctx.fillStyle = "#EFC12E";
    ctx.beginPath();
    ctx.moveTo(860, 1360);
    ctx.lineTo(800, 1280);
    ctx.lineTo(920, 1280);
    ctx.fill();
    ink(ctx, rec, parts[0], 540, 1200, 36, "#151515", "center", 640);
    var strike = eOut(P(u, 0.8, 1.8));
    ctx.strokeStyle = "#D63A34";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(220, 1200);
    ctx.lineTo(220 + 640 * strike, 1200);
    ctx.stroke();
    if (u > 2.6) {
      var k = eOut(P(u, 2.6, 3.4));
      ctx.globalAlpha = k;
      fillRR(ctx, lerp(900, 200, k), 1280, 680, 90, 6, "#2D55A5");
      ink(ctx, rec, parts[1] || parts[0], 540, 1325, 32, "#fff", "center", 620);
      ctx.globalAlpha = 1;
    }
    var stamp = eOut(P(u, 0.35, 0.8));
    ctx.save();
    ctx.translate(700, 1120);
    ctx.rotate(-0.12);
    ctx.scale(lerp(1.3, 1, stamp), lerp(1.3, 1, stamp));
    ctx.globalAlpha = stamp;
    ctx.strokeStyle = "#D63A34";
    ctx.lineWidth = 8;
    ctx.strokeRect(-70, -36, 140, 72);
    ink(ctx, rec, en() ? "NO" : "错", 0, 0, 40, "#D63A34", "center", 120);
    ctx.restore();
  }

  function thermal(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    var p = eOut(P(u, 0.4, 2.4));
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    var data = pixels(src, 36, 64);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w * p, h);
    ctx.clip();
    if (data) {
      for (var i = 0; i < 36 * 64; i++) {
        var c = i % 36;
        var r = Math.floor(i / 36);
        ctx.fillStyle = heat(lum(data, i * 4));
        ctx.fillRect(c * 30, r * 30, 30, 30);
      }
    }
    ctx.restore();
    ctx.strokeStyle = "#fff6c8";
    ctx.lineWidth = 3;
    ctx.strokeRect(80, 300, 80, 80);
    ctx.strokeRect(920, 300, 80, 80);
    ctx.beginPath();
    ctx.moveTo(500, 1180);
    ctx.lineTo(580, 1180);
    ctx.moveTo(540, 1140);
    ctx.lineTo(540, 1220);
    ctx.stroke();
    ink(ctx, rec, "SPOT " + (36 + (u % 1)).toFixed(1) + "C", 620, 1160, 28, "#fff6c8", "left", 280);
  }

  function manga(ctx, w, h, u, ex, rec) {
    var src = plate(ex, u < 2.2 ? 1 : 3.5);
    ctx.save();
    ctx.filter = u < 2 ? "none" : "grayscale(1) contrast(1.6)";
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    ctx.restore();
    if (u >= 2) {
      ctx.strokeStyle = "rgba(0,0,0,0.45)";
      ctx.lineWidth = 2;
      for (var i = -h; i < w; i += 14) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + h, h);
        ctx.stroke();
      }
    }
    if (u > 2.8) {
      ctx.strokeStyle = "#111";
      ctx.lineWidth = 2;
      for (var k = 0; k < 18; k++) {
        var ang = k / 18 * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(540 + Math.cos(ang) * 80, 1000 + Math.sin(ang) * 40);
        ctx.lineTo(540 + Math.cos(ang) * (220 + (k % 3) * 40), 1000 + Math.sin(ang) * 160);
        ctx.stroke();
      }
    }
    if (u > 3.6) {
      var slide = eOut(P(u, 3.6, 4.3));
      fillRR(ctx, lerp(-700, 140, slide), 1320, 800, 80, 6, "#C8102E");
      ink(ctx, rec, bits(rec)[0], 540, 1360, 36, "#fff", "center", 720);
    }
  }

  function wash(ctx, w, h, u, ex, rec, mode) {
    var src = plate(ex, u < 2.2 ? 1 : 3.5);
    var p = eIO(P(u, 1.5, 2.7));
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    ctx.save();
    if (mode === "water") {
      ctx.beginPath();
      ctx.arc(540, 900, p * 1400, 0, Math.PI * 2);
      ctx.clip();
      ctx.filter = "blur(1.2px) saturate(0.7) contrast(1.2)";
      drawPlate(ctx, src, w, h, 1.02, 540, 560, 0, 0);
    } else if (mode === "cyan") {
      ctx.beginPath();
      ctx.arc(540, 960, p * 1300, 0, Math.PI * 2);
      ctx.clip();
      ctx.filter = "grayscale(1) sepia(1) hue-rotate(170deg) saturate(2) contrast(1.1)";
      drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
      ctx.filter = "none";
      ctx.strokeStyle = "#EEEAE0";
      ctx.lineWidth = 28;
      ctx.strokeRect(20 + Math.sin(u) * 6, 20, w - 40, h - 40);
    } else if (mode === "pencil") {
      ctx.filter = "grayscale(1) contrast(1.8)";
      ctx.globalCompositeOperation = "multiply";
      if (p < 1) {
        ctx.save();
        ctx.translate((1 - p) * -40, 0);
        drawPlate(ctx, src, w, h, 1, 540, 560, (1 - p) * w * 0.15, 0);
        ctx.restore();
      }
      ctx.globalAlpha = 1 - p;
      ctx.fillStyle = "#E4DECC";
      ctx.fillRect(0, 0, w * (1 - p * 0.2), h);
    } else if (mode === "paint") {
      var cells = 18;
      for (var i = 0; i < cells; i++) {
        var k = P(p, i / cells, (i + 3) / cells);
        if (k <= 0) continue;
        ctx.globalAlpha = k;
        ctx.filter = "blur(2px) saturate(1.3) contrast(1.15)";
        ctx.save();
        ctx.beginPath();
        ctx.rect((i % 6) * w / 6, Math.floor(i / 6) * h / 3, w / 6 + 2, h / 3 + 2);
        ctx.clip();
        drawPlate(ctx, src, w, h, 1, 540, 560, Math.sin(i + u * 8) * 2, 0);
        ctx.restore();
      }
    }
    ctx.restore();
    ctx.filter = "none";
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if (u > 3) ink(ctx, rec, bits(rec)[0], 180, 1360, 36, mode === "cyan" ? "#16305E" : "#2B2620", "left", 500);
  }

  function frost(ctx, w, h, u, ex, rec) {
    var A = plate(ex, 1);
    var B = plate(ex, 3.5) || A;
    var grow = eOut(P(u, 0.2, 1.6));
    var melt = eOut(P(u, 2.0, 3.4));
    drawPlate(ctx, melt > 0.02 ? B : A, w, h, 1, 540, 560, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.arc(540, 960, melt * 1400, 0, Math.PI * 2, true);
    ctx.clip();
    ctx.fillStyle = "rgba(232,244,255," + (0.78 * grow) + ")";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(180,210,230,0.9)";
    ctx.lineWidth = 2;
    for (var i = 0; i < 14; i++) {
      var side = i % 4;
      var x0 = side === 0 ? (i * 80) % w : side === 1 ? w : side === 2 ? (i * 90) % w : 0;
      var y0 = side === 0 ? 0 : side === 1 ? (i * 110) % h : side === 2 ? h : (i * 100) % h;
      var len = grow * (180 + (i % 5) * 40) * (1 - melt);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0 + (540 - x0) * (len / 800), y0 + (960 - y0) * (len / 800));
      ctx.stroke();
    }
    ctx.restore();
  }

  function curtain(ctx, w, h, u, ex, rec) {
    var open = eIO(P(u, 0.25, 1.05));
    if (open < 0.98) {
      var half = (w / 2) * (1 - open);
      for (var i = 0; i < 18; i++) {
        ctx.fillStyle = i % 2 ? "#4A0408" : "#C41818";
        ctx.fillRect(i * (half / 18), 0, half / 18 + 1, h);
        ctx.fillRect(w - half + i * (half / 18), 0, half / 18 + 1, h);
      }
    }
    if (open > 0.4) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.arc(540, 650, 380, 0, Math.PI * 2, true);
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fill();
      ctx.restore();
    }
    if (u > 2.6) {
      ctx.globalAlpha = eOut(P(u, 2.6, 3.4));
      ink(ctx, rec, bits(rec)[0], 540, 1240, 54, "#C9A65A", "center", 760);
      ctx.globalAlpha = 1;
    }
  }

  function arch(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    ctx.fillStyle = "#0E0C0A";
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(160, 1120);
    ctx.lineTo(160, 620);
    ctx.arc(540, 620, 380, Math.PI, 0);
    ctx.lineTo(920, 1120);
    ctx.closePath();
    ctx.clip();
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    ctx.restore();
    ctx.strokeStyle = "#C9A65A";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(160, 1120);
    ctx.lineTo(160, 620);
    ctx.arc(540, 620, 380, Math.PI, 0);
    ctx.lineTo(920, 1120);
    ctx.stroke();
    var spin = u * 0.4;
    ctx.save();
    ctx.translate(540, 280);
    ctx.rotate(spin);
    ctx.strokeStyle = "rgba(243,223,160,0.8)";
    for (var i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -70);
      ctx.stroke();
    }
    ctx.restore();
    var slide = eOut(P(u, 1.4, 2.4));
    fillRR(ctx, 180, lerp(1500, 1240, slide), 720, 160, 12, "#1E6B52");
    ["9.9", "29", "99"].forEach(function (n, i) {
      ink(ctx, rec, n, 300 + i * 220, lerp(1500, 1240, slide) + 80, 40, "#F2EAD8", "center", 160);
    });
  }

  function win95(ctx, w, h, u, ex, rec) {
    var k = eOut(P(u, 0.25, 0.7));
    var x = 140;
    var y = 1080;
    var ww = 800 * k;
    var hh = 360 * k;
    fillRR(ctx, x, y, Math.max(40, ww), Math.max(40, hh), 4, "#B9B4AE");
    fillRR(ctx, x + 8, y + 8, Math.max(20, ww - 16), 36, 0, "#3A2A8A");
    ink(ctx, rec, bits(rec)[0], x + 20, y + 26, 22, "#fff", "left", 400);
    var rows = bits(rec).slice(0, 3);
    rows.forEach(function (line, i) {
      if (u < 1 + i * 0.6) return;
      ink(ctx, rec, (u > 1.4 + i * 0.6 ? "☑ " : "☐ ") + line, x + 28, y + 90 + i * 56, 26, "#111", "left", 700);
    });
    var cx = lerp(200, 760, eIO((u % 3) / 3));
    ctx.fillStyle = "#111";
    ctx.beginPath();
    ctx.moveTo(cx, y + 250);
    ctx.lineTo(cx, y + 274);
    ctx.lineTo(cx + 8, y + 266);
    ctx.fill();
  }

  function riso(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    var p = eOut(P(u, 1.5, 3.0));
    var inks = ["rgba(232,96,58," + (0.35 * p) + ")", "rgba(42,122,168," + (0.35 * P(p, 0.2, 1)) + ")", "rgba(242,224,48," + (0.4 * P(p, 0.45, 1)) + ")"];
    inks.forEach(function (color, i) {
      ctx.fillStyle = color;
      ctx.fillRect(4 * i - 4, 2 * i, w, h);
    });
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = "#F2EDE0";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
    ink(ctx, rec, bits(rec)[0], 540 + Math.sin(u) * 3, 1240, 48, "#E8603A", "center", 800);
  }

  function lidar(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    var p = eOut(P(u, 1.4, 2.6));
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    ctx.fillStyle = "rgba(12,42,38," + (0.82 * p) + ")";
    ctx.fillRect(0, 0, w * p, h);
    var data = pixels(src, 54, 96);
    if (data && p > 0.05) {
      var burst = eOut(P(u, 2.4, 3.2));
      for (var i = 0; i < 54 * 96; i += 1) {
        var c = i % 54;
        var r = Math.floor(i / 54);
        if (c / 54 > p) continue;
        var L = lum(data, i * 4);
        var x = c * 20 + 10;
        var y = r * 20 + 10;
        var dx = (x - 540) * burst * 0.18;
        var dy = (y - 960) * burst * 0.18;
        ctx.fillStyle = heat(L * 0.55 + 0.2).replace("rgb", "rgba").replace(")", ",0.95)");
        ctx.fillRect(x + dx, y + dy, burst > 0.2 ? 2 + burst * 8 : 2, 2);
      }
    }
    ctx.strokeStyle = "#d8e0dc";
    ctx.lineWidth = 2;
    var sx = lerp(w, 0, p);
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx - 200, h);
    ctx.stroke();
  }

  function trails(ctx, w, h, u, ex, rec) {
    var cols = ["#4AC8C0", "#E04A8A", "#8A5AD8"];
    for (var t = 0; t < 28; t++) {
      var uu = u - t * 0.04;
      if (uu < 0) continue;
      cols.forEach(function (color, i) {
        var x = 160 + i * 360 + Math.sin(uu * 1.4 + i) * 140;
        var y = 1180 + Math.cos(uu * 1.1 + i * 2) * 180;
        if (x > 280 && x < 800 && y > 400 && y < 980) return;
        ctx.globalAlpha = (1 - t / 28) * Math.min(1, u);
        ctx.strokeStyle = color;
        ctx.lineWidth = 8 - t * 0.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(uu + i) * 30, y + 16);
        ctx.stroke();
      });
    }
    ctx.globalAlpha = 1;
    if (u > 2 && u < 2.4) {
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.fillRect(0, 1040, w, 420);
    }
  }

  function stamp(ctx, w, h, u, ex, rec) {
    var k = eOut(P(u, 0.15, 0.7));
    ctx.save();
    ctx.translate(420, 1240);
    ctx.rotate(-0.05);
    ctx.scale(lerp(1.25, 1, k), lerp(1.25, 1, k));
    fillRR(ctx, -280, -180, 520, 340, 8, "#F6EEDB");
    ctx.restore();
    ctx.globalAlpha = k;
    for (var i = 0; i < 28; i++) {
      ctx.fillStyle = "#1c1915";
      ctx.beginPath();
      ctx.arc(150 + (i % 14) * 40, i < 14 ? 1048 : 1428, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#1F5A66";
    ctx.lineWidth = 6;
    ctx.strokeRect(168, 1088, 460, 280);
    ink(ctx, rec, bits(rec)[0], 400, 1220, 36, "#1F5A66", "center", 400);
    ctx.globalAlpha = 1;
    if (u > 2.8) {
      ctx.save();
      ctx.translate(620, 1240);
      ctx.rotate(-0.4);
      ctx.strokeStyle = "#8a2a2a";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 70, 0, Math.PI * 2);
      ctx.stroke();
      ink(ctx, rec, en() ? "OK" : "已签收", 0, 0, 22, "#8a2a2a", "center", 120);
      ctx.restore();
    }
  }

  function candles(ctx, w, h, u, ex, rec) {
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 6;
    ctx.strokeRect(120, 1080, 840, 360);
    var vals = [40, 70, 50, 90, 60, 140, 220];
    vals.forEach(function (v, i) {
      var k = eOut(P(u, 0.4 + i * 0.28, 0.9 + i * 0.28));
      var bh = v * k;
      ctx.fillStyle = i === vals.length - 1 ? "#19C46A" : "#16120e";
      ctx.fillRect(180 + i * 100, 1380 - bh, 48, bh);
    });
    if (u > 3.2) {
      var pop = lerp(1.3, 1, eOut(P(u, 3.2, 3.8)));
      ctx.save();
      ctx.translate(760, 1160);
      ctx.scale(pop, pop);
      ink(ctx, rec, "+40%", 0, 0, 48, "#19C46A", "center", 200);
      ctx.restore();
    }
    ink(ctx, rec, bits(rec)[0], 540, 1120, 28, "#16120e", "center", 700);
  }

  function kaleido(ctx, w, h, u, ex, rec) {
    var spin = u * 0.8;
    ctx.save();
    ctx.translate(480, 1280);
    for (var i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.fillStyle = i % 2 ? "#FF5C93" : "#5A1A7A";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -40 - 30 * Math.sin(spin + i));
      ctx.lineTo(36, -20);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(70, -80, 10 + 4 * Math.sin(u * 3 + i), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    var k = eOut(P(u, 0.2, 0.8));
    ctx.globalAlpha = k;
    ink(ctx, rec, bits(rec)[0], 480, 1120, 42, "#FF5C93", "center", 500);
    ctx.globalAlpha = 1;
  }

  function glitch(ctx, w, h, u, ex, rec) {
    var src = plate(ex, u < 2.2 ? 1 : 3.5);
    drawPlate(ctx, src, w, h, 1, 540, 560, 0, 0);
    var amp = u < 0.6 ? 24 : u > 1.8 && u < 2.8 ? 16 : 4;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = 0.55;
    ctx.filter = "none";
    drawPlate(ctx, src, w, h, 1, 540, 560, amp * Math.sin(u * 20), 0);
    ctx.restore();
    if (u > 1.6 && u < 3) {
      for (var i = 0; i < 8; i++) {
        var y = (i * 137 + Math.floor(u * 12) * 40) % h;
        ctx.fillStyle = i % 2 ? "rgba(255,40,80,0.35)" : "rgba(40,180,255,0.35)";
        ctx.fillRect(Math.sin(u * 30 + i) * amp, y, w, 18);
      }
    }
    ctx.strokeStyle = "#B8893A";
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 40, w - 80, h - 80);
    ink(ctx, rec, bits(rec)[0], 540, 1300, 36, "#f4efe2", "center", 700);
  }

  function logistics(ctx, w, h, u, ex, rec) {
    var parts = bits(rec);
    var slam = eOut(P(u, 0.15, 0.55));
    ctx.save();
    ctx.translate(540, lerp(900, 1120, slam));
    ctx.rotate(Math.sin(u * 12) * (1 - slam) * 0.08);
    ctx.globalAlpha = slam;
    ctx.fillStyle = "rgba(22,22,22,0.88)";
    rr(ctx, -180, -48, 360, 96, 8);
    ctx.fill();
    ink(ctx, rec, parts[0], 0, 0, 36, "#fff", "center", 320);
    ctx.restore();
    var nodes = 3;
    for (var i = 0; i < nodes; i++) {
      var on = u > 1.2 + i * 0.8;
      var x = 260 + i * 220;
      ctx.strokeStyle = "#2F5FD0";
      ctx.lineWidth = 4;
      if (i < nodes - 1) {
        ctx.beginPath();
        ctx.moveTo(x + 28, 1360);
        ctx.lineTo(x + 190, 1360);
        ctx.stroke();
      }
      ctx.fillStyle = on ? "#2F5FD0" : "#fff";
      ctx.beginPath();
      ctx.arc(x, 1360, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#161616";
      ctx.stroke();
      if (on) ink(ctx, rec, "✓", x, 1360, 22, "#fff", "center", 30);
    }
    if (u > 4) ink(ctx, rec, en() ? "DONE" : "已完成", 760, 1240, 32, "#E2332F", "center", 200);
  }

  function sonar(ctx, w, h, u, ex, rec) {
    var ang = (u * Math.PI * 2) / 1.6;
    ctx.save();
    ctx.translate(480, 1280);
    ctx.strokeStyle = "#0D7F78";
    ctx.lineWidth = 3;
    for (var r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.arc(0, 0, r * 52, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (var i = 0; i < 40; i++) {
      var a = i * 0.9;
      var rr0 = 30 + (i % 5) * 36;
      var hit = Math.cos(a - ang) > 0.7;
      ctx.fillStyle = hit ? "#14d6c8" : "#8fd0c8";
      ctx.beginPath();
      ctx.arc(Math.cos(a) * rr0, Math.sin(a) * rr0, hit ? 7 : 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#e8fff8";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * 210, Math.sin(ang) * 210);
    ctx.stroke();
    ctx.restore();
    ink(ctx, rec, bits(rec)[Math.floor(u / 1.2) % bits(rec).length], 760, 1180, 26, "#0D7F78", "left", 220);
  }

  function notebook(ctx, w, h, u, ex, rec) {
    var slide = eOut(P(u, 0.1, 0.7));
    var x = lerp(700, 120, slide);
    fillRR(ctx, x, 1060, 820, 400, 6, "#FCFAF4");
    ctx.strokeStyle = "#E2433F";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 70, 1080);
    ctx.lineTo(x + 70, 1440);
    ctx.moveTo(x + 82, 1080);
    ctx.lineTo(x + 82, 1440);
    ctx.stroke();
    var parts = bits(rec);
    parts.slice(0, 4).forEach(function (line, i) {
      var n = Math.floor(P(u, 0.6 + i * 0.55, 1.3 + i * 0.55) * line.length);
      if (n <= 0) return;
      ink(ctx, rec, line.slice(0, n), x + 110, 1140 + i * 70, 32, "#3a2a6a", "left", 680);
    });
    if (u > 3.6) {
      ctx.strokeStyle = "#E2433F";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x + 360, 1280, 80 * eOut(P(u, 3.6, 4.2)), 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function score(ctx, w, h, u, ex, rec) {
    var x = lerp(-800, 80, eOut(P(u, 0.15, 0.7)));
    fillRR(ctx, x, 1080, 900, 150, 8, "#F2ECE0");
    ink(ctx, rec, en() ? "A  3 : 2  B" : "A队  3 : 2  B队", x + 450, 1155, 48, "#0C0A09", "center", 820);
    var blink = Math.floor(u * 2) % 2;
    fillRR(ctx, x + 760, 1100, 100, 36, 6, blink ? "#E2332F" : "#8a3030");
    ink(ctx, rec, "LIVE", x + 810, 1118, 18, "#fff", "center", 90);
    if (u > 2) {
      ctx.strokeStyle = "rgba(12,10,9,0.35)";
      for (var i = 0; i < 12; i++) {
        var ang = i / 12 * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(x + 450, 1155);
        ctx.lineTo(x + 450 + Math.cos(ang) * (40 + i * 6), 1155 + Math.sin(ang) * 20);
        ctx.stroke();
      }
    }
  }

  function health(ctx, w, h, u, ex, rec) {
    fillRR(ctx, 120, 1080, 840, 360, 16, "#EFE2C2");
    ctx.strokeStyle = "#1D1712";
    ctx.lineWidth = 6;
    rr(ctx, 120, 1080, 840, 360, 16);
    ctx.stroke();
    ink(ctx, rec, bits(rec)[0], 540, 1140, 32, "#1D1712", "center", 720);
    var hp = 0.8;
    var exp = eOut(P(u, 1.4, 3.2)) * 0.7;
    fillRR(ctx, 180, 1200, 700, 28, 6, "#1D1712");
    fillRR(ctx, 184, 1204, 692 * hp, 20, 4, "#B8262A");
    fillRR(ctx, 180, 1250, 700, 22, 6, "#1D1712");
    fillRR(ctx, 184, 1254, 692 * exp, 14, 4, "#E3A51C");
    for (var i = 0; i < 3; i++) {
      var fall = eOut(P(u, 1.5 + i * 0.45, 2.1 + i * 0.45));
      ctx.fillStyle = "#E3A51C";
      ctx.beginPath();
      ctx.arc(260 + i * 80, lerp(1100, 1320, fall), 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#EFE2C2";
      ctx.fillRect(252 + i * 80, 1312, 16, 16);
    }
  }

  function led(ctx, w, h, u, ex, rec) {
    var lines = bits(rec).slice(0, 2);
    lines.forEach(function (line, row) {
      var y = 1120 + row * 120;
      fillRR(ctx, 100, y, 880, 100, 8, "#16130F");
      var shift = (u * 180 + row * 80) % 600;
      ink(ctx, rec, line + "    " + line, 540 - shift, y + 50, 36, "#FFB21A", "left", 1600);
      ctx.fillStyle = "rgba(255,178,26,0.15)";
      for (var i = 0; i < 40; i++) ctx.fillRect(120 + i * 20, y + 16, 4, 4);
    });
  }

  function stickers(ctx, w, h, u, ex, rec) {
    var parts = bits(rec);
    var colors = ["#FFE14A", "#3B82F6", "#FF5C93", "#7CFF6B"];
    parts.slice(0, 4).forEach(function (p, i) {
      var k = eOut(P(u, 0.12 + i * 0.35, 0.5 + i * 0.35));
      if (k <= 0) return;
      ctx.save();
      ctx.translate(220 + (i % 2) * 380, 1140 + Math.floor(i / 2) * 140);
      ctx.rotate((i - 1.5) * 0.08);
      ctx.scale(lerp(1.4, 1, k), lerp(1.4, 1, k));
      ctx.fillStyle = "#fff";
      rr(ctx, -110, -40, 220, 80, 36);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#fff";
      ctx.stroke();
      fillRR(ctx, -100, -32, 200, 64, 30, colors[i % colors.length]);
      ink(ctx, rec, p, 0, 0, 26, "#16120e", "center", 180);
      ctx.restore();
    });
  }

  function balloons(ctx, w, h, u, ex, rec) {
    var parts = bits(rec);
    var n = Math.min(3, 1 + Math.floor(u / 1.2));
    for (var i = 0; i < n; i++) {
      var y = 1100 + i * 110;
      fillRR(ctx, 160, y, 720, 96, 28, "rgba(18,6,31,0.88)");
      for (var b = 0; b < 10; b++) {
        var amp = 18 + 22 * Math.abs(Math.sin(u * 3 + b + i));
        ctx.fillStyle = b === Math.floor(u * 2) % 10 ? "#FF9A2E" : "#7A2A6E";
        ctx.fillRect(190 + b * 64, y + 70 - amp, 18, amp);
      }
      ink(ctx, rec, parts[i % parts.length], 520, y + 28, 26, "#fff", "center", 640);
    }
  }

  function sign(ctx, w, h, u, ex, rec) {
    fillRR(ctx, 120, 1100, 840, 220, 8, "#2C5FA8");
    ctx.strokeStyle = "#F4EFE2";
    ctx.lineWidth = 8;
    ctx.strokeRect(140, 1120, 800, 180);
    ctx.strokeStyle = "#E23A2A";
    ctx.lineWidth = 3;
    ctx.strokeRect(156, 1136, 768, 148);
    var word = bits(rec)[0];
    var n = Math.max(1, Math.floor(P(u, 0.3, 2.2) * word.length));
    ink(ctx, rec, word.slice(0, n), 540, 1210, 64, "#FFD23F", "center", 700);
    [[160, 1140], [900, 1140], [160, 1280], [900, 1280]].forEach(function (p) {
      ctx.fillStyle = "#d9d3c4";
      ctx.beginPath();
      ctx.arc(p[0], p[1], 8, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function scanui(ctx, w, h, u, ex, rec) {
    ctx.strokeStyle = "#8A8A8A";
    ctx.lineWidth = 3;
    ctx.strokeRect(140, 1080, 800, 340);
    [[140, 1080], [900, 1080], [140, 1380], [900, 1380]].forEach(function (p) {
      ctx.beginPath();
      ctx.moveTo(p[0], p[1] + (p[1] < 1200 ? 24 : -24));
      ctx.lineTo(p[0], p[1]);
      ctx.lineTo(p[0] + (p[0] < 500 ? 24 : -24), p[1]);
      ctx.stroke();
    });
    var y = lerp(1100, 1360, (u * 0.45) % 1);
    ctx.strokeStyle = "#fff";
    ctx.beginPath();
    ctx.moveTo(160, y);
    ctx.lineTo(920, y);
    ctx.stroke();
    var parts = bits(rec);
    parts.slice(0, 3).forEach(function (p, i) {
      if (u < 0.8 + i * 0.7) return;
      ink(ctx, rec, p, 220, 1160 + i * 70, 24, "#F4C542", "left", 500);
    });
  }

  function stitch(ctx, w, h, u, ex, rec) {
    fillRR(ctx, 160, 1100, 760, 280, 8, "#EFE6D0");
    var word = bits(rec)[0];
    var cols = 28;
    var reveal = P(u, 0.2, 3.2);
    for (var i = 0; i < cols; i++) {
      if (i / cols > reveal) break;
      var x = 200 + i * 24;
      ctx.strokeStyle = i % 3 === 0 ? "#B5233A" : i % 3 === 1 ? "#F28AA8" : "#2A4E8A";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 8, 1220);
      ctx.lineTo(x + 8, 1248);
      ctx.moveTo(x + 8, 1220);
      ctx.lineTo(x - 8, 1248);
      ctx.stroke();
    }
    ink(ctx, rec, word, 540, 1320, 28, "#3a2a22", "center", 640);
    var nx = 200 + reveal * cols * 24;
    ctx.fillStyle = "#888";
    ctx.fillRect(nx, 1190, 3, 70);
  }

  function captionPop(ctx, w, h, u, ex, rec, style) {
    var parts = bits(rec);
    var idx = Math.min(parts.length - 1, Math.floor(u / (style === "slam" ? 0.45 : 0.9)));
    var word = parts[idx];
    var local = (u % (style === "slam" ? 0.45 : 0.9));
    var pop = style === "slam" ? lerp(1.5, 1, eOut(local / 0.25)) : style === "bounce" ? lerp(0.8, 1, eOut(local / 0.3)) : 1;
    if (style === "karaoke") {
      var chars = word.split("");
      var on = Math.floor(P(u, 0.2, 4) * chars.length);
      chars.forEach(function (ch, i) {
        ink(ctx, rec, ch, 240 + i * 70, 1220, 54, i === on ? "#7CF0C8" : "#fff", "center", 64);
      });
      return;
    }
    if (style === "vlog") {
      ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(u * 1.2));
      ink(ctx, rec, word, 540, 1380, 36, "#FFFDF7", "center", 760);
      ctx.globalAlpha = 1;
      return;
    }
    if (style === "hook") {
      ink(ctx, rec, parts[0], 540, 340, 40, "#00FF87", "center", 760);
    }
    ctx.save();
    ctx.translate(540, style === "hook" ? 1240 : 1200);
    ctx.scale(pop, pop);
    var color = "#fff";
    if (style === "yellow" && idx === parts.length - 1) color = "#FFD60A";
    if (style === "slam") color = "#FF1F1F";
    if (style === "sale") color = "#FFB020";
    ink(ctx, rec, word, 0, 0, style === "slam" ? 72 : 64, color, "center", 860);
    ctx.restore();
    if (style === "sale" && u > 3.6) ink(ctx, rec, en() ? "Order" : "评论区下单", 540, 1360, 32, "#fff", "center", 400);
    if (style === "hook" && u > 4) ink(ctx, rec, en() ? "Done" : "搞定", 760, 1360, 36, "#00FF87", "center", 200);
  }

  function footageZoom(ctx, w, h, u, ex, rec, punch) {
    var src = plate(ex, 1);
    var cycle = punch > 1.2 ? 1.3 : 1.6;
    var ph = (u % cycle) / cycle;
    var z = 1 + (punch - 1) * Math.sin(Math.min(1, ph * 2) * Math.PI) * (ph < 0.5 ? 1 : 0);
    if (punch > 1.3) z = ph < 0.35 ? lerp(1, punch, eOut(ph / 0.35)) : lerp(punch, 1, eOut((ph - 0.35) / 0.4));
    drawPlate(ctx, src, w, h, z, 540, 560, 0, 0);
    captionPop(ctx, w, h, u, ex, rec, punch > 1.3 ? "slam" : "yellow");
  }

  function infoCards(ctx, w, h, u, ex, rec) {
    var parts = bits(rec);
    ink(ctx, rec, parts[0], 540, 1120, 36, "#fff", "center", 760);
    var bars = [0.45, 0.7, 0.55];
    bars.forEach(function (v, i) {
      var k = eOut(P(u, 0.6 + i * 0.45, 1.3 + i * 0.45));
      fillRR(ctx, 180, 1200 + i * 70, 640 * v * k, 36, 8, i === 1 ? "#FCE802" : "rgba(20,16,12,0.8)");
      ink(ctx, rec, parts[i % parts.length], 200, 1218 + i * 70, 22, "#fff", "left", 500);
    });
  }

  function podcastBar(ctx, w, h, u, ex, rec) {
    var k = eOut(P(u, 0.1, 0.6));
    fillRR(ctx, 80, lerp(240, 300, k), 820, 78, 12, "rgba(16,12,10,0.78)");
    ink(ctx, rec, bits(rec)[0], 140, lerp(240, 300, k) + 40, 32, "#fff", "left", 740);
    var parts = bits(rec);
    var idx = Math.min(parts.length - 1, Math.floor(u / 1.1));
    ctx.globalAlpha = eOut((u % 1.1) / 0.4);
    ink(ctx, rec, parts[idx], 540, 1240 - (1 - (u % 1.1)) * 16, 40, idx === 1 ? "#FF8A3D" : "#fff", "center", 760);
    ctx.globalAlpha = 1;
  }

  function rank(ctx, w, h, u, ex, rec) {
    var parts = bits(rec);
    parts.slice(0, 3).forEach(function (p, i) {
      var k = eOut(P(u, 0.3 + i * 0.7, 0.9 + i * 0.7));
      var x = lerp(1100, 140, k);
      fillRR(ctx, x, 1100 + i * 100, 760, 80, 12, "#16120e");
      ink(ctx, rec, "#" + (i + 1), x + 70, 1140 + i * 100, 36, "#FF2E93", "center", 80);
      ink(ctx, rec, p, x + 140, 1140 + i * 100, 28, "#fff", "left", 560);
    });
  }

  function review(ctx, w, h, u, ex, rec) {
    var k = eOut(P(u, 0.3, 0.8));
    ctx.save();
    ctx.translate(640, 1160);
    ctx.scale(k, k);
    fillRR(ctx, -220, -70, 440, 140, 16, "#241833");
    ink(ctx, rec, "3999", 0, -10, 54, "#A78BFA", "center", 360);
    ctx.restore();
    bits(rec).slice(0, 3).forEach(function (p, i) {
      if (u < 1.4 + i * 0.5) return;
      ink(ctx, rec, p, 180, 1280 + i * 48, 26, "#fff", "left", 700);
    });
    if (u > 3.8) {
      ctx.save();
      ctx.translate(760, 1360);
      ctx.rotate(-0.1);
      fillRR(ctx, -90, -28, 180, 56, 8, "#FCE802");
      ink(ctx, rec, en() ? "BUY" : "值得买", 0, 0, 26, "#16120e", "center", 160);
      ctx.restore();
    }
  }

  function steps(ctx, w, h, u, ex, rec) {
    var step = u < 2.4 ? 1 : 2;
    var parts = bits(rec);
    fillRR(ctx, 140, 1100, 800, 120, 16, "rgba(20,24,32,0.9)");
    ink(ctx, rec, (en() ? "Step " : "第 ") + step + (en() ? "" : " 步"), 220, 1160, 28, "#5EA2FF", "left", 200);
    var line = parts[step - 1] || parts[0];
    var n = Math.floor(P(u % 2.4, 0.2, 1.6) * line.length);
    ink(ctx, rec, line.slice(0, Math.max(1, n)), 420, 1160, 28, "#fff", "left", 480);
    for (var i = 0; i < 3; i++) {
      ctx.fillStyle = i < step ? "#5EA2FF" : "#445";
      ctx.beginPath();
      ctx.arc(360 + i * 36, 1280, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function news(ctx, w, h, u, ex, rec) {
    var x = lerp(-900, 80, eOut(P(u, 0.1, 0.55)));
    fillRR(ctx, x, 1280, 900, 90, 0, "#0B1E3F");
    fillRR(ctx, x, 1280, 140, 90, 0, "#E8202A");
    ink(ctx, rec, en() ? "LIVE" : "快讯", x + 70, 1325, 28, "#fff", "center", 120);
    var parts = bits(rec);
    var word = parts[Math.min(parts.length - 1, Math.floor(u / 1.2))];
    ink(ctx, rec, word, x + 180, 1325, 32, /\d/.test(word) ? "#00E5FF" : "#fff", "left", 680);
  }

  function quote(ctx, w, h, u, ex, rec) {
    var src = plate(ex, 1);
    var dim = eOut(P(u, 0.8, 1.8));
    ctx.save();
    ctx.filter = "blur(" + (dim * 6) + "px) brightness(" + (1 - dim * 0.45) + ")";
    drawPlate(ctx, src, w, h, 1.04, 540, 560, 0, 0);
    ctx.restore();
    var line = (en() ? rec.en : rec.zh);
    var n = Math.max(1, Math.floor(P(u, 1.6, 3.8) * line.length));
    ink(ctx, rec, "“", 180, 1240, 80, "#D4AF37", "center", 80);
    ink(ctx, rec, String(line).slice(0, n), 540, 1240, 48, "#f4efe2", "center", 680);
    ink(ctx, rec, "”", 900, 1240, 80, "#D4AF37", "center", 80);
  }

  function show(ctx, w, h, u, ex, rec) {
    var id = rec.mode;
    if (id === "007") return bubbles(ctx, w, h, u, ex, rec);
    if (id === "009") return terminal(ctx, w, h, u, ex, rec);
    if (id === "010") return pixelHud(ctx, w, h, u, ex, rec);
    if (id === "022") return vhs(ctx, w, h, u, ex, rec);
    if (id === "037") return material(ctx, w, h, u, ex, rec, "bands");
    if (id === "038") return material(ctx, w, h, u, ex, rec, "grid");
    if (id === "039") return trailer(ctx, w, h, u, ex, rec);
    if (id === "042") return bauhaus(ctx, w, h, u, ex, rec);
    if (id === "043") return thermal(ctx, w, h, u, ex, rec);
    if (id === "045") return manga(ctx, w, h, u, ex, rec);
    if (id === "046") return wash(ctx, w, h, u, ex, rec, "water");
    if (id === "048") return stickers(ctx, w, h, u, ex, rec);
    if (id === "051") return arch(ctx, w, h, u, ex, rec);
    if (id === "056") return win95(ctx, w, h, u, ex, rec);
    if (id === "062") return riso(ctx, w, h, u, ex, rec);
    if (id === "066") return frost(ctx, w, h, u, ex, rec);
    if (id === "071") return curtain(ctx, w, h, u, ex, rec);
    if (id === "076") return wash(ctx, w, h, u, ex, rec, "pencil");
    if (id === "089") return wash(ctx, w, h, u, ex, rec, "paint");
    if (id === "092") return wash(ctx, w, h, u, ex, rec, "cyan");
    if (id === "100") return lidar(ctx, w, h, u, ex, rec);
    if (id === "103") return trails(ctx, w, h, u, ex, rec);
    if (id === "108") return stamp(ctx, w, h, u, ex, rec);
    if (id === "109") return candles(ctx, w, h, u, ex, rec);
    if (id === "111") return kaleido(ctx, w, h, u, ex, rec);
    if (id === "112") return glitch(ctx, w, h, u, ex, rec);
    if (id === "113") return logistics(ctx, w, h, u, ex, rec);
    if (id === "115") return sonar(ctx, w, h, u, ex, rec);
    if (id === "120") return notebook(ctx, w, h, u, ex, rec);
    if (id === "124") return score(ctx, w, h, u, ex, rec);
    if (id === "127") return health(ctx, w, h, u, ex, rec);
    if (id === "128") return led(ctx, w, h, u, ex, rec);
    if (id === "136") return stickers(ctx, w, h, u, ex, rec);
    if (id === "138") return balloons(ctx, w, h, u, ex, rec);
    if (id === "140") return sign(ctx, w, h, u, ex, rec);
    if (id === "141") return scanui(ctx, w, h, u, ex, rec);
    if (id === "142") return stitch(ctx, w, h, u, ex, rec);
    if (id === "sach-gon") return captionPop(ctx, w, h, u, ex, rec, "yellow");
    if (id === "phu-de-nay-mau") return footageZoom(ctx, w, h, u, ex, rec, 1.22);
    if (id === "thong-tin-do-hoa") return infoCards(ctx, w, h, u, ex, rec);
    if (id === "podcast-trich-doan") return podcastBar(ctx, w, h, u, ex, rec);
    if (id === "ke-chuyen") return captionPop(ctx, w, h, u, ex, rec, "karaoke");
    if (id === "top-danh-sach") return rank(ctx, w, h, u, ex, rec);
    if (id === "review-san-pham") return review(ctx, w, h, u, ex, rec);
    if (id === "huong-dan-buoc") return steps(ctx, w, h, u, ex, rec);
    if (id === "ban-tin-nhanh") return news(ctx, w, h, u, ex, rec);
    if (id === "quan-diem-gat") return footageZoom(ctx, w, h, u, ex, rec, 1.35);
    if (id === "chot-don-livestream") return captionPop(ctx, w, h, u, ex, rec, "sale");
    if (id === "vlog-nhe") return captionPop(ctx, w, h, u, ex, rec, "vlog");
    if (id === "meo-15s") return captionPop(ctx, w, h, u, ex, rec, "hook");
    if (id === "cau-noi-hay") return quote(ctx, w, h, u, ex, rec);
    captionPop(ctx, w, h, u, ex, rec, "yellow");
  }

  var RECIPES = [
{"id": "007", "pack": "caption", "kind": "overlay", "mode": "007", "zh": "「他说：明天见？」「我：好呀！」（对话两句，最后一条带已读）", "en": "Text-message story", "zhFont": "Noto Sans SC", "enFont": "Manrope", "salt": 0},
{"id": "009", "pack": "data", "kind": "overlay", "mode": "009", "zh": "「每月存 1000，十年后是多少？」曲线涨到「¥16 万」，对比条「只存不投：12 万」", "en": "Green terminal board, compound interest", "zhFont": "Noto Sans SC", "enFont": "JetBrains Mono", "salt": 1},
{"id": "010", "pack": "titlebar", "kind": "footage", "mode": "010", "zh": "「第 3 关：别再手动对账！」，左上角「分数 00450 生命 ❤❤❤」", "en": "Pixel 8-bit CRT platformer", "zhFont": "Noto Sans SC", "enFont": "Press Start 2P", "salt": 2},
{"id": "022", "pack": "layout", "kind": "footage", "mode": "022", "zh": "（原口播不变，取景框里 REC ● 与 2:47:10 时钟走字）", "en": "Midnight VHS tape", "zhFont": "Noto Sans SC", "enFont": "VT323", "salt": 3},
{"id": "037", "pack": "transition", "kind": "footage", "mode": "037", "zh": "（A 段原样口播，B 段套用风格滤镜，角标「02·沙画」）", "en": "Ten materials, one composition", "zhFont": "Noto Sans SC", "enFont": "JetBrains Mono", "salt": 4},
{"id": "038", "pack": "transition", "kind": "footage", "mode": "038", "zh": "（A 段原样口播，B 段是另一种材质风格，结尾标语「就是现在！」）", "en": "Eight materials, one leap", "zhFont": "Noto Serif SC", "enFont": "Playfair Display", "salt": 5},
{"id": "039", "pack": "caption", "kind": "footage", "mode": "039", "zh": "「这个夏天……」「一个人……」「一只袜子……」→ 片名「臭袜子大战」", "en": "Parody action trailer", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Anton", "salt": 6},
{"id": "042", "pack": "points", "kind": "overlay", "mode": "042", "zh": "错误说法「喝热水能排毒」→ 红章「错！」→ 正确说法「肝肾才是排毒器官」", "en": "Bauhaus myth-busting poster", "zhFont": "Noto Sans SC", "enFont": "Barlow Condensed", "salt": 7},
{"id": "043", "pack": "sticker", "kind": "footage", "mode": "043", "zh": "十字准星锁在胸口，标注「SPOT 36.9°C」，口播里的疑问句高亮", "en": "Ironbow thermal-camera HUD", "zhFont": "Noto Sans SC", "enFont": "JetBrains Mono", "salt": 8},
{"id": "045", "pack": "transition", "kind": "footage", "mode": "045", "zh": "（A 段原样，B 段变漫画；速度线与拟声词「！！」）", "en": "Black-and-white halftone manga page", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Bangers", "salt": 9},
{"id": "046", "pack": "transition", "kind": "footage", "mode": "046", "zh": "（A 段原样，B 段变水彩速写，结尾落款「写生」）", "en": "Watercolor sketch", "zhFont": "Ma Shan Zheng", "enFont": "Ma Shan Zheng", "salt": 10},
{"id": "048", "pack": "keyword", "kind": "overlay", "mode": "048", "zh": "大标题「别再买这个了！」，每个字像剪下来的碎纸条，红橙数字「-60%」", "en": "Cut-and-paste photocopy zine", "zhFont": "ZCOOL KuaiLe", "enFont": "Bangers", "salt": 11},
{"id": "051", "pack": "layout", "kind": "footage", "mode": "051", "zh": "（口播画面被装进拱形金框，下方价格表「9.9 / 29 / 99」）", "en": "Gold Art Deco poster", "zhFont": "Noto Serif SC", "enFont": "Playfair Display", "salt": 12},
{"id": "056", "pack": "points", "kind": "overlay", "mode": "056", "zh": "窗口标题「小技巧.exe」，里面三条要点，光标点击「确定」", "en": "90s pixel computer screen", "zhFont": "Noto Sans SC", "enFont": "VT323", "salt": 13},
{"id": "062", "pack": "transition", "kind": "footage", "mode": "062", "zh": "（A 段原样，B 段变三色套印，标题错位印刷）", "en": "3-color risograph poster", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Anton", "salt": 14},
{"id": "066", "pack": "transition", "kind": "footage", "mode": "066", "zh": "（A 段先被冰霜盖住，融开后露出温暖的口播画面）", "en": "Melting frosted glass revealing warm light", "zhFont": "Noto Sans SC", "enFont": "Noto Sans SC", "salt": 15},
{"id": "071", "pack": "cta", "kind": "overlay", "mode": "071", "zh": "幕布拉开，聚光灯照在口播人物上，下方金字「欢迎光临」", "en": "Gold velvet-curtain opera stage", "zhFont": "Noto Serif SC", "enFont": "Playfair Display", "salt": 16},
{"id": "076", "pack": "transition", "kind": "footage", "mode": "076", "zh": "（A 段是铅笔线稿，B 段是真实口播）", "en": "Pencil sketch slides away to reveal the real dish", "zhFont": "Ma Shan Zheng", "enFont": "Ma Shan Zheng", "salt": 17},
{"id": "089", "pack": "transition", "kind": "footage", "mode": "089", "zh": "（A 段原样，B 段变成印象派笔触，笔触每秒 12 次重画）", "en": "Living brushstroke impressionist painting", "zhFont": "Ma Shan Zheng", "enFont": "Ma Shan Zheng", "salt": 18},
{"id": "092", "pack": "transition", "kind": "footage", "mode": "092", "zh": "（A 段原样，B 段变成普鲁士蓝单色并带刷边相纸边框）", "en": "Cyanotype print with brushed edges", "zhFont": "Noto Serif SC", "enFont": "Noto Serif SC", "salt": 19},
{"id": "100", "pack": "transition", "kind": "footage", "mode": "100", "zh": "（A 段原样，B 段变成点云，一道斜线扫过）", "en": "LiDAR scan point cloud", "zhFont": "Noto Sans SC", "enFont": "JetBrains Mono", "salt": 20},
{"id": "103", "pack": "beat", "kind": "overlay", "mode": "103", "zh": "（手势、肩部动作带出彩色光轨）", "en": "Long-exposure light trails", "zhFont": "Noto Sans SC", "enFont": "Oswald", "salt": 21},
{"id": "108", "pack": "layout", "kind": "overlay", "mode": "108", "zh": "邮票角标「今日开箱」，邮戳圈「已签收」", "en": "Postage stamp unboxing", "zhFont": "Noto Sans SC", "enFont": "IBM Plex Mono", "salt": 22},
{"id": "109", "pack": "data", "kind": "overlay", "mode": "109", "zh": "「三天涨了 40%」→ 大阴线、大阳线，数字「+40%」砸出", "en": "Manga chart", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Bangers", "salt": 23},
{"id": "111", "pack": "keyword", "kind": "overlay", "mode": "111", "zh": "「点个赞！」大爱心从底部弹起，万花筒式对称爱心图案旋开", "en": "Kaleidoscope of likes", "zhFont": "ZCOOL KuaiLe", "enFont": "Baloo 2", "salt": 24},
{"id": "112", "pack": "transition", "kind": "footage", "mode": "112", "zh": "（A 段黑屏噪点，B 段通过 RGB 分离故障切入口播）", "en": "Glitch lacquer", "zhFont": "Noto Serif SC", "enFont": "Playfair Display", "salt": 25},
{"id": "113", "pack": "sticker", "kind": "overlay", "mode": "113", "zh": "「第 1 步 ✓」黑色章砸下，包裹传送带，进度节点逐个打钩", "en": "Logistics stamp", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Barlow Condensed", "salt": 26},
{"id": "115", "pack": "beat", "kind": "overlay", "mode": "115", "zh": "（声呐圈扫过，要点逐个「滴」一声浮现）", "en": "Sonar pin screen", "zhFont": "Noto Sans SC", "enFont": "JetBrains Mono", "salt": 27},
{"id": "120", "pack": "points", "kind": "overlay", "mode": "120", "zh": "日期「12月11日」，手写标题「三个要点」，下面 3 条逐条写出", "en": "Living grid notebook", "zhFont": "Ma Shan Zheng", "enFont": "Space Grotesk", "salt": 28},
{"id": "124", "pack": "data", "kind": "overlay", "mode": "124", "zh": "电视比分牌样式：「A 队 3 : 2 B 队」，角标「LIVE」，计时 02:41", "en": "Ink scoreboard", "zhFont": "Noto Serif SC", "enFont": "Oswald", "salt": 29},
{"id": "127", "pack": "data", "kind": "overlay", "mode": "127", "zh": "血条「HP」和「EXP 20%」，「任务：学会三个技巧」，金币掉进槽里", "en": "Dong Ho prints with a health bar", "zhFont": "ZCOOL XiaoWei", "enFont": "Oswald", "salt": 30},
{"id": "128", "pack": "caption", "kind": "overlay", "mode": "128", "zh": "两条 LED 跑马灯向左滚动：「一分耕耘一分收获」「不积跬步无以至千里」", "en": "Poetry stock ticker board", "zhFont": "Noto Sans SC", "enFont": "Barlow Condensed", "salt": 31},
{"id": "136", "pack": "sticker", "kind": "overlay", "mode": "136", "zh": "一连串贴纸「拍」在画面里：「爆！」「重磅」「新品」", "en": "Sticker-bomb breaking news", "zhFont": "ZCOOL KuaiLe", "enFont": "Bangers", "salt": 32},
{"id": "138", "pack": "caption", "kind": "overlay", "mode": "138", "zh": "对话气球逐音节弹出：「大家好」「今天讲三件事」，旁边语谱条随字跳动", "en": "Spectrogram speech balloons", "zhFont": "Noto Sans SC", "enFont": "JetBrains Mono", "salt": 33},
{"id": "140", "pack": "titlebar", "kind": "overlay", "mode": "140", "zh": "蓝色铁皮招牌上，毛笔逐笔写出「阿华牛肉面」，下方一行小字「巷子深处」", "en": "Saigon sign painter", "zhFont": "Ma Shan Zheng", "enFont": "Anton", "salt": 34},
{"id": "141", "pack": "sticker", "kind": "overlay", "mode": "141", "zh": "扫描线扫过，标注「放大 ×12」，分层标签随之出现", "en": "Stained-glass cross-section", "zhFont": "Noto Sans SC", "enFont": "JetBrains Mono", "salt": 35},
{"id": "142", "pack": "keyword", "kind": "overlay", "mode": "142", "zh": "关键词「手工」「限量」被一针一线绣出", "en": "Pixel cross-stitch", "zhFont": "Noto Sans SC", "enFont": "Barlow Condensed", "salt": 36},
{"id": "sach-gon", "pack": "caption", "kind": "overlay", "mode": "sach-gon", "zh": "「大家好，今天只讲一个重点」", "en": "Clean and tight", "zhFont": "Noto Sans SC", "enFont": "Be Vietnam Pro", "salt": 37},
{"id": "phu-de-nay-mau", "pack": "caption", "kind": "footage", "mode": "phu-de-nay-mau", "zh": "「三个月，赚了二十万」", "en": "Bold pop captions, rapid zooms", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Anton", "salt": 38},
{"id": "thong-tin-do-hoa", "pack": "data", "kind": "overlay", "mode": "thong-tin-do-hoa", "zh": "「价格 3999，比去年便宜 500，性能涨 30%」", "en": "Info graphics heavy", "zhFont": "Noto Sans SC", "enFont": "Be Vietnam Pro", "salt": 39},
{"id": "podcast-trich-doan", "pack": "titlebar", "kind": "overlay", "mode": "podcast-trich-doan", "zh": "节目名「创业夜话」＋金句「别在三十岁前买房」", "en": "Podcast clip", "zhFont": "Noto Sans SC", "enFont": "Montserrat", "salt": 40},
{"id": "ke-chuyen", "pack": "caption", "kind": "overlay", "mode": "ke-chuyen", "zh": "「那天晚上，我做了一个决定……」", "en": "Storytime", "zhFont": "Noto Sans SC", "enFont": "Nunito", "salt": 41},
{"id": "top-danh-sach", "pack": "points", "kind": "overlay", "mode": "top-danh-sach", "zh": "「第一，别急着买；第二，先比价」", "en": "Top N list", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Bungee", "salt": 42},
{"id": "review-san-pham", "pack": "data", "kind": "overlay", "mode": "review-san-pham", "zh": "「这台 3999，电池 5000 毫安，值得买」", "en": "Product review", "zhFont": "Noto Sans SC", "enFont": "Oswald", "salt": 43},
{"id": "huong-dan-buoc", "pack": "points", "kind": "overlay", "mode": "huong-dan-buoc", "zh": "「第一步：打开设置，第二步：点保存」", "en": "Step-by-step tutorial", "zhFont": "Noto Sans SC", "enFont": "Space Grotesk", "salt": 44},
{"id": "ban-tin-nhanh", "pack": "titlebar", "kind": "overlay", "mode": "ban-tin-nhanh", "zh": "红标「快讯」＋「今日起，新规正式实施」", "en": "Quick news", "zhFont": "Noto Sans SC", "enFont": "Barlow Condensed", "salt": 45},
{"id": "quan-diem-gat", "pack": "caption", "kind": "footage", "mode": "quan-diem-gat", "zh": "「这个行业，全是骗局！」", "en": "Hot take", "zhFont": "Noto Serif SC", "enFont": "Alfa Slab One", "salt": 46},
{"id": "chot-don-livestream", "pack": "caption", "kind": "overlay", "mode": "chot-don-livestream", "zh": "「今天只要 99，送三件，限量 50 份」", "en": "Livestream sales cut", "zhFont": "ZCOOL KuaiLe", "enFont": "Baloo 2", "salt": 47},
{"id": "vlog-nhe", "pack": "caption", "kind": "overlay", "mode": "vlog-nhe", "zh": "「今天去了一家很喜欢的咖啡店」", "en": "Chill vlog", "zhFont": "Ma Shan Zheng", "enFont": "Patrick Hand", "salt": 48},
{"id": "meo-15s", "pack": "caption", "kind": "overlay", "mode": "meo-15s", "zh": "钩子「一招告别卡顿」", "en": "15-second tip", "zhFont": "ZCOOL QingKe HuangYou", "enFont": "Bangers", "salt": 49},
{"id": "cau-noi-hay", "pack": "keyword", "kind": "footage", "mode": "cau-noi-hay", "zh": "金句「慢，就是快」", "en": "Quote of the day", "zhFont": "Noto Serif SC", "enFont": "Playfair Display", "salt": 50}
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
  window.CutcipeReel = GROUP;
})();
