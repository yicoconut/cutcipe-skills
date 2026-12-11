// Cutcipe gallery for vertical talking-head effects.
// Playback loop follows motion-prompt (MIT License © 2026 Shohei Ohtaki).
(function () {
    'use strict';

    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var reducedMotion = motionQuery.matches;
    var STAGE_W = 1080;
    var STAGE_H = 1920;

    var state = {
        playing: !reducedMotion,
        lang: 'zh',
        theme: 'light',
        pack: 'all',
        scene: 'all',
        search: '',
        safeZone: false,
        exporting: false,
        selected: new Set(),
        items: [],
        filtered: [],
        currentDetail: null
    };

    var clock = 0;
    var lastNow = performance.now();
    var tiles = [];
    var tileObserver = null;
    var toastTimer = 0;
    var suppressHash = false;

    var i18n = {
        zh: {
            'lang.zh': '中文',
            'lang.en': 'EN',
            'page.title': 'Cutcipe 剪辑配方',
            'page.description': '把剪辑手法叠在竖屏口播上预览。',
            'hero.subtitle': '竖屏口播效果预览',
            'hero.title': '剪辑配方',
            'hero.desc': '每条手法都叠在同一个人的 9:16 口播上。贴图层画在画面上方，原片类则改景别、速度和切换。',
            'hero.items': '项目',
            'hero.packs': '分包',
            'hero.license': 'MIT 许可证',
            'install.title': '怎么用',
            'install.desc': '点开一条看竖屏成片，打开安全区检查有没有挡脸，再把提示词交给剪辑代理。',
            'pack.all': '全部',
            'scene.label': '剪辑场景',
            'scene.all': '全部',
            'scene.talk': '口播',
            'scene.podcast': '播客',
            'scene.vertical': '竖屏',
            'search.placeholder': '搜索名称、编号',
            'gallery.items': '个项目',
            'empty': '没有匹配的项目',
            'safe.zone': '安全区',
            'tray.selected': '已选择',
            'tray.items': '项',
            'tray.clear': '清空',
            'tray.copy': '复制提示词',
            'detail.meaning': '含义',
            'detail.how': '如何跟 AI 说',
            'detail.spec': '动作规格',
            'detail.copy': '复制提示词',
            'detail.select': '选择',
            'detail.selected': '已选择',
            'kind.overlay': '贴图',
            'kind.footage': '原片',
            'export.overlay': '导出透明层',
            'export.preview': '导出成片',
            'export.working': '正在导出',
            'export.done': '已导出',
            'export.fail': '导出失败',
            'export.unsupported': '这个浏览器不能导出',
            'like.on': '喜欢',
            'like.off': '取消喜欢',
            'download': '下载',
            'copied': '已复制',
            'copyFail': '复制失败',
            'footer.license': 'MIT 许可证',
            'footer.inspired': '基于 Shohei Ohtaki 的 motion-prompt，MIT；Vincentwei1021 的 video-shotcraft，Apache-2.0；以及 Lumtek 的 LumReels，MIT',
            'prompt.orig': '原条目：',
            'prompt.num': '原序号：',
            'aria.theme': '切换主题',
            'aria.pause': '暂停全部',
            'aria.play': '播放全部',
            'aria.prev': '上一个',
            'aria.next': '下一个',
            'aria.close': '关闭',
            'prompt.intro': '请把下面的手法做进这条竖屏口播。只替换文案和素材，保留时长、安全区和缓动。',
            'prompt.kind': '类型：',
            'prompt.format': '画面：竖屏 9:16，1080×1920，30fps，循环 5 秒。',
            'prompt.safe': '安全区：图形保持在 x 72–900、y 288–1480。底部 440px 和右侧 180px 留给平台界面。不要挡住脸，字放在下巴以下。',
            'prompt.timing': '时机：',
            'prompt.specs': '规格：',
            'prompt.source': '参考：'
        },
        en: {
            'lang.zh': 'ZH',
            'lang.en': 'EN',
            'page.title': 'Cutcipe',
            'page.description': 'Preview editing moves on a vertical talking-head clip.',
            'hero.subtitle': 'Vertical talking-head preview',
            'hero.title': 'Cutcipe',
            'hero.desc': 'Every move is composited on the same 9:16 presenter. Overlays draw above the picture. Footage moves change the framing, speed, or cut.',
            'hero.items': 'Items',
            'hero.packs': 'Packs',
            'hero.license': 'MIT License',
            'install.title': 'How to use',
            'install.desc': 'Open a move, turn on the safe zone to check the face, then copy the prompt for your editing agent.',
            'pack.all': 'All',
            'scene.label': 'Scene',
            'scene.all': 'All',
            'scene.talk': 'Talking head',
            'scene.podcast': 'Podcast',
            'scene.vertical': 'Vertical',
            'search.placeholder': 'Search name or number',
            'gallery.items': 'items',
            'empty': 'No matches',
            'safe.zone': 'Safe zone',
            'tray.selected': 'Selected',
            'tray.items': 'items',
            'tray.clear': 'Clear',
            'tray.copy': 'Copy prompt',
            'detail.meaning': 'Meaning',
            'detail.how': 'How to tell your AI',
            'detail.spec': 'Motion spec',
            'detail.copy': 'Copy prompt',
            'detail.select': 'Select',
            'detail.selected': 'Selected',
            'kind.overlay': 'Overlay',
            'kind.footage': 'Footage',
            'export.overlay': 'Export overlay',
            'export.preview': 'Export preview',
            'export.working': 'Exporting',
            'export.done': 'Exported',
            'export.fail': 'Export failed',
            'export.unsupported': 'Export is not available in this browser',
            'like.on': 'Like',
            'like.off': 'Unlike',
            'download': 'Download',
            'copied': 'Copied',
            'copyFail': 'Copy failed',
            'footer.license': 'MIT License',
            'footer.inspired': 'Based on motion-prompt by Shohei Ohtaki, MIT; video-shotcraft by Vincentwei1021, Apache-2.0; and LumReels by Lumtek, MIT',
            'prompt.orig': 'Original: ',
            'prompt.num': 'No.: ',
            'aria.theme': 'Toggle theme',
            'aria.pause': 'Pause all',
            'aria.play': 'Play all',
            'aria.prev': 'Previous',
            'aria.next': 'Next',
            'aria.close': 'Close',
            'prompt.intro': 'Apply the moves below to this vertical talking-head video. Keep the timing, safe zone, and easing. Change only the words and footage.',
            'prompt.kind': 'Kind: ',
            'prompt.format': 'Format: vertical 9:16, 1080x1920, 30fps, 5s loop.',
            'prompt.safe': 'Safe zone: keep graphics inside x 72-900 and y 288-1480. Leave the bottom 440px and the right 180px clear for platform UI. Do not cover the face. Keep type below the chin.',
            'prompt.timing': 'Timing: ',
            'prompt.specs': 'Specs:',
            'prompt.source': 'Reference: '
        }
    };

    function init() {
        loadState();
        setupEventListeners();
        loadScript();
        loadCatalog();
        if (window.CutcipeStats) {
            window.CutcipeStats.load().then(function () { refreshAllBadges(); });
        }
        var video = stageVideo();
        if (video) {
            video.addEventListener('loadeddata', function () {
                syncVideo(true);
                tiles.forEach(function (tile) { tile.dirty = true; });
            });
            var play = video.play();
            if (play && play.catch) play.catch(function () {});
        }
        if (document.fonts && document.fonts.load) {
            Promise.all([
                document.fonts.load("700 64px 'Noto Sans SC'"),
                document.fonts.load("700 64px 'Noto Serif SC'"),
                document.fonts.load("400 64px 'Ma Shan Zheng'"),
                document.fonts.load("400 64px 'ZCOOL QingKe HuangYou'"),
                document.fonts.load("400 64px 'ZCOOL KuaiLe'"),
                document.fonts.load("400 64px 'ZCOOL XiaoWei'")
            ]).then(function () {
                tiles.forEach(function (tile) { tile.dirty = true; });
            }).catch(function () {});
        }
        requestAnimationFrame(frame);
    }

    function loadScript() {
        fetch('assets/samples/script.json').then(function (res) { return res.json(); }).then(function (data) {
            window.CUTCIPE_SCRIPT = data;
            tiles.forEach(function (tile) { tile.dirty = true; });
        }).catch(function (err) { console.error(err); });
    }

    function loadState() {
        var params = new URLSearchParams(location.search);
        var fromQuery = params.get('lang');
        var stored = localStorage.getItem('cutcipe-lang');
        if (fromQuery === 'zh' || fromQuery === 'en') state.lang = fromQuery;
        else if (stored === 'zh' || stored === 'en') state.lang = stored;
        else state.lang = 'zh';
        var storedTheme = localStorage.getItem('cutcipe-theme');
        if (storedTheme === 'light' || storedTheme === 'dark') state.theme = storedTheme;
        else state.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        state.playing = !reducedMotion;
        state.safeZone = localStorage.getItem('cutcipe-safe') === '1';
        try {
            var saved = JSON.parse(localStorage.getItem('cutcipe-selected') || '[]');
            if (Array.isArray(saved)) state.selected = new Set(saved);
        } catch (e) {}
        applyLang();
        applyTheme();
        updatePlayButton();
        updateSafeButton();
    }

    function setupEventListeners() {
        document.querySelectorAll('.lang-switch button').forEach(function (btn) {
            btn.addEventListener('click', function () { switchLang(btn.dataset.lang); });
        });
        document.querySelector('.theme-toggle').addEventListener('click', toggleTheme);
        document.getElementById('search').addEventListener('input', function (e) {
            state.search = e.target.value;
            filterItems();
        });
        document.getElementById('pause-btn').addEventListener('click', togglePause);
        document.getElementById('safe-btn').addEventListener('click', toggleSafe);
        document.getElementById('copy-prompt').addEventListener('click', function () {
            copySelection(document.getElementById('copy-prompt'), 'tray.copy');
        });
        document.querySelector('.tray-clear').addEventListener('click', clearSelection);
        document.getElementById('close-btn').addEventListener('click', closeDetail);
        document.getElementById('prev-btn').addEventListener('click', function () { stepDetail(-1); });
        document.getElementById('next-btn').addEventListener('click', function () { stepDetail(1); });
        document.getElementById('copy-detail-prompt').addEventListener('click', copyDetailPrompt);
        document.getElementById('select-detail').addEventListener('click', toggleDetailSelect);
        document.getElementById('export-overlay').addEventListener('click', function () { exportClip('overlay'); });
        document.getElementById('export-preview').addEventListener('click', function () { exportClip('composite'); });
        document.querySelector('#detail .stat-like').addEventListener('click', function (e) {
            e.stopPropagation();
            if (!state.currentDetail) return;
            window.CutcipeStats.toggleLike(state.currentDetail);
            refreshBadges(state.currentDetail);
        });
        document.querySelector('#detail .stat-download').addEventListener('click', function (e) {
            e.stopPropagation();
            if (!state.currentDetail) return;
            exportClip('composite', state.currentDetail);
        });

        var dialog = document.getElementById('detail');
        dialog.addEventListener('click', function (e) { if (e.target === dialog) closeDetail(); });
        dialog.addEventListener('close', function () {
            state.currentDetail = null;
            if (!suppressHash && location.hash) location.hash = '';
            syncVideo(true);
        });
        window.addEventListener('hashchange', handleHash);
        document.addEventListener('keydown', onKey);
        if (motionQuery.addEventListener) {
            motionQuery.addEventListener('change', function (e) {
                reducedMotion = e.matches;
                if (reducedMotion) state.playing = false;
                tiles.forEach(function (tile) { tile.dirty = true; });
                updatePlayButton();
                syncVideo(true);
            });
        }
    }

    function onKey(e) {
        var tag = document.activeElement && document.activeElement.tagName;
        if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
            e.preventDefault();
            document.getElementById('search').focus();
            return;
        }
        if (!detailOpen()) return;
        if (e.key === 'ArrowLeft') stepDetail(-1);
        if (e.key === 'ArrowRight') stepDetail(1);
    }

    function loadCatalog() {
        state.items = window.CUTCIPE_CATALOG || [];
        state.filtered = state.items.slice();
        var seen = {};
        state.items.forEach(function (item) {
            if (!seen[item.pack]) {
                seen[item.pack] = true;
                var script = document.createElement('script');
                script.src = 'packs/' + item.pack + '/pack.js';
                script.async = true;
                document.body.appendChild(script);
            }
        });
        document.getElementById('item-count').textContent = state.items.length;
        renderPackFilters();
        renderSceneFilters();
        renderGrid();
        updateTray();
        handleHash();
    }

    window.CutcipeReady = function () {
        tiles.forEach(function (tile) { tile.dirty = true; });
    };

    function itemScene(item) {
        return item.scene || '口播';
    }

    function sceneMatch(item) {
        if (state.scene === 'talk') return itemScene(item) === '口播';
        if (state.scene === 'podcast') return itemScene(item) === '播客';
        if (state.scene === 'vertical') return itemScene(item) === '竖屏';
        return true;
    }

    function renderSceneFilters() {
        var container = document.getElementById('scene-filters');
        if (!container) return;
        var keys = [
            ['all', t('scene.all')],
            ['talk', t('scene.talk')],
            ['podcast', t('scene.podcast')],
            ['vertical', t('scene.vertical')]
        ];
        container.innerHTML = keys.map(function (pair) {
            var count = state.items.filter(function (item) {
                if (pair[0] === 'talk') return itemScene(item) === '口播';
                if (pair[0] === 'podcast') return itemScene(item) === '播客';
                if (pair[0] === 'vertical') return itemScene(item) === '竖屏';
                return true;
            }).length;
            var active = state.scene === pair[0];
            return '<button type="button" class="pack-btn' + (active ? ' active' : '') + '" data-scene="' + pair[0] + '" aria-pressed="' + active + '"><span>' +
                pair[1] + '</span><span class="count">' + count + '</span></button>';
        }).join('');
        container.querySelectorAll('[data-scene]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                state.scene = btn.dataset.scene;
                filterItems();
                renderPackFilters();
                renderSceneFilters();
            });
        });
    }

    function renderPackFilters() {
        var container = document.getElementById('pack-filters');
        var packs = [];
        var seen = {};
        var visible = state.items.filter(sceneMatch);
        visible.forEach(function (item) {
            if (!seen[item.pack]) {
                seen[item.pack] = { id: item.pack, name: item.packName, count: 0, order: item.packOrder };
                packs.push(seen[item.pack]);
            }
            seen[item.pack].count += 1;
        });
        packs.sort(function (a, b) { return a.order - b.order; });
        var html = packButton('all', t('pack.all'), visible.length);
        packs.forEach(function (pack) {
            html += packButton(pack.id, pack.name[state.lang], pack.count);
        });
        container.innerHTML = html;
        container.querySelectorAll('.pack-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                state.pack = btn.dataset.pack;
                filterItems();
                renderPackFilters();
                renderSceneFilters();
            });
        });
    }

    function packButton(id, label, count) {
        var active = state.pack === id;
        return '<button type="button" class="pack-btn' + (active ? ' active' : '') + '" data-pack="' + id + '" aria-pressed="' + active + '"><span>' +
            label + '</span><span class="count">' + count + '</span></button>';
    }

    function filterItems() {
        var q = state.search.trim().toLowerCase().replace(/^#/, '');
        state.filtered = state.items.filter(function (item) {
            if (!sceneMatch(item)) return false;
            if (state.pack !== 'all' && item.pack !== state.pack) return false;
            if (!q) return true;
            var id = pad(item.index);
            return item.name.zh.toLowerCase().indexOf(q) !== -1 ||
                item.name.en.toLowerCase().indexOf(q) !== -1 ||
                id.indexOf(q) !== -1 || String(item.index) === q;
        });
        renderGrid();
        document.getElementById('item-count').textContent = state.filtered.length;
    }

    function renderGrid() {
        var grid = document.getElementById('grid');
        tiles = [];
        if (!state.filtered.length) {
            if (tileObserver) tileObserver.disconnect();
            grid.innerHTML = '<p class="empty">' + t('empty') + '</p>';
            return;
        }
        var groups = [];
        var byPack = {};
        state.filtered.forEach(function (item) {
            if (!byPack[item.pack]) {
                byPack[item.pack] = { name: item.packName[state.lang], order: item.packOrder, items: [] };
                groups.push(byPack[item.pack]);
            }
            byPack[item.pack].items.push(item);
        });
        groups.sort(function (a, b) { return a.order - b.order; });
        grid.innerHTML = groups.map(function (group) {
            var cards = group.items.map(function (item) {
                var i = tiles.length;
                tiles.push({
                    id: item.id,
                    pack: item.pack,
                    visible: false,
                    dirty: true,
                    canvas: null,
                    ctx: null
                });
                var selected = state.selected.has(item.id);
                var sub = state.lang === 'zh' ? item.name.en : '';
                return '<article class="tile' + (selected ? ' selected' : '') + '" data-id="' + item.id + '" data-index="' + i + '" tabindex="0">' +
                    '<div class="stage"><canvas class="tile-canvas" width="270" height="480"></canvas>' +
                    stageStatsHtml(item.id) +
                    '<button type="button" class="tile-select" data-id="' + item.id + '" aria-label="' +
                    (selected ? t('detail.selected') : t('detail.select')) + '">' + (selected ? '✓' : '+') + '</button></div>' +
                    '<div class="tile-info"><div class="tile-id">#' + pad(item.index) + ' · ' + t('kind.' + item.kind) + '</div>' +
                    '<div class="tile-name">' + escapeHtml(item.name[state.lang]) + '</div>' +
                    '<div class="tile-name-en">' + escapeHtml(sub) + '</div></div></article>';
            }).join('');
            var first = pad(group.items[0].index);
            var last = pad(group.items[group.items.length - 1].index);
            return '<section class="pack-section"><h3 class="pack-heading"><span>' + escapeHtml(group.name) +
                '</span><span class="pack-range">#' + first + '–' + last + '</span></h3><div class="grid">' + cards + '</div></section>';
        }).join('');

        grid.querySelectorAll('.tile').forEach(function (el, i) {
            var tile = tiles[i];
            tile.canvas = el.querySelector('canvas');
            tile.ctx = tile.canvas.getContext('2d', { alpha: true });
            el.addEventListener('click', function (e) {
                if (e.target.closest('.tile-select') || e.target.closest('.stage-stats')) return;
                openDetail(tile.id);
            });
            el.addEventListener('keydown', function (e) {
                if (e.target !== el) return;
                if (e.key === 'Enter') openDetail(tile.id);
            });
            el.querySelector('.tile-select').addEventListener('click', function (e) {
                e.stopPropagation();
                toggleSelect(tile.id);
            });
            el.querySelector('.stat-like').addEventListener('click', function (e) {
                e.stopPropagation();
                window.CutcipeStats.toggleLike(tile.id);
                refreshBadges(tile.id);
            });
            el.querySelector('.stat-download').addEventListener('click', function (e) {
                e.stopPropagation();
                exportClip('composite', tile.id);
            });
        });
        if (tileObserver) tileObserver.disconnect();
        tileObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var index = parseInt(entry.target.dataset.index, 10);
                if (!tiles[index]) return;
                tiles[index].visible = entry.isIntersecting;
                if (entry.isIntersecting) tiles[index].dirty = true;
            });
        }, { rootMargin: '200px' });
        grid.querySelectorAll('.tile').forEach(function (tile) { tileObserver.observe(tile); });
    }

    function frame(now) {
        requestAnimationFrame(frame);
        if (state.exporting) return;
        var dt = Math.min((now - lastNow) / 1000, 0.1);
        lastNow = now;
        var ramp = detailIsRamp();
        if (state.playing && !reducedMotion && (ramp || !videoIsMaster())) clock += dt;
        syncVideo(false);
        var u = effectTime();
        if (detailOpen()) paintDetail(u);
        if (detailOpen()) return;
        tiles.forEach(function (tile) {
            if (!tile.visible || !tile.ctx) return;
            if ((!state.playing || reducedMotion) && !tile.dirty) return;
            var item = findItem(tile.id);
            if (!item) return;
            paintItem(tile.ctx, tile.canvas, item, u, { guide: state.safeZone });
            tile.dirty = false;
        });
    }

    function paintDetail(u) {
        var item = findItem(state.currentDetail);
        var canvas = document.querySelector('.detail-canvas');
        if (!item || !canvas) return;
        paintItem(canvas.getContext('2d', { alpha: true }), canvas, item, u, { guide: state.safeZone });
    }

    function paintItem(ctx, canvas, item, u, opts) {
        opts = opts || {};
        var pw, ph;
        if (opts.full) {
            pw = STAGE_W;
            ph = STAGE_H;
            if (canvas.width !== pw || canvas.height !== ph) {
                canvas.width = pw;
                canvas.height = ph;
            }
        } else {
            var cssW = canvas.clientWidth || 270;
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            pw = Math.max(1, Math.round(cssW * dpr));
            ph = Math.max(1, Math.round(cssW * (16 / 9) * dpr));
            if (canvas.width !== pw || canvas.height !== ph) {
                canvas.width = pw;
                canvas.height = ph;
            }
        }
        ctx.setTransform(pw / STAGE_W, 0, 0, ph / STAGE_H, 0, 0);
        ctx.clearRect(0, 0, STAGE_W, STAGE_H);
        var pack = window.Cutcipe.get(item.pack);
        var cell = pack && pack.cells[item.packIndex];
        var video = stageVideo();
        if (!cell) return;
        notePlate(video);
        if (item.kind === 'overlay' && opts.composite !== false) {
            window.CutcipeKit.drawVideo(ctx, video, STAGE_W, STAGE_H, {});
        }
        noteStills(video);
        try { cell(ctx, STAGE_W, STAGE_H, u, { video: video, plateA: plateReady(), stills: stillBag() }); }
        catch (err) { console.error(item.id, err); }
        if (opts.guide) {
            var zone = window.CutcipeKit.SAFE;
            ctx.save();
            ctx.strokeStyle = '#0047AB';
            ctx.lineWidth = 8;
            ctx.setLineDash([18, 14]);
            ctx.strokeRect(zone.x, zone.y, zone.r - zone.x, zone.b - zone.y);
            ctx.restore();
        }
    }

    function effectTime() {
        if (reducedMotion) return 2;
        if (videoIsMaster()) {
            var video = stageVideo();
            clock = video.currentTime || 0;
        }
        return ((clock % 5) + 5) % 5;
    }

    function detailIsRamp() {
        if (!detailOpen()) return false;
        var item = findItem(state.currentDetail);
        return !!(item && item.timeMap === 'ramp');
    }

    function videoIsMaster() {
        var video = stageVideo();
        return !!(state.playing && !reducedMotion && !detailIsRamp() && video && video.readyState >= 2 && !video.paused);
    }

    function seekableEnd(video) {
        try {
            if (!video.seekable || !video.seekable.length) return 0;
            return video.seekable.end(video.seekable.length - 1) || 0;
        } catch (e) { return 0; }
    }

    // Servers that omit Accept-Ranges leave seekable empty. Writing
    // currentTime then blanks the frame, so skip the seek until it is possible.
    function seekVideo(video, time) {
        var end = seekableEnd(video);
        if (!(end > 0.2) || video.readyState < 1) return false;
        var target = Math.min(Math.max(0, time), Math.max(0, end - 0.02));
        if (Math.abs(video.currentTime - target) < 0.04) return true;
        try { video.currentTime = target; return true; }
        catch (e) { return false; }
    }

    function syncVideo(force) {
        var video = stageVideo();
        if (!video || state.exporting) return;
        if (detailIsRamp()) {
            if (!video.paused) video.pause();
            seekVideo(video, window.CutcipeKit.rampTime(effectTime()));
            return;
        }
        if (state.playing && !reducedMotion) {
            if (video.paused) {
                var play = video.play();
                if (play && play.catch) play.catch(function () {});
            }
            return;
        }
        if (!video.paused) video.pause();
        var still = reducedMotion ? 2 : ((clock % 5) + 5) % 5;
        if (force || Math.abs(video.currentTime - still) > 0.05) seekVideo(video, still);
    }

    function stageVideo() { return document.getElementById('stage-video'); }

    var plateCanvas = null;
    var plateReadyFlag = false;
    function plateACanvas() {
        if (!plateCanvas) {
            plateCanvas = document.createElement('canvas');
            plateCanvas.width = STAGE_W;
            plateCanvas.height = STAGE_H;
        }
        return plateCanvas;
    }
    // Outgoing plate for transitions: the frame at the end of 0–2s.
    function notePlate(video) {
        if (!video || video.readyState < 2 || !video.videoWidth) return;
        var t = video.currentTime || 0;
        if (t < 0.4) plateReadyFlag = false;
        if (!plateReadyFlag && t >= 1.88 && t <= 2.2) {
            plateACanvas().getContext('2d').drawImage(video, 0, 0, STAGE_W, STAGE_H);
            plateReadyFlag = true;
        }
    }
    function plateReady() { return plateReadyFlag ? plateACanvas() : null; }

    // Frozen frames of this same clip. motion2 transitions read 1s and 3.5s;
    // the split screen also reads 0.5s, 2.5s and 4.5s. Kept across the loop.
    var stillMarks = [0.5, 1, 2.5, 3.5, 4.5];
    var stillCanvases = {};
    function noteStills(video) {
        if (!video || video.readyState < 2 || !video.videoWidth) return;
        var t = video.currentTime || 0;
        var i;
        for (i = 0; i < stillMarks.length; i++) {
            var mark = stillMarks[i];
            if (Math.abs(t - mark) > 0.07) continue;
            var slot = stillCanvases[mark];
            if (!slot) {
                slot = document.createElement('canvas');
                slot.width = STAGE_W;
                slot.height = STAGE_H;
                stillCanvases[mark] = slot;
            }
            slot.getContext('2d').drawImage(video, 0, 0, STAGE_W, STAGE_H);
            slot._ready = true;
        }
    }
    function stillBag() {
        var out = {};
        var i;
        for (i = 0; i < stillMarks.length; i++) {
            var mark = stillMarks[i];
            var slot = stillCanvases[mark];
            if (slot && slot._ready) out[mark] = slot;
        }
        return out;
    }
    function detailOpen() {
        var dialog = document.getElementById('detail');
        return !!(dialog && dialog.open && state.currentDetail);
    }

    function togglePause() {
        if (reducedMotion) return;
        if (state.playing) {
            var video = stageVideo();
            if (video && video.readyState >= 1) clock = video.currentTime || clock;
        }
        state.playing = !state.playing;
        tiles.forEach(function (tile) { tile.dirty = true; });
        updatePlayButton();
        syncVideo(false);
    }

    function updatePlayButton() {
        var icon = document.getElementById('pause-icon');
        var btn = document.getElementById('pause-btn');
        if (!icon || !btn) return;
        icon.textContent = state.playing ? '⏸' : '▶';
        btn.setAttribute('aria-label', state.playing ? t('aria.pause') : t('aria.play'));
    }

    function toggleSafe() {
        state.safeZone = !state.safeZone;
        localStorage.setItem('cutcipe-safe', state.safeZone ? '1' : '0');
        tiles.forEach(function (tile) { tile.dirty = true; });
        updateSafeButton();
    }

    function updateSafeButton() {
        var btn = document.getElementById('safe-btn');
        if (!btn) return;
        btn.classList.toggle('active', state.safeZone);
        btn.setAttribute('aria-pressed', String(state.safeZone));
    }

    function toggleSelect(id) {
        if (state.selected.has(id)) state.selected.delete(id);
        else state.selected.add(id);
        localStorage.setItem('cutcipe-selected', JSON.stringify(Array.from(state.selected)));
        updateTray();
        var tile = document.querySelector('.tile[data-id="' + id + '"]');
        if (tile) {
            var on = state.selected.has(id);
            tile.classList.toggle('selected', on);
            var btn = tile.querySelector('.tile-select');
            btn.textContent = on ? '✓' : '+';
            btn.setAttribute('aria-label', on ? t('detail.selected') : t('detail.select'));
        }
        updateDetailSelect();
    }

    function updateTray() {
        var tray = document.getElementById('tray');
        if (state.selected.size === 0) {
            tray.hidden = true;
            document.getElementById('tray-items').innerHTML = '';
            document.documentElement.style.setProperty('--tray-h', '0px');
            return;
        }
        tray.hidden = false;
        document.querySelector('.tray-count').textContent = state.selected.size;
        document.getElementById('tray-items').innerHTML = state.items.filter(function (item) {
            return state.selected.has(item.id);
        }).map(function (item) {
            return '<div class="tray-item"><span>#' + pad(item.index) + ' ' + escapeHtml(item.name[state.lang]) +
                '</span><button type="button" class="tray-item-remove" data-id="' + item.id + '" aria-label="' +
                t('tray.clear') + '">×</button></div>';
        }).join('');
        document.querySelectorAll('.tray-item-remove').forEach(function (btn) {
            btn.addEventListener('click', function () { toggleSelect(btn.dataset.id); });
        });
        requestAnimationFrame(function () {
            document.documentElement.style.setProperty('--tray-h', tray.offsetHeight + 'px');
        });
    }

    function clearSelection() {
        state.selected.clear();
        localStorage.setItem('cutcipe-selected', '[]');
        updateTray();
        document.querySelectorAll('.tile').forEach(function (tile) {
            tile.classList.remove('selected');
            var btn = tile.querySelector('.tile-select');
            if (!btn) return;
            btn.textContent = '+';
            btn.setAttribute('aria-label', t('detail.select'));
        });
        updateDetailSelect();
    }

    function generatePrompt(items) {
        var lines = [t('prompt.intro'), ''];
        items.forEach(function (item) {
            var name = item.name[state.lang];
            if (state.lang === 'zh') name += ' / ' + item.name.en;
            lines.push('#' + pad(item.index) + ' ' + name);
            lines.push(t('prompt.kind') + t('kind.' + item.kind));
            lines.push(t('prompt.format'));
            lines.push(t('prompt.safe'));
            lines.push(t('prompt.timing') + item.timing[state.lang]);
            lines.push(item.meaning[state.lang]);
            lines.push(item.prompt[state.lang]);
            if (item.specs && item.specs.length) {
                lines.push(t('prompt.specs'));
                item.specs.forEach(function (spec) { lines.push('- ' + spec[state.lang]); });
            }
            if (item.origId) lines.push(t('prompt.orig') + item.origId);
            if (item.origNum != null) lines.push(t('prompt.num') + item.origNum);
            if (item.source) lines.push(t('prompt.source') + item.source);
            lines.push('');
        });
        return lines.join('\n');
    }

    function copySelection(btn, restoreKey) {
        var items = state.items.filter(function (item) { return state.selected.has(item.id); });
        if (!items.length && state.currentDetail) {
            var one = findItem(state.currentDetail);
            if (one) items = [one];
        }
        copyText(generatePrompt(items), btn, restoreKey);
    }

    function copyText(text, btn, restoreKey) {
        var done = function () {
            if (btn) {
                btn.textContent = t('copied');
                setTimeout(function () { btn.textContent = t(restoreKey); }, 1600);
            }
            showToast(t('copied'));
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(function () {
                if (fallbackCopy(text)) done();
                else showToast(t('copyFail'));
            });
        } else if (fallbackCopy(text)) done();
        else showToast(t('copyFail'));
    }

    function fallbackCopy(text) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.left = '-999px';
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(area);
        return ok;
    }

    function showToast(message) {
        var toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(hideToast, 1800);
    }

    function hideToast() {
        var toast = document.getElementById('toast');
        if (!toast) return;
        toast.classList.remove('show');
        toast.textContent = '';
    }

    function openDetail(id) {
        var item = findItem(id);
        if (!item) return;
        state.currentDetail = id;
        var nextHash = '#' + pad(item.index);
        if (location.hash !== nextHash) location.hash = nextHash;
        var dialog = document.getElementById('detail');
        dialog.querySelector('.detail-id').textContent = '#' + pad(item.index) + ' · ' + item.packName[state.lang];
        dialog.querySelector('.detail-name').textContent = item.name[state.lang];
        dialog.querySelector('.detail-name-en').textContent = state.lang === 'zh' ? item.name.en : '';
        dialog.querySelector('.detail-meta').textContent = t('kind.' + item.kind) + ' · 1080×1920 · 30fps · 5s';
        dialog.querySelector('.detail-meaning').textContent = item.meaning[state.lang];
        dialog.querySelector('.detail-prompt').textContent = item.prompt[state.lang];
        dialog.querySelector('.detail-specs').innerHTML = (item.specs || []).map(function (spec) {
            return '<li>' + escapeHtml(spec[state.lang]) + '</li>';
        }).join('');
        var overlayBtn = document.getElementById('export-overlay');
        overlayBtn.disabled = item.kind !== 'overlay';
        var detailStats = document.querySelector('#detail .stage-stats');
        if (detailStats) detailStats.dataset.statId = item.id;
        refreshBadges(item.id);
        updateDetailNav();
        updateDetailSelect();
        if (!dialog.open) dialog.showModal();
        syncVideo(true);
    }

    function updateDetailNav() {
        var index = state.filtered.findIndex(function (item) { return item.id === state.currentDetail; });
        document.getElementById('prev-btn').disabled = index <= 0;
        document.getElementById('next-btn').disabled = index < 0 || index >= state.filtered.length - 1;
    }

    function updateDetailSelect() {
        var btn = document.getElementById('select-detail');
        if (!btn || !state.currentDetail) return;
        var on = state.selected.has(state.currentDetail);
        btn.textContent = on ? t('detail.selected') : t('detail.select');
    }

    function closeDetail() {
        var dialog = document.getElementById('detail');
        suppressHash = true;
        state.currentDetail = null;
        if (dialog.open) dialog.close();
        if (location.hash) location.hash = '';
        suppressHash = false;
        syncVideo(true);
    }

    function stepDetail(dir) {
        if (!state.currentDetail) return;
        var index = state.filtered.findIndex(function (item) { return item.id === state.currentDetail; });
        var next = state.filtered[index + dir];
        if (next) openDetail(next.id);
    }

    function copyDetailPrompt() {
        var item = findItem(state.currentDetail);
        if (!item) return;
        copyText(generatePrompt([item]), document.getElementById('copy-detail-prompt'), 'detail.copy');
    }

    function toggleDetailSelect() {
        if (state.currentDetail) toggleSelect(state.currentDetail);
    }

    function handleHash() {
        if (suppressHash) return;
        var hash = location.hash.replace('#', '');
        if (!hash) {
            var dialog = document.getElementById('detail');
            if (dialog.open) {
                suppressHash = true;
                state.currentDetail = null;
                dialog.close();
                suppressHash = false;
            }
            return;
        }
        var index = parseInt(hash, 10);
        if (isNaN(index)) return;
        var item = state.items.find(function (it) { return it.index === index; });
        if (item) openDetail(item.id);
    }

    function exportClip(mode, id) {
        if (state.exporting) return;
        var item = findItem(id || state.currentDetail);
        if (!item) return;
        if (mode === 'overlay' && item.kind !== 'overlay') return;
        if (!window.MediaRecorder) {
            showToast(t('export.unsupported'));
            return;
        }
        var mime = mode === 'overlay'
            ? pickMime(['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'])
            : pickMime(['video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']);
        if (!mime) {
            showToast(t('export.unsupported'));
            return;
        }
        var canvas = document.createElement('canvas');
        canvas.width = STAGE_W;
        canvas.height = STAGE_H;
        canvas.className = 'export-canvas';
        document.body.appendChild(canvas);
        var ctx = canvas.getContext('2d', { alpha: true });
        var stream = canvas.captureStream(0);
        var rec;
        try {
            rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8000000 });
        } catch (err) {
            if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
            showToast(t('export.fail'));
            return;
        }
        var chunks = [];
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () {
            state.exporting = false;
            if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
            var blob = new Blob(chunks, { type: mime });
            if (blob.size > 0 && window.CutcipeStats) {
                window.CutcipeStats.recordDownload(item.id);
                refreshBadges(item.id);
            }
            var ext = mime.indexOf('mp4') >= 0 ? 'mp4' : 'webm';
            var link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = item.id + (mode === 'overlay' ? '-overlay.' : '-preview.') + ext;
            document.body.appendChild(link);
            link.click();
            link.remove();
            showToast(t('export.done'));
            syncVideo(true);
        };
        state.exporting = true;
        showToast(t('export.working'));
        var video = stageVideo();
        if (video && !video.paused) video.pause();
        rec.start();
        var frames = 5 * 30;
        var i = 0;
        function step() {
            var u = i / 30;
            var target = item.timeMap === 'ramp' ? window.CutcipeKit.rampTime(u) : u;
            var draw = function () {
                paintItem(ctx, canvas, item, u, {
                    full: true,
                    guide: false,
                    composite: mode !== 'overlay'
                });
                var track = stream.getVideoTracks()[0];
                if (track && track.requestFrame) track.requestFrame();
                i += 1;
                if (i >= frames) rec.stop();
                else setTimeout(step, 1000 / 30);
            };
            if (mode === 'overlay' || !video) draw();
            else seekTo(video, target, draw);
        }
        step();
    }

    function seekTo(video, time, done) {
        var target = Math.min(4.98, Math.max(0, time));
        if (video.readyState >= 1 && Math.abs(video.currentTime - target) < 0.03) {
            done();
            return;
        }
        var finished = false;
        var finish = function () {
            if (finished) return;
            finished = true;
            video.removeEventListener('seeked', finish);
            done();
        };
        video.addEventListener('seeked', finish);
        if (!seekVideo(video, target)) {
            finish();
            return;
        }
        setTimeout(finish, 180);
    }

    function pickMime(list) {
        if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
        for (var i = 0; i < list.length; i++) {
            if (MediaRecorder.isTypeSupported(list[i])) return list[i];
        }
        return '';
    }

    function switchLang(lang) {
        if (lang !== 'zh' && lang !== 'en') return;
        state.lang = lang;
        localStorage.setItem('cutcipe-lang', lang);
        applyLang();
        renderPackFilters();
        renderSceneFilters();
        renderGrid();
        updateTray();
        if (detailOpen()) openDetail(state.currentDetail);
        updatePlayButton();
        updateSafeButton();
    }

    function applyLang() {
        window.CUTCIPE_LANG = state.lang;
        document.documentElement.lang = state.lang === 'zh' ? 'zh-Hans' : 'en';
        document.title = t('page.title');
        var meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', t('page.description'));
        document.querySelectorAll('.lang-switch button').forEach(function (btn) {
            var active = btn.dataset.lang === state.lang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
        document.querySelectorAll('[data-t]').forEach(function (el) {
            if (el.id === 'select-detail' && state.currentDetail && state.selected.has(state.currentDetail)) return;
            el.textContent = t(el.dataset.t);
        });
        document.querySelectorAll('[data-t-placeholder]').forEach(function (el) {
            el.placeholder = t(el.dataset.tPlaceholder);
        });
        document.querySelectorAll('[data-aria]').forEach(function (el) {
            el.setAttribute('aria-label', t(el.dataset.aria));
        });
        refreshAllBadges();
        hideToast();
    }

    var HEART = '<svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-6.4-4.1-9.1-7.7C.8 10.2 1.4 6.6 4.2 5.2 6.2 4.2 8.4 4.7 12 8c3.6-3.3 5.8-3.8 7.8-2.8 2.8 1.4 3.4 5 1.3 7.6-2.7 3.6-9.1 7.7-9.1 7.7z"/></svg>';
    var DOWN = '<svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10m0 0l-4-4m4 4l4-4M5 19h14"/></svg>';

    function stageStatsHtml(id) {
        var c = window.CutcipeStats ? window.CutcipeStats.counts(id) : { downloads: 0, likes: 0, liked: false };
        return '<div class="stage-stats" data-stat-id="' + escapeHtml(id) + '">' +
            '<button type="button" class="stat-btn stat-like" aria-pressed="' + (c.liked ? 'true' : 'false') + '" aria-label="' +
            escapeHtml(likeLabel(c)) + '">' + HEART + '<span class="stat-count">' + c.likes + '</span></button>' +
            '<button type="button" class="stat-btn stat-download" aria-label="' + escapeHtml(downloadLabel(c)) + '">' +
            DOWN + '<span class="stat-count">' + c.downloads + '</span></button></div>';
    }

    function likeLabel(c) {
        return (c.liked ? t('like.off') : t('like.on')) + ', ' + c.likes;
    }

    function downloadLabel(c) {
        return t('download') + ', ' + c.downloads;
    }

    function applyBadge(node, c) {
        var like = node.querySelector('.stat-like');
        var down = node.querySelector('.stat-download');
        if (!like || !down) return;
        like.setAttribute('aria-pressed', c.liked ? 'true' : 'false');
        like.setAttribute('aria-label', likeLabel(c));
        like.querySelector('.stat-count').textContent = String(c.likes);
        down.setAttribute('aria-label', downloadLabel(c));
        down.querySelector('.stat-count').textContent = String(c.downloads);
    }

    function refreshBadges(id) {
        if (!id || !window.CutcipeStats) return;
        var c = window.CutcipeStats.counts(id);
        document.querySelectorAll('[data-stat-id]').forEach(function (node) {
            if (node.dataset.statId === id) applyBadge(node, c);
        });
    }

    function refreshAllBadges() {
        if (!window.CutcipeStats) return;
        document.querySelectorAll('[data-stat-id]').forEach(function (node) {
            var id = node.dataset.statId;
            applyBadge(node, id ? window.CutcipeStats.counts(id) : { downloads: 0, likes: 0, liked: false });
        });
    }

    function t(key) {
        var table = i18n[state.lang] || i18n.zh;
        return table[key] || i18n.zh[key] || key;
    }

    function toggleTheme() {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('cutcipe-theme', state.theme);
        applyTheme();
    }

    function applyTheme() {
        document.documentElement.dataset.theme = state.theme;
    }

    function findItem(id) {
        for (var i = 0; i < state.items.length; i++) {
            if (state.items[i].id === id) return state.items[i];
        }
        return null;
    }

    function pad(n) { return ('00' + n).slice(-3); }

    function escapeHtml(value) {
        return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
