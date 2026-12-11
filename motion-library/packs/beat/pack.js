// Designed speech energy. The sample clip is silent.
// Architecture credit: motion-prompt (MIT © 2026 Shohei Ohtaki).
Cutcipe.pack('beat', function () {
    var K = CutcipeKit;
    var B = K.BAND;
    var cells = [];

    function energy(u) {
        var hit = K.lineAt(u);
        if (!hit) return 0.08;
        var p = hit.local / hit.span;
        return 0.28 + Math.sin(p * Math.PI) * (0.55 + 0.2 * Math.sin(u * 14 + hit.index));
    }

    cells[0] = function (ctx, w, h, u) {
        var t = u % 5;
        var base = energy(t);
        var y = B.y + 36;
        var barH = 168;
        K.rr(ctx, B.x, y, B.w, barH, 28);
        ctx.fillStyle = 'rgba(16,16,22,0.88)';
        ctx.fill();
        var n = 12;
        var gap = 14;
        var bw = (B.w - 64 - gap * (n - 1)) / n;
        for (var i = 0; i < n; i++) {
            var wobble = 0.55 + 0.45 * Math.abs(Math.sin(t * 9 + i * 0.7));
            var hgt = 18 + base * wobble * 110;
            var x = B.x + 32 + i * (bw + gap);
            ctx.fillStyle = i % 3 === 2 ? '#0047AB' : '#FFE55C';
            K.rr(ctx, x, y + barH - 24 - hgt, bw, hgt, 8);
            ctx.fill();
        }
    };

    return { cells: cells.concat((window.CutcipeMotion2 && CutcipeMotion2.beat) || [], (window.CutcipeCamera && CutcipeCamera.beat) || [], (window.CutcipeCamera2 && CutcipeCamera2.beat) || [], (window.CutcipeLp && CutcipeLp.beat) || [], (window.CutcipeLp3 && CutcipeLp3.beat) || [], (window.CutcipeUi && CutcipeUi.beat) || [], (window.CutcipeShot && CutcipeShot.beat) || [], (window.CutcipeReel && CutcipeReel.beat) || []) };
});
