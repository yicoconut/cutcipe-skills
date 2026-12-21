import { execFileSync } from 'node:child_process';
import { openSync, closeSync, writeSync, mkdtempSync, rmSync, renameSync } from 'node:fs';
import { resolve } from 'node:path';

const rate = 48000;
const tau = Math.PI * 2;
const tones = {
  quest: [62, 69, 74], progress: [81, 86], pickup: [79, 86, 91],
  achievement: [74, 78, 81, 88], complete: [69, 74, 78, 81, 86], experience: [76, 81, 85],
};

// Four-beat phrases in D major. The active quest adds a moving bass and a
// plucked counterline. Completion leaves room for the rising reward cue.
function score(events, duration, { mode, bpm }) {
  const notes = [];
  const beat = 60 / bpm;
  const harmony = [
    [38, 57, 62, 66, 76], [33, 57, 61, 64, 71],
    [35, 54, 59, 62, 69], [31, 55, 59, 62, 69],
    [38, 54, 57, 64, 69], [40, 55, 59, 62, 71],
    [31, 55, 59, 62, 74], [33, 57, 61, 64, 71],
  ];
  const melody = [
    [78, 81, 76, 74], [73, 76, 81, 83], [81, 78, 74, 71], [74, 78, 76, 71],
    [69, 74, 76, 81], [79, 78, 74, 71], [74, 79, 81, 83], [81, 76, 73, 69],
  ];
  function add(at, pitch, length, gain, voice, pan = 0) {
    if (at < duration) notes.push({ at, pitch, length, gain, voice, pan });
  }
  let cursor = 0;
  let active = false;
  let finish = -Infinity;
  for (let bar = 0; bar * 4 * beat < duration; bar++) {
    const start = bar * 4 * beat;
    const chord = harmony[bar % 8];
    chord.slice(1).forEach((p, i) => add(start + i * .03, p, 4.9 * beat, .046, 'pad', i % 2 ? -.5 : .5));
    add(start, chord[0], beat * 3.8, .092, 'bass');
    for (let tick = 0; tick < 8; tick++) {
      const at = start + tick * beat / 2;
      while (cursor < events.length && events[cursor].at <= at) {
        const event = events[cursor++];
        if (event.type === 'quest') active = true;
        if (['complete', 'achievement'].includes(event.type)) {
          active = false;
          finish = event.at;
        }
      }
      if (at - finish < .8) continue;
      const index = [0, 3, 4, 6].indexOf(tick);
      if (index >= 0 && (mode !== 'narration' || tick === 0 || tick === 4)) {
        const pitch = melody[bar % 8][index];
        add(at, pitch, 1.4, .102, 'keys', -.22);
        add(at + beat * .75, pitch, 1.2, .028, 'keys', .65);
      }
      if (mode === 'narration') continue;
      if (active && tick % 2) add(at, chord[1 + (tick - 1) / 2], .39, .056, 'wood', .35);
      if (active && tick === 4) add(at, chord[0] + 12, .8, .07, 'bass');
      if (mode === 'brisk' && tick % 2 === 0) add(at, chord[0] + 12, .22, .08, 'wood', -.35);
    }
  }
  for (const event of events) {
    if (event.sfx === false) continue;
    const win = ['complete', 'achievement'].includes(event.type);
    const gap = win ? .098 : .054;
    tones[event.type].forEach((pitch, i) => {
      add(event.at + gap * i, pitch, win ? .72 : .28, win ? .21 : .16, 'chime', (i % 2 ? .15 : -.15));
    });
    if (event.xp && event.type !== 'experience') add(event.at + (win ? .52 : .21), 93, .38, .11, 'chime');
  }
  return notes.sort((a, b) => a.at - b.at);
}

