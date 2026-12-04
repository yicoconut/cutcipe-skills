#!/usr/bin/env python3
"""
KTV-style talking-head captions: Chinese line with a karaoke colour sweep word by word, English line under it.

  ktv.py transcribe VIDEO --out DIR [--model small] [--lang zh] [--max-chars 14]
        -> DIR/words.json (every word with start/end) and DIR/lines.json (lines to edit; "en" left empty)
  (the agent fills "en" in lines.json with its own translation, fixes typos in "zh", may merge/split lines)
  ktv.py render VIDEO DIR/lines.json OUT.mp4 [--style ktv|pop|clean] [--pos bottom|middle] [--font NAME]
        [--en-font NAME] [--fontsdir DIR] [--scale 1.0] [--no-en] [--crf 18]
        -> DIR/captions.ass + burned OUT.mp4 (source aspect ratio, original audio copied)
  ktv.py ass VIDEO DIR/lines.json OUT.ass [same options]          only write the .ass (for editing in Aegisub / other NLEs)
  ktv.py srt DIR/lines.json OUT.srt [--no-en]                     plain bilingual .srt (for platforms with their own captions)

lines.json item: {"start": s, "end": s, "zh": "整句", "en": "English", "words": [{"w": "整", "s": 0.1, "e": 0.3}, ...]}
If you edit "zh" so it no longer matches the words, timing is re-spread evenly over the line.
"""
import argparse, json, os, re, subprocess, sys

PUNCT = '，。！？、；：,.!?;:…“”"\'（）()《》【】'


def probe(path):
    out = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                   'stream=width,height:stream_side_data=rotation', '-of', 'json', path])
    s = json.loads(out)['streams'][0]
    w, h = s['width'], s['height']
    rot = 0
    for sd in s.get('side_data_list', []) or []:
        rot = abs(int(sd.get('rotation', 0) or 0))
    return (h, w) if rot in (90, 270) else (w, h)


def default_font(kind):
    cands = {
        'zh': ['PingFang SC', 'Hiragino Sans GB', 'Source Han Sans SC', 'Noto Sans CJK SC', 'Microsoft YaHei'],
        'en': ['Helvetica Neue', 'Avenir Next', 'Inter', 'Noto Sans', 'DejaVu Sans', 'Arial'],
    }[kind]
    try:
        have = subprocess.check_output(['fc-list', ':', 'family'], text=True)
    except Exception:
        return cands[0] if sys.platform == 'darwin' else cands[3 if kind == 'zh' else 4]
    for c in cands:
        if c in have:
            return c
    return cands[0]


# ---------------------------------------------------------------- transcribe
def transcribe(a):
    from faster_whisper import WhisperModel
    os.makedirs(a.out, exist_ok=True)
    model = WhisperModel(a.model, device='auto', compute_type='int8')
    prompt = '以下是普通话的句子，使用简体中文和标点。' if (a.lang or '').startswith('zh') else None
    segs, info = model.transcribe(a.video, language=a.lang, word_timestamps=True, vad_filter=True,
                                  initial_prompt=prompt, beam_size=5)
    words = []
    for sg in segs:
        for w in sg.words or []:
            t = w.word.strip()
            if t:
                words.append({'w': t, 's': round(w.start, 3), 'e': round(w.end, 3)})
    try:  # traditional -> simplified when OpenCC is installed
        from opencc import OpenCC
        cc = OpenCC('t2s')
        for w in words:
            w['w'] = cc.convert(w['w'])
    except Exception:
        pass
    json.dump({'language': info.language, 'words': words}, open(os.path.join(a.out, 'words.json'), 'w'),
              ensure_ascii=False, indent=1)
    lines = split_lines(words, a.max_chars, info.language)
    json.dump(lines, open(os.path.join(a.out, 'lines.json'), 'w'), ensure_ascii=False, indent=1)
    print(f'{len(words)} words, {len(lines)} lines, language={info.language} -> {a.out}/lines.json')
    print('Next: fill "en" for every line (and fix "zh" typos), then run render.')


def is_cjk(s):
    return any('一' <= c <= '鿿' for c in s)


def text_len(s):
    return sum(1 if is_cjk(c) or c in PUNCT else 0.5 for c in s)


