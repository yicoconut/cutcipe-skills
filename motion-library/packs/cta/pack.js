// Follow CTA. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('cta', function () {
    var K = CutcipeKit;
    var B = K.BAND;
    var cells = [];

    cells[0] = function (ctx, w, h, u) {
        var s = K.script();
        if (!s) return;
        var t = u % 5;
        if (t < 3.95) return;
        var enter = K.clamp(K.spring(t - 3.95, 15, 6), 0, 1);
        var exit = K.smooth(K.clamp((t - 4.85) / 0.15, 0, 1));
        var alpha = enter * (1 - exit);
        if (alpha <= 0.02) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        var y = B.y + 40 + (1 - Math.min(enter, 1)) * 24;
        var barH = 160;
        K.sticker(ctx, B.x, y, B.w, barH, '#FFE55C');
        ctx.beginPath();
        ctx.arc(B.x + 78, y + barH / 2, 28, 0, Math.PI * 2);
        ctx.fillStyle = '#0047AB';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(B.x + 70, y + barH / 2 - 12);
        ctx.lineTo(B.x + 70, y + barH / 2 + 12);
        ctx.lineTo(B.x + 92, y + barH / 2);
        ctx.closePath();
        ctx.fillStyle = '#fff';
        ctx.fill();
        var size = K.fit(ctx, s.cta, B.w - 180, 42, 700);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#16161c';
        ctx.fillText(s.cta, B.x + 124, y + barH / 2 + 2);
        ctx.restore();
        void size;
    };

    return { cells: cells.concat((window.CutcipeMotion && CutcipeMotion.cta) || [], (window.CutcipeMotion2 && CutcipeMotion2.cta) || [], (window.CutcipeLp && CutcipeLp.cta) || [], (window.CutcipeLp2 && CutcipeLp2.cta) || [], (window.CutcipeLp3 && CutcipeLp3.cta) || [], (window.CutcipeUi && CutcipeUi.cta) || [], (window.CutcipeShot && CutcipeShot.cta) || [], (window.CutcipeReel && CutcipeReel.cta) || []) };
});
