"""Cutcipe podcast • #002 caption-karaoke. See references/MOTION-LICENSE.txt."""
import argparse
import functools
import json
import math
import subprocess as sp
from bisect import bisect_right
from fractions import Fraction
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import podcast_overlay as hud
template = Path(__file__).resolve().parents[1] / 'template' / 'params.example.json'

def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))

def save(path, value):
    with path.open('x', encoding='utf-8') as file:
        json.dump(value, file, indent=2, ensure_ascii=False, allow_nan=False)
        file.write('\n')

def media(src):
    v, a = hud.info(src)
    w, h = (v['width'], v['height'])
    rate = Fraction(v['r_frame_rate'])
    n = int(v['nb_frames'])
    if w * 9 != h * 16 or h < 360 or h % 2 or w % 2 or (v.get('sample_aspect_ratio', '1:1') not in ('1:1', 'N/A')) or any((side.get('rotation', 0) for side in v.get('side_data_list', []))):
        raise ValueError('Use an upright square-pixel 16:9 master, 360p or larger')
    if n < 2 or rate != Fraction(v['avg_frame_rate']) or a['codec_name'] != 'aac' or (max((abs(float(s['start_time'])) for s in (v, a))) > 0.001) or (abs(float(a['duration']) - n / float(rate)) > max(0.05, 1 / float(rate))) or (v.get('color_transfer') in ('smpte2084', 'arib-std-b67')):
        raise ValueError('Prepare a synchronized, constant-rate SDR master with AAC first')
    return dict(width=w, height=h, frames=n, fps=str(rate), seconds=n / float(rate))

def draft(meta, transcript, dest):
    """Create a review sheet from actual post-edit word times. Translation is deliberately blank."""
    cfg = {**read_json(template), **meta}
    lang = transcript['language']
    duration = meta['seconds']
    if lang not in ('en', 'zh') or abs(transcript['duration_sec'] - duration) > 0.1:
        raise ValueError('Use a zh/en word transcript of the final mix')
    cfg.update(language=lang, translation='zh-Hans' if lang == 'en' else 'en')
    join = ' ' if lang == 'en' else ''

    def flush(group):
        if not group:
            return
        cue = dict(en='', zh='', start_pct=group[0]['start_pct'], end_pct=group[-1]['end_pct'], words=group)
        cue[lang] = join.join((w['text'] for w in group))
        cfg['cues'].append(cue)
    prev = 0
    for seg in transcript['segments']:
        group = []
        if not seg.get('words') and seg.get('text', '').strip():
            raise ValueError('Align words to the recording first')
        for item in seg['words']:
            s = item['word'].strip()
            if not s:
                continue
            a, b = [round(min(100, 100 * item[key] / duration), 7) for key in ('start', 'end')]
            if not prev <= a < b:
                raise ValueError(f'Check overlapping or empty ASR interval at {a}%')
            if group and (len(group) >= 10 or (a - prev) * duration > 0.6 * 100 or len(join.join([w['text'] for w in group] + [s])) > (50 if lang == 'en' else 19)):
                flush(group)
                group = []
            group.append(dict(text=s, start_pct=a, end_pct=b))
            prev = b
            if s.endswith(('.', '?', '!', '。', '！', '？')):
                flush(group)
                group = []
        flush(group)
    if not cfg['cues']:
        raise ValueError('No words')
    save(dest, cfg)

def literal(value):
    if not isinstance(value, str) or not value.strip() or (not value.isprintable()):
        raise ValueError('Supply checked single-line display text and translation')
    return value

def intervals(items, low=0, high=100):
    for it in items:
        a, b = (it['start_pct'], it['end_pct'])
        if not low <= a < b <= high:
            raise ValueError(f'Check range, order, and overlaps at {a}%')
        low = b

