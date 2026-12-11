// Title and name bars. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('titlebar', function () {
    var K = CutcipeKit;
    var B = K.BAND;
    var cells = [];

    cells[0] = function (ctx, w, h, u) {
        var s = K.script();
        if (!s) return;
        var t = u % 5;
        if (t > 1.55) return;
        var enter = K.clamp(K.spring(t - 0.05, 15, 6), 0, 1);
        var exit = t > 1.25 ? K.smooth((t - 1.25) / 0.3) : 0;
        var alpha = enter * (1 - exit);
        if (alpha <= 0.02) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        var y = B.y + 36 + (1 - enter) * 30;
        var barH = 168;
        K.sticker(ctx, B.x, y, B.w, barH, '#FFE55C');
        var size = K.fit(ctx, s.hook, B.w - 56, 64, 700);
        ctx.fillStyle = '#16161c';
        ctx.fillText(s.hook, B.x + B.w / 2, y + barH / 2 + 2);
        ctx.restore();
        void size;
    };

    cells[1] = function (ctx, w, h, u) {
        var s = K.script();
        if (!s) return;
        var t = u % 5;
        var enter = K.easeInOut(K.clamp((t - 0.35) / 0.35, 0, 1));
        var exit = K.easeInOut(K.clamp((t - 4.35) / 0.4, 0, 1));
        var reveal = enter * (1 - exit);
        if (reveal <= 0.02) return;
        var y = B.y + 48;
        var barH = 150;
        var fullW = B.w;
        var wNow = Math.max(40, fullW * reveal);
        ctx.save();
        ctx.beginPath();
        ctx.rect(B.x, y - 10, wNow, barH + 28);
        ctx.clip();
        K.rr(ctx, B.x, y, fullW, barH, 24);
        ctx.fillStyle = '#fffdf6';
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#111';
        ctx.stroke();
        ctx.fillStyle = '#0047AB';
        ctx.fillRect(B.x, y, 18, barH);
        K.setFont(ctx, 54, 700);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#16161c';
        ctx.fillText(s.name, B.x + 44, y + 52);
        K.setFont(ctx, 30, 500);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#0047AB';
        ctx.fillText(s.role, B.x + 44, y + 104);
        ctx.restore();
    };

    return { cells: cells.concat((window.CutcipeMotion && CutcipeMotion.titlebar) || [], (window.CutcipeMotion2 && CutcipeMotion2.titlebar) || [], (window.CutcipeLp && CutcipeLp.titlebar) || [], (window.CutcipeLp2 && CutcipeLp2.titlebar) || [], (window.CutcipeLp3 && CutcipeLp3.titlebar) || [], (window.CutcipeUi && CutcipeUi.titlebar) || [], (window.CutcipeShot && CutcipeShot.titlebar) || [], (window.CutcipeReel && CutcipeReel.titlebar) || []) };
});
