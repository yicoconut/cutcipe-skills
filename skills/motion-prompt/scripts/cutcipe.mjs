// The Cutcipe gallery has its own ID namespace. No network or upstream cache.
import { readFileSync } from 'node:fs';

const ref = name => new URL('../references/' + name, import.meta.url);
const rows = JSON.parse(readFileSync(ref('cutcipe.json'), 'utf8'));
const packs = [...new Set(rows.map(row => row.pack))];
const home = 'https://cutcipe.com/';
const repo = 'https://github.com/yicoconut/cutcipe-skills';
const pad = n => String(n).padStart(3, '0');

const help = `Cutcipe Motion Prompt · ${rows.length} offline effects · ${home}
Usage: node motion-prompt.mjs <command> [--lang en|zh]
  get 003 215 377         prompt + pack/cell reference for up to eight Cutcipe IDs
  prompt caption-bilingual    prompt only (accepts 3, 003, "#003", slug or Cutcipe URL)
  list [--pack caption,beat]  packs or matching effects
  search <words...> [--pack <name>] [--limit N]   Chinese / English search
  kit <pack>              shared Canvas demo bundle with notices
  info                    version and counts
  pick                    open the gallery and copy selected instructions manually
  --out <dir>             save get, prompt or kit to files
Use --upstream only with original Motion Prompt IDs. See --upstream --help.`;

