"""
ffmpeg helpers for the edit plan.

  fx.py cut      SRC OUT --start S --duration D [--fps 30]            normalize a source range to h264 CFR (keeps audio)
  fx.py reverse  SRC OUT --start S --duration D [--speed 2] [--bounce] rewind: (forward →) reverse at speed (→ forward)
  fx.py ramp     SRC OUT --start S --duration D --at T --slow 0.4 [--fast 1.5] [--hold 0.8]
                                                                       speed ramp: fast → slow-mo around T → fast (needs ≥50fps source)
  fx.py bars     SRC OUT [--open 0.7] [--close 0.9]                   letterbox opens at start / closes at end (black bars)
  fx.py finalize OUT --parts a.mp4 b.mp4 ... --audio SRC [--audio-start S] [--fade 0.7] [--no-grade] [--max-mb 30]
                                                                       concat + unified grade + original audio + size cap
  fx.py check    VIDEO [--sheet sheet.jpg]                             glitch detection (isolated outlier frames) + contact sheet
"""
import argparse, os, subprocess, sys
import numpy as np

GRADE = ('eq=contrast=1.07:saturation=0.92:gamma=1.06,colorbalance=bs=0.06:bm=0.02:rh=0.05:gh=0.01:bh=-0.04,'
         'vignette=angle=0.55,noise=alls=5:allf=t')

def sh(*cmd):
    print('+', ' '.join(map(str, cmd))); subprocess.run(list(map(str, cmd)), check=True)

def probe_dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))

ap = argparse.ArgumentParser(); sub = ap.add_subparsers(dest='cmd', required=True)
p = sub.add_parser('cut'); p.add_argument('src'); p.add_argument('out'); p.add_argument('--start', type=float, default=0)
p.add_argument('--duration', type=float, required=True); p.add_argument('--fps', type=int, default=30)
p = sub.add_parser('reverse'); p.add_argument('src'); p.add_argument('out'); p.add_argument('--start', type=float, required=True)
p.add_argument('--duration', type=float, required=True); p.add_argument('--speed', type=float, default=2.0); p.add_argument('--bounce', action='store_true')
p.add_argument('--fps', type=int, default=30)
p = sub.add_parser('ramp'); p.add_argument('src'); p.add_argument('out'); p.add_argument('--start', type=float, required=True)
p.add_argument('--duration', type=float, required=True); p.add_argument('--at', type=float, required=True)
p.add_argument('--slow', type=float, default=0.4); p.add_argument('--fast', type=float, default=1.5); p.add_argument('--hold', type=float, default=0.8)
p.add_argument('--fps', type=int, default=30)
p = sub.add_parser('bars'); p.add_argument('src'); p.add_argument('out'); p.add_argument('--open', type=float, default=0)
p.add_argument('--close', type=float, default=0)
p = sub.add_parser('finalize'); p.add_argument('out'); p.add_argument('--parts', nargs='+', required=True)
p.add_argument('--audio'); p.add_argument('--audio-start', type=float, default=0); p.add_argument('--fade', type=float, default=0.7)
p.add_argument('--no-grade', action='store_true'); p.add_argument('--max-mb', type=float, default=30); p.add_argument('--fps', type=int, default=30)
p = sub.add_parser('check'); p.add_argument('video'); p.add_argument('--sheet')
a = ap.parse_args()

