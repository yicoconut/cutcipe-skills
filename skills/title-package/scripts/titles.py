#!/usr/bin/env python3
"""
Animated title packaging burned into a video (libass via ffmpeg, no Node needed).

  titles.py presets                                    list presets
  titles.py render VIDEO SPEC.json OUT.mp4 [--fontsdir DIR] [--crf 18] [--preview T1,T2,...]
  titles.py ass    VIDEO SPEC.json OUT.ass            only write the .ass

SPEC.json:
{
  "items": [
    {"preset": "cinema",   "text": "GRIFFITH OBSERVATORY", "sub": "LOS ANGELES · 2026", "start": 0.4, "dur": 3.6},
    {"preset": "location", "text": "格里菲斯天文台", "sub": "34.1184° N, 118.3004° W", "start": 5, "dur": 3},
    {"preset": "chapter",  "num": "01", "text": "上山", "sub": "THE CLIMB", "start": 9, "dur": 2.6}
  ]
}
Optional per item: "font", "sub_font", "color" ("#RRGGBB"), "accent", "size" (multiplier), "pos" ("center"|"lower"|"upper"|
"lower-left"|"upper-left"), "x"/"y" (0–1 of the frame, overrides pos).
--preview writes OUT_preview_<t>.png frames instead of the full render.
"""
import argparse, json, os, subprocess, sys

PRESETS = {
    'cinema':     'Film title: big serif, letters track in from wide spacing with blur → sharp; subtitle fades in after. center',
    'chapter':    'Chapter card: big outlined number, a thin line draws out, title + small subtitle slide in beside it. lower-left',
    'location':   'Location tag: a bar wipes in, place name slides out of it, small coordinates/date line below. lower-left',
    'typewriter': 'Typewriter: characters appear one by one with a blinking block cursor. lower',
    'split':      'Split: two lines slide in from opposite sides and lock together (text = line 1, sub = line 2). center',
    'stamp':      'Stamp: heavy text slams from 160% with blur and a short shake — for punchlines/beats. center',
    'lower3':     'Lower third: name in a translucent box + role line, box grows from the left. lower-left',
}


def probe(path):
    s = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                            'stream=width,height:stream_side_data=rotation', '-of', 'json', path]))['streams'][0]
    rot = 0
    for sd in s.get('side_data_list', []) or []:
        rot = abs(int(sd.get('rotation', 0) or 0))
    return (s['height'], s['width']) if rot in (90, 270) else (s['width'], s['height'])


def has_cjk(s):
    return any('一' <= c <= '鿿' for c in s or '')


def pick_font(kind, text):
    cj = has_cjk(text)
    c = {
        ('serif', True): ['Songti SC', 'Source Han Serif SC', 'Noto Serif CJK SC', 'SimSun'],
        ('serif', False): ['Didot', 'Playfair Display', 'Bodoni 72', 'Noto Serif', 'DejaVu Serif', 'Times New Roman'],
        ('sans', True): ['PingFang SC', 'Source Han Sans SC', 'Noto Sans CJK SC', 'Microsoft YaHei'],
        ('sans', False): ['Helvetica Neue', 'Avenir Next', 'Inter', 'Noto Sans', 'DejaVu Sans', 'Arial'],
        ('mono', True): ['PingFang SC', 'Noto Sans CJK SC'],
        ('mono', False): ['SF Mono', 'Menlo', 'JetBrains Mono', 'DejaVu Sans Mono', 'Courier New'],
    }[(kind, cj)]
    try:
        have = subprocess.check_output(['fc-list', ':', 'family'], text=True)
        for f in c:
            if f in have:
                return f
    except Exception:
        pass
    return c[0]


def col(hexs):
    h = hexs.lstrip('#').upper()
    return f'&H{h[4:6]}{h[2:4]}{h[0:2]}&'


def t(x):
    x = max(0, x); return f'{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}'


def esc(s):
    return (s or '').replace('\\', '＼').replace('{', '｛').replace('}', '｝')


def anchor(it, W, H, default):
    pos = it.get('pos', default)
    xs = {'center': 0.5, 'lower': 0.5, 'upper': 0.5, 'lower-left': 0.08, 'upper-left': 0.08}
    ys = {'center': 0.5, 'lower': 0.8, 'upper': 0.18, 'lower-left': 0.8, 'upper-left': 0.18}
    x = it.get('x', xs.get(pos, 0.5)) * W; y = it.get('y', ys.get(pos, 0.5)) * H
    return round(x), round(y), pos


