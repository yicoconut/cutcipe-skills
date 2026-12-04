"""
按画面轮廓为碎片隧道生成自定义布局（每条视频都不同）。

输入：隧道段素材（已裁剪、30fps）
输出：
  assets/person.webm   人像抠像透明视频（VP9 alpha）——隧道里人物轮廓始终露出，不被黑色蒙版盖住
  layout.json          每个镜头的：消失点 vp、地平线 horizon、人物框 person、天空占比 sky，以及镜头起止帧

规则（按画面排版自定义）：
  - 镜头切换：帧差检测
  - 地平线：逐行亮度做二分（天空亮/地面暗），找类间差最大的行
  - 人物：u2net_human_seg 抠像，取每个镜头的人物框中位数
  - 消失点：人物小（远景）→ 放在人物位置，人物就是“隧道尽头”；
             人物大（近景）→ 放在地平线上、人物对侧的开阔处，人物轮廓作为前景压在隧道上
用法：python3 analyze_layout.py assets/tunnel_src.mp4 --out .
"""
import argparse, json, os, subprocess, tempfile, shutil
import numpy as np
from PIL import Image, ImageFilter

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('--out', default='.')
ap.add_argument('--model', default='u2net_human_seg')
ap.add_argument('--fps', type=int, default=30)
a = ap.parse_args()

tmp = tempfile.mkdtemp()
subprocess.run(['ffmpeg', '-v', 'error', '-i', a.src, '-vf', f'fps={a.fps}', '-q:v', '2', f'{tmp}/%05d.jpg'], check=True)
frames = sorted(f for f in os.listdir(tmp) if f.endswith('.jpg'))
n = len(frames)
W, H = Image.open(f'{tmp}/{frames[0]}').size

# 1) 镜头切换
small = [np.asarray(Image.open(f'{tmp}/{f}').convert('L').resize((96, 54)), np.float32) for f in frames]
cuts = [0] + [i for i in range(1, n) if np.abs(small[i] - small[i - 1]).mean() > 18] + [n]
shots = [(cuts[i], cuts[i + 1]) for i in range(len(cuts) - 1) if cuts[i + 1] - cuts[i] >= 3]

# 2) 抠像（逐帧）→ person.webm
from rembg import new_session, remove
sess = new_session(a.model)
mdir = f'{tmp}/rgba'; os.makedirs(mdir)
areas, boxes = [], []
prev = None; cutset = set(c for c in cuts)
for i, f in enumerate(frames):
    im = Image.open(f'{tmp}/{f}').convert('RGB')
    m = np.asarray(remove(im, session=sess, only_mask=True), np.float32)
    if prev is not None and i not in cutset:
        m = 0.65 * m + 0.35 * prev           # 时间平滑；镜头切换处不平滑，避免残影
    prev = m
    mi = Image.fromarray(np.clip(m, 0, 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    rgba = im.copy(); rgba.putalpha(mi); rgba.save(f'{mdir}/{i + 1:05d}.png', compress_level=1)
    al = np.asarray(mi) > 128
    areas.append(al.mean())
    if al.sum() > 200:
        ys, xs = np.nonzero(al); boxes.append((xs.min() / W, ys.min() / H, xs.max() / W, ys.max() / H))
    else:
        boxes.append(None)
    if i % 60 == 0: print(f'matte {i}/{n}', flush=True)
os.makedirs(os.path.join(a.out, 'assets'), exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(a.fps), '-i', f'{mdir}/%05d.png',
                '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-b:v', '0', '-crf', '24', '-row-mt', '1',
                '-auto-alt-ref', '0', '-g', '10', '-keyint_min', '10', '-metadata:s:v:0', 'alpha_mode=1', os.path.join(a.out, 'assets/person.webm')], check=True)

# 3) 每个镜头的地平线 / 人物 / 消失点
out = []
for s, e in shots:
    mid = range(s, e, max(1, (e - s) // 6))
    rows = np.median([np.asarray(Image.open(f'{tmp}/{frames[i]}').convert('L').resize((64, 90)), np.float32).mean(1) for i in mid], 0)
    best, hy = -1, 0.45
    for y in range(18, 72):                 # 0.2H..0.8H
        d = rows[:y].mean() - rows[y:].mean()
        if d > best: best, hy = d, y / 90
    bx = [boxes[i] for i in range(s, e) if boxes[i] is not None]
    ar = float(np.median(areas[s:e]))
    if bx:
        b = np.median(np.array(bx), 0).tolist()
        pcx, pcy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    else:
        b, pcx, pcy = None, 0.5, hy
    if b is not None and ar < 0.06:          # 远景：人物在隧道尽头
        vp = [pcx, min(max(pcy, 0.3), 0.7)]
    else:                                    # 近景/无人：消失点在地平线开阔处
        x = 0.5 if b is None else (0.5 - 0.14 if pcx > 0.5 else 0.5 + 0.14)
        vp = [x, min(max(hy, 0.32), 0.72)]
    out.append(dict(start=s, end=e, horizon=round(hy, 3), person=None if b is None else [round(v, 3) for v in b],
                    personArea=round(ar, 4), sky=round(float(best / 255), 3), vp=[round(vp[0], 3), round(vp[1], 3)]))
layout = dict(width=W, height=H, frames=n, shots=out)
json.dump(layout, open(os.path.join(a.out, 'layout.json'), 'w'), indent=2)
print(json.dumps(layout, indent=2))
shutil.rmtree(tmp)
