"""
按画面轮廓排大字：为每个镜头算出每个字母的位置（逐帧），写进 src/config.json。

两种排版模式（每个镜头选一种）：
  line   一行横排：给 width（占画面宽）和 baseline（基线高度，占画面高，一般贴近地平线/人物肩部）
  ridge  沿轮廓排字：自动找天空和山/树/建筑的分界线（逐帧跟踪），字母沿这条曲线排列并随切线旋转，
         给 x0/x1（沿轮廓的起止范围）和 lift（字离轮廓的距离，占字号）

用法：python3 title_layout.py --spec title_spec.json
title_spec.json 示例：
{ "title": "GRIFFITH OBSERVATORY",
  "shots": [ {"from": 0,  "mode": "line",  "width": 0.75, "baseline": 0.535},
             {"from": 42, "mode": "ridge", "x0": 0.50, "x1": 0.98, "lift": 0.35} ] }
"""
import argparse, json, os, glob
import numpy as np
from PIL import Image
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument('--spec', required=True); a = ap.parse_args()
spec = json.load(open(a.spec))
cfgp = os.path.join(ROOT, 'src', 'config.json'); cfg = json.load(open(cfgp))
W, H, N = cfg['width'], cfg['height'], cfg['frames']
title = spec['title'].upper() if cfg['fontFile'].endswith('title.woff2') else spec['title']

# 中文字体按本次标题重新子集化（prepare.py 时的标题可能不同）
if not cfg['fontFile'].endswith('title.woff2'):
    from fontTools import subset
    srcf = 'NotoSerifSC-Black.otf' if 'classic' in cfg['fontFile'] else 'jf-openhuninn.ttf'
    opts = subset.Options(); opts.layout_features = ['*']
    ft = subset.load_font(os.path.join(ROOT, 'fonts_src', srcf), opts)
    sb = subset.Subsetter(opts); sb.populate(text=title + ' '); sb.subset(ft)
    subset.save_font(ft, os.path.join(ROOT, 'public', cfg['fontFile']), opts)
font = TTFont(os.path.join(ROOT, 'public', cfg['fontFile']))
upm = font['head'].unitsPerEm; cmap = font.getBestCmap(); hmtx = font['hmtx']
def adv(ch, size):
    g = cmap.get(ord(ch)) or cmap.get(ord(' '))
    return hmtx[g][0] / upm * size
TRACK = 0.06  # 字距（占字号）
def run_width(size):
    return sum(adv(c, size) for c in title) + TRACK * size * (len(title) - 1)

frames = sorted(glob.glob(os.path.join(ROOT, 'public', cfg['bgDir'], '*.jpg')))

def ridge(frame_idx, x0, x1):
    """天空与地物的分界线：逐列从上往下找第一个明显暗于天空的位置，再做二次拟合平滑。"""
    im = np.asarray(Image.open(frames[frame_idx]).convert('L'), np.float32)
    xs, ys = [], []
    for xf in np.linspace(x0, x1, 40):
        x = int(xf * W); col = np.convolve(im[:, max(0, x - 6):x + 6].mean(1), np.ones(9) / 9, 'same')
        sky = np.median(col[int(0.05 * H):int(0.2 * H)])
        for y in range(int(0.15 * H), int(0.85 * H)):
            if (col[y:y + 12] < sky * 0.55).all(): xs.append(x); ys.append(y); break
    return np.poly1d(np.polyfit(xs, ys, 2))

