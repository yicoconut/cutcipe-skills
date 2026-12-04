"""
Step 3a · Break a clip into shots and describe each one, so an edit plan can be written from it.

Outputs (in --out):
  shots.json      one entry per shot: time range, camera motion, subject size/position, horizon,
                  brightest landmark, plus music tempo and beat times
  shots_sheet.jpg contact sheet: each shot = 3 frames (20% / 50% / 80%) with a numbered caption

Usage:
  python3 analyze_shots.py clip.mp4 --start 0 --duration 30 --out work/
"""
import argparse, io, json, os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('--start', type=float, default=0); ap.add_argument('--duration', type=float, default=None)
ap.add_argument('--out', default='.'); ap.add_argument('--cut-threshold', type=float, default=18)
ap.add_argument('--min-shot', type=float, default=0.35, help='seconds; shorter shots are merged')
ap.add_argument('--no-person', action='store_true', help='skip subject detection (faster)')
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
dur_args = ['-t', str(a.duration)] if a.duration else []

def raw(fps, w, h):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a.start), *dur_args, '-i', a.src, '-vf', f'fps={fps},scale={w}:{h}',
                        '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.uint8).reshape(-1, h, w)

def frame_at(t, width=None):
    vf = ['-vf', f'scale={width}:-2'] if width else []
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a.start + t), '-i', a.src, '-frames:v', '1', *vf,
                        '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True).stdout
    return Image.open(io.BytesIO(b)).convert('RGB')

# 1) cuts
f30 = raw(30, 96, 54).astype(np.float32)
n = len(f30); total = n / 30
d = np.array([np.abs(f30[i] - f30[i - 1]).mean() for i in range(1, n)])
cuts = [0] + [i + 1 for i, x in enumerate(d) if x > a.cut_threshold] + [n]
shots = []
for s, e in zip(cuts[:-1], cuts[1:]):
    if shots and (e - s) / 30 < a.min_shot: shots[-1][1] = e
    else: shots.append([s, e])

# 2) motion per shot (optical flow at 10fps)
import cv2
f10 = raw(10, 192, 108)
yy, xx = np.mgrid[0:108, 0:192]; cx, cy = 96, 54; rr = np.hypot(xx - cx, yy - cy) + 1
def motion(t0, t1):
    i0, i1 = int(t0 * 10) + 1, max(int(t0 * 10) + 2, int(t1 * 10) - 1)
    v = []
    for i in range(i0, min(i1, len(f10))):
        fl = cv2.calcOpticalFlowFarneback(f10[i - 1], f10[i], None, 0.5, 3, 15, 3, 5, 1.2, 0)
        v.append((fl[..., 0].mean(), fl[..., 1].mean(), ((fl[..., 0] * (xx - cx) + fl[..., 1] * (yy - cy)) / rr).mean()))
    if not v: return dict(kind='static', dx=0, dy=0, zoom=0)
    dx, dy, z = np.array(v).mean(0) * 10
    kind = []
    if abs(dx) > 6: kind.append('pan-right' if dx < 0 else 'pan-left')
    if abs(dy) > 4: kind.append('tilt-down' if dy < 0 else 'tilt-up')
    if z > 1.5: kind.append('push-in')
    if z < -1.5: kind.append('pull-out')
    return dict(kind='+'.join(kind) or 'static', dx=round(float(dx), 1), dy=round(float(dy), 1), zoom=round(float(z), 2))

sess = None
if not a.no_person:
    try:
        from rembg import new_session, remove
        sess = new_session('u2net_human_seg')
    except Exception as ex:
        print('subject detection off:', ex)

out = []
for k, (s, e) in enumerate(shots):
    t0, t1 = s / 30, e / 30
    mid = frame_at((t0 + t1) / 2, 640)
    g = np.asarray(mid.convert('L'), np.float32); H, W = g.shape
    rows = g.mean(1); best, hy = -1, 0.5
    for y in range(int(0.2 * H), int(0.8 * H)):
        dd = rows[:y].mean() - rows[y:].mean()
        if abs(dd) > best: best, hy = abs(dd), y / H
    blur = cv2.GaussianBlur(g, (0, 0), 6); my, mx = np.unravel_index(blur.argmax(), blur.shape)
    item = dict(shot=k + 1, start=round(t0, 2), end=round(t1, 2), length=round(t1 - t0, 2), motion=motion(t0, t1),
                horizon=round(hy, 3), landmark=[round(mx / W, 3), round(my / H, 3)], brightness=int(g.mean()))
    if sess is not None:
        from rembg import remove
        m = np.asarray(remove(mid, session=sess, only_mask=True)) > 128
        if m.sum() > 50:
            ys, xs = np.nonzero(m)
            item['person'] = dict(area=round(float(m.mean()), 4), box=[round(xs.min() / W, 3), round(ys.min() / H, 3), round(xs.max() / W, 3), round(ys.max() / H, 3)])
        else:
            item['person'] = None
    out.append(item)

# 3) music
beats, tempo = [], None
try:
    import librosa
    wav = os.path.join(a.out, '_audio.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a.start), *dur_args, '-i', a.src, '-vn', '-ac', '1', '-ar', '22050', wav], check=True)
    y, sr = librosa.load(wav, sr=22050)
    tmp, bt = librosa.beat.beat_track(y=y, sr=sr)
    tempo = round(float(np.atleast_1d(tmp)[0]), 1); beats = [round(float(t), 2) for t in librosa.frames_to_time(bt, sr=sr)]
    os.remove(wav)
except Exception as ex:
    print('beat detection off:', ex)

json.dump(dict(source=a.src, start=a.start, duration=round(total, 2), tempo=tempo, beats=beats, shots=out),
          open(os.path.join(a.out, 'shots.json'), 'w'), indent=2, ensure_ascii=False)

# 4) contact sheet
font = None
for p in ['/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc', '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',
          '/System/Library/Fonts/PingFang.ttc', '/Library/Fonts/Arial Unicode.ttf']:
    if os.path.exists(p):
        try: font = ImageFont.truetype(p, 22, index=2 if p.endswith('.ttc') and 'Noto' in p else 0); break
        except Exception: pass
cells = []
for it in out:
    c = Image.new('RGB', (960, 214), (20, 20, 20))
    for j, q in enumerate([0.2, 0.5, 0.8]):
        c.paste(frame_at(it['start'] + it['length'] * q, 320).resize((320, 180)), (320 * j, 34))
    ptxt = '' if not it.get('person') else f" · subject {it['person']['area'] * 100:.0f}%"
    ImageDraw.Draw(c).text((8, 2), f"#{it['shot']}  {it['start']:.1f}–{it['end']:.1f}s  {it['motion']['kind']}{ptxt}",
                           fill=(255, 255, 255), font=font)
    cells.append(c)
rows_n = (len(cells) + 1) // 2
sheet = Image.new('RGB', (1920, 214 * rows_n))
for i, c in enumerate(cells): sheet.paste(c, ((i % 2) * 960, (i // 2) * 214))
sheet.save(os.path.join(a.out, 'shots_sheet.jpg'), quality=90)
print(json.dumps(dict(shots=len(out), tempo=tempo, beats=len(beats)), ensure_ascii=False))
