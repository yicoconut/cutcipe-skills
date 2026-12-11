// Split screen. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('layout', function () {
    var K = CutcipeKit;
    var B = K.BAND;
    var cells = [];

    cells[0] = function (ctx, w, h, u, extras) {
        var video = extras && extras.video;
        K.drawVideo(ctx, video, w, h, { zoom: 1.12, fx: K.FACE.x, fy: K.FACE.y });
        ctx.fillStyle = 'rgba(12,12,16,0.45)';
        ctx.fillRect(0, 1480, w, h - 1480);
        var hit = K.lineAt(u);
        if (!hit) return;
        var fade = K.smooth(Math.min(hit.local / 0.16, (hit.span - hit.local) / 0.16));
        ctx.save();
        ctx.globalAlpha = fade;
        K.sticker(ctx, B.x, B.y + 20, B.w, 180, '#FFE55C');
        var size = K.fit(ctx, hit.line.text, B.w - 56, 48, 700);
        ctx.fillStyle = '#16161c';
        ctx.fillText(hit.line.text, B.x + B.w / 2, B.y + 112);
        ctx.restore();
        void size;
    };

    return { cells: cells.concat((window.CutcipeMotion2 && CutcipeMotion2.layout) || [], (window.CutcipeCamera2 && CutcipeCamera2.layout) || [], (window.CutcipeLp && CutcipeLp.layout) || [], (window.CutcipeLp2 && CutcipeLp2.layout) || [], (window.CutcipeLp3 && CutcipeLp3.layout) || [], (window.CutcipeUi && CutcipeUi.layout) || [], (window.CutcipeShot && CutcipeShot.layout) || [], (window.CutcipeReel && CutcipeReel.layout) || []) };
});
