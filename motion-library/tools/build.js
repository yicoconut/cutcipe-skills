#!/usr/bin/env node
// Build catalog.js from packs/taxonomy.json and packs/*/meta.json

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const packsDir = path.join(root, 'packs');
const taxonomy = JSON.parse(fs.readFileSync(path.join(packsDir, 'taxonomy.json'), 'utf8'));
const byId = {};
taxonomy.forEach((pack) => { byId[pack.id] = pack; });

const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const seenNum = new Set();
const catalog = [];
taxonomy.forEach((pack) => {
    const metaPath = path.join(packsDir, pack.id, 'meta.json');
    if (!fs.existsSync(metaPath)) return;
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    (meta.items || []).forEach((item, idx) => {
        const hasOrig = item.orig_id != null || item.orig_num != null;
        if (hasOrig) {
            if (typeof item.orig_id !== 'string' || !slugRe.test(item.orig_id)) {
                console.error('orig_id must be the original slug:', item.id, item.orig_id);
                process.exit(1);
            }
            if (item.orig_num != null) {
                if (!Number.isInteger(item.orig_num) || item.orig_num < 1) {
                    console.error('orig_num must be a positive integer:', item.id, item.orig_num);
                    process.exit(1);
                }
                const numKey = (item.source || '') + '#' + item.orig_num;
                if (seenNum.has(numKey)) {
                    console.error('duplicate orig_num for source:', item.source, item.orig_num, item.id);
                    process.exit(1);
                }
                seenNum.add(numKey);
            }
        }
        catalog.push({
            id: item.id,
            index: item.index,
            pack: pack.id,
            packName: pack.name,
            packOrder: pack.order,
            packIndex: idx,
            kind: item.kind,
            group: item.group || pack.id,
            origId: item.orig_id == null ? null : String(item.orig_id),
            origNum: item.orig_num == null ? null : item.orig_num,
            scene: item.scene || null,
            timeMap: item.timeMap || null,
            name: item.name,
            meaning: item.meaning,
            prompt: item.prompt,
            timing: item.timing,
            specs: item.specs || [],
            source: item.source == null ? null : item.source
        });
    });
});

catalog.sort((a, b) => a.index - b.index);

const missing = catalog.filter((item) => !byId[item.pack]);
if (missing.length) {
    console.error('Unknown pack', missing.map((item) => item.id).join(', '));
    process.exit(1);
}

const code = `// Cutcipe catalog. Generated ${new Date().toISOString()}\nwindow.CUTCIPE_CATALOG = ${JSON.stringify(catalog, null, 2)};\nwindow.CUTCIPE_PACKS = ${JSON.stringify(taxonomy, null, 2)};\n`;
fs.writeFileSync(path.join(root, 'assets/catalog.js'), code);

const statsPath = path.join(root, 'api/v1/stats.json');
let previous = {};
if (fs.existsSync(statsPath)) {
    try {
        const parsed = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
        previous = parsed && parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {};
    } catch (err) {
        previous = {};
    }
}
const stats = {};
catalog.forEach((item) => {
    const row = previous[item.id] || {};
    const downloads = Number(row.downloads);
    const likes = Number(row.likes);
    stats[item.id] = {
        downloads: Number.isFinite(downloads) && downloads >= 0 ? Math.floor(downloads) : 0,
        likes: Number.isFinite(likes) && likes >= 0 ? Math.floor(likes) : 0
    };
});
fs.mkdirSync(path.dirname(statsPath), { recursive: true });
fs.writeFileSync(statsPath, JSON.stringify({ stats }, null, 2) + '\n');
console.log('catalog', catalog.length, 'items');
