import { itemIcons } from './icons.mjs';

const types = {
  quest: ['领取任务', 2.6, 'top-left'],
  progress: ['任务进度', 1.6, 'top-right'],
  complete: ['任务完成', 2.8, 'top-right'],
  achievement: ['解锁成就', 2.8, 'top-right'],
  experience: ['获得体验', 2.4, 'bottom-left'],
  pickup: ['拾取物品', 1.8, 'top-right'],
};
const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
const positive = value => Number.isSafeInteger(value) && value > 0;
const text = value => typeof value === 'string' && value.trim() !== '';

function normalize(event, index, duration) {
  const name = '事件 ' + (index + 1);
  if (typeof event?.type !== 'string' || !Object.hasOwn(types, event.type)) {
    throw new Error(name + ' 的 type 无效');
  }
  const [label, seconds, corner] = types[event.type];
  const entry = { duration: seconds, position: corner, detail: '', ...event, name, label };
  if (!text(entry.title) || !text(entry.evidence) || typeof entry.detail !== 'string') {
    throw new Error(name + ' 需要 title 和 evidence，detail 为可选文本');
  }
  if (!Number.isFinite(entry.at) || entry.at < 0 || !Number.isFinite(entry.duration) ||
      entry.duration < 0.9 || entry.at + entry.duration > duration + 0.0001) {
    throw new Error(`${name} 时间越界或时长小于 0.9 秒。视频时长 ${duration} 秒`);
  }
  if (!positions.includes(entry.position)) throw new Error(name + ' 的 position 无效');
  if (entry.xp !== undefined && !positive(entry.xp)) throw new Error(name + ' 的 xp 需为正整数');
  if (entry.sfx !== undefined && typeof entry.sfx !== 'boolean') throw new Error(name + ' 的 sfx 需为布尔值');
  // Clip lengths are derived from the validated duration or the next state.
  delete entry.length;
  return entry;
}

export function plan(input, duration) {
  const { events, initialXp = 0, audio = {} } = Array.isArray(input) ? { events: input } : input ?? {};
  if (!Array.isArray(events) || !events.length) throw new Error('请填写 events 事件数组');
  const legacy = Array.isArray(input) && events.every(event =>
    ['quest', 'experience', 'achievement'].includes(event?.type) && event.questId === undefined);
  if (!Number.isSafeInteger(initialXp) || initialXp < 0) throw new Error('initialXp 需为非负整数');
  if (!audio || typeof audio !== 'object' || Array.isArray(audio)) throw new Error('audio 需为配置对象');
  const sorted = events.map((event, i) => normalize(event, i, duration)).sort((a, b) => a.at - b.at);
  const cards = [];
  const tracker = [];
  const pack = [];
  const items = new Map();
  const ids = new Set();
  let active;
  let xp = initialXp;
  const showItems = sorted.some(event => event.type === 'pickup');
  const showXp = initialXp > 0 || sorted.some(event => event.xp);
  if (!legacy && (showItems || showXp)) pack.push({ at: 0, items: [], xp, previous: xp });

  for (const event of sorted) {
    const { type, questId, name, title, at } = event;
    const tracked = type === 'quest' && (questId !== undefined || event.total !== undefined);
    if (tracked) {
      if (!text(questId) || ids.has(questId) || !positive(event.total) || active) {
        throw new Error(name + ' 需要唯一的 questId、正整数 total，且上一任务需先完成');
      }
      ids.add(questId);
      active = { questId, title, total: event.total, current: 0 };
      tracker.push({ ...active, at, type, detail: event.detail, duration: event.duration });
    } else if (type === 'progress' || type === 'complete') {
      if (!active || active.questId !== questId) throw new Error(name + ' 找不到对应的进行中任务');
      const current = type === 'complete' ? active.total : event.current;
      if (!positive(current) || current <= active.current || current > active.total ||
          (type === 'progress' && current === active.total)) {
        throw new Error(name + ' 进度须递增，最后一步使用 complete');
      }
      active.current = current;
      tracker.push({ ...active, at, type, detail: title, duration: event.duration });
      if (type === 'complete') active = null;
    }

    if (!tracked && type !== 'progress') {
      const last = cards.at(-1);
      if (last && at < last.at + last.duration - 0.0001) {
        throw new Error(last.name + ' 与 ' + name + ' 的弹窗重叠，请缩短弹窗时长');
      }
      cards.push(event);
    }
    if (legacy || (!event.xp && type !== 'pickup')) continue;
    let slot = -1;
    if (type === 'pickup') {
      const { icon = 'pack', count = 1 } = event;
      if (!itemIcons.includes(icon) || !positive(count)) throw new Error(name + ' 物品图标或数量无效');
      const item = items.get(title);
      if (item && item.icon !== icon) throw new Error(name + ' 同名物品应使用相同图标');
      slot = item?.slot ?? items.size;
      if (slot >= 5) throw new Error(name + ' 超过五种物品，请精简本段拾取事件');
      items.set(title, { icon, slot, count: (item?.count ?? 0) + count });
    }
    const previous = xp;
    xp += event.xp ?? 0;
    if (!Number.isSafeInteger(xp)) throw new Error(name + ' 累计经验越界');
    const last = pack.at(-1);
    if (last.at === at) pack.pop();
    pack.push({
      at, xp, previous: last.at === at ? last.previous : previous,
      slot: slot >= 0 ? slot : last.slot, pickup: type === 'pickup' || (last.at === at && last.pickup),
      items: [...items.values()],
    });
  }
  for (const track of [tracker, pack]) {
    track.forEach((frame, index) => {
      const next = track[index + 1]?.at ?? duration;
      const end = frame.type === 'complete' ? Math.min(next, frame.at + frame.duration) : next;
      frame.length = end - frame.at;
      if (frame.length <= 0) throw new Error('同一任务的状态变化需要不同的时间点');
    });
  }
  const mode = audio.mode ?? 'explore';
  const presets = {
    explore: { music: .7, effects: .8, bpm: 92 },
    narration: { music: .32, effects: .42, bpm: 76 },
    brisk: { music: .72, effects: .8, bpm: 116 },
  };
  if (typeof mode !== 'string' || !Object.hasOwn(presets, mode)) {
    throw new Error('audio.mode 请选择 explore、narration 或 brisk');
  }
  const preset = presets[mode];
  return {
    sorted, tracker, cards, pack, showItems, showXp,
    audio: {
      mode, bpm: preset.bpm,
      music: legacy ? 0 : audio.music ?? preset.music,
      effects: legacy ? 0 : audio.effects ?? preset.effects,
    },
  };
}