function synth(note, buffer, offset, volume) {
  const omega = tau * 440 * 2 ** ((note.pitch - 69) / 12) / rate;
  const start = Math.round(note.at * rate) - offset;
  const end = Math.min(buffer.length / 2, start + Math.floor(note.length * rate));
  const gain = volume * note.gain;
  const attack = note.voice === 'pad' ? .36 : note.voice === 'bass' ? .023 : .004;
  for (let i = Math.max(0, start); i < end; i++) {
    const phase = (i - start) * omega;
    const t = (i - start) / rate;
    const fade = Math.min(1, t / attack, (note.length - t) / .06);
    let wave = Math.sin(phase);
    switch (note.voice) {
      case 'pad':
        wave = (wave + Math.sin(phase * 1.003)) * .5 * Math.min(1, note.length - t);
        break;
      case 'bass':
        wave = (wave + .18 * Math.sin(2 * phase)) * Math.exp(-t * 1.1);
        break;
      case 'wood':
        wave = (wave + .35 * Math.sin(3 * phase)) * Math.exp(-t * 12);
        break;
      case 'keys':
        wave = (wave + .21 * Math.sin(phase * 2.01) * Math.exp(-t * 8)) * Math.exp(-t * 3.7);
        break;
      case 'chime':
        wave = (wave + .25 * Math.sin(3 * phase) + .12 * Math.sin(5 * phase)) * Math.exp(-t * 7);
        break;
    }
    buffer[2 * i] += gain * fade * wave * (1 - note.pan);
    buffer[2 * i + 1] += gain * fade * wave * (1 + note.pan);
  }
}

// Stream one second at a time so long footage doesn't need a full PCM buffer in RAM.
function writeStem(path, notes, duration, volume) {
  const fd = openSync(path, 'w');
  let cursor = 0;
  const samples = Math.round(duration * rate);
  try {
    for (let offset = 0; offset < samples; offset += rate) {
      const data = new Float32Array(2 * Math.min(rate, samples - offset));
      while (cursor < notes.length && notes[cursor].at + notes[cursor].length <= offset / rate) cursor++;
      for (let j = cursor; j < notes.length && notes[j].at < offset / rate + 1; j++) {
        synth(notes[j], data, offset, volume);
      }
      const bytes = Buffer.from(data.buffer);
      for (let n = 0; n < bytes.length;) n += writeSync(fd, bytes, n);
    }
  } finally {
    closeSync(fd);
  }
}

export function soundtrack(project, plan, duration, hasSource) {
  const { music, effects } = plan.audio;
  for (const gain of [music, effects]) {
    if (!Number.isFinite(gain) || gain < 0 || gain > 1) throw new Error('music 与 effects 范围是 0 到 1');
  }
  const source = 'assets/source.webm';
  const wantCues = effects && plan.sorted.some(e => e.sfx !== false);
  if (!music && !wantCues) return hasSource ? source : null;
  const folder = mkdtempSync(resolve(project, 'assets/hud-mix-'));
  try {
    const notes = score(plan.sorted, duration, plan.audio);
    const args = ['-v', 'error', '-y'];
    const filters = [];
    const layers = [];
    let index = 0;
    function stem(name, list, volume) {
      const path = resolve(folder, name + '.raw');
      writeStem(path, list, duration, volume);
      args.push('-f', 'f32le', '-ar', String(rate), '-ac', '2', '-i', path);
      return '[' + index++ + ':a]';
    }
    if (music) {
      const track = stem('music', notes.filter(n => n.voice !== 'chime'), music);
      const fade = Math.min(duration / 3, 1.15);
      filters.push(`${track}afade=t=in:d=0.17,afade=t=out:st=${duration - fade}:d=${fade}[bed]`);
      layers.push('[bed]');
    }
    if (wantCues) layers.push(stem('cues', notes.filter(n => n.voice === 'chime'), effects));
    if (hasSource) {
      args.push('-i', resolve(project, source));
      const split = music ? ',asplit=2[original][key]' : '[original]';
      filters.push(`[${index}:a:0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=duration=${duration}${split}`);
      if (music) {
        filters.push('[bed][key]sidechaincompress=threshold=0.025:ratio=5:attack=12:release=380:makeup=1[quiet]');
        layers[0] = '[quiet]';
      }
      layers.push('[original]');
    }
    filters.push(`${layers.join('')}amix=inputs=${layers.length}:normalize=0:duration=longest,alimiter=limit=0.88:level=0:latency=1[out]`);
    const file = resolve(folder, 'mix.wav');
    execFileSync('ffmpeg', [...args, '-filter_complex', filters.join(';'), '-map', '[out]', '-t', String(duration), file]);
    renameSync(file, resolve(project, 'assets/hud-mix.wav'));
    return 'assets/hud-mix.wav';
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}
