// Transitions on the presenter frame. Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('transition', function () {
    var K = CutcipeKit;
    var cells = [];

    function shotIndex(t) {
        var cuts = [1.35, 2.55, 3.85];
        var n = 0;
        cuts.forEach(function (c) { if (t >= c) n += 1; });
        return n;
    }

    cells[0] = function (ctx, w, h, u, extras) {
        var video = extras && extras.video;
        var t = u % 5;
        var shot = shotIndex(t);
        var zoom = shot % 2 ? 1.14 : 1;
        K.drawVideo(ctx, video, w, h, { zoom: zoom, fx: K.FACE.x, fy: K.FACE.y });
        var flash = [1.35, 2.55, 3.85].some(function (c) { return t >= c && t < c + 0.06; });
        if (flash) {
            ctx.save();
            ctx.globalAlpha = 0.88;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.restore();
        }
    };

    cells[1] = function (ctx, w, h, u, extras) {
        var t = u % 5;
        var shot = shotIndex(t);
        var zoom = 1.04 + (shot % 2) * 0.06;
        var ox = shot % 2 ? 36 : -22;
        var oy = shot % 2 ? -28 : 18;
        K.drawVideo(ctx, extras && extras.video, w, h, { zoom: zoom, x: ox, y: oy, fx: K.FACE.x, fy: K.FACE.y });
    };

    cells[2] = function (ctx, w, h, u, extras) {
        var video = extras && extras.video;
        var t = u % 5;
        var p = K.clamp((t - 2.4) / 0.28, 0, 1);
        var shift = Math.sin(p * Math.PI) * 220;
        var ghosts = p > 0 && p < 1 ? 5 : 1;
        for (var i = ghosts - 1; i >= 0; i--) {
            ctx.save();
            ctx.globalAlpha = i === 0 ? 1 : 0.16;
            var x = shift * (ghosts - i) / ghosts;
            K.drawVideo(ctx, video, w, h, { x: x, fx: K.FACE.x, fy: K.FACE.y });
            ctx.restore();
        }
    };

    cells[3] = function (ctx, w, h, u, extras) {
        var video = extras && extras.video;
        var t = u % 5;
        var tight = 0;
        if (t < 2.2) tight = 0;
        else if (t < 2.9) tight = K.smooth((t - 2.2) / 0.7);
        else if (t < 4.2) tight = 1;
        else tight = 1 - K.smooth((t - 4.2) / 0.6);
        K.drawVideo(ctx, video, w, h, { zoom: 1, alpha: 1 - tight * 0.85, fx: K.FACE.x, fy: K.FACE.y });
        K.drawVideo(ctx, video, w, h, { zoom: 1.22, alpha: tight, fx: K.FACE.x, fy: K.FACE.y });
    };

    cells[4] = function (ctx, w, h, u, extras) {
        var t = u % 5;
        var k = 0;
        if (t < 2.15) k = 0;
        else if (t < 2.55) k = K.smooth((t - 2.15) / 0.4);
        else if (t < 2.7) k = 1;
        else if (t < 3.15) k = 1 - K.smooth((t - 2.7) / 0.45);
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, w, h);
        K.drawVideo(ctx, extras && extras.video, w, h, { alpha: 1 - k });
    };

    cells[5] = function (ctx, w, h, u, extras) {
        var video = extras && extras.video;
        var t = u % 5;
        var reveal = 0;
        if (t < 2.25) reveal = 0;
        else if (t < 2.8) reveal = K.easeInOut((t - 2.25) / 0.55);
        else if (t < 4.3) reveal = 1;
        else reveal = 1 - K.easeInOut((t - 4.3) / 0.5);
        K.drawVideo(ctx, video, w, h, { zoom: 1 });
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w * reveal, h);
        ctx.clip();
        K.drawVideo(ctx, video, w, h, { zoom: 1.18, fx: K.FACE.x, fy: K.FACE.y });
        ctx.restore();
        if (reveal > 0.02 && reveal < 0.98) {
            ctx.fillStyle = '#FFE55C';
            ctx.fillRect(w * reveal - 6, 0, 12, h);
        }
    };

    cells[6] = function (ctx, w, h, u, extras) {
        var video = extras && extras.video;
        var t = u % 5;
        var on = t >= 2.55 && t < 2.85;
        if (!on || !video || video.readyState < 2) {
            K.drawVideo(ctx, video, w, h, {});
            return;
        }
        var slices = 8;
        for (var i = 0; i < slices; i++) {
            var sy = Math.floor(video.videoHeight / slices * i);
            var sh = Math.ceil(video.videoHeight / slices) + 1;
            var dx = Math.round(Math.sin(t * 48 + i * 1.4) * 26);
            ctx.drawImage(video, 0, sy, video.videoWidth, sh, dx, h / slices * i, w, h / slices + 2);
        }
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.45;
        ctx.drawImage(video, 16, 0, w, h);
        ctx.restore();
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.35;
        ctx.drawImage(video, -16, 0, w, h);
        ctx.restore();
    };

    return { cells: cells.concat((window.CutcipeMotion && CutcipeMotion.transition) || [], (window.CutcipeMotion2 && CutcipeMotion2.transition) || [], (window.CutcipeCamera && CutcipeCamera.transition) || [], (window.CutcipeCamera2 && CutcipeCamera2.transition) || [], (window.CutcipeLp && CutcipeLp.transition) || [], (window.CutcipeLp2 && CutcipeLp2.transition) || [], (window.CutcipeLp3 && CutcipeLp3.transition) || [], (window.CutcipeShot && CutcipeShot.transition) || [], (window.CutcipeReel && CutcipeReel.transition) || []) };
});
