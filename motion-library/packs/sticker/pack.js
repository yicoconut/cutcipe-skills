// Stickers. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('sticker', function () {
    var K = CutcipeKit;
    var cells = [];

    cells[0] = function (ctx, w, h, u) {
        var s = K.script();
        if (!s) return;
        var t = u % 5;
        var enter = K.clamp(K.spring(t - 0.3, 14, 6), 0, 1);
        var exit = K.smooth(K.clamp((t - 4.55) / 0.3, 0, 1));
        var alpha = enter * (1 - exit);
        if (alpha <= 0.02) return;
        var bob = Math.sin(t * 7) * 10;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(0, bob);
        ctx.strokeStyle = '#111';
        ctx.fillStyle = '#FFE55C';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(210, 1460);
        ctx.quadraticCurveTo(300, 1360, 430, 1248);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(430, 1248);
        ctx.lineTo(360, 1268);
        ctx.lineTo(418, 1336);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        K.sticker(ctx, 470, 1324, 360, 110, '#FFE55C');
        var size = K.fit(ctx, s.look, 300, 42, 700);
        ctx.fillStyle = '#16161c';
        ctx.fillText(s.look, 650, 1380);
        ctx.restore();
        void size;
    };

    return { cells: cells.concat((window.CutcipeMotion && CutcipeMotion.sticker) || [], (window.CutcipeMotion2 && CutcipeMotion2.sticker) || [], (window.CutcipeLp && CutcipeLp.sticker) || [], (window.CutcipeLp2 && CutcipeLp2.sticker) || [], (window.CutcipeUi && CutcipeUi.sticker) || [], (window.CutcipeShot && CutcipeShot.sticker) || [], (window.CutcipeReel && CutcipeReel.sticker) || []) };
});