def build(video, spec):
    W, H = probe(video)
    base = min(W, H)
    ev = []
    for it in spec['items']:
        p = it['preset']; st = float(it['start']); dur = float(it.get('dur', 3)); en = st + dur
        ms = int(dur * 1000)
        k = float(it.get('size', 1))
        fg = col(it.get('color', '#FFFFFF')); ac = col(it.get('accent', '#F2C14E'))
        text, sub = it.get('text', ''), it.get('sub', '')
        D = lambda layer, s, e, body: ev.append(f'Dialogue: {layer},{t(s)},{t(e)},Default,,0,0,0,,{body}')

        if p == 'cinema':
            x, y, _ = anchor(it, W, H, 'center')
            f = it.get('font') or pick_font('serif', text); fs = round(base * 0.085 * k)
            sp0, sp1 = round(fs * 0.9), round(fs * 0.12)
            D(2, st, en, rf'{{\an5\pos({x},{y})\fn{f}\fs{fs}\b1\1c{fg}\bord0\shad0\fsp{sp0}\blur14\alpha&HFF&'
                         rf'\t(0,{min(900, ms//3)},\alpha&H00&\blur0)\t(0,{ms},0.4,\fsp{sp1})\fad(0,{min(700, ms//4)})}}{esc(text)}')
            D(1, st, en, rf'{{\an5\pos({x},{y})\fn{f}\fs{fs}\b1\1c{fg}\bord0\shad{round(fs*0.05)}\4c&H000000&\4a&HB0&\fsp{sp0}\blur6'
                         rf'\alpha&HFF&\t(0,{min(900, ms//3)},\alpha&H80&)\t(0,{ms},0.4,\fsp{sp1})\fad(0,{min(700, ms//4)})}}{esc(text)}')
            if sub:
                sf = it.get('sub_font') or pick_font('sans', sub); ss = round(fs * 0.26)
                d0 = min(1100, ms // 3)
                D(2, st, en, rf'{{\an5\pos({x},{y + round(fs*0.85)})\fn{sf}\fs{ss}\1c{fg}\bord0\shad0\fsp{round(ss*0.6)}'
                             rf'\alpha&HFF&\t({d0},{d0+600},\alpha&H30&)\fad(0,{min(700, ms//4)})}}{esc(sub)}')

        elif p == 'chapter':
            x, y, _ = anchor(it, W, H, 'lower-left')
            num = it.get('num', '01'); nf = it.get('font') or pick_font('serif', num); ns = round(base * 0.16 * k)
            D(2, st, en, rf'{{\an1\pos({x},{y})\fn{nf}\fs{ns}\b1\1a&HFF&\3c{fg}\bord{max(2, round(ns*0.018))}\shad0'
                         rf'\alpha&HFF&\t(0,400,\alpha&H00&)\fad(0,400)}}{esc(num)}')
            lx = x + round(ns * 0.75 * len(num)); ly = y - round(ns * 0.42); lw = round(base * 0.006); lh = round(ns * 0.75)
            D(2, st, en, rf'{{\an7\pos({lx},{ly - lh//2})\1c{ac}\bord0\shad0\clip({lx},{ly - lh//2},{lx + lw},{ly - lh//2})'
                         rf'\t(250,650,\clip({lx},{ly - lh//2},{lx + lw},{ly + lh//2}))\fad(0,400)\p1}}m 0 0 l {lw} 0 {lw} {lh} 0 {lh}{{\p0}}')
            tf = pick_font('sans', text); ts = round(ns * 0.36)
            tx = lx + round(base * 0.03)
            D(2, st, en, rf'{{\an4\move({tx - 30},{ly - round(ts*0.35)},{tx},{ly - round(ts*0.35)},450,900)\fn{tf}\fs{ts}\b1\1c{fg}\bord0\shad0'
                         rf'\alpha&HFF&\t(450,900,\alpha&H00&)\fad(0,400)}}{esc(text)}')
            if sub:
                sf = pick_font('sans', sub); ss = round(ts * 0.5)
                D(2, st, en, rf'{{\an4\move({tx - 30},{ly + round(ts*0.55)},{tx},{ly + round(ts*0.55)},650,1100)\fn{sf}\fs{ss}\1c{fg}\fsp{round(ss*0.4)}'
                             rf'\bord0\shad0\alpha&HFF&\t(650,1100,\alpha&H40&)\fad(0,400)}}{esc(sub)}')

        elif p in ('location', 'lower3'):
            x, y, _ = anchor(it, W, H, 'lower-left')
            tf = it.get('font') or pick_font('sans', text); ts = round(base * 0.055 * k)
            sf = it.get('sub_font') or pick_font('sans', sub); ss = round(ts * 0.45)
            tw = round(ts * (len(text) * (1.0 if has_cjk(text) else 0.58)) + ts * 0.8)
            bh = round(ts * 1.45)
            if p == 'location':
                bw = round(base * 0.008)
                D(1, st, en, rf'{{\an7\pos({x},{y - bh})\1c{ac}\bord0\shad0\clip({x},{y},{x + bw},{y})'
                             rf'\t(0,300,\clip({x},{y - bh},{x + bw},{y}))\fad(0,350)\p1}}m 0 0 l {bw} 0 {bw} {bh} 0 {bh}{{\p0}}')
                tx = x + bw + round(ts * 0.4)
                D(2, st, en, rf'{{\an1\pos({tx},{y - round(ss*1.5)})\fn{tf}\fs{ts}\b1\1c{fg}\bord0\shad{max(1,round(ts*0.04))}\4a&H90&'
                             rf'\clip({tx},0,{tx},{H})\t(250,750,0.5,\clip({tx},0,{tx + tw + 50},{H}))\fad(0,350)}}{esc(text)}')
                if sub:
                    D(2, st, en, rf'{{\an1\pos({tx},{y})\fn{sf}\fs{ss}\1c{fg}\fsp{round(ss*0.3)}\bord0\shad0'
                                 rf'\alpha&HFF&\t(650,1000,\alpha&H30&)\fad(0,350)}}{esc(sub)}')
            else:
                bw = tw + round(ts * 0.6); y0 = y - bh - round(ss * 1.9)
                D(0, st, en, rf'{{\an7\pos({x},{y0})\1c&H000000&\1a&H60&\bord0\shad0\clip({x},{y0},{x},{y0 + bh})'
                             rf'\t(0,350,0.6,\clip({x},{y0},{x + bw},{y0 + bh}))\fad(0,350)\p1}}m 0 0 l {bw} 0 {bw} {bh} 0 {bh}{{\p0}}')
                D(1, st, en, rf'{{\an7\pos({x},{y0})\1c{ac}\bord0\shad0\fad(150,350)\p1}}m 0 0 l {round(base*0.006)} 0 {round(base*0.006)} {bh} 0 {bh}{{\p0}}')
                D(2, st, en, rf'{{\an4\pos({x + round(ts*0.4)},{y0 + bh//2})\fn{tf}\fs{ts}\b1\1c{fg}\bord0\shad0'
                             rf'\alpha&HFF&\t(200,500,\alpha&H00&)\fad(0,350)}}{esc(text)}')
                if sub:
                    D(2, st, en, rf'{{\an7\pos({x + round(ts*0.1)},{y0 + bh + round(ss*0.4)})\fn{sf}\fs{ss}\1c{fg}\bord{max(1,round(ss*0.08))}\3c&H000000&'
                                 rf'\shad0\alpha&HFF&\t(450,800,\alpha&H10&)\fad(0,350)}}{esc(sub)}')

        elif p == 'typewriter':
            x, y, _ = anchor(it, W, H, 'lower')
            f = it.get('font') or pick_font('mono', text); fs = round(base * 0.065 * k)
            chars = list(text); n = max(1, len(chars))
            type_ms = min(ms * 0.6, n * 90)
            body = ''
            for i, c in enumerate(chars):
                tt = round(i * type_ms / n)
                body += rf'{{\alpha&HFF&\t({tt},{tt + 1},\alpha&H00&)}}' + esc(c)
            blink = ''.join(rf'\t({round(type_ms + j*500)},{round(type_ms + j*500 + 1)},\alpha&H{"FF" if j % 2 == 0 else "00"}&)'
                            for j in range(int((ms - type_ms) / 500) + 1))
            D(2, st, en, rf'{{\an5\pos({x},{y})\fn{f}\fs{fs}\1c{fg}\bord{max(1, round(fs*0.06))}\3c&H000000&\shad0\fad(0,300)}}'
                         + body + rf'{{\1c{ac}{blink}}}█')
            if sub:
                D(2, st, en, rf'{{\an5\pos({x},{y + round(fs*1.1)})\fn{pick_font("sans", sub)}\fs{round(fs*0.5)}\1c{fg}\bord1\3c&H000000&'
                             rf'\shad0\alpha&HFF&\t({round(type_ms)},{round(type_ms)+400},\alpha&H20&)\fad(0,300)}}{esc(sub)}')

        elif p == 'split':
            x, y, _ = anchor(it, W, H, 'center')
            f = it.get('font') or pick_font('sans', text); fs = round(base * 0.1 * k)
            off = round(W * 0.25)
            D(2, st, en, rf'{{\an2\move({x - off},{y},{x},{y},0,550)\fn{f}\fs{fs}\b1\1c{fg}\bord0\shad{round(fs*0.04)}\4a&HA0&'
                         rf'\alpha&HFF&\t(0,300,\alpha&H00&)\fad(0,350)}}{esc(text)}')
            if sub:
                sf = it.get('sub_font') or pick_font('serif', sub)
                D(2, st, en, rf'{{\an8\move({x + off},{y + round(fs*0.12)},{x},{y + round(fs*0.12)},80,630)\fn{sf}\fs{fs}\i1\1c{ac}\bord0'
                             rf'\shad{round(fs*0.04)}\4a&HA0&\alpha&HFF&\t(80,380,\alpha&H00&)\fad(0,350)}}{esc(sub)}')

        elif p == 'stamp':
            x, y, _ = anchor(it, W, H, 'center')
            f = it.get('font') or pick_font('sans', text); fs = round(base * 0.15 * k)
            sh = round(fs * 0.04)
            D(2, st, en, rf'{{\an5\pos({x},{y})\fn{f}\fs{fs}\b1\1c{fg}\3c&H000000&\bord{max(2, round(fs*0.05))}\shad0'
                         rf'\fscx160\fscy160\blur10\alpha&HFF&\t(0,140,\fscx96\fscy96\blur0\alpha&H00&)\t(140,240,\fscx100\fscy100)'
                         rf'\fad(0,300)}}{esc(text)}')
            ev.append(f'Dialogue: 3,{t(st + 0.14)},{t(st + 0.3)},Default,,0,0,0,,'
                      rf'{{\an5\pos({x + sh},{y - sh})\fn{f}\fs{fs}\b1\1c{ac}\bord0\shad0\alpha&H60&}}{esc(text)}')
            if sub:
                D(2, st, en, rf'{{\an5\pos({x},{y + round(fs*0.8)})\fn{pick_font("sans", sub)}\fs{round(fs*0.3)}\1c{fg}\bord1\3c&H000000&'
                             rf'\shad0\alpha&HFF&\t(250,500,\alpha&H00&)\fad(0,300)}}{esc(sub)}')
        else:
            sys.exit(f'unknown preset {p}; see: titles.py presets')

    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,48,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    return head + '\n'.join(ev) + '\n'


ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = ap.add_subparsers(dest='cmd', required=True)
sub.add_parser('presets')
for n in ('render', 'ass'):
    p = sub.add_parser(n); p.add_argument('video'); p.add_argument('spec'); p.add_argument('out')
    p.add_argument('--fontsdir'); p.add_argument('--crf', type=int, default=18); p.add_argument('--preview')
a = ap.parse_args()
if a.cmd == 'presets':
    for k, v in PRESETS.items():
        print(f'{k:11s} {v}')
    sys.exit()
ass = build(a.video, json.load(open(a.spec)))
path = a.out if a.cmd == 'ass' else os.path.splitext(a.out)[0] + '.ass'
open(path, 'w', encoding='utf-8').write(ass)
if a.cmd == 'ass':
    print('->', path); sys.exit()
vf = f"subtitles='{path}'" + (f":fontsdir='{a.fontsdir}'" if a.fontsdir else '')
if a.preview:
    for tt in a.preview.split(','):
        png = f'{os.path.splitext(a.out)[0]}_preview_{tt}.png'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.video, '-vf', f'{vf}', '-ss', tt, '-frames:v', '1', png], check=True)
        print('->', png)
    sys.exit()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.video, '-vf', vf, '-c:v', 'libx264', '-crf', str(a.crf), '-preset', 'veryfast',
                '-pix_fmt', 'yuv420p', '-c:a', 'copy', a.out], check=True)
print('->', a.out)