def normalize(sheet, meta):
    """Treat percentages as authoritative. Derive SRT seconds from the exact CFR frame count."""
    for key in ('width', 'height', 'fps', 'frames'):
        if sheet.get(key, meta[key]) != meta[key]:
            raise ValueError('Timeline belongs to another cut')
    cfg = {**read_json(template), **sheet, **meta}
    if cfg['language'] not in ('zh', 'en') or not cfg['cues'] or cfg['range_pct'] != [0, 100] or (cfg['speed'] != 1) or (cfg['opacity'] != 1) or (not 1 <= cfg['scale'] <= 1.3):
        raise ValueError('Check language, cues and #002 settings')
    intervals(cfg['cues'])
    lang = cfg['language']
    for cue in cfg['cues']:
        words = cue['words']
        if not words:
            raise ValueError('Word timing required')
        intervals(words, cue['start_pct'], cue['end_pct'])
        cue[lang] = (' ' if lang == 'en' else '').join((literal(w['text']) for w in words))
        literal(cue['zh' if lang == 'en' else 'en'])
        for it in [cue, *words]:
            for k in ('start', 'end'):
                it[k] = round(it[k + '_pct'] * meta['seconds'] / 100, 6)
    cards = cfg['identities']
    for it in cards:
        literal(it['person'])
        literal(it['role'])
        if it['position'] not in ('left', 'right'):
            raise ValueError('Set position to left or right')
    q = cfg['quote']
    if q:
        if len(q['lines']) != 2:
            raise ValueError('Supply a two-line quote')
        for s in [*q['lines'], q['author']]:
            literal(s)
    intervals(sorted(cards + ([q] if q else []), key=lambda it: it['start_pct']))
    return cfg

def write_srt(path):

    def stamp(t):
        sec, ms = divmod(round(t * 1000), 1000)
        mins, s = divmod(sec, 60)
        h, m = divmod(mins, 60)
        return f'{h:02}:{m:02}:{s:02},{ms:03}'
    with path.open('x', encoding='utf-8') as file:
        for i, c in enumerate(cfg['cues'], 1):
            file.write(f"{i}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c[primary]}\n{c[secondary]}\n\n")

def fitted(s, size, face, limit):
    if any((ord(ch) > 12287 for ch in s)):
        face = 1
    for px in range(size, round(0.65 * size) - 1, -1):
        if width(font(px, face), s) <= limit:
            return font(px, face)
    raise ValueError('Shorten label or split subtitle: ' + s)

@functools.lru_cache(None)
def font(px, face=0):
    fn, idx = [('HelveticaNeue', 1), ('PingFang', 8), ('Avenir Next', 0), ('PingFang', 5), ('HelveticaNeue', 10)][face]
    return ImageFont.truetype('/System/Library/Fonts/' + fn + '.ttc', px, index=idx)

def width(f, s):
    return round(f.getlength(s), 2)

def text(d, xy, s, f, fill, anchor='mm'):
    d.text(xy, s, font=f, fill=fill, anchor=anchor)

def ease(a):
    return (1 - math.cos(math.pi * min(1, max(0, a)))) * 0.5

def fade(p, a, b, seconds=0.25):
    return ease((p - a) * cfg['seconds'] / 100 / seconds) * ease((b - p) * cfg['seconds'] / 100 / seconds)

def compose(frame, art, xy, k=1, logical=True):
    if logical and W != 1920:
        xy = tuple((a * ratio for a in xy))
        art = rescale(art)
    if k <= 0:
        return
    mask = art.getchannel('A')
    if k < 1:
        mask = mask.point(lambda t: round(k * t))
    frame.paste(art, tuple(map(round, xy)), mask)

@functools.lru_cache(8)
def scaled_card(j, states):
    return rescale(subtitles(j, states))

def rescale(im):
    return im.resize((round(im.width * ratio), round(im.height * ratio)), Image.Resampling.LANCZOS)

def plaque(person, role, side):
    pic = Image.new('RGBA', (605, 187))
    d = ImageDraw.Draw(pic)
    x = 32 if side == 'left' else 573
    anch = 'lm' if side == 'left' else 'rm'
    mark = 3 if side == 'left' else 596
    d.rounded_rectangle((mark, 28, mark + 6, 154), radius=3, fill=yellow)
    text(d, (x, 61), person, fitted(person, 70, 2, 540), white, anch)
    text(d, (x, 133), role, fitted(role, 36, 1, 540), yellow, anch)
    return pic

@functools.lru_cache(None)
def label(n):
    it = cfg['identities'][n]
    return plaque(it['person'], it['role'], it['position'])

def shade(w, h):
    p = np.linspace(1, 0, w)
    return Image.fromarray(np.broadcast_to((p ** 1.35 * 185).astype('uint8'), (h, w)).copy())

