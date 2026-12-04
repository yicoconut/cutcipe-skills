#!/usr/bin/env python3
"""
Rhythm rough cut: score raw footage, plan cuts on the music's beats (or tighten talking-head footage), render.

  roughcut.py analyze CLIP [CLIP ...] --out DIR [--music SONG] [--music-start S]
        -> DIR/analysis.json (per clip: shots, 0.5 s windows scored for motion / sharpness / brightness;
           music: bpm, beats, downbeats, energy per beat) + DIR/footage_sheet.jpg
  roughcut.py plan DIR --length 30 [--mode beats|story] [--beats-per-cut auto|1|2|4] [--min-shot 0.6]
        [--order source|energy] [--avoid "clip:a-b,..."] -> DIR/edl.json + DIR/plan_sheet.jpg (one frame per cut)
  roughcut.py render DIR/edl.json OUT.mp4 [--audio music|source|mix] [--fade 0.8] [--fps 30] [--crf 18]
        -> cuts trimmed, scaled/cropped to the FIRST clip's aspect ratio, music laid under, faded out
  roughcut.py talk CLIP OUT.mp4 [--noise -35] [--min-silence 0.45] [--pad 0.08] [--edl DIR/talk_edl.json]
        -> jump-cut a talking-head clip: removes pauses longer than --min-silence, keeps --pad around speech

edl.json is plain data: {"fps":30, "size":[W,H], "music":..., "cuts":[{"clip":path,"in":s,"out":s,"at":s,"why":...}]}
Edit it by hand (swap a clip, move an in-point) and re-run render.
"""
import argparse, glob, json, os, subprocess, sys
import numpy as np


def sh(cmd):
    print('+', ' '.join(map(str, cmd))[:300]); subprocess.run(list(map(str, cmd)), check=True)


def probe(path):
    j = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries',
                                            'stream=codec_type,width,height,r_frame_rate:stream_side_data=rotation:format=duration',
                                            '-of', 'json', path]))
    v = next(s for s in j['streams'] if s['codec_type'] == 'video')
    rot = 0
    for sd in v.get('side_data_list', []) or []:
        rot = abs(int(sd.get('rotation', 0) or 0))
    w, h = (v['height'], v['width']) if rot in (90, 270) else (v['width'], v['height'])
    n, d = v['r_frame_rate'].split('/')
    return {'w': w, 'h': h, 'fps': float(n) / float(d), 'dur': float(j['format']['duration']),
            'audio': any(s['codec_type'] == 'audio' for s in j['streams'])}


def gray(path, fps, w=128, h=72):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'fps={fps},scale={w}:{h}', '-f', 'rawvideo',
                        '-pix_fmt', 'gray', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.uint8).reshape(-1, h, w).astype(np.float32)


def analyze_clip(path):
    info = probe(path)
    fps = 10
    f = gray(path, fps)
    n = len(f)
    diff = np.r_[0, [np.abs(f[i] - f[i - 1]).mean() for i in range(1, n)]]
    cuts = [0] + [i for i in range(1, n) if diff[i] > 22] + [n]
    shots = [[cuts[i] / fps, cuts[i + 1] / fps] for i in range(len(cuts) - 1) if cuts[i + 1] - cuts[i] >= 3]
    lap = np.array([np.abs(np.diff(x, 2, axis=0)).mean() + np.abs(np.diff(x, 2, axis=1)).mean() for x in f])
    bright = f.mean(axis=(1, 2)) / 255
    win = []
    for s in np.arange(0, n / fps - 0.5 + 1e-6, 0.5):
        a, b = int(s * fps), int((s + 0.5) * fps)
        if b <= a:
            continue
        m = float(np.median(diff[a + 1:b + 1])) if b > a + 1 else 0
        shake = float(np.std(diff[a + 1:b + 1])) if b > a + 2 else 0
        win.append({'t': round(float(s), 2), 'motion': round(m, 2), 'sharp': round(float(lap[a:b].mean()), 2),
                    'bright': round(float(bright[a:b].mean()), 3), 'shake': round(shake, 2)})
    # normalise per clip -> score 0..1 (sharp, well-exposed, some motion but not shaky)
    if win:
        mo = np.array([w['motion'] for w in win]); sp = np.array([w['sharp'] for w in win]); br = np.array([w['bright'] for w in win])
        shk = np.array([w['shake'] for w in win])
        nz = lambda x: (x - x.min()) / (np.ptp(x) + 1e-6)
        score = 0.4 * nz(sp) + 0.25 * (1 - np.abs(br - 0.45) / 0.45).clip(0, 1) + 0.25 * nz(np.minimum(mo, np.percentile(mo, 90))) \
            - 0.25 * nz(shk) * (shk > np.percentile(shk, 85))
        for w, s in zip(win, score):
            w['score'] = round(float(s), 3); w['energy'] = round(float(nz(mo)[win.index(w)]), 3)
    return {'path': os.path.abspath(path), **info, 'shots': shots, 'windows': win}


