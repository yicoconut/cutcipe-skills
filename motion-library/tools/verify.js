const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const OUT = path.join(__dirname, '../screenshots');
const BASE = process.env.CUTCIPE_URL || 'http://127.0.0.1:8765/';
const CJK = /[\u3400-\u9fff]/;

function assert(cond, message) {
    if (!cond) throw new Error(message);
}

async function surface(page) {
    return page.evaluate(() => {
        const bits = [document.title];
        const meta = document.querySelector('meta[name="description"]');
        if (meta) bits.push(meta.getAttribute('content') || '');
        bits.push(document.body.innerText || '');
        document.querySelectorAll('[placeholder], [aria-label]').forEach((el) => {
            bits.push(el.getAttribute('placeholder') || '');
            bits.push(el.getAttribute('aria-label') || '');
        });
        return bits.join('\n');
    });
}

async function waitReady(page) {
    await page.waitForFunction(() => {
        const video = document.getElementById('stage-video');
        const packs = ['caption', 'keyword', 'titlebar', 'transition', 'camera', 'sticker', 'points', 'layout', 'beat', 'cta', 'data'];
        const seekable = video && video.seekable && video.seekable.length ? video.seekable.end(0) : 0;
        const total = (window.CUTCIPE_CATALOG || []).length;
        return window.Cutcipe && window.CUTCIPE_SCRIPT && video && video.readyState >= 2 && seekable > 4 &&
            packs.every((id) => window.Cutcipe.isLoaded(id)) &&
            document.querySelectorAll('.tile').length === total &&
            document.querySelectorAll('.tile .stage-stats').length === total;
    }, null, { timeout: 20000 });
    await page.evaluate(async () => {
        await document.fonts.load("700 64px 'Smiley Sans'");
        await document.fonts.load("700 48px 'Bricolage Grotesque'");
        await document.fonts.load("100 80px 'Noto Sans SC'");
        await document.fonts.load("900 80px 'Noto Sans SC'");
        await document.fonts.load("700 64px 'Noto Serif SC'");
        await document.fonts.load("400 64px 'Ma Shan Zheng'");
        await document.fonts.load("400 64px 'ZCOOL QingKe HuangYou'");
        await document.fonts.load("400 64px 'ZCOOL KuaiLe'");
        await document.fonts.load("400 64px 'ZCOOL XiaoWei'");
        await document.fonts.ready;
    });
    await page.waitForTimeout(400);
}

async function freezeAt(page, time) {
    const landed = await page.evaluate((t) => new Promise((resolve) => {
        const video = document.getElementById('stage-video');
        const pause = () => {
            const icon = document.getElementById('pause-icon').textContent || '';
            if (icon.includes('⏸')) document.getElementById('pause-btn').click();
            resolve(video.currentTime);
        };
        const arm = () => {
            if (Math.abs(video.currentTime - t) < 0.05) {
                pause();
                return;
            }
            const done = () => {
                video.removeEventListener('seeked', done);
                pause();
            };
            video.addEventListener('seeked', done);
            video.currentTime = t;
        };
        const icon = document.getElementById('pause-icon').textContent || '';
        if (!icon.includes('⏸')) {
            document.getElementById('pause-btn').click();
            setTimeout(arm, 60);
        } else arm();
    }), time);
    console.log('freeze', time, 'landed', landed);
    await page.waitForTimeout(180);
}

async function scrollToGallery(page) {
    await page.evaluate(() => {
        const tools = document.querySelector('.tools');
        const toolsSticky = getComputedStyle(tools).position === 'sticky';
        const bar = document.querySelector('.top').getBoundingClientRect().height +
            (toolsSticky ? tools.getBoundingClientRect().height : 0);
        const section = document.querySelector('.pack-section') || document.querySelector('.gallery');
        const y = section.getBoundingClientRect().top + window.scrollY - bar - 12;
        window.scrollTo(0, Math.max(0, y));
    });
    await page.waitForTimeout(250);
}

async function shot(page, name) {
    const file = path.join(OUT, name);
    await page.screenshot({ path: file, fullPage: false });
    console.log('shot', name);
}