@functools.lru_cache(None)
def quote():
    im = Image.new('RGBA', (820, 402))
    d = ImageDraw.Draw(im)
    text(d, (0, 117), '“', font(180, 0), yellow, 'lm')
    text(d, (4, 163), cfg['quote']['lines'][0], fitted(cfg['quote']['lines'][0], 82, 1, 805), white, 'lm')
    text(d, (4, 264), cfg['quote']['lines'][1], fitted(cfg['quote']['lines'][1], 85, 1, 805), yellow, 'lm')
    d.rounded_rectangle((11, 353, 80, 358), 3, fill=yellow)
    text(d, (104, 353), cfg['quote']['author'], fitted(cfg['quote']['author'], 30, 2, 702), white, 'lm')
    return im

def layout(c):
    """Reserve the extra width of the active word without shifting its neighbours."""
    labels = [w['text'] for w in c['words']]
    for size in range(56, 37, -1):
        face = int(primary == 'zh')
        f = font(size, face)
        big = font(round(size * cfg['scale']), face)
        lengths = [width(f, t) for t in labels]
        pad = [(width(big, t) - w) / 2 for t, w in zip(labels, lengths)]
        gaps = [max(0.31 * size, 12 + max(a, b)) for a, b in zip(pad, pad[1:])]
        extent = sum(lengths) + sum(gaps) + pad[0] + pad[-1]
        if extent <= 1630:
            break
    if extent > 1630:
        raise ValueError('Split long caption: ' + c[primary])
    cx = -extent / 2 + pad[0]
    positions = []
    for j, n in enumerate(lengths):
        positions.append(cx + n / 2)
        cx += n + (gaps[j] if j < len(gaps) else 0)
    zf = fitted(c[secondary], 41, int(secondary == 'zh'), 1639)
    panel = round(max(extent, width(zf, c[secondary])) / 2 + 48) * 2
    return (panel, positions, f, big, zf)