def split_lines(words, max_chars, lang):
    lines, cur = [], []

    def flush():
        if not cur:
            return
        zh = join_words([w['w'] for w in cur])
        lines.append({'start': cur[0]['s'], 'end': cur[-1]['e'], 'zh': zh.strip(PUNCT + ' ') or zh, 'en': '',
                      'words': [dict(w) for w in cur]})
        cur.clear()

    for i, w in enumerate(words):
        if cur:
            gap = w['s'] - cur[-1]['e']
            ln = text_len(join_words([x['w'] for x in cur] + [w['w']]))
            if gap > 0.45 or ln > max_chars or (cur[-1]['w'][-1:] in '。！？.!?' ) or \
                    (cur[-1]['w'][-1:] in '，,、；;' and text_len(join_words([x['w'] for x in cur])) > max_chars * 0.45):
                flush()
        cur.append(w)
    flush()
    for l in lines:  # strip punctuation from the displayed words, keep timing
        for w in l['words']:
            w['w'] = w['w'].strip(PUNCT) or w['w']
    return lines


def join_words(ws):
    out = ''
    for w in ws:
        if out and not is_cjk(out[-1]) and not is_cjk(w[:1]) and w[:1] not in PUNCT:
            out += ' '
        out += w
    return out


# ---------------------------------------------------------------- ASS
STYLES = {
    #        primary(sung)  secondary(unsung)  outline     back/shadow  bold  outline_w  shadow
    'ktv':   ('&H0000E6FF', '&H00FFFFFF', '&H00301A10', '&H80000000', -1, 4.5, 1.5),   # white -> warm yellow fill
    'pop':   ('&H00FFFFFF', '&H00FFFFFF', '&H00000000', '&H64000000', -1, 5.0, 2.0),   # white, active word pops + yellow
    'clean': ('&H00FFFFFF', '&H00C8C8C8', '&H00000000', '&H96000000', 0, 2.0, 0.0),    # quiet grey -> white
}


def ass_time(t):
    t = max(0, t)
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'


def esc(s):
    return s.replace('\\', '＼').replace('{', '｛').replace('}', '｝')


def respread(line):
    """When the user edited zh, re-time it evenly over the line's span (per character / per word)."""
    joined = ''.join(w['w'] for w in line.get('words', []))
    target = re.sub(r'\s+', '', line['zh'])
    if joined.replace(' ', '') == target.strip(PUNCT) or not target:
        return line['words']
    toks = re.findall(r'[一-鿿]|[A-Za-z0-9\'’-]+|[^\s]', line['zh'])
    toks = [t for t in toks if t not in PUNCT] or [line['zh']]
    span = (line['end'] - line['start']) / len(toks)
    return [{'w': t, 's': line['start'] + i * span, 'e': line['start'] + (i + 1) * span} for i, t in enumerate(toks)]