function canvasProbe(page) {
    return page.evaluate(() => {
        window.CUTCIPE_LANG = document.documentElement.lang === 'en' ? 'en' : 'zh';
        const hits = [];
        const orig = CanvasRenderingContext2D.prototype.fillText;
        CanvasRenderingContext2D.prototype.fillText = function (text) {
            if (/[\u3400-\u9fff]/.test(String(text))) hits.push(String(text));
            return orig.apply(this, arguments);
        };
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1920;
        const ctx = canvas.getContext('2d', { alpha: true });
        const video = document.getElementById('stage-video');
        const changed = [];
        const failed = [];
        window.CUTCIPE_CATALOG.forEach((item) => {
            const pack = window.Cutcipe.get(item.pack);
            const cell = pack && pack.cells[item.packIndex];
            if (!cell) {
                failed.push(item.id + ' missing');
                return;
            }
            const samples = [];
            [0.2, 0.8, 1.6, 2.5, 2.7, 3.2, 4.2].forEach((u) => {
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.clearRect(0, 0, 1080, 1920);
                try {
                    if (item.kind === 'footage') cell(ctx, 1080, 1920, u, { video: video });
                    else {
                        window.CutcipeKit.drawVideo(ctx, video, 1080, 1920, {});
                        cell(ctx, 1080, 1920, u, { video: video });
                    }
                } catch (err) {
                    failed.push(item.id + ' ' + err.message);
                }
                const data = ctx.getImageData(0, 0, 1080, 1920).data;
                let hash = 0;
                for (let i = 0; i < data.length; i += 64) hash = (hash * 33 + data[i] + data[i + 1] + data[i + 2]) >>> 0;
                samples.push(hash);
            });
            const unique = new Set(samples);
            if (unique.size < 2) failed.push(item.id + ' static');
            else changed.push(item.id);
        });
        CanvasRenderingContext2D.prototype.fillText = orig;
        return { hits: hits, failed: failed, changed: changed.length, total: window.CUTCIPE_CATALOG.length };
    });
}