def analyze_music(path, start):
    import librosa
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(start), '-i', path, '-vn', '-ac', '1', '-ar', '22050',
                          '-f', 'f32le', '-'], capture_output=True, check=True).stdout  # any container/codec
    y, sr = np.frombuffer(raw, np.float32).copy(), 22050
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units='time')
    onset = librosa.onset.onset_strength(y=y, sr=sr)
    times = librosa.times_like(onset, sr=sr)
    rms = librosa.feature.rms(y=y)[0]; rt = librosa.times_like(rms, sr=sr)
    en = []
    for i, b in enumerate(beats):
        e = beats[i + 1] if i + 1 < len(beats) else b + 0.5
        m = (rt >= b) & (rt < e)
        en.append(float(rms[m].mean()) if m.any() else 0)
    en = np.array(en); en = (en - en.min()) / (np.ptp(en) + 1e-6) if len(en) else en
    # downbeat guess: phase (0..3) with the strongest mean onset
    ob = np.interp(beats, times, onset) if len(beats) else np.array([])
    phase = int(np.argmax([ob[k::4].mean() if len(ob[k::4]) else 0 for k in range(4)])) if len(ob) >= 8 else 0
    return {'path': os.path.abspath(path), 'start': start, 'bpm': float(np.atleast_1d(tempo)[0]),
            'beats': [round(float(b), 3) for b in beats], 'energy': [round(float(e), 3) for e in en],
            'downbeats': [round(float(b), 3) for b in beats[phase::4]], 'duration': len(y) / sr}


