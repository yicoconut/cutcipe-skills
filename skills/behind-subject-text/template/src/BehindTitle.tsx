import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  random,
} from 'remotion';
import cfg from './config.json';

// ---------- 字体 ----------
const fontFace = `@font-face{font-family:'TitleFont';src:url('${staticFile(
  cfg.fontFile,
)}');font-weight:900;font-display:block;}`;

const pad = (n: number) => String(n + 1).padStart(5, '0');

// ---------- 时间轴（帧） ----------
const OPEN_BAND = cfg.openBand ?? 10; // 0→10 宽银幕横条从中线拉开
const OPEN_FULL_FROM = cfg.openFullFrom ?? 22; // 22→52 横条展开到全画面
const OPEN_FULL_TO = cfg.openFullTo ?? 52;
const TITLE_FROM = cfg.titleFrom; // 大字开始掉落
const STAGGER = cfg.stagger ?? 3; // 每个字母间隔帧
const END_FADE = cfg.endFade ?? 14; // 结尾收黑

// 单个字母：从画面上方掉下来，带回弹 + 速度模糊
const Letter: React.FC<{ch: string; delay: number; dropFrom: number; size: number}> = ({
  ch,
  delay,
  dropFrom,
  size,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f = frame - delay;
  const p = spring({frame: f, fps, config: {damping: 11, stiffness: 140, mass: 0.9}});
  const pPrev = spring({frame: f - 1, fps, config: {damping: 11, stiffness: 140, mass: 0.9}});
  const vel = Math.abs(p - pPrev);
  const y = interpolate(p, [0, 1], [-dropFrom, 0]);
  const rot = interpolate(p, [0, 1], [(random(ch + delay) - 0.5) * 24, 0]);
  const blur = Math.min(vel * 60, 10);
  const stretch = 1 + Math.min(vel * 2.2, 0.35);
  return (
    <span
      style={{
        display: 'inline-block',
        transform: `translateY(${y}px) rotate(${rot}deg) scaleY(${stretch})`,
        transformOrigin: '50% 100%',
        filter: `blur(${blur}px)`,
        opacity: f < 0 ? 0 : 1,
        fontSize: size,
        lineHeight: 0.92,
      }}
    >
      {ch === ' ' ? ' ' : ch}
    </span>
  );
};

// 按镜头排版：每个镜头可以给大字不同的位置/缩放（换镜头后 10 帧内平滑过渡）
const titlePlacement = (frame: number) => {
  const shots: {from: number; top: number; scale: number}[] = cfg.titleShots ?? [{from: 0, top: cfg.titleTop, scale: 1}];
  let i = 0;
  for (let k = 0; k < shots.length; k++) if (frame >= shots[k].from) i = k;
  if (i === 0) return shots[0];
  const p = interpolate(frame, [shots[i].from, shots[i].from + 10], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic),
  });
  const a = shots[i - 1], b = shots[i];
  return {from: b.from, top: a.top + (b.top - a.top) * p, scale: a.scale + (b.scale - a.scale) * p};
};