async function main() {
    fs.mkdirSync(OUT, { recursive: true });
    const browser = await chromium.launch({
        headless: true,
        args: ['--autoplay-policy=no-user-gesture-required']
    });
    const errors = [];
    const desktop = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        locale: 'en-US',
        deviceScaleFactor: 1,
        permissions: ['clipboard-read', 'clipboard-write'],
        acceptDownloads: true
    });
    const page = await desktop.newPage();
    page.on('pageerror', (err) => errors.push(String(err)));
    page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push('console: ' + msg.text());
    });

    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    await waitReady(page);
    await freezeAt(page, 1.05);

    const zhText = await surface(page);
    assert(zhText.includes('剪辑配方'), 'default UI should be Chinese');
    assert(zhText.includes('字幕样式'), 'caption pack missing');
    assert(!zhText.includes('口播粗剪'), 'old pack name still visible');
    assert((await page.locator('h1').innerText()) === '剪辑配方', 'hero title');

    const cols = await page.evaluate(() => getComputedStyle(document.querySelector('.grid')).gridTemplateColumns.split(' ').length);
    assert(cols === 5, 'desktop columns ' + cols);
    const ratio = await page.evaluate(() => {
        const canvas = document.querySelector('.tile-canvas');
        const box = canvas.getBoundingClientRect();
        return box.height / box.width;
    });
    assert(Math.abs(ratio - 16 / 9) < 0.05, 'card ratio ' + ratio);

    const total = await page.evaluate(() => window.CUTCIPE_CATALOG.length);
    const counts = await page.locator('.tile .stat-count').allInnerTexts();
    assert(counts.length === total * 2, 'expected ' + (total * 2) + ' counts, got ' + counts.length);
    assert(counts.every((n) => n.trim() === '0'), 'counts should start at 0, got ' + counts.slice(0, 8).join(','));
    const likeLabel = await page.locator('.tile .stat-like').first().getAttribute('aria-label');
    assert(likeLabel && likeLabel.indexOf('喜欢') === 0, 'zh like label ' + likeLabel);

    const painted = await page.evaluate(() => {
        const canvas = document.querySelector('.tile-canvas');
        const ctx = canvas.getContext('2d');
        const cx = Math.round(canvas.width * 0.5);
        const cy = Math.round(canvas.height * 0.33);
        const px = ctx.getImageData(cx, cy, 1, 1).data;
        return [px[0], px[1], px[2], px[3]];
    });
    assert(!(painted[0] === 22 && painted[1] === 22 && painted[2] === 28), 'presenter frame missing ' + painted.join(','));

    const probe = await canvasProbe(page);
    assert(probe.failed.length === 0, 'cells ' + probe.failed.join(' | '));
    assert(probe.changed === probe.total, 'changed ' + probe.changed + ' of ' + probe.total);

    await page.fill('#search', '硬切');
    await page.waitForTimeout(150);
    assert(await page.locator('.tile').count() === 2, 'search 硬切');
    await page.fill('#search', '');
    await page.waitForTimeout(100);
    assert(await page.locator('.tile').count() === probe.total, 'search clear');

    await page.locator('.tile .stat-like').first().click();
    assert(await page.locator('.tile .stat-like').first().getAttribute('aria-pressed') === 'true', 'like pressed');
    assert((await page.locator('.tile .stat-count').first().innerText()).trim() === '1', 'like increments locally');
    assert(await page.locator('dialog[open]').count() === 0, 'like should not open detail');
    await page.locator('.tile .stat-like').first().click();
    assert((await page.locator('.tile .stat-count').first().innerText()).trim() === '0', 'unlike decrements');

    await scrollToGallery(page);
    await shot(page, 'desktop-zh-gallery.png');

    await page.click('#safe-btn');
    assert(await page.locator('#safe-btn').getAttribute('aria-pressed') === 'true', 'safe pressed');
    await page.evaluate(() => { location.hash = '#001'; });
    await page.waitForSelector('dialog[open]');
    await page.locator('#detail .stat-like').click();
    assert((await page.locator('#detail .stat-count').first().innerText()).trim() === '1', 'detail like');
    const guide = await page.evaluate(() => {
        const canvas = document.querySelector('.detail-canvas');
        const ctx = canvas.getContext('2d');
        const x = Math.round(72 / 1080 * canvas.width);
        let blue = 0;
        for (let y = 0; y < canvas.height; y += 3) {
            const px = ctx.getImageData(x, y, 1, 1).data;
            if (px[2] > 140 && px[0] < 80 && px[1] < 120) blue += 1;
        }
        return blue;
    });
    assert(guide > 8, 'safe zone guide pixels ' + guide);
    await shot(page, 'desktop-zh-detail-overlay.png');

    await page.click('#close-btn');
    await freezeAt(page, 3.25);
    await page.evaluate(() => { location.hash = '#018'; });
    await page.waitForSelector('dialog[open]');
    const zoomed = await page.evaluate(() => {
        const name = document.querySelector('.detail-name').textContent;
        return name;
    });
    assert(zoomed === '推近放大', 'footage detail ' + zoomed);
    assert((await page.locator('#detail .stat-count').first().innerText()).trim() === '0', 'footage like stays 0');
    await shot(page, 'desktop-zh-detail-footage.png');

    await page.click('#copy-detail-prompt');
    await page.waitForTimeout(200);
    const prompt = await page.evaluate(() => navigator.clipboard.readText());
    assert(prompt.includes('类型：原片'), 'prompt kind ' + prompt.slice(0, 180));
    assert(prompt.includes('1080×1920'), 'prompt format');
    assert(prompt.includes('安全区'), 'prompt safe');
    assert(prompt.includes('时机：'), 'prompt timing');

    await page.evaluate(() => { location.hash = '#001'; });
    await page.waitForFunction(() => document.querySelector('.detail-name') && document.querySelector('.detail-name').textContent === '弹入字幕');
    const [overlayFile] = await Promise.all([
        page.waitForEvent('download', { timeout: 30000 }),
        page.click('#export-overlay')
    ]);
    const overlayPath = path.join('/tmp', 'cutcipe-overlay.webm');
    await overlayFile.saveAs(overlayPath);
    const decoded = spawnSync('ffmpeg', [
        '-hide_banner', '-c:v', 'libvpx-vp9', '-i', overlayPath, '-frames:v', '1', '-f', 'null', '-'
    ], { encoding: 'utf8' });
    const probeText = (decoded.stderr || '') + (decoded.stdout || '');
    console.log('overlay', probeText.split('\n').filter((line) => /Stream|Duration|alpha_mode|yuva/.test(line)).join('\n'));
    assert(/yuva420p/.test(probeText) && /alpha_mode\s*:\s*1/.test(probeText), 'overlay alpha\n' + probeText);
    assert(/1080x1920/.test(probeText), 'overlay size');
    const png = '/tmp/cutcipe-overlay-frame.png';
    execFileSync('ffmpeg', ['-y', '-ss', '0.7', '-c:v', 'libvpx-vp9', '-i', overlayPath, '-frames:v', '1', png], { stdio: 'ignore' });
    const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', png, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], { encoding: 'buffer', maxBuffer: 20 * 1024 * 1024 });
    const corner = raw[(20 * 1080 + 1040) * 4 + 3];
    const band = raw[(1320 * 1080 + 540) * 4 + 3];
    console.log('alpha corner', corner, 'band', band);
    assert(corner === 0, 'badge corner should stay transparent, alpha ' + corner);
    assert(band > 200, 'caption sticker should be opaque, alpha ' + band);
    assert((await page.locator('#detail .stat-download .stat-count').innerText()).trim() === '1', 'download count');

    await page.click('#close-btn');
    if ((await page.locator('#safe-btn').getAttribute('aria-pressed')) === 'true') {
        await page.click('#safe-btn');
    }
    await page.click('[data-lang="en"]');
    await page.waitForTimeout(200);
    await freezeAt(page, 1.05);
    const enText = await surface(page);
    const enCjk = enText.match(CJK);
    assert(!enCjk, 'EN surface has CJK ' + (enCjk && enCjk[0]));
    const enProbe = await canvasProbe(page);
    assert(enProbe.hits.length === 0, 'EN canvas CJK ' + enProbe.hits.slice(0, 6).join(','));
    assert(enProbe.failed.length === 0, 'EN cells ' + enProbe.failed.join(' | '));
    const enLike = await page.locator('.tile .stat-like').first().getAttribute('aria-label');
    assert(enLike && enLike.indexOf('Unlike') === 0, 'EN like label ' + enLike);
    await scrollToGallery(page);
    await shot(page, 'desktop-en-gallery.png');

    const enPrompt = await page.evaluate(async () => {
        location.hash = '#018';
        await new Promise((r) => setTimeout(r, 250));
        document.getElementById('copy-detail-prompt').click();
        await new Promise((r) => setTimeout(r, 200));
        return navigator.clipboard.readText();
    });
    assert(!CJK.test(enPrompt), 'EN prompt has CJK');
    assert(enPrompt.includes('Kind: Footage'), enPrompt.slice(0, 240));
    assert(enPrompt.includes('Safe zone:'), 'EN safe');
    assert(enPrompt.includes('Timing:'), 'EN timing');
    await page.click('#close-btn');

    await page.click('[data-lang="zh"]');
    await page.waitForTimeout(150);

    const mobile = await browser.newContext({
        viewport: { width: 390, height: 844 },
        locale: 'en-US',
        deviceScaleFactor: 2,
        hasTouch: true
    });
    const phone = await mobile.newPage();
    phone.on('pageerror', (err) => errors.push('mobile ' + err));
    await phone.goto(BASE, { waitUntil: 'domcontentloaded' });
    await waitReady(phone);
    await freezeAt(phone, 1.05);
    const mobileCols = await phone.evaluate(() => getComputedStyle(document.querySelector('.grid')).gridTemplateColumns.split(' ').length);
    assert(mobileCols === 2, 'mobile columns ' + mobileCols);
    assert(await phone.locator('.tile .stage-stats').count() === probe.total, 'mobile badges');
    await scrollToGallery(phone);
    await shot(phone, 'mobile-zh-gallery.png');

    const still = await browser.newContext({
        viewport: { width: 1280, height: 800 },
        locale: 'en-US',
        reducedMotion: 'reduce'
    });
    const quiet = await still.newPage();
    await quiet.goto(BASE, { waitUntil: 'domcontentloaded' });
    await waitReady(quiet);
    const pauseIcon = (await quiet.locator('#pause-icon').innerText()).trim();
    assert(pauseIcon === '▶', 'reduced motion icon ' + pauseIcon);
    const stillFrame = await quiet.evaluate(() => {
        const canvas = document.querySelector('.tile-canvas');
        canvas.scrollIntoView({ block: 'center' });
        const ctx = canvas.getContext('2d');
        const x = Math.round(canvas.width / 2);
        const y = Math.round(canvas.height / 2);
        const a = ctx.getImageData(x, y, 1, 1).data.join(',');
        return a;
    });
    await quiet.waitForTimeout(400);
    const stillFrame2 = await quiet.evaluate(() => {
        const canvas = document.querySelector('.tile-canvas');
        const ctx = canvas.getContext('2d');
        const x = Math.round(canvas.width / 2);
        const y = Math.round(canvas.height / 2);
        return ctx.getImageData(x, y, 1, 1).data.join(',');
    });
    assert(stillFrame === stillFrame2 && stillFrame !== '0,0,0,0', 'reduced motion frozen ' + stillFrame);

    assert(errors.length === 0, 'page errors\n' + errors.join('\n'));
    console.log('verify ok');
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
