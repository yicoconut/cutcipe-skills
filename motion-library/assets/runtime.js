// Cutcipe runtime. Stage model follows the motion-prompt pack registry
// (MIT License © 2026 Shohei Ohtaki): one pure function of time per item.
(function () {
    'use strict';

    var packs = {};
    var loaded = {};

    window.Cutcipe = {
        pack: function (id, factory) {
            try {
                var pack = factory();
                pack.id = id;
                pack.width = 1080;
                pack.height = 1920;
                pack.cycle = 5;
                packs[id] = pack;
                loaded[id] = true;
                if (window.CutcipeReady) window.CutcipeReady(id);
            } catch (err) {
                console.error('Pack failed', id, err);
            }
        },
        get: function (id) { return packs[id]; },
        isLoaded: function (id) { return !!loaded[id]; }
    };

    function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function easeOut(x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
    function easeInOut(x) {
        x = clamp(x, 0, 1);
        return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }
    function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
    function spring(t, w, d) {
        w = w || 14;
        d = d || 7;
        if (t <= 0) return 0;
        return 1 - Math.exp(-d * t) * Math.cos(w * t);
    }
    function rampTime(u) {
        var t = clamp(u / 5, 0, 1);
        var s = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        return s * 5;
    }
    function rampSpeed(u) {
        var t = clamp(u / 5, 0, 1);
        return t < 0.5 ? 4 * t : 4 * (1 - t);
    }

    function script() {
        var data = window.CUTCIPE_SCRIPT;
        if (!data) return null;
        return data[window.CUTCIPE_LANG === 'en' ? 'en' : 'zh'] || data.zh;
    }
    function lineAt(u) {
        var s = script();
        if (!s) return null;
        var t = ((u % 5) + 5) % 5;
        for (var i = 0; i < s.lines.length; i++) {
            var line = s.lines[i];
            if (t >= line.t && t < line.end) return { line: line, index: i, local: t - line.t, span: line.end - line.t };
        }
        return null;
    }
    function setFont(ctx, size, weight) {
        var family = window.CUTCIPE_LANG === 'en'
            ? "'Bricolage Grotesque', sans-serif"
            : "'Smiley Sans', 'Bricolage Grotesque', sans-serif";
        ctx.font = (weight || 700) + ' ' + size + 'px ' + family;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
    }
    function fit(ctx, text, max, size, weight) {
        var s = size;
        setFont(ctx, s, weight);
        while (s > 26 && ctx.measureText(text).width > max) {
            s -= 2;
            setFont(ctx, s, weight);
        }
        return s;
    }
    function rr(ctx, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }
    function sticker(ctx, x, y, w, h, fill) {
        ctx.save();
        rr(ctx, x + 8, y + 8, w, h, 28);
        ctx.fillStyle = '#111';
        ctx.fill();
        rr(ctx, x, y, w, h, 28);
        ctx.fillStyle = fill || '#FFE55C';
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#111';
        ctx.stroke();
        ctx.restore();
    }
    function drawVideo(ctx, video, w, h, opts) {
        opts = opts || {};
        if (!video || video.readyState < 2 || !video.videoWidth) {
            ctx.fillStyle = '#16161c';
            ctx.fillRect(0, 0, w, h);
            return;
        }
        var zoom = opts.zoom || 1;
        var fx = opts.fx == null ? 540 : opts.fx;
        var fy = opts.fy == null ? 640 : opts.fy;
        ctx.save();
        if (opts.alpha != null) ctx.globalAlpha *= opts.alpha;
        ctx.translate((opts.x || 0), (opts.y || 0));
        ctx.translate(fx, fy);
        ctx.scale(zoom, zoom);
        ctx.translate(-fx, -fy);
        ctx.drawImage(video, 0, 0, w, h);
        ctx.restore();
    }

    window.CutcipeKit = {
        W: 1080,
        H: 1920,
        CYCLE: 5,
        SAFE: { x: 72, y: 288, r: 900, b: 1480 },
        BAND: { x: 96, y: 1216, w: 768, h: 236 },
        FACE: { x: 540, y: 640 },
        clamp: clamp,
        lerp: lerp,
        easeOut: easeOut,
        easeInOut: easeInOut,
        smooth: smooth,
        spring: spring,
        rampTime: rampTime,
        rampSpeed: rampSpeed,
        script: script,
        lineAt: lineAt,
        setFont: setFont,
        fit: fit,
        rr: rr,
        sticker: sticker,
        drawVideo: drawVideo
    };

    window.CutcipeUtils = {
        clamp: clamp,
        lerp: lerp,
        easeOut: easeOut,
        easeInOut: easeInOut,
        smooth: smooth,
        spring: spring
    };
})();
