// Key-point list. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('points', function () {
    var K = CutcipeKit;
    var B = K.BAND;
    var cells = [];

    cells[0] = function (ctx, w, h, u) {
        var s = K.script();
        if (!s) return;
        var t = u % 5;
        var fade = 1 - K.smooth(K.clamp((t - 4.65) / 0.28, 0, 1));
        if (fade <= 0.02) return;
        var starts = [0.35, 1.5, 2.75];
        ctx.save();
        ctx.globalAlpha = fade;
        s.points.forEach(function (point, i) {
            var show = K.clamp(K.spring(t - starts[i], 15, 6), 0, 1);
            if (show <= 0.02) return;
            var y = B.y + i * 78;
            ctx.save();
            ctx.globalAlpha *= show;
            ctx.translate((1 - show) * 40, 0);
            K.rr(ctx, B.x, y, B.w, 70, 22);
            ctx.fillStyle = '#fffdf6';
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#111';
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(B.x + 40, y + 35, 16, 0, Math.PI * 2);
            ctx.fillStyle = '#0047AB';
            ctx.fill();
            K.setFont(ctx, 22, 700);
            ctx.fillStyle = '#fff';
            ctx.fillText(String(i + 1), B.x + 40, y + 36);
            var size = K.fit(ctx, point, B.w - 120, 32, 700);
            ctx.textAlign = 'left';
            ctx.fillStyle = '#16161c';
            ctx.fillText(point, B.x + 72, y + 36);
            ctx.restore();
            void size;
        });
        ctx.restore();
    };

    return { cells: cells.concat((window.CutcipeMotion && CutcipeMotion.points) || [], (window.CutcipeMotion2 && CutcipeMotion2.points) || [], (window.CutcipeLp && CutcipeLp.points) || [], (window.CutcipeLp2 && CutcipeLp2.points) || [], (window.CutcipeLp3 && CutcipeLp3.points) || [], (window.CutcipeUi && CutcipeUi.points) || [], (window.CutcipeShot && CutcipeShot.points) || [], (window.CutcipeReel && CutcipeReel.points) || []) };
});
