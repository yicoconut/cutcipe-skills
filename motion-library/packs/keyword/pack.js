// Keyword emphasis. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('keyword', function () {
    var K = CutcipeKit;
    var B = K.BAND;

    function hitOf(u) { return K.lineAt(u); }

    function isKeywordLine(hit) {
        return hit && hit.index === 2;
    }

    var cells = [];

    cells[0] = function (ctx, w, h, u) {
        var s = K.script();
        var hit = hitOf(u);
        if (!s || !hit) return;
        var y = B.y + 28;
        var barH = 180;
        K.sticker(ctx, B.x, y, B.w, barH, isKeywordLine(hit) ? '#FFE55C' : '#fffdf6');
        if (!isKeywordLine(hit)) {
            var size = K.fit(ctx, hit.line.text, B.w - 48, 48, 700);
            ctx.fillStyle = '#16161c';
            ctx.fillText(hit.line.text, B.x + B.w / 2, y + barH / 2);
            void size;
            return;
        }
        var local = hit.local - hit.span * 0.45;
        var burst = K.clamp(K.spring(local, 18, 6), 0, 1);
        var scale = 1 + burst * 0.45;
        if (burst > 0.05) {
            ctx.save();
            ctx.translate(B.x + B.w / 2, y + barH / 2);
            ctx.strokeStyle = '#0047AB';
            ctx.lineWidth = 8;
            ctx.globalAlpha = 1 - K.clamp(local / 0.45, 0, 1);
            for (var i = 0; i < 8; i++) {
                var a = (i / 8) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * 70, Math.sin(a) * 36);
                ctx.lineTo(Math.cos(a) * (110 + burst * 30), Math.sin(a) * (52 + burst * 16));
                ctx.stroke();
            }
            ctx.restore();
        }
        ctx.save();
        ctx.translate(B.x + B.w / 2, y + barH / 2 + 4);
        ctx.scale(scale, scale);
        var wordSize = K.fit(ctx, s.keyword, B.w - 80, 84, 700);
        ctx.fillStyle = '#16161c';
        ctx.fillText(s.keyword, 0, 0);
        ctx.restore();
        void wordSize;
    };

    cells[1] = function (ctx, w, h, u) {
        var hit = hitOf(u);
        if (!hit) return;
        var y = B.y + 48;
        var barH = 132;
        K.rr(ctx, B.x, y, B.w, barH, 28);
        ctx.fillStyle = 'rgba(16,16,22,0.9)';
        ctx.fill();
        var size = K.fit(ctx, hit.line.text, B.w - 64, 48, 700);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(hit.line.text, B.x + B.w / 2, y + 52);
        var width = ctx.measureText(hit.line.text).width;
        var sweep = K.easeOut(K.clamp((hit.local - 0.12) / 0.35, 0, 1));
        ctx.strokeStyle = '#FFE55C';
        ctx.lineWidth = isKeywordLine(hit) ? 16 : 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(B.x + B.w / 2 - width / 2, y + 92);
        ctx.lineTo(B.x + B.w / 2 - width / 2 + width * sweep, y + 92);
        ctx.stroke();
        void size;
    };

    cells[2] = function (ctx, w, h, u) {
        var hit = hitOf(u);
        if (!hit) return;
        var open = K.easeOut(K.clamp(hit.local / 0.4, 0, 1));
        var tracking = K.lerp(isKeywordLine(hit) ? -28 : -16, 0, open);
        var text = isKeywordLine(hit) ? K.script().keyword : hit.line.text;
        var y = B.y + 52;
        var barH = 128;
        K.sticker(ctx, B.x, y, B.w, barH, '#FFE55C');
        K.setFont(ctx, isKeywordLine(hit) ? 72 : 46, 700);
        var chars = text.split('');
        var widths = chars.map(function (ch) { return ctx.measureText(ch).width; });
        var total = widths.reduce(function (sum, w) { return sum + w; }, 0) + tracking * (chars.length - 1);
        var x = B.x + (B.w - total) / 2;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#16161c';
        chars.forEach(function (ch, i) {
            ctx.fillText(ch, x, y + barH / 2 + 2);
            x += widths[i] + tracking;
        });
        ctx.textAlign = 'center';
    };

    return { cells: cells.concat((window.CutcipeMotion && CutcipeMotion.keyword) || [], (window.CutcipeMotion2 && CutcipeMotion2.keyword) || [], (window.CutcipeLp && CutcipeLp.keyword) || [], (window.CutcipeLp2 && CutcipeLp2.keyword) || [], (window.CutcipeLp3 && CutcipeLp3.keyword) || [], (window.CutcipeUi && CutcipeUi.keyword) || [], (window.CutcipeShot && CutcipeShot.keyword) || [], (window.CutcipeReel && CutcipeReel.keyword) || []) };
});