// 逐帧字母位置模式（title_layout.py 生成）：每个镜头 line 横排 / ridge 沿轮廓排字
const LetterFrames: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, height} = useVideoConfig();
  const TF: {size: number; p: number[][]}[] = cfg.titleFrames;
  const starts: number[] = cfg.titleShotStarts;
  const letters: string[] = cfg.titleLetters;
  const f = Math.min(frame, TF.length - 1);
  let si = 0;
  starts.forEach((st, k) => { if (f >= st) si = k; });
  const cur = TF[f];
  const fadeOut = cfg.titleFadeOutAt ? interpolate(frame, [cfg.titleFadeOutAt, cfg.titleFadeOutAt + 15], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  return (
    <AbsoluteFill>
      {letters.map((ch, i) => {
        let [x, y, ang] = cur.p[i];
        let size = cur.size, blur = 0, stretch = 1, op = 1;
        if (si === 0) {
          // 第一个镜头：从画面上方掉落
          const d = TITLE_FROM + i * STAGGER;
          const cfgS = {damping: 11, stiffness: 140, mass: 0.9};
          const pr = spring({frame: f - d, fps, config: cfgS});
          const vel = Math.abs(pr - spring({frame: f - d - 1, fps, config: cfgS}));
          y = y - height * 0.75 * (1 - pr);
          ang = ang + (random(ch + i) - 0.5) * 24 * (1 - pr);
          blur = Math.min(vel * 60, 10); stretch = 1 + Math.min(vel * 2.2, 0.35);
          op = f < d ? 0 : 1;
        } else {
          // 换镜头：从上一镜头的位置滑到新的排版位置（逐字错开）
          const st = starts[si];
          const prev = TF[st - 1];
          const t = interpolate(f, [st + i * 0.6, st + i * 0.6 + 14], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
          const [px, py, pa] = prev.p[i];
          x = px + (x - px) * t; y = py + (y - py) * t; ang = pa + (ang - pa) * t;
          size = prev.size + (cur.size - prev.size) * t;
        }
        return (
          <span key={i} style={{
            position: 'absolute', left: 0, top: 0, fontSize: size, lineHeight: 1,
            fontFamily: 'TitleFont, serif', fontWeight: 900, color: cfg.titleColor,
            textShadow: '0 4px 22px rgba(0,0,0,0.35)', opacity: op * fadeOut, filter: blur ? `blur(${blur}px)` : undefined,
            transform: `translate(${x}px, ${y}px) translate(-50%, -78%) rotate(${ang}deg) scaleY(${stretch})`,
            transformOrigin: '50% 78%', whiteSpace: 'pre',
          }}>{ch}</span>
        );
      })}
    </AbsoluteFill>
  );
};

const TitleLayer = LetterFrames;

// 胶片颗粒
const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{mixBlendMode: 'overlay', opacity: 0.22, pointerEvents: 'none'}}>
      <svg width="100%" height="100%">
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 24} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

export const BehindTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();

  // 推镜头：全片缓慢推近
  const push = interpolate(frame, [0, durationInFrames], [1.0, cfg.pushTo], {
    easing: Easing.bezier(0.33, 0, 0.2, 1),
  });
  // 字比人稍远：推得慢一点，产生纵深视差
  const pushText = push; // 字跟画面同步推，保证贴合轮廓

  // 字母全部落地后的轻微镜头震动
  const totalLetters = (cfg.titleLetters ?? cfg.titleLines.join('').split('')).length;
  const landAt = TITLE_FROM + (totalLetters - 1) * STAGGER + 8;
  const shakeT = frame - landAt;
  const shake = shakeT >= 0 && shakeT < 10 ? (1 - shakeT / 10) * 6 : 0;
  const sx = shake * (random('x' + frame) - 0.5) * 2;
  const sy = shake * (random('y' + frame) - 0.5) * 2;

  const origin = `${cfg.focusX * 100}% ${cfg.focusY * 100}%`;
  const world = (s: number): React.CSSProperties => ({
    transform: `translate(${sx}px, ${sy}px) scale(${s})`,
    transformOrigin: origin,
  });

  // 电影式展开：中线 → 宽银幕横条 → 全画面；结尾收回
  const bandH = width / 2.39;
  const openBand = interpolate(frame, [0, OPEN_BAND], [0, bandH], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const openFull = interpolate(frame, [OPEN_FULL_FROM, OPEN_FULL_TO], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const visible = openBand + (height - bandH) * openFull;
  const closeEnd = END_FADE <= 0 ? 1 : interpolate(frame, [durationInFrames - END_FADE, durationInFrames - 1], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const barH = cfg.bars === false ? 0 : Math.max(0, (height - visible * closeEnd) / 2);

  const bg = staticFile(`${cfg.bgDir}/${pad(frame)}.jpg`);
  const fg = staticFile(`${cfg.fgDir}/${pad(frame)}.png`);

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <style>{fontFace}</style>

      {/* 画面主体：背景 → 大字 → 人像（调色/暗角/颗粒统一在 ffmpeg 后期做，避免浏览器合成花屏） */}
      <AbsoluteFill style={world(push)}>
        <Img src={bg} style={{width: '100%', height: '100%'}} />
      </AbsoluteFill>
      <AbsoluteFill style={world(pushText)}>
        <TitleLayer />
      </AbsoluteFill>
      {cfg.fgDir ? (
        <AbsoluteFill style={world(push)}>
          <Img src={fg} style={{width: '100%', height: '100%'}} />
        </AbsoluteFill>
      ) : null}

      {/* 宽银幕黑边 */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: barH, background: 'black'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: barH, background: 'black'}} />

    </AbsoluteFill>
  );
};
