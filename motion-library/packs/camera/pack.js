// Zoom and speed. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('camera', function () {
    var K = CutcipeKit;
    var B = K.BAND;
    var cells = [];

    cells[0] = function (ctx, w, h, u, extras) {
        var t = u % 5;
        var k = 0;
        if (t >= 2.65 && t < 3.9) k = K.clamp(K.spring(t - 2.65, 14, 6), 0, 1);
        else if (t >= 3.9) k = 1 - K.smooth((t - 3.9) / 0.8);
        var zoom = 1 + 0.62 * K.clamp(k, 0, 1);
        K.drawVideo(ctx, extras && extras.video, w, h, { zoom: zoom, fx: K.FACE.x, fy: K.FACE.y });
    };

    cells[1] = function (ctx, w, h, u, extras) {
        var video = extras && extras.video;
        var speed = K.rampSpeed(u % 5);
        var blur = speed * 18;
        for (var i = 3; i >= 1; i--) {
            ctx.save();
            ctx.globalAlpha = 0.16;
            K.drawVideo(ctx, video, w, h, { x: blur * i * 0.35, y: 0 });
            ctx.restore();
        }
        K.drawVideo(ctx, video, w, h, {});
        var label = speed.toFixed(1) + 'x';
        var y = B.y + 70;
        K.sticker(ctx, B.x + 230, y, 308, 110, '#FFE55C');
        K.setFont(ctx, 64, 700);
        ctx.fillStyle = '#16161c';
        ctx.fillText(label, B.x + 384, y + 56);
    };

    return { cells: cells.concat((window.CutcipeCamera && CutcipeCamera.camera) || [], (window.CutcipeCamera2 && CutcipeCamera2.camera) || [], (window.CutcipeLp3 && CutcipeLp3.camera) || [], (window.CutcipeShot && CutcipeShot.camera) || [], (window.CutcipeReel && CutcipeReel.camera) || []) };
});