if a.cmd == 'cut':
    sh('ffmpeg', '-v', 'error', '-y', '-ss', a.start, '-i', a.src, '-t', a.duration, '-vf', f'fps={a.fps},format=yuv420p',
       '-c:v', 'libx264', '-crf', 12, '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '256k', a.out)

elif a.cmd == 'reverse':
    # reverse loads the whole segment into memory: keep segments short (< ~6 s)
    rev = f'[0:v]trim={a.start}:{a.start + a.duration},setpts=PTS-STARTPTS,fps={a.fps}'
    if a.bounce:
        fc = (f'{rev},split=3[f][r0][b];[r0]reverse,setpts=PTS/{a.speed}[r];[b]null[b2];[f][r][b2]concat=n=3:v=1:a=0[v]')
    else:
        fc = f'{rev},reverse,setpts=PTS/{a.speed}[v]'
    sh('ffmpeg', '-v', 'error', '-y', '-i', a.src, '-filter_complex', fc, '-map', '[v]', '-an', '-c:v', 'libx264', '-crf', 12, a.out)

elif a.cmd == 'ramp':
    t1 = a.at - a.hold / 2 - a.start; t2 = a.at + a.hold / 2 - a.start; D = a.duration
    fc = (f'[0:v]trim={a.start}:{a.start + D},setpts=PTS-STARTPTS,split=3[x][y][z];'
          f'[x]trim=0:{t1},setpts=(PTS-STARTPTS)/{a.fast}[p];'
          f'[y]trim={t1}:{t2},setpts=(PTS-STARTPTS)/{a.slow}[q];'
          f'[z]trim={t2}:{D},setpts=(PTS-STARTPTS)/{a.fast}[r];[p][q][r]concat=n=3:v=1:a=0,fps={a.fps}[v]')
    sh('ffmpeg', '-v', 'error', '-y', '-i', a.src, '-filter_complex', fc, '-map', '[v]', '-an', '-c:v', 'libx264', '-crf', 12, a.out)

elif a.cmd == 'bars':
    # drawbox cannot animate its height over time, so slide two black plates in with overlay (eval=frame)
    W, H = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                               'stream=width,height', '-of', 'csv=p=0', a.src]).decode().strip().split(','))
    D = probe_dur(a.src); half = H // 2
    k_open = f'(1-min(1,t/{a.open}))' if a.open > 0 else '0'
    k_close = f'min(1,max(0,(t-{D - a.close})/{a.close}))' if a.close > 0 else '0'
    k = f'max({k_open},{k_close})'
    fc = (f'color=black:s={W}x{half}[c];[c]split[c1][c2];'
          f"[0:v][c1]overlay=x=0:y='-{half}+{half}*{k}':eval=frame:shortest=1[t];"
          f"[t][c2]overlay=x=0:y='{H}-{half}*{k}':eval=frame:shortest=1[v]")
    sh('ffmpeg', '-v', 'error', '-y', '-i', a.src, '-filter_complex', fc, '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', 12, '-c:a', 'copy', a.out)

elif a.cmd == 'finalize':
    ins, fc = [], []
    for i, p_ in enumerate(a.parts):
        ins += ['-i', p_]; fc.append(f'[{i}:v]fps={a.fps},format=yuv420p,setsar=1[v{i}]')
    total = sum(probe_dur(p_) for p_ in a.parts)
    chain = ''.join(f'[v{i}]' for i in range(len(a.parts))) + f'concat=n={len(a.parts)}:v=1:a=0'
    if not a.no_grade: chain += ',' + GRADE
    fc.append(chain + ',format=yuv420p[v]')
    maps = ['-map', '[v]']
    if a.audio:
        ins += ['-i', a.audio]; ai = len(a.parts)
        fc.append(f'[{ai}:a]atrim={a.audio_start}:{a.audio_start + total},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, total - a.fade)}:d={a.fade}[a]')
        maps += ['-map', '[a]']
    kbps = int(a.max_mb * 8 * 1024 / total * 0.9) - 256          # leave room for audio
    sh('ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), *maps, '-c:v', 'libx264', '-crf', 21, '-preset', 'slow',
       '-maxrate', f'{max(kbps, 2000)}k', '-bufsize', f'{2 * max(kbps, 2000)}k', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', a.out)
    print(f'{a.out}: {os.path.getsize(a.out) / 1e6:.1f} MB, {total:.2f} s')

elif a.cmd == 'check':
    w, h = 160, 90
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'],
                       capture_output=True, check=True).stdout
    f = np.frombuffer(b, np.uint8).reshape(-1, h, w).astype(np.float32)
    bad = [i for i in range(1, len(f) - 1) if np.abs(f[i] - f[i - 1]).mean() > 10 and np.abs(f[i] - f[i + 1]).mean() > 10
           and np.abs(f[i - 1] - f[i + 1]).mean() < 6]
    print(f'frames {len(f)}  isolated glitch frames: {bad or "none"}')
    if a.sheet:
        sh('ffmpeg', '-v', 'error', '-y', '-i', a.video, '-vf', 'fps=1,scale=320:-2,tile=6x5', '-frames:v', 1, a.sheet)
    sys.exit(1 if bad else 0)