@functools.lru_cache(4)
def subtitles(j, states):
    c = cfg['cues'][j]
    panel, xx, f, big, zf = layouts[j]
    im = Image.new('RGBA', (panel, 164))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, panel - 1, 163), radius=25, fill=(22, 22, 28, 197))
    for x, word, st in zip(xx, c['words'], states):
        text(d, (round(panel / 2 + x), 55), word['text'], big if st == 1 else f, [gray, yellow, white][st])
    text(d, (panel // 2, 121), c[secondary], zf, '#FFFDF6')
    return im

def paint(base, i, band):
    """Composite cards in 1920 by 1080 design space and draw audio bands at native resolution."""
    p = i * 100 / N
    q = cfg['quote']
    if q and q['start_pct'] <= p < q['end_pct']:
        r = (p - q['start_pct']) / (q['end_pct'] - q['start_pct'])
        zoom = 1 + 0.084 * ease(r / 0.92)
        x, y = (W * 0.27, H * 0.175)
        box = (x - x / zoom, y - y / zoom, x + (W - x) / zoom, y + (H - y) / zoom)
        base = base.resize((W, H), Image.Resampling.BICUBIC, box=box)
        k = fade(p, q['start_pct'] + min(0.26, 32 / cfg['seconds']), q['end_pct'], 0.38)
        base.paste((0, 0, 0), (0, 0, shadow.width, H), shadow.point(lambda a: round(k * a)))
        compose(base, quote(), (98, 132 + 16 * (1 - k)), k)
    for m, it in enumerate(cfg['identities']):
        k = fade(p, it['start_pct'], it['end_pct'])
        if k > 0:
            left = it['position'] == 'left'
            mask = shadow if left else shadow.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            x = 0 if left else W - shadow.width
            base.paste((0, 0, 0), (x, 0, x + shadow.width, H), mask.point(lambda a: round(0.84 * k * a)))
            compose(base, label(m), (102 - 30 * (1 - k) if left else 1920 - 707 + 30 * (1 - k), 221), k)
    if top:
        compose(base, Image.fromarray(band[:top]), (0, 0), logical=False)
    if len(band) > top:
        compose(base, Image.fromarray(band[top:]), (0, H - len(band) + top), logical=False)
    active = bisect_right(starts, p) - 1
    if active >= 0 and p < cfg['cues'][active]['end_pct']:
        words = cfg['cues'][active]['words']
        states = tuple((2 if p >= w['end_pct'] else 1 if p >= w['start_pct'] else 0 for w in words))
        card = subtitles(active, states) if W == 1920 else scaled_card(active, states)
        compose(base, card, ((W - card.width) // 2, 777 * ratio), logical=False)
    return base

def render():
    """Stream one RGB frame at a time. Verify the remuxed AAC payload before delivery."""
    dest = out / 'preview.mp4'
    if dest.exists():
        raise FileExistsError(dest)
    tmp = out / 'pending.mp4'
    read = ['ffmpeg', '-nostdin', '-loglevel', 'error', '-threads', '3', '-i', str(src), '-an', '-vf', 'scale=in_color_matrix=bt709:out_range=full', '-pix_fmt', 'rgb24', '-f', 'rawvideo', 'pipe:1']
    write = ['ffmpeg', '-nostdin', '-loglevel', 'error', '-n', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-framerate', cfg['fps'], '-i', 'pipe:0', '-i', str(src), '-map', '0:v:0', '-map', '1:a:0', '-vf', 'scale=out_color_matrix=bt709:in_range=full:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-threads', '5', '-crf', '16', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'copy', '-movflags', '+faststart', str(tmp)]
    with sp.Popen(read, stdout=sp.PIPE) as rd, sp.Popen(write, stdin=sp.PIPE) as wr:
        for i, band in enumerate(waves()):
            raw = rd.stdout.read(W * H * 3)
            if len(raw) != W * H * 3:
                raise ValueError('Missing source frame')
            frame = paint(Image.frombytes('RGB', (W, H), raw), i, band)
            wr.stdin.write(frame.tobytes())
            if i % 400 == 0:
                print(i, '/', N, flush=True)
        wr.stdin.close()
        if rd.stdout.read() or wr.wait() or rd.wait():
            raise RuntimeError('encode')
    if media(tmp) != media(src) or audio_hash(tmp) != audio_hash(src):
        raise ValueError('Stream validation failed')
    tmp.rename(dest)

def waves():
    return hud.bands(W, H, fps, N, hud.levels(src) if cfg['waveform'] else None, cfg['progress'], tuple(bytes.fromhex(cfg['accent'].lstrip('#'))))

def audio_hash(path):
    return sp.check_output(['ffmpeg', '-v', 'error', '-i', str(path), '-map', '0:a:0', '-c:a', 'copy', '-f', 'hash', '-hash', 'sha256', '-']).decode().strip()

def main():
    global cfg, src, out, primary, secondary, W, H, N, fps, yellow, white, gray
    global layouts, shadow, ratio, top, starts
    parser = argparse.ArgumentParser(description='Cutcipe • Bilingual Video Podcast')
    parser.add_argument('mode', choices=['draft', 'check', 'render'])
    parser.add_argument('source', type=Path, help='clean CFR 16:9 MP4 with an AAC mix')
    parser.add_argument('data', type=Path, help='ASR JSON for draft, reviewed timeline otherwise')
    parser.add_argument('target', type=Path, nargs='?', help='new JSON file for draft, new directory for render')
    args = parser.parse_args()
    src = args.source.resolve(strict=True)
    meta = media(src)
    data = read_json(args.data)
    if args.mode != 'check' and (not args.target):
        parser.error('Specify an unused output path')
    if args.mode == 'draft':
        return draft(meta, data, args.target)
    cfg = normalize(data, meta)
    primary = cfg['language']
    secondary = 'zh' if primary == 'en' else 'en'
    W, H, N = (cfg['width'], cfg['height'], cfg['frames'])
    fps = float(Fraction(cfg['fps']))
    yellow, white, gray = (cfg['color'], '#FFFFFF', '#AAA9AB')
    ratio = W / 1920
    top = 2 * max(1, round(4 * ratio)) + 2 if cfg['progress'] else 0
    shadow = shade(round(1000 * ratio), H)
    starts = [c['start_pct'] for c in cfg['cues']]
    layouts = [layout(c) for c in cfg['cues']]
    for i in range(len(cfg['identities'])):
        label(i)
    if cfg['quote']:
        quote()
    report = dict(**meta, cues=len(layouts), words=sum((len(c['words']) for c in cfg['cues'])))
    print(report, flush=True)
    if args.mode == 'render':
        out = args.target.resolve()
        out.mkdir(parents=True, exist_ok=False)
        render()
        write_srt(out / 'captions.srt')
        save(out / 'timeline.json', cfg)
        save(out / 'check.json', dict(**report, audio_equal=True, audio_hash=audio_hash(src)))
if __name__ == '__main__':
    main()
