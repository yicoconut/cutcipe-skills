import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { icons } from './icons.mjs';
import { plan } from './events.mjs';
import { soundtrack } from './audio.mjs';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => value.replace(/[&<>"']/g, (char) => ENTITIES[char]);

function prepareAssets(project) {
  const deps = resolve(project, 'node_modules');
  const output = resolve(project, 'assets/hud-deps');
  const gsap = resolve(deps, 'gsap/dist/gsap.min.js');
  const typefaces = [
    { pkg: '@fontsource-variable/noto-sans-sc', stylesheet: 'index.css', folder: 'noto-sc' },
    { pkg: '@fontsource/ibm-plex-mono', stylesheet: 'latin-700.css', folder: 'plex-mono' },
  ];
  if (!statSync(gsap, { throwIfNoEntry: false }) || typefaces.some(({ pkg, stylesheet }) =>
    !statSync(resolve(deps, pkg, stylesheet), { throwIfNoEntry: false }))) {
    throw new Error('请先在工程目录安装技能文档列出的 GSAP 和字体包');
  }

  mkdirSync(output, { recursive: true });
  copyFileSync(gsap, resolve(output, 'gsap.min.js'));
  return typefaces.map(({ pkg, stylesheet, folder }) => {
    const location = resolve(deps, pkg);
    const destination = resolve(output, folder);
    mkdirSync(destination, { recursive: true });
    copyFileSync(resolve(location, 'LICENSE'), resolve(destination, 'LICENSE'));
    const css = readFileSync(resolve(location, stylesheet), 'utf8');
    return css.replace(/url\(\.\/files\/([^)]+)\)/g, (_, filename) => {
      copyFileSync(resolve(location, 'files', filename), resolve(destination, filename));
      return `url('assets/hud-deps/${folder}/${filename}')`;
    });
  }).join('\n');
}

function probe(project) {
  const path = resolve(project, 'assets/source.webm');
  if (!statSync(path, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`请先准备代理片 ${path}`);
  }
  const info = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-show_streams', '-show_format', '-of', 'json', path,
  ], { encoding: 'utf8' }));
  const video = info.streams.find((stream) => stream.codec_type === 'video' && !stream.disposition.attached_pic);
  const audio = info.streams.find((stream) => stream.codec_type === 'audio');
  const duration = Number(video?.duration ?? info.format?.duration);
  if (!video?.width || !video.height || !Number.isFinite(duration) || duration <= 0) {
    throw new Error('ffprobe 无法读取有效的视频尺寸和时长');
  }
  const audioDuration = Number(audio?.duration);
  return {
    width: video.width,
    height: video.height,
    duration,
    audioDuration: audio ? Math.min(duration, audioDuration > 0 ? audioDuration : duration) : 0,
  };
}


function clip(id, track, classes, frame, body) {
  return `<aside id="${id}" class="clip hud-layer ${classes}" data-track-index="${track}" data-hold="${frame.duration ?? 0}"
    data-start="${frame.at}" data-duration="${frame.length ?? frame.duration}">
    <span class="scene-content">${body}</span>
  </aside>`;
}

function sprite(name) {
  return `<span class="sprite ${name}" aria-hidden="true"></span>`;
}

function renderCard(event, index) {
  const win = event.type === 'complete' || event.type === 'achievement';
  const icon = win ? 'achievement' : event.type === 'pickup' ? event.icon ?? 'pack' : event.type;
  const detail = event.detail ? `<span class="detail">${escape(event.detail)}</span>` : '';
  const xp = event.xp ? `<b class="gain">+${event.xp} XP</b>` : '';
  const count = event.type === 'pickup' ? ` ×${event.count ?? 1}` : '';
  const label = win ? '解锁成就' : event.label;
  const stars = win ? '<i class="spark"></i>'.repeat(5) : '';
  return clip('event-' + index, 2, 'card ' + event.position + (win ? ' win' : ''), event,
    `<span class="wood toast"><span class="panel">
      <span class="portrait-icon">${sprite(icon)}</span>
      <span class="copy"><span class="meta">${label}${xp}</span>
        <strong>${escape(event.title)}${count}</strong>${detail}</span>
    </span>${stars}</span>`);
}