def skyline(frame_idx, x0, x1):
    """夜景天际线：逐列从上往下找第一个明显亮于天空的位置（城市灯光/楼群），中值+高斯平滑。"""
    im = np.asarray(Image.open(frames[frame_idx]).convert('L'), np.float32)
    xs = np.linspace(x0 * W, x1 * W, 120).astype(int); ys = []
    sky = np.median(im[int(0.05 * H):int(0.25 * H)])
    for x in xs:
        col = np.convolve(im[:, max(0, x - 4):x + 4].mean(1), np.ones(5) / 5, 'same')
        y = next((y for y in range(int(0.25 * H), int(0.85 * H)) if (col[y:y + 6] > sky * 1.6 + 12).all()), None)
        ys.append(y if y is not None else np.nan)
    ys = np.array(ys, np.float64); ok = ~np.isnan(ys)
    ys = np.interp(np.arange(len(ys)), np.flatnonzero(ok), ys[ok])
    ys = np.array([np.median(ys[max(0, i - 3):i + 4]) for i in range(len(ys))])
    k = np.exp(-0.5 * (np.arange(-6, 7) / 2.5) ** 2); k /= k.sum()
    ys = np.convolve(np.pad(ys, 6, mode='edge'), k, 'valid')
    return xs.astype(float), ys

shots = spec['shots']; per_frame = []; prev_sky = None
for f in range(N):
    sh = [s for s in shots if f >= s['from']][-1]
    if sh['mode'] == 'line':
        size = W * sh['width'] / (run_width(1.0))
        x = (W - run_width(size)) / 2; base = H * sh['baseline']; pos = []
        for c in title:
            w = adv(c, size); pos.append([round(x + w / 2, 1), round(base, 1), 0.0]); x += w + TRACK * size
        per_frame.append({'size': round(size, 2), 'p': pos})
    elif sh['mode'] == 'skyline':
        xsamp, ysamp = skyline(f, sh['x0'], sh['x1'])
        if prev_sky is not None: ysamp = 0.8 * prev_sky + 0.2 * ysamp   # 时间平滑，防抖
        prev_sky = ysamp
        seg = np.hypot(np.diff(xsamp), np.diff(ysamp)); arc = np.concatenate([[0], np.cumsum(seg)])
        size = arc[-1] / run_width(1.0) * sh.get('scale', 1.0)
        s = (arc[-1] - run_width(size)) / 2; pos = []
        dy = np.gradient(ysamp, xsamp)
        for c in title:
            w = adv(c, size); m = s + w / 2
            xi = np.interp(m, arc, xsamp); yi = np.interp(xi, xsamp, ysamp); ang = float(np.degrees(np.arctan(np.interp(xi, xsamp, dy))))
            ang = max(-6, min(6, ang))
            pos.append([round(float(xi), 1), round(float(yi - sh.get('lift', 0.1) * size), 1), round(ang, 2)])
            s += w + TRACK * size
        per_frame.append({'size': round(size, 2), 'p': pos})
    else:
        p = ridge(f, sh['x0'], sh['x1'])
        # 沿曲线按弧长排字
        xsamp = np.linspace(sh['x0'] * W, sh['x1'] * W, 600); ysamp = p(xsamp)
        seg = np.hypot(np.diff(xsamp), np.diff(ysamp)); arc = np.concatenate([[0], np.cumsum(seg)])
        size = arc[-1] / run_width(1.0)
        s = 0.0; pos = []
        for c in title:
            w = adv(c, size); m = s + w / 2
            xi = np.interp(m, arc, xsamp); yi = p(xi); slope = p.deriv()(xi); ang = np.degrees(np.arctan(slope))
            nx, ny = np.sin(np.radians(ang)), -np.cos(np.radians(ang))  # 曲线上方的法线
            lift = sh.get('lift', 0.35) * size
            pos.append([round(xi + nx * lift, 1), round(yi + ny * lift, 1), round(float(ang), 2)])
            s += w + TRACK * size
        per_frame.append({'size': round(size, 2), 'p': pos})

cfg['titleLetters'] = list(title)
cfg['titleFrames'] = per_frame
cfg['titleShotStarts'] = [s['from'] for s in shots]
json.dump(cfg, open(cfgp, 'w'), indent=1, ensure_ascii=False)
print('letters', len(title), 'sizes', per_frame[0]['size'], per_frame[-1]['size'])
