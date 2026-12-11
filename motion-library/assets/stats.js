// Cutcipe counts. Static stand-in for a later Cloudflare Worker + D1.
// The page only talks to this module. Replace fetchStats and sendDelta
// when the counter exists; do not scatter fetch calls through the UI.
// Shown numbers are the file counts plus this browser's own actions.
// The static file is never rewritten from the browser, and no count is invented.
(function () {
    'use strict';

    var base = {};
    var likes = new Set();
    var downloads = {};
    var ready = Promise.resolve();

    function loadLocal() {
        try {
            var savedLikes = JSON.parse(localStorage.getItem('cutcipe-likes') || '[]');
            if (Array.isArray(savedLikes)) likes = new Set(savedLikes.filter(function (id) { return typeof id === 'string'; }));
        } catch (e) { likes = new Set(); }
        try {
            var savedDownloads = JSON.parse(localStorage.getItem('cutcipe-downloads') || '{}');
            downloads = savedDownloads && typeof savedDownloads === 'object' ? savedDownloads : {};
        } catch (e) { downloads = {}; }
    }

    function nonNegative(value) {
        var n = Number(value);
        if (!isFinite(n) || n < 0) return 0;
        return Math.floor(n);
    }

    function row(id) {
        var item = base && base[id] ? base[id] : {};
        return {
            downloads: nonNegative(item.downloads),
            likes: nonNegative(item.likes)
        };
    }

    // GET the published counts. A Worker can serve this same path from D1.
    function fetchStats() {
        return fetch('api/v1/stats.json', { cache: 'no-cache' }).then(function (res) {
            if (!res.ok) return {};
            return res.json();
        }).then(function (data) {
            var stats = data && data.stats && typeof data.stats === 'object' ? data.stats : null;
            base = stats || {};
            return base;
        }).catch(function () {
            base = base || {};
            return base;
        });
    }

    // POST plug. Offline, this resolves without changing the file.
    // A Worker should accept { id, field: "likes"|"downloads", delta: 1|-1 }
    // and return the stored row. Until then the page only changes local state.
    function sendDelta(id, field, delta) {
        void id;
        void field;
        void delta;
        return Promise.resolve({ offline: true });
    }

    function counts(id) {
        var remote = row(id);
        var extra = nonNegative(downloads[id]);
        return {
            downloads: remote.downloads + extra,
            likes: remote.likes + (likes.has(id) ? 1 : 0),
            liked: likes.has(id)
        };
    }

    function load() {
        loadLocal();
        ready = fetchStats();
        return ready;
    }

    function toggleLike(id) {
        if (!id) return counts(id);
        var delta = 1;
        if (likes.has(id)) {
            likes.delete(id);
            delta = -1;
        } else likes.add(id);
        localStorage.setItem('cutcipe-likes', JSON.stringify(Array.from(likes)));
        sendDelta(id, 'likes', delta);
        return counts(id);
    }

    function recordDownload(id) {
        if (!id) return counts(id);
        downloads[id] = nonNegative(downloads[id]) + 1;
        localStorage.setItem('cutcipe-downloads', JSON.stringify(downloads));
        sendDelta(id, 'downloads', 1);
        return counts(id);
    }

    window.CutcipeStats = {
        load: load,
        counts: counts,
        toggleLike: toggleLike,
        recordDownload: recordDownload,
        whenReady: function () { return ready; }
    };
})();