def sheet(items, out, cols=6, w=320):
    """items: list of (path, t, caption)"""
    from PIL import Image, ImageDraw, ImageFont
    import io
    tiles = []
    for p, t, cap in items:
        b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(max(0, t)), '-i', p, '-frames:v', '1', '-vf', f'scale={w}:-2',
                            '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True).stdout
        try:
            im = Image.open(io.BytesIO(b)).convert('RGB')
        except Exception:
            im = Image.new('RGB', (w, w * 9 // 16))
        d = ImageDraw.Draw(im)
        d.rectangle([0, 0, im.width, 22], fill=(0, 0, 0)); d.text((5, 4), cap[:52], fill=(255, 255, 255))
        tiles.append(im)
    if not tiles:
        return
    th = max(t.height for t in tiles); rows = (len(tiles) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * th), (20, 20, 20))
    for i, t in enumerate(tiles):
        S.paste(t, ((i % cols) * w, (i // cols) * th))
    S.save(out, quality=85); print('->', out)


# ---------------------------------------------------------------- commands
def cmd_analyze(a):
    os.makedirs(a.out, exist_ok=True)
    paths = [p for c in a.clips for p in sorted(glob.glob(c))]
    clips = []
    for p in paths:
        print('analyze', p); clips.append(analyze_clip(p))
    res = {'clips': clips, 'music': analyze_music(a.music, a.music_start) if a.music else None}
    if not a.music and clips and clips[0]['audio']:
        try:
            res['source_music'] = analyze_music(clips[0]['path'], 0)  # beats of the first clip's own audio
        except Exception as e:
            print('no beat analysis of source audio:', e)
    json.dump(res, open(os.path.join(a.out, 'analysis.json'), 'w'), indent=1)
    items = []
    for ci, c in enumerate(clips):
        for si, (s, e) in enumerate(c['shots']):
            items.append((c['path'], (s + e) / 2, f'C{ci+1}S{si+1} {s:.1f}-{e:.1f}s {os.path.basename(c["path"])}'))
    sheet(items, os.path.join(a.out, 'footage_sheet.jpg'))
    m = res['music'] or res.get('source_music')
    print(f'{len(clips)} clips, {len(items)} shots' + (f', music {m["bpm"]:.0f} BPM, {len(m["beats"])} beats' if m else ''))


def cmd_plan(a):
    A = json.load(open(os.path.join(a.dir, 'analysis.json')))
    clips = A['clips']; M = A['music'] or A.get('source_music')
    avoid = {}
    for tok in filter(None, (a.avoid or '').split(',')):
        c, r = tok.rsplit(':', 1); s, e = map(float, r.split('-')); avoid.setdefault(c, []).append((s, e))
    # 1) cut grid
    if M and a.mode == 'beats':
        beats = [b for b in M['beats'] if b < a.length]
        en = M['energy']
        grid, i = [0.0], 0
        while i < len(beats):
            if a.beats_per_cut == 'auto':
                e = en[i] if i < len(en) else 0.5
                step = 4 if e < 0.25 else 2 if e < 0.7 else 1
            else:
                step = int(a.beats_per_cut)
            i += step
            if i < len(beats) and beats[i] - grid[-1] >= a.min_shot:
                grid.append(beats[i])
        grid.append(a.length)
    else:
        step = a.story_shot
        grid = list(np.arange(0, a.length, step)) + [a.length]
    if len(grid) > 2 and grid[-1] - grid[-2] < a.min_shot:  # fold a tiny tail into the previous cut
        grid.pop(-2)
    slots = [(grid[i], grid[i + 1]) for i in range(len(grid) - 1) if grid[i + 1] - grid[i] > 0.15]
    # 2) candidate pool: windows inside shots, not avoided
    pool = []
    for ci, c in enumerate(clips):
        for si, (s, e) in enumerate(c['shots']):
            for w in c['windows']:
                if s <= w['t'] and w['t'] + 0.5 <= e and not any(x <= w['t'] <= y for x, y in avoid.get(os.path.basename(c['path']), [])):
                    pool.append((ci, si, w))
    used, cuts = {}, []
    last = (-1, -1)
    for k, (s0, s1) in enumerate(slots):
        need = s1 - s0
        want_e = (M['energy'][min(len(M['energy']) - 1, np.searchsorted(M['beats'], s0))] if (M and M['energy']) else 0.5)
        best = None
        for ci, si, w in pool:
            c = clips[ci]; sh_s, sh_e = c['shots'][si]
            t_in = w['t']
            if t_in + need > sh_e:  # must fit inside the shot
                continue
            if any(abs(t_in - u) < need + 0.3 for u in used.get((ci, si), [])):
                continue
            sc = w['score']
            if a.order == 'energy':
                sc -= 0.5 * abs(w.get('energy', 0.5) - want_e)
            else:  # story: prefer moving forward through the footage
                pos = (ci + (t_in / max(1e-6, c['dur']))) / len(clips)
                sc -= 0.9 * abs(pos - k / max(1, len(slots) - 1))
            if (ci, si) == last:
                sc -= 0.6  # avoid two cuts from the same shot back to back
            sc -= 0.15 * len(used.get((ci, si), []))
            if best is None or sc > best[0]:
                best = (sc, ci, si, t_in)
        if best is None:
            print(f'warning: no footage for slot {s0:.2f}-{s1:.2f}s'); continue
        _, ci, si, t_in = best
        used.setdefault((ci, si), []).append(t_in); last = (ci, si)
        cuts.append({'clip': clips[ci]['path'], 'in': round(t_in, 3), 'out': round(t_in + need, 3), 'at': round(s0, 3),
                     'why': f'C{ci+1}S{si+1}' + (f' · beat cut, music energy {want_e:.2f}' if M and a.mode == 'beats' else '')})
    if a.order == 'source':  # keep the story chronological: same slot lengths, footage in source order
        paths = [c['path'] for c in clips]
        picks = [dict(c) for c in sorted(cuts, key=lambda c: (paths.index(c['clip']), c['in']))]
        for slot, p in zip(sorted(cuts, key=lambda c: c['at']), picks):
            need = slot['out'] - slot['in']
            shot = next(sh for sh in clips[paths.index(p['clip'])]['shots'] if sh[0] <= p['in'] < sh[1])
            t_in = min(p['in'], shot[1] - need)
            slot.update(clip=p['clip'], **{'in': round(t_in, 3), 'out': round(t_in + need, 3)}, why=p['why'].split(' ·')[0] + slot['why'][len(slot['why'].split(' ·')[0]):])
    c0 = clips[0]
    edl = {'fps': a.fps, 'size': [c0['w'], c0['h']], 'length': a.length,
           'music': ({'path': M['path'], 'start': M['start']} if A['music'] else None), 'cuts': cuts}
    out = os.path.join(a.dir, 'edl.json'); json.dump(edl, open(out, 'w'), indent=1)
    print('->', out)
    print(f'{len(cuts)} cuts' + (f' on {M["bpm"]:.0f} BPM' if M else ''))
    for c in cuts:
        print(f'  {c["at"]:6.2f}s  {os.path.basename(c["clip"])} {c["in"]:.2f}-{c["out"]:.2f}  {c["why"]}')
    sheet([(c['clip'], (c['in'] + c['out']) / 2, f'{c["at"]:.2f}s {c["why"][:30]}') for c in cuts], os.path.join(a.dir, 'plan_sheet.jpg'))


def cmd_render(a):
    E = json.load(open(a.edl))
    W, H = E['size']; fps = a.fps or E['fps']
    W -= W % 2; H -= H % 2
    ins, fc, labels = [], [], []
    for i, c in enumerate(E['cuts']):
        ins += ['-ss', c['in'], '-t', round(c['out'] - c['in'], 3), '-i', c['clip']]
        fc.append(f'[{i}:v]fps={fps},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,'
                  f'format=yuv420p,setpts=PTS-STARTPTS[v{i}]')
        labels.append(f'[v{i}]')
    n = len(E['cuts'])
    fc.append(''.join(labels) + f'concat=n={n}:v=1:a=0[v]')
    total = sum(c['out'] - c['in'] for c in E['cuts'])
    amap = []
    mode = a.audio if (E.get('music') or a.audio == 'source') else 'source'
    if mode in ('music', 'mix') and E.get('music'):
        ins += ['-ss', E['music']['start'], '-t', round(total, 3), '-i', E['music']['path']]
        fc.append(f'[{n}:a]afade=t=out:st={max(0, total - a.fade):.3f}:d={a.fade}[am]')
        amap = ['-map', '[am]']
    if mode in ('source', 'mix'):
        srcs = []
        for i, c in enumerate(E['cuts']):
            if probe(c['clip'])['audio']:
                fc.append(f'[{i}:a]aresample=48000,asetpts=PTS-STARTPTS[a{i}]')
            else:
                fc.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{c["out"]-c["in"]:.3f}[a{i}]')
            srcs.append(f'[a{i}]')
        fc.append(''.join(srcs) + f'concat=n={n}:v=0:a=1,afade=t=out:st={max(0, total - a.fade):.3f}:d={a.fade}[as]')
        if mode == 'mix' and amap:
            fc.append('[as]volume=0.35[as2];[am][as2]amix=inputs=2:duration=first:normalize=0[amx]'); amap = ['-map', '[amx]']
        else:
            amap = ['-map', '[as]']
    sh(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', *amap, '-c:v', 'libx264',
        '-crf', a.crf, '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '192k', '-shortest', a.out])
    print('->', a.out, f'({total:.2f}s, {n} cuts)')


def cmd_talk(a):
    info = probe(a.clip)
    r = subprocess.run(['ffmpeg', '-v', 'info', '-i', a.clip, '-af', f'silencedetect=n={a.noise}dB:d={a.min_silence}', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    sil, s = [], None
    for ln in r.splitlines():
        if 'silence_start' in ln:
            s = float(ln.split('silence_start:')[1].split()[0])
        elif 'silence_end' in ln and s is not None:
            sil.append((s, float(ln.split('silence_end:')[1].split()[0]))); s = None
    if s is not None:
        sil.append((s, info['dur']))
    keep, t = [], 0.0
    for s, e in sil:
        if s - t > 0.05:
            keep.append((max(0, t - a.pad), min(info['dur'], s + a.pad)))
        t = e
    if info['dur'] - t > 0.05:
        keep.append((max(0, t - a.pad), info['dur']))
    merged = []
    for s, e in keep:
        if merged and s <= merged[-1][1]:
            merged[-1] = (merged[-1][0], max(merged[-1][1], e))
        else:
            merged.append((s, e))
    edl = {'fps': a.fps, 'size': [info['w'], info['h']], 'music': None,
           'cuts': [{'clip': os.path.abspath(a.clip), 'in': round(s, 3), 'out': round(e, 3), 'why': 'speech'} for s, e in merged]}
    at = 0
    for c in edl['cuts']:
        c['at'] = round(at, 3); at += c['out'] - c['in']
    if a.edl:
        json.dump(edl, open(a.edl, 'w'), indent=1); print('->', a.edl)
    print(f'{info["dur"]:.1f}s -> {at:.1f}s, removed {len(sil)} pauses')
    tmp = a.edl or (os.path.splitext(a.out)[0] + '_edl.json')
    json.dump(edl, open(tmp, 'w'), indent=1)
    cmd_render(argparse.Namespace(edl=tmp, out=a.out, audio='source', fade=0.15, fps=a.fps, crf=a.crf))


ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = ap.add_subparsers(dest='cmd', required=True)
p = sub.add_parser('analyze'); p.add_argument('clips', nargs='+'); p.add_argument('--out', required=True)
p.add_argument('--music'); p.add_argument('--music-start', type=float, default=0)
p = sub.add_parser('plan'); p.add_argument('dir'); p.add_argument('--length', type=float, required=True)
p.add_argument('--mode', choices=['beats', 'story'], default='beats'); p.add_argument('--beats-per-cut', default='auto')
p.add_argument('--min-shot', type=float, default=0.6); p.add_argument('--story-shot', type=float, default=2.5)
p.add_argument('--order', choices=['source', 'energy'], default='source'); p.add_argument('--avoid'); p.add_argument('--fps', type=int, default=30)
p = sub.add_parser('render'); p.add_argument('edl'); p.add_argument('out'); p.add_argument('--audio', choices=['music', 'source', 'mix'], default='music')
p.add_argument('--fade', type=float, default=0.8); p.add_argument('--fps', type=int); p.add_argument('--crf', type=int, default=18)
p = sub.add_parser('talk'); p.add_argument('clip'); p.add_argument('out'); p.add_argument('--noise', type=float, default=-35)
p.add_argument('--min-silence', type=float, default=0.45); p.add_argument('--pad', type=float, default=0.08)
p.add_argument('--edl'); p.add_argument('--fps', type=int, default=30); p.add_argument('--crf', type=int, default=18)
a = ap.parse_args()
{'analyze': cmd_analyze, 'plan': cmd_plan, 'render': cmd_render, 'talk': cmd_talk}[a.cmd](a)
