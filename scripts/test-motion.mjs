// node scripts/test-motion.mjs [--site <homepage checkout>] [--browser]
// A clean install of the skill alone must resolve every gallery number offline.
import './cutcipe-motion.mjs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const project = mkdtempSync(join(tmpdir(), 'cutcipe-test-'));
const install = join(project, '.agents/skills/motion-prompt');
const cli = join(install, 'scripts/motion-prompt.mjs');
const read = path => readFileSync(path, 'utf8');
const call = (...args) => execFileSync(process.execPath, [cli, ...args], {
  cwd: project, encoding: 'utf8', stdio: 'pipe', timeout: 15000,
  env: { ...process.env, MOTION_PROMPT_BASE: join(project, 'missing'), MOTION_PROMPT_CACHE: join(project, 'empty') },
});

try {
  cpSync(join(root, 'skills/motion-prompt'), install, { recursive: true });
  const rows = JSON.parse(read(join(install, 'references/cutcipe.json')));
  assert(call('info').includes(rows.length + ' effects'));
  assert(call('search', '双语字幕').startsWith('#003 双语字幕'));
  assert(call('get', '#003').includes('#003 Bilingual captions'));
  assert.equal(call('get', '3'), call('get', 'https://cutcipe.com/#caption-bilingual'));
  assert(call('get', '215').includes('#215 Assemble Then Type Flyin'));
  assert(call('get', '327').includes('/#327 · slug: lr-007'));
  assert.equal(call('get', '003'), call('get', 'https://cutcipe.com/?lang=zh#003'));
  assert(call('list', '--pack', 'caption').includes('#003'));
  assert(call('--upstream', '--help').includes('showheyohtaki'));
  for (const invalid of ['000', String(rows.length + 1), 'nonsense', 'https://example.org/#003']) {
    assert.throws(() => call('get', invalid), e => e.status === 1 && e.stderr.includes('Unknown Cutcipe effect'));
  }
  const output = join(project, 'output');
  for (const lang of ['zh', 'en']) {
    for (let n = 0; n < rows.length; n += 8) {
      const chunk = rows.slice(n, n + 8);
      const num = r => String(r.index).padStart(3, '0');
      call('get', ...chunk.map(num), '--lang', lang, '--out', output);
      call('prompt', ...chunk.map(r => r.id), '--lang', lang, '--out', output);
      for (const r of chunk) {
        const spec = read(join(output, num(r) + '-' + r.id + '.txt'));
        const prompt = read(join(output, num(r) + '-prompt.txt'));
        assert(spec.startsWith(prompt), r.id);
        assert(spec.includes('Cutcipe.get("' + r.pack + '").cells[' + r.packIndex + ']'), r.id);
        assert(spec.includes(r.sceneId + ' · https://cutcipe.com/#' + num(r) + ' · slug: ' + r.id), r.id);
        assert(prompt.includes('#' + num(r) + ' ' + r.name[lang]), r.id);
        for (const part of [r.prompt, r.timing, r.meaning, ...r.specs]) assert(prompt.includes(part[lang]), r.id);
        assert(!/循环\s*5\s*秒|5[- ]second loop|loop (for )?5\s*s/i.test(prompt), r.id);
      }
    }
    console.log(lang, rows.length, 'numeric get + slug prompt pairs passed');
  }
  call('kit', 'caption', '--out', output);
  const bundle = join(output, 'kit-caption.js');
  assert.equal(read(bundle), read(join(install, 'references/cutcipe-renderers.js')));
  if (process.argv.includes('--browser')) await testCanvas(rows, bundle);
} finally {
  rmSync(project, { recursive: true, force: true });
}

// Optional integration check using Playwright and Chrome. No external requests or real user media.
async function testCanvas(rows, bundle) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.addScriptTag({ path: bundle });
    const frames = await page.evaluate(effects => {
      const canvas = document.createElement('canvas');
      canvas.width = 216;
      canvas.height = 384;
      const ctx = canvas.getContext('2d');
      const video = document.createElement('canvas');
      video.width = video.videoWidth = 1080;
      video.height = video.videoHeight = 1920;
      video.readyState = 4;
      const source = video.getContext('2d');
      source.fillStyle = '#3056a0';
      source.fillRect(0, 0, 1080, 1920);
      source.fillStyle = '#ffc557';
      source.fillRect(150, 500, 600, 600);
      let count = 0;
      for (const row of effects) {
        const cell = window.Cutcipe.get(row.pack).cells[row.packIndex];
        for (const t of [0.65, 2.4, 4.3]) {
          ctx.reset();
          ctx.scale(0.2, 0.2);
          video.currentTime = t;
          try { cell(ctx, 1080, 1920, t, { video, plateA: video, stills: {} }); }
          catch (err) { throw Error(row.id + ' at ' + t + 's: ' + err.message); }
          count++;
        }
      }
      return count;
    }, rows.map(({ id, pack, packIndex }) => ({ id, pack, packIndex })));
    assert.deepEqual(errors, []);
    assert.equal(frames, rows.length * 3);
    console.log(frames, 'Chrome Canvas frame calls passed');
  } finally {
    await browser.close();
  }
}