function lookup(value) {
  if (value.startsWith(home)) value = new URL(value).hash;
  const token = value.replace(/^#/, '');
  return /^\d{1,3}$/.test(token)
    ? rows.find(r => r.index === Number(token))
    : rows.find(r => r.id === token);
}

function prompt(row, lang) {
  const zh = lang === 'zh';
  const talking = row.sceneId === 'talking-head';
  const title = '#' + pad(row.index) + ' ' + (zh ? row.name.zh + ' / ' : '') + row.name.en;
  const lines = zh ? [
    talking ? '请把下面的手法应用到这条竖屏口播。保留安全区和缓动。' :
      '请把下面的手法应用到当前剪辑素材。保留原片画幅，把效果位置调整到素材的安全区。',
    '成片时长以实际素材和剪辑后的时间线为准。字幕覆盖完整口播，逐句对齐实际语音的起止时间。逐字或逐词效果跟随实际语音。动效在对应的语句、镜头切点或节拍触发，下方时间值以该段动作的起点为参照。',
    'Cutcipe Skill 仓库：' + repo, '', title, '类型：' + (row.kind === 'overlay' ? '贴图' : '原片'),
    ...(talking ? [
      '画面：竖屏 9:16，1080×1920，30fps。',
      '安全区：图形保持在 x 72–900、y 288–1480。底部 440px 和右侧 180px 留给平台界面。不要挡住脸，字放在下巴以下。'
    ] : []),
    '时机：' + row.timing.zh, row.meaning.zh, row.prompt.zh, '规格：'
  ] : [
    talking ? 'Apply the moves below to this vertical talking-head video. Preserve the safe zone and easing.' :
      'Apply these moves to the current footage. Keep the source aspect ratio and adapt each effect to its safe area.',
    'Use the source footage and the edited timeline to determine the final runtime. Caption the full spoken content, aligning each line to its actual speech start and end. Align word and character effects to the speech. Cue each effect on the relevant phrase, cut, or beat. Treat the timings below as relative to that section.',
    'Cutcipe skill repository: ' + repo, '', title, 'Kind: ' + (row.kind === 'overlay' ? 'Overlay' : 'Footage'),
    ...(talking ? [
      'Format: vertical 9:16, 1080x1920, 30fps.',
      'Safe zone: keep graphics inside x 72-900 and y 288-1480. Leave the bottom 440px and the right 180px clear for platform UI. Do not cover the face. Keep type below the chin.'
    ] : []),
    'Timing: ' + row.timing.en, row.meaning.en, row.prompt.en, 'Specs:'
  ];
  return [...lines, ...row.specs.map(s => '- ' + s[lang])].join('\n') + '\n';
}

function guide(row, lang) {
  const cell = `Cutcipe.get("${row.pack}").cells[${row.packIndex}]`;
  return [
    '', `${row.sceneId} · ${home}#${pad(row.index)} · slug: ${row.id}`,
    lang === 'zh' ? '画布参考实现及许可证见 references/cutcipe-renderers.js。样例时间轴仅用于预览，请依原片和实际口播重排。' :
      'Canvas demo and notices in references/cutcipe-renderers.js. Retarget preview timing to the real footage and speech.',
    `${cell}(ctx, 1080, 1920, cueSeconds, { video, plateA, stills });`,
    ...(row.timeMap === 'ramp' ? ['video.currentTime = CutcipeKit.rampTime(cueSeconds); // before drawing'] : []),
    ''
  ].join('\n');
}

export async function run({ flags, command, args }, { emit, openBrowser, CliError, EXIT, MAX_GET }) {
  const fail = (message, code = EXIT.USAGE) => { throw new CliError(code, message); };
  if (flags.version) return console.log('Cutcipe 1.0.1');
  if (!command || command === 'help' || flags.help) return console.log(help);
  const lang = flags.lang || (/\p{Script=Han}/u.test(args.join(' ')) ? 'zh' : 'en');
  if (!['zh', 'en'].includes(lang)) fail('Use --lang zh or en for Cutcipe. Japanese: --upstream --lang ja.');
  const filter = flags.pack ? flags.pack.split(',') : [];
  for (const p of filter) if (!packs.includes(p)) fail('Unknown Cutcipe pack: ' + p, EXIT.NOT_FOUND);
  switch (command) {
    case 'info':
      return console.log(`Cutcipe · ${rows.length} effects · ${packs.length} packs · offline · ${repo}`);
    case 'pick':
      console.log(home);
      if (!flags['no-open']) await openBrowser(home);
      return console.log(lang === 'zh' ? '选择动效并复制提示词，粘贴到当前对话。' :
        'Choose an effect, copy its prompt and paste it into this chat.');
    case 'search':
    case 'list': {
      const all = rows.filter(r => !filter.length || filter.includes(r.pack));
      if (command === 'list' && !filter.length) {
        for (const p of packs) {
          const group = rows.filter(r => r.pack === p);
          console.log(`${p} · ${group[0].packName[lang]} (${group.length})`);
        }
        return;
      }
      let matches = all;
      if (command === 'search') {
        if (!args.length) fail('search needs one or more words.');
        const words = args.join(' ').toLowerCase().trim().split(/\s+/);
        const limit = Number(flags.limit || 10);
        if (!Number.isSafeInteger(limit) || limit <= 0) fail('--limit must be a positive integer.');
        matches = all.map(row => {
          const title = [row.id, ...Object.values(row.name)].join(' ').toLowerCase();
          const body = [...Object.values(row.meaning), ...Object.values(row.prompt)].join(' ').toLowerCase();
          const score = words.reduce((n, w) => n + (title.includes(w) ? 3 : body.includes(w) ? 1 : 0), 0);
          return { row, score };
        }).filter(entry => entry.score).sort((a, b) => b.score - a.score).slice(0, limit).map(entry => entry.row);
        if (!matches.length) fail('No matching Cutcipe effects.', EXIT.NOT_FOUND);
      }
      for (const r of matches) console.log(`#${pad(r.index)} ${r.name[lang]} · ${r.id} · ${r.sceneId} / ${r.pack}`);
      return;
    }
    case 'kit':
      if (args.length !== 1 || !packs.includes(args[0])) fail('kit needs a Cutcipe pack, e.g. kit caption.');
      // Port helpers are shared across packs. Emit one complete browser script with its attribution.
      return emit([{ name: 'kit-' + args[0] + '.js', text: readFileSync(ref('cutcipe-renderers.js'), 'utf8') }], flags.out);
    case 'get':
    case 'prompt': {
      if (!args.length || args.length > MAX_GET) fail(`${command} needs 1–${MAX_GET} Cutcipe IDs.`);
      const files = args.map(id => {
        const row = lookup(id);
        if (!row) fail('Unknown Cutcipe effect: ' + id, EXIT.NOT_FOUND);
        const suffix = command === 'get' ? row.id : 'prompt';
        return { name: pad(row.index) + '-' + suffix + '.txt',
          text: prompt(row, lang) + (command === 'get' ? guide(row, lang) : '') };
      });
      return emit(files, flags.out);
    }
    default: fail('Unknown command. Run with --help.');
  }
}
