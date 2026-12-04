"""
素材准备：裁剪 + 变速 + 抽帧 + 人像抠像 + 生成 config.json

用法:
  python3 prepare.py <源视频> --start 4 --speed 1.2 --duration 15 \
      --title "Your Title" --font serif --out public --model u2net_human_seg
"""
import argparse, json, os, subprocess, glob, shutil
import numpy as np
from PIL import Image, ImageFilter

ap = argparse.ArgumentParser()
ap.add_argument('src')
ap.add_argument('--start', type=float, default=0)
ap.add_argument('--speed', type=float, default=1.0)
ap.add_argument('--duration', type=float, default=15, help='成片秒数（变速后）')
ap.add_argument('--title', required=True)
ap.add_argument('--font', default='serif', choices=['rounded', 'classic', 'serif'])
ap.add_argument('--out', default='public')
ap.add_argument('--fps', type=int, default=30)
ap.add_argument('--maxw', type=int, default=1080, help='输出宽度上限（保持原比例）')
ap.add_argument('--model', default='u2net_human_seg')
ap.add_argument('--skip-matte', action='store_true')
ap.add_argument('--title-top', type=float, default=None, help='手动指定大字顶部位置（占画面高比例）')
ap.add_argument('--title-width', type=float, default=None, help='大字宽度占画面宽比例')
ap.add_argument('--fonts-src', default='fonts_src', help='中文字体源文件目录')
a = ap.parse_args()

def sh(cmd):
    print('+', ' '.join(cmd)); subprocess.run(cmd, check=True)

probe = json.loads(subprocess.check_output([
    'ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
    'stream=width,height:stream_side_data=rotation:stream_tags=rotate', '-of', 'json', a.src]))
st = probe['streams'][0]
w, h = st['width'], st['height']
rot = 0
for sd in st.get('side_data_list', []) or []:
    if 'rotation' in sd: rot = int(sd['rotation'])
if 'tags' in st and 'rotate' in st['tags']: rot = int(st['tags']['rotate'])
if abs(rot) in (90, 270): w, h = h, w
ow = min(a.maxw, w); ow -= ow % 2
oh = round(h * ow / w); oh -= oh % 2
print(f'source {w}x{h} -> {ow}x{oh}')

src_len = a.duration * a.speed
bg_dir = os.path.join(a.out, 'frames/bg'); fg_dir = os.path.join(a.out, 'frames/fg')
for d in (bg_dir, fg_dir):
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)

# 1) 画面：裁剪 → 变速 → 缩放 → 抽帧
sh(['ffmpeg', '-y', '-v', 'error', '-ss', str(a.start), '-t', str(src_len), '-i', a.src,
    '-vf', f'setpts=PTS/{a.speed},fps={a.fps},scale={ow}:{oh}:flags=lanczos',
    '-frames:v', str(round(a.duration * a.fps)), '-q:v', '2', os.path.join(bg_dir, '%05d.jpg')])
# 2) 音频：同样裁剪 + atempo 变速（保持音调）
sh(['ffmpeg', '-y', '-v', 'error', '-ss', str(a.start), '-t', str(src_len), '-i', a.src, '-vn',
    '-af', f'atempo={a.speed}', '-ar', '48000', '-ac', '2', os.path.join(a.out, 'audio.wav')])

frames = sorted(glob.glob(os.path.join(bg_dir, '*.jpg')))
n = len(frames)

# 3) 抠像：逐帧人像分割 + 时间平滑 + 收边羽化
if not a.skip_matte:
    from rembg import new_session, remove
    sess = new_session(a.model)
    prev = None
    for i, f in enumerate(frames):
        im = Image.open(f).convert('RGB')
        m = remove(im, session=sess, only_mask=True)
        m = np.asarray(m, dtype=np.float32)
        if prev is not None:
            m = 0.65 * m + 0.35 * prev  # 抑制边缘闪烁
        prev = m
        mi = Image.fromarray(np.clip(m, 0, 255).astype(np.uint8))
        mi = mi.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))  # 收边 1px 去光晕
        rgba = im.copy(); rgba.putalpha(mi)
        rgba.save(os.path.join(fg_dir, os.path.basename(f).replace('.jpg', '.png')), optimize=False, compress_level=1)
        if i % 30 == 0: print(f'matte {i}/{n}', flush=True)

# 4) 根据人像位置自动布局：推镜中心 = 人像中心；大字压在头顶后面
ys, xs, tops = [], [], []
for p in sorted(glob.glob(os.path.join(fg_dir, '*.png')))[::10]:
    al = np.asarray(Image.open(p))[:, :, 3] > 128
    if al.sum() < 100: continue
    yy, xx = np.nonzero(al)
    ys.append(yy.mean() / oh); xs.append(xx.mean() / ow); tops.append(np.percentile(yy, 1) / oh)
focusX = float(np.median(xs)) if xs else 0.5
focusY = float(np.median(ys)) if ys else 0.5
headTop = float(np.median(tops)) if tops else 0.35

title = a.title.strip()
is_cjk = any('一' <= ch <= '鿿' for ch in title)
if is_cjk:
    t = title.replace(' ', '')
    lines = [t] if len(t) <= 6 else [t[:(len(t) + 1) // 2], t[(len(t) + 1) // 2:]]
else:
    words = title.upper().split()
    best = None
    for k in range(1, len(words)):
        l1, l2 = ' '.join(words[:k]), ' '.join(words[k:])
        sc = abs(len(l1) - len(l2))
        if best is None or sc < best[0]: best = (sc, [l1, l2])
    lines = best[1] if best else [title.upper()]

# 字体：serif 用内置 Playfair Display 900；中文字体按标题文字子集化（文件小、加载快）
if a.font == 'serif':
    fontFile, cw = 'fonts/title.woff2', 0.74
else:
    from fontTools import subset
    srcf = {'classic': 'NotoSerifSC-Black.otf', 'rounded': 'jf-openhuninn.ttf'}[a.font]
    ext = os.path.splitext(srcf)[1]
    fontFile = f'fonts/title_{a.font}{ext}'
    opts = subset.Options(); opts.layout_features = ['*']
    fdir = a.fonts_src if os.path.isabs(a.fonts_src) else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), a.fonts_src)
    ft = subset.load_font(os.path.join(fdir, srcf), opts)
    sub = subset.Subsetter(opts); sub.populate(text=''.join(lines) + title)
    sub.subset(ft); subset.save_font(ft, os.path.join(a.out, fontFile), opts)
    cw = 1.04

landscape = ow > oh
titleWidth = a.title_width or (0.82 if landscape else 0.9)
sizes = [ow * titleWidth / (max(1, len(l)) * cw) for l in lines]
blockH = sum(s * 0.92 for s in sizes) / oh
titleTop = a.title_top if a.title_top is not None else max(0.06, headTop - blockH * 0.62)

cfg = dict(width=ow, height=oh, fps=a.fps, frames=n, bgDir='frames/bg', fgDir='frames/fg', audio='audio.wav',
           titleLines=lines, titleColor='#F4ECDD', fontFile=fontFile, charWidthEm=cw, titleWidth=titleWidth,
           titleTop=round(titleTop, 4), titleFrom=30, pushTo=1.14,
           focusX=round(focusX, 4), focusY=round(min(focusY, headTop + 0.15), 4), headTop=round(headTop, 4))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg_path = os.path.join(ROOT, 'src', 'config.json')
json.dump(cfg, open(cfg_path, 'w'), indent=2, ensure_ascii=False)
print(json.dumps(cfg, indent=2, ensure_ascii=False))