function renderTracker(frame, index) {
  const done = frame.type === 'complete';
  let label = done ? '任务完成' : '任务追踪';
  if (frame.type === 'quest') {
    label = '<span class="switch"><span>领取任务</span><span>任务追踪</span></span>';
  }
  const detail = frame.detail && !done ? `<span class="hint">${escape(frame.detail)}</span>` : '';
  return clip('task-' + index, 3, 'task ' + frame.type, frame,
    `<span class="wood tracker">
      <span class="row">${sprite(done ? 'check' : 'quest')}
        <span class="copy"><span class="meta">${label}</span><strong>${escape(frame.title)}</strong></span>
        <b class="counter">${frame.current}/${frame.total}</b>
      </span>
      <span class="meter"><i style="width:${100 * frame.current / frame.total}%"></i></span>
    </span>${detail}`);
}

function renderPack(frame, index, state, goal) {
  const slots = Array.from({ length: 5 }, (_, i) => {
    const item = frame.items[i];
    const number = item?.count > 1 ? `<b>${item.count}</b>` : '';
    const selected = frame.slot === i ? ' selected' : '';
    return `<span class="slot${selected}">${item ? sprite(item.icon) : ''}${number}</span>`;
  });
  const items = state.showItems ? `<span class="items">${slots.join('')}</span>` : '';
  const xp = state.showXp ? `<span class="xp"><b>${frame.xp} XP</b>
    <span class="meter"><i data-from="${frame.xp ? frame.previous / frame.xp : 1}" style="width:${100 * frame.xp / goal}%"></i></span>
    </span>` : '';
  return clip('bag-' + index, 4, 'bag' + (frame.pickup ? ' picked' : ''), frame,
    `<span class="dock">${items}${xp}</span>`);
}

function main() {
  const [project, eventsPath] = process.argv.slice(2);
  if (!project || !eventsPath) throw new Error('用法 node build.mjs <工程目录> <events.json>');
  const { width, height, duration, audioDuration } = probe(project);
  const state = plan(JSON.parse(readFileSync(eventsPath, 'utf8')), duration);
  const template = readFileSync(new URL('../assets/hud.html', import.meta.url), 'utf8');
  const fonts = prepareAssets(project);
  const audio = soundtrack(project, state, duration, audioDuration > 0);
  const length = audio === 'assets/source.webm' ? audioDuration : duration;
  const goal = Math.max(50, Math.ceil((state.pack.at(-1)?.xp ?? 0) / 50) * 50);
  const tokens = {
    FONTS: fonts, ICONS: icons,
    WIDTH: width, HEIGHT: height, DURATION: duration,
    UNIT: Math.min(width, height) / 1080,
    ORIENTATION: [height / width > 1.4 ? 'portrait' : 'landscape',
      width / height < 1.2 && height / width <= 1.4 ? 'compact' : '',
      state.tracker.length ? 'tracking' : '', state.pack.length ? 'equipped' : ''].join(' '),
    AUDIO: audio ? `<audio id="source-audio" class="clip" src="${audio}"
      data-start="0" data-duration="${length}" data-track-index="1" data-volume="1"></audio>` : '',
    EVENTS: [
      ...state.cards.map(renderCard),
      ...state.tracker.map(renderTracker),
      ...state.pack.map((frame, i) => renderPack(frame, i, state, goal)),
    ].join('\n'),
  };
  const html = template.replace(/\{\{([A-Z]+)\}\}/g, (_, key) => tokens[key]);
  writeFileSync(resolve(project, 'index.html'), html);
  console.log(`已生成 ${width}×${height}，${state.sorted.length} 个事件，${state.tracker.length} 次任务状态，${state.pack.length} 次背包状态`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
