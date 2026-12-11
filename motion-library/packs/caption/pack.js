// Caption styles. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('caption', function () {
    var K = CutcipeKit;
    var B = K.BAND;

    function layoutWords(ctx, words, size) {
        K.setFont(ctx, size, 700);
        var widths = words.map(function (word) { return ctx.measureText(word).width; });
        var gap = 18;
        var total = widths.reduce(function (sum, w) { return sum + w; }, 0) + gap * (words.length - 1);
        var x = B.x + (B.w - total) / 2;
        return widths.map(function (w, i) {
            var left = x;
            x += w + gap;
            return { w: w, cx: left + w / 2 };
        });
    }

    function current(u) {
        var hit = K.lineAt(u);
        if (!hit || !K.script()) return null;
        return hit;
    }

    var cells = [];

    cells[0] = function (ctx, w, h, u) {
        var hit = current(u);
        if (!hit) return;
        var words = hit.line.words;
        var size = 58;
        var boxes = layoutWords(ctx, words, size);
        var shown = words.map(function (_, i) { return K.clamp(K.spring(hit.local - i * 0.08, 16, 7), 0, 1.12); });
        var any = shown.some(function (v) { return v > 0.02; });
        if (!any) return;
        var barH = 132;
        var y = B.y + 40;
        K.sticker(ctx, B.x, y, B.w, barH, '#FFE55C');
        words.forEach(function (word, i) {
            if (shown[i] <= 0.02) return;
            ctx.save();
            ctx.translate(boxes[i].cx, y + barH / 2);
            ctx.scale(shown[i], shown[i]);
            K.setFont(ctx, size, 700);
            ctx.fillStyle = '#16161c';
            ctx.fillText(word, 0, 2);
            ctx.restore();
        });
    };

    cells[1] = function (ctx, w, h, u) {
        var hit = current(u);
        if (!hit) return;
        var words = hit.line.words;
        var size = 50;
        var boxes = layoutWords(ctx, words, size);
        var progress = hit.local / hit.span;
        var active = Math.min(words.length - 1, Math.floor(progress * words.length));
        var y = B.y + 48;
        var barH = 124;
        K.rr(ctx, B.x, y, B.w, barH, 32);
        ctx.fillStyle = 'rgba(16,16,22,0.88)';
        ctx.fill();
        words.forEach(function (word, i) {
            var scale = i === active ? 1.16 : 1;
            ctx.save();
            ctx.translate(boxes[i].cx, y + barH / 2);
            ctx.scale(scale, scale);
            K.setFont(ctx, size, 700);
            ctx.fillStyle = i < active ? '#ffffff' : i === active ? '#FFE55C' : '#8d8d96';
            ctx.fillText(word, 0, 2);
            ctx.restore();
        });
    };

    cells[2] = function (ctx, w, h, u) {
        var hit = current(u);
        if (!hit) return;
        var fade = K.smooth(Math.min(hit.local / 0.18, (hit.span - hit.local) / 0.18));
        if (fade <= 0) return;
        var y = B.y + 36;
        var barH = 168;
        ctx.save();
        ctx.globalAlpha = fade;
        K.sticker(ctx, B.x, y, B.w, barH, '#fffdf6');
        var primary = K.fit(ctx, hit.line.text, B.w - 64, 52, 700);
        ctx.fillStyle = '#16161c';
        ctx.fillText(hit.line.text, B.x + B.w / 2, y + 62);
        var subSize = K.fit(ctx, hit.line.sub, B.w - 80, 32, 500);
        ctx.fillStyle = '#3c4f86';
        ctx.fillText(hit.line.sub, B.x + B.w / 2, y + 118);
        ctx.restore();
        void primary;
        void subSize;
    };

    cells[3] = function (ctx, w, h, u) {
        var hit = current(u);
        if (!hit) return;
        var text = hit.line.text;
        var count = Math.max(1, Math.floor((hit.local / hit.span) * text.length));
        var shown = text.slice(0, Math.min(text.length, count));
        var y = B.y + 52;
        var barH = 120;
        K.rr(ctx, B.x, y, B.w, barH, 28);
        ctx.fillStyle = '#16161c';
        ctx.fill();
        var size = K.fit(ctx, text, B.w - 90, 48, 700);
        ctx.fillStyle = '#FFE55C';
        ctx.textAlign = 'left';
        var width = ctx.measureText(shown).width;
        var left = B.x + 36;
        ctx.fillText(shown, left, y + barH / 2);
        if (count < text.length && Math.floor(u * 2) % 2 === 0) {
            ctx.fillRect(left + width + 6, y + 36, 16, 48);
        }
        ctx.textAlign = 'center';
        void size;
    };

    cells[4] = function (ctx, w, h, u) {
        var hit = current(u);
        if (!hit) return;
        var words = hit.line.words;
        var gap = hit.span / words.length;
        var hop = 0;
        words.forEach(function (_, i) {
            var start = i * gap;
            if (hit.local >= start && hit.local < start + 0.28) {
                var p = (hit.local - start) / 0.28;
                hop = Math.max(hop, Math.sin(p * Math.PI) * 22);
            }
        });
        var y = B.y + 70 - hop;
        var barH = 118;
        K.sticker(ctx, B.x, y, B.w, barH, '#FFE55C');
        var size = K.fit(ctx, hit.line.text, B.w - 56, 48, 700);
        ctx.fillStyle = '#16161c';
        ctx.fillText(hit.line.text, B.x + B.w / 2, y + barH / 2 + 2);
        void size;
    };

    return { cells: cells.concat((window.CutcipeMotion && CutcipeMotion.caption) || [], (window.CutcipeMotion2 && CutcipeMotion2.caption) || [], (window.CutcipeLp2 && CutcipeLp2.caption) || [], (window.CutcipeShot && CutcipeShot.caption) || [], (window.CutcipeReel && CutcipeReel.caption) || []) };
});