def build_ass(a, lines):
    W, H = probe(a.video)
    vertical = H > W
    base = (H if not vertical else W) * a.scale
    zh_size = round(base * (0.062 if not vertical else 0.072))
    en_size = round(zh_size * 0.52)
    margin_v = round(H * (0.07 if a.pos == 'bottom' else 0.0))
    zh_font = a.font or default_font('zh'); en_font = a.en_font or default_font('en')
    pri, sec, out, back, bold, ow, sh = STYLES[a.style]
    ow = round(ow * base / 1080, 1); sh = round(sh * base / 1080, 1)
    align = 2 if a.pos == 'bottom' else 5
    en_gap = round(zh_size * 0.32)
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: ZH,{zh_font},{zh_size},{pri},{sec},{out},{back},{bold},0,0,0,100,100,{round(zh_size*0.04)},0,1,{ow},{sh},{align},40,40,{margin_v + en_size + en_gap},1
Style: EN,{en_font},{en_size},&H00FFFFFF,&H00FFFFFF,{out},{back},0,0,0,0,100,100,1,0,1,{max(1.0, ow*0.55)},{sh*0.6},{align},40,40,{margin_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []
    lead, tail = 0.25, 0.35
    for i, l in enumerate(lines):
        nxt = lines[i + 1]['start'] if i + 1 < len(lines) else 1e9
        st = max(0, l['start'] - lead); en = min(l['end'] + tail, nxt - 0.02)
        words = respread(l)
        fad = r'{\fad(120,120)}'
        mid_y = None
        if a.pos == 'middle':
            mid_y = H * 0.5
        if a.style == 'pop':
            # one event per active word: whole line white, active word yellow + scaled up
            cuts = [st] + [w['s'] for w in words[1:]] + [en]
            for k in range(len(words)):
                s0, s1 = (cuts[k], cuts[k + 1]) if k else (st, cuts[1])
                txt = ''
                for j, w in enumerate(words):
                    sep = ' ' if j and not is_cjk(w['w'][:1]) and not is_cjk(words[j-1]['w'][-1:]) else ''
                    if j == k:
                        txt += sep + r'{\1c&H0000E6FF&\fscx112\fscy112\t(0,90,\fscx100\fscy100)}' + esc(w['w']) + r'{\1c&H00FFFFFF&\fscx100\fscy100}'
                    else:
                        txt += sep + esc(w['w'])
                fade = r'{\fad(120,0)}' if k == 0 else (r'{\fad(0,120)}' if k == len(words) - 1 else '')
                ev.append(f'Dialogue: 1,{ass_time(s0)},{ass_time(s1)},ZH,,0,0,0,,{fade}{txt}')
        else:
            # \kf: colour sweep from Secondary to Primary over each word's duration
            txt = r'{\k' + str(round((words[0]['s'] - st) * 100)) + '}' if words and words[0]['s'] > st else ''
            for j, w in enumerate(words):
                dur = (words[j + 1]['s'] if j + 1 < len(words) else w['e']) - w['s']
                sep = ' ' if j and not is_cjk(w['w'][:1]) and not is_cjk(words[j-1]['w'][-1:]) else ''
                txt += sep + r'{\kf' + str(max(1, round(dur * 100))) + '}' + esc(w['w'])
            ev.append(f'Dialogue: 1,{ass_time(st)},{ass_time(en)},ZH,,0,0,0,,{fad}{txt}')
        if l.get('en') and not a.no_en:
            ev.append(f"Dialogue: 0,{ass_time(st)},{ass_time(en)},EN,,0,0,0,,{fad}{esc(l['en'])}")
    return head + '\n'.join(ev) + '\n'


def write_ass(a):
    lines = json.load(open(a.lines))
    missing = sum(1 for l in lines if not l.get('en'))
    if missing and not a.no_en:
        print(f'warning: {missing} line(s) have no English yet', file=sys.stderr)
    path = a.out if a.cmd == 'ass' else os.path.join(os.path.dirname(os.path.abspath(a.lines)), 'captions.ass')
    open(path, 'w', encoding='utf-8').write(build_ass(a, lines))
    return path


def render(a):
    ass = write_ass(a)
    vf = f"subtitles='{ass}'" + (f":fontsdir='{a.fontsdir}'" if a.fontsdir else '')
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', a.video, '-vf', vf, '-c:v', 'libx264', '-crf', str(a.crf),
           '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'copy', a.out]
    print('+', ' '.join(cmd)); subprocess.run(cmd, check=True)
    print('->', a.out)


def srt(a):
    lines = json.load(open(a.lines))
    def t(x):
        ms = int(round(x * 1000)); return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
    with open(a.out, 'w', encoding='utf-8') as f:
        for i, l in enumerate(lines, 1):
            body = l['zh'] + ('' if a.no_en or not l.get('en') else '\n' + l['en'])
            f.write(f"{i}\n{t(l['start'])} --> {t(l['end'] + 0.2)}\n{body}\n\n")
    print('->', a.out)


ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = ap.add_subparsers(dest='cmd', required=True)
p = sub.add_parser('transcribe'); p.add_argument('video'); p.add_argument('--out', required=True)
p.add_argument('--model', default='small'); p.add_argument('--lang', default=None); p.add_argument('--max-chars', type=float, default=14)
for name in ('render', 'ass'):
    p = sub.add_parser(name); p.add_argument('video'); p.add_argument('lines'); p.add_argument('out')
    p.add_argument('--style', choices=list(STYLES), default='ktv'); p.add_argument('--pos', choices=['bottom', 'middle'], default='bottom')
    p.add_argument('--font'); p.add_argument('--en-font'); p.add_argument('--fontsdir'); p.add_argument('--scale', type=float, default=1.0)
    p.add_argument('--no-en', action='store_true'); p.add_argument('--crf', type=int, default=18)
p = sub.add_parser('srt'); p.add_argument('lines'); p.add_argument('out'); p.add_argument('--no-en', action='store_true')
a = ap.parse_args()
{'transcribe': transcribe, 'render': render, 'ass': write_ass, 'srt': srt}[a.cmd](a)
