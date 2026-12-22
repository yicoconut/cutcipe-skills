#!/usr/bin/env python
"""Render an edited podcast: shorten long pauses/breaths, remove standalone
filler words, and optionally cut whole content passages — with every joint
crossfaded so the result sounds coherent. The source file is never modified.

Usage:
    python rough_cut.py <audio> --outdir <dir> [--transcript transcript.json]
        [--content-spec content_spec.json] [--output NAME.mp3]
        [--gap-trigger 1.3] [--keep-pause 0.45] [--no-fillers]

content_spec.json — two entry forms, mixable:
    {"label": "...", "start": 903.8, "end": 947.3, "note": "..."}
        explicit seconds; use when cuts come from user deletions on the
        verbatim 文字稿 (timestamps are exact, preferred)
    {"label": "...", "start_phrase": "first spoken words OF the cut",
     "start_hint": 10, "end_phrase": "first spoken words AFTER the cut",
     "end_hint": 195, "note": "..."}
        verbatim phrase pair copied from 文字稿; use when boundaries were
        derived from fuzzy article alignment (see SKILL.md)
"""
import argparse
import json
import os
import subprocess
import shutil
import re
import tempfile
import time

import numpy as np
import soundfile as sf

FILLERS = {"嗯", "呃", "emm", "嗯嗯", "呃呃", "诶"}
A_GAP = 0.25            # 「啊」 is often a meaningful particle: need a pause after it
ENV_WIN = 0.02
QUIET_RATIO = 0.30      # pause region must be < 30% of speech level (protects music)
SHRUNK_MIN = 0.40
HALLUC_NSP, HALLUC_LP = 0.75, -0.7
MIN_CUT, MIN_KEEP, XF = 0.35, 0.25, 0.012
BIG_GAP = 5.0           # topic-change pauses keep a bit more air
ROOMTONE = 0.35         # inserted at content joints so the seam breathes


def hms(t):
    t, ms = divmod(round(t*1000),1000)
    return f"{t//3600:02d}:{t%3600//60:02d}:{t%60:02d}.{ms:03d}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("--outdir", required=True)
    ap.add_argument("--transcript", default=None)
    ap.add_argument("--content-spec", default=None)
    ap.add_argument("--output", default=None)
    ap.add_argument("--gap-trigger", type=float, default=1.30)
    ap.add_argument("--keep-pause", type=float, default=0.45)
    ap.add_argument("--no-fillers", action="store_true")
    ap.add_argument("--room-tone",type=float,default=ROOMTONE, help="seconds inserted at content joins (0 to 0.5)")
    ap.add_argument("--wav-master",action="store_true",help="retain lossless edit for video mux")
    ap.add_argument("--exact",action="store_true",help="use reviewed timestamps without automatic snapping")
    args = ap.parse_args()
    if not 0 <= args.room_tone <= .5 or args.keep_pause < 0 or args.gap_trigger < 0:
        ap.error("invalid timing")
    if args.output and (os.path.basename(args.output)!=args.output or not args.output.lower().endswith(".mp3")):
        ap.error("--output must be an MP3 basename")
    os.makedirs(args.outdir, exist_ok=True)

    stem = os.path.splitext(os.path.basename(args.audio))[0]
    out_mp3 = os.path.join(args.outdir, args.output or f"{stem}_剪辑成品.mp3")
    tr_path = args.transcript or os.path.join(args.outdir, "transcript.json")
    wav_master = os.path.join(args.outdir, "mix.wav")
    if args.wav_master and os.path.exists(wav_master):
        ap.error("mix.wav already exists")
    if os.path.exists(out_mp3) or any(os.path.exists(os.path.join(args.outdir, n)) for n in ("cuts.json","剪辑报告.md")):
        ap.error("Output exists. Choose a fresh directory or filename.")
    ffmpeg = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"
    lead_pad = round(args.keep_pause * 2 / 3, 2)
    tail_pad = round(args.keep_pause / 3, 2)
    big_lead, big_tail = lead_pad + 0.10, tail_pad + 0.15

    t0 = time.time()
    with open(tr_path) as f:
        tr = json.load(f)

    words = []
    for s in tr["segments"]:
        nsp, lp = s.get("no_speech_prob") or 0, s.get("avg_logprob") or 0
        if nsp > HALLUC_NSP and lp < HALLUC_LP:
            continue  # hallucinated segment inside silence/music
        for w in s["words"]:
            ws, we = float(w["start"]), float(w["end"])
            words.append({"t": w["word"].strip(), "s": ws, "e": max(we, ws + 0.02),
                          "p": w.get("p") or 1.0})
    if not words:
        ap.error("No timed words in transcript")
    words.sort(key=lambda w: w["s"])

    def norm(s):
        return "".join(c.lower() for c in s if "一" <= c <= "鿿" or c.isalnum())

    tok_word = []
    tn = []
    for wi, w in enumerate(words):
        for c in norm(w["t"]):
            tn.append(c)
            tok_word.append(wi)
    Tn = "".join(tn)

    def phrase_time(phrase, hint):
        p = norm(phrase)
        hits, start = [], 0
        while True:
            i = Tn.find(p, start)
            if i < 0:
                break
            hits.append(i)
            start = i + 1
        if not hits and len(p) > 8:
            return phrase_time(p[:8], hint)
        assert hits, f"phrase not found in transcript: {phrase}"
        best = min(hits, key=lambda i: abs(words[tok_word[i]]["s"] - hint))
        t = words[tok_word[best]]["s"]
        assert abs(t - hint) < 90, f"match too far from hint ({t:.0f}s): {phrase}"
        return t

    # --- audio + RMS envelope ---------------------------------------------
    audio, sr = sf.read(args.audio, dtype="float32", always_2d=True)
    dur = len(audio) / sr
    if abs(dur-tr["duration_sec"]) > .1 or os.path.realpath(args.audio) != os.path.realpath(tr["source"]):
        ap.error("Transcript and source mismatch. Transcribe this file first.")
    mono = audio.mean(axis=1)
    win = int(ENV_WIN * sr)
    env_len = len(audio) // win
    env = np.sqrt((mono[: env_len * win].reshape(env_len, win) ** 2).mean(axis=1))
    del mono

    mids = [int(((w["s"] + w["e"]) / 2) / ENV_WIN) for w in words]
    speech_ref = float(np.median(env[[m for m in mids if m < env_len]]))
    quiet_thr = QUIET_RATIO * speech_ref
    valley_thr = 0.45 * speech_ref

    def env_at(a_s, b_s):
        i, j = max(0, int(a_s / ENV_WIN)), min(env_len, int(b_s / ENV_WIN) + 1)
        return env[i:j] if j > i else env[i : i + 1]

    def snap(t, lo_off=-0.45, hi_off=0.05):
        if args.exact:
            return t
        i0 = max(0, int((t + lo_off) / ENV_WIN))
        i1 = min(env_len, int((t + hi_off) / ENV_WIN) + 1)
        if i1 <= i0:
            return t
        return (i0 + int(np.argmin(env[i0:i1])) + 0.5) * ENV_WIN

    w2 = int(0.5 / ENV_WIN)
    roll = np.convolve(env, np.ones(w2) / w2, mode="valid")
    roomtone = audio[int(np.argmin(roll)) * win :][: int(args.room_tone * sr)].copy()

    cuts, content_info = [], []

    # --- content cuts ------------------------------------------------------
    if args.content_spec:
        for c in json.load(open(args.content_spec)):
            if "start" in c:  # explicit seconds (text-driven editing on 文字稿)
                a = snap(float(c["start"]))
                b = snap(float(c["end"]), lo_off=-0.50, hi_off=0.02)
            else:  # verbatim phrase pair + rough hint
                a = snap(phrase_time(c["start_phrase"], c["start_hint"]))
                b = snap(phrase_time(c["end_phrase"], c["end_hint"]), lo_off=-0.50, hi_off=0.02)
            if not 0 <= a < b <= dur:
                ap.error("Invalid cut range")
            kind = c.get("type","content")
            if kind not in ("content","pause","filler"):
                ap.error("Invalid edit type")
            cuts.append({"a": a, "b": b, "type": kind, "note": c["label"]})
            content_info.append({"label": c["label"], "type":kind, "a": a, "b": b,
                                 "note": c.get("note", "")})
            print(f"{kind} cut {c['label']}: {a:.3f}-{b:.3f} ({b-a:.3f}s)", flush=True)

    # --- fillers: valley-based (whisper zh word timestamps abut, so
    #     "standalone" must be judged acoustically, not by inter-word gaps) --
    def refine(t):
        i0 = max(0, int((t - 0.10) / ENV_WIN))
        i1 = min(env_len, int((t + 0.10) / ENV_WIN) + 1)
        k = int(np.argmin(env[i0:i1]))
        return (i0 + k + 0.5) * ENV_WIN, float(env[i0 + k])

    eligible = {"um","uh","umm","uhh"} if tr.get("language") == "en" else FILLERS | {"啊"}
    if not args.no_fillers:
        for i, w in enumerate(words):
            txt = w["t"].rstrip("，。！？、,.!? ").lower()
            if txt not in eligible or w["p"] < 0.25 or w["e"] - w["s"] < 0.10:
                continue
            if txt == "啊":
                gap_a = (words[i + 1]["s"] if i + 1 < len(words) else dur) - w["e"]
                if gap_a < A_GAP:
                    continue
            a, ea = refine(w["s"])
            b, eb = refine(w["e"])
            if tr.get("language") == "en" and ((i and w["s"] - words[i-1]["e"] < .06) or (i+1 < len(words) and words[i+1]["s"] - w["e"] < .06)):
                continue
            if 0.08 <= b - a <= 1.2 and ea < valley_thr and eb < valley_thr:
                cuts.append({"a": a, "b": b, "type": "filler", "note": txt})

    # --- pauses (energy-checked so music/laughter survive) ------------------
    anchors = [{"e": 0.0}] + words + [{"s": dur}]
    for k in range(len(anchors) - 1):
        ge, gs = anchors[k].get("e", 0.0), anchors[k + 1].get("s", dur)
        gap = gs - ge
        if gap <= args.gap_trigger:
            continue
        lead, tail = (big_lead, big_tail) if gap >= BIG_GAP else (lead_pad, tail_pad)
        a, b = ge + lead, gs - tail
        if b - a < MIN_CUT:
            continue
        region = env_at(a, b)
        if np.percentile(region, 90) < quiet_thr:
            cuts.append({"a": a, "b": b, "type": "pause", "note": f"{gap:.1f}s"})
            continue
        quiet = region < quiet_thr
        best_len = best_start = cur = 0
        for idx, q in enumerate(quiet):
            cur = cur + 1 if q else 0
            if cur > best_len:
                best_len, best_start = cur, idx - cur + 1
        if best_len * ENV_WIN >= SHRUNK_MIN + 0.2:
            sa = a + best_start * ENV_WIN + 0.10
            sb = sa + best_len * ENV_WIN - 0.20
            if sb - sa >= SHRUNK_MIN:
                cuts.append({"a": sa, "b": sb, "type": "pause", "note": f"{gap:.1f}s partial"})

    # --- merge, keep list ---------------------------------------------------
    cuts.sort(key=lambda c: c["a"])
    merged = []
    for c in cuts:
        c["a"], c["b"] = max(0.0, c["a"]), min(dur, c["b"])
        if c["b"] <= c["a"]:
            continue
        if merged and c["a"] - merged[-1]["b"] < MIN_KEEP:
            merged[-1]["b"] = max(merged[-1]["b"], c["b"])
            if "content" in (c["type"], merged[-1]["type"]):
                merged[-1]["type"] = "content"
        else:
            merged.append(dict(c))

    keeps, joint_tone, pos = [], [], 0.0
    for c in merged:
        if c["a"] - pos >= MIN_KEEP:
            keeps.append((pos, c["a"]))
            joint_tone.append(c["type"] == "content")
        elif keeps:
            joint_tone[-1] = joint_tone[-1] or c["type"] == "content"
        pos = c["b"]
    if dur - pos >= MIN_KEEP:
        keeps.append((pos, dur))
        joint_tone.append(False)

    if not keeps:
        ap.error("Nothing to render")
    by_type = {}
    for c in merged:
        by_type.setdefault(c["type"], [0, 0.0])
        by_type[c["type"]][0] += 1
        by_type[c["type"]][1] += c["b"] - c["a"]
    removed = sum(v[1] for v in by_type.values())

    # --- assemble with equal-power crossfades -------------------------------
    xf = int(XF * sr)
    fo = np.cos(np.linspace(0, np.pi / 2, xf, dtype=np.float32))[:, None]
    fi = np.sin(np.linspace(0, np.pi / 2, xf, dtype=np.float32))[:, None]
    pieces, piece_orig = [], []
    for i, (a, b) in enumerate(keeps):
        pieces.append(audio[int(a * sr) : int(b * sr)])
        piece_orig.append(a)
        if i < len(keeps) - 1 and joint_tone[i] and len(roomtone):
            pieces.append(roomtone)
            piece_orig.append(None)

    out = np.zeros((sum(len(p) for p in pieces), audio.shape[1]), dtype=np.float32)
    wpos, new_times = 0, []
    for p, oa in zip(pieces, piece_orig):
        if wpos == 0:
            out[: len(p)] = p
            wpos, na = len(p), 0.0
        else:
            k = min(xf, len(p), wpos)
            out[wpos - k : wpos] = out[wpos - k : wpos] * fo[-k:] + p[:k] * fi[-k:]
            rest = p[k:]
            out[wpos : wpos + len(rest)] = rest
            na = (wpos - k) / sr
            wpos += len(rest)
        if oa is not None:
            new_times.append((oa, na))
    out = out[:wpos]
    new_dur = wpos / sr
    print(f"rendered {new_dur/60:.1f}min (was {dur/60:.1f}min), "
          f"cuts={len(merged)} removed={removed/60:.1f}min", flush=True)

    def orig_to_new(t):
        # keeps and new_times are 1:1 (roomtone pieces carry piece_orig=None).
        # t often lands *inside* a removed region — a content cut's end shifts
        # later whenever an adjacent filler/pause cut merged into it — and such
        # a t maps to the start of the next kept piece, not to a linear
        # extrapolation from the piece before it (which would add the whole cut
        # back and put the seam preview minutes away from the actual seam).
        for (a, b), (oa, na) in zip(keeps, new_times):
            if t < a:
                return na
            if t <= b:
                return na + (t - a)
        return new_dur

    # --- encode -------------------------------------------------------------
    with tempfile.NamedTemporaryFile(suffix=".wav",dir=args.outdir,delete=False) as f:
        wav_tmp = f.name
    peak = float(np.max(np.abs(out)))
    if peak > .99:
        out *= .99 / peak
    if args.wav_master:
        sf.write(wav_master, out, sr, subtype="PCM_24")
    sf.write(wav_tmp, out, sr, subtype="PCM_16")
    subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", wav_tmp,
                    "-codec:a", "libmp3lame", "-b:a", "320k", out_mp3], check=True)

    # seam previews: every content joint; else 3 densest-pause minutes
    previews = []
    if content_info:
        targets = [(f"接缝试听_{c['label'].split(' ')[0]}", orig_to_new(c["b"]))
                   for c in content_info]
    else:
        per_min = {}
        for c in merged:
            per_min.setdefault(int(c["a"] // 60), []).append(c)
        targets = [(f"试听_原第{m}分钟", orig_to_new(m * 60) + 12)
                   for m in sorted(per_min, key=lambda m: -len(per_min[m]))[:3]]
    for name, tj in targets:
        clip = out[max(0, int((tj - 12) * sr)) : int((tj + 12) * sr)]
        name = re.sub(r"[^\w.-]", "_", name)[:60]
        path = os.path.join(args.outdir, f"{len(previews)+1:02d}_{name}.mp3")
        if os.path.exists(path):
            ap.error("Preview already exists, choose a fresh directory")
        sf.write(wav_tmp, clip, sr, subtype="PCM_16")
        subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", wav_tmp,
                        "-codec:a", "libmp3lame", "-b:a", "192k", path], check=True)
        previews.append(os.path.basename(path))
    os.remove(wav_tmp)

    with open(os.path.join(args.outdir, "cuts.json"), "w") as f:
        for cut in merged:
            cut["join_sec"] = round(orig_to_new(cut["b"]), 4)
        json.dump({"duration_sec":new_dur,"source_sec":dur,"cuts": merged, "content": content_info,
                   "params": vars(args)}, f, ensure_ascii=False, indent=1)

    cn, cs = by_type.get("content", [0, 0])
    pn, ps = by_type.get("pause", [0, 0])
    fn, fs = by_type.get("filler", [0, 0])
    rows = "\n".join(
        f"| {c['label']} | {hms(c['a'])}–{hms(c['b'])} | {c['b']-c['a']:.3f} 秒 | "
        f"{hms(orig_to_new(c['b']))} | {c['note'] or '—'} |"
        for c in content_info
    )
    report = f"""# {stem} 剪辑报告

| 项目 | 数值 |
|---|---|
| 原始时长 | {hms(dur)} |
| 成品时长 | {hms(new_dur)}（净缩短 {dur-new_dur:.3f} 秒） |
| 内容剪切 | {cn} 处，共 {cs:.3f} 秒 |
| 长停顿/气口 | {pn} 处，共 {ps:.3f} 秒 |
| 语气词 | {fn} 处，共 {fs:.3f} 秒 |

{f"停顿检测阈值 {args.gap_trigger}s，目标保留约 {args.keep_pause}s。" if args.gap_trigger < dur else "仅按指定区间压缩停顿。"}自动删语气词{"已关闭" if args.no_fillers else "已启用"}。
所有剪点 12ms 等功率交叉淡化{f"，内容接缝插 {args.room_tone}s 本录音房间底噪" if cn else ""}。原始文件未改动。
""" + (f"""
## 指定剪点明细（原时间轴 → 成品接缝位置）
| 段落 | 原时间 | 剪掉 | 成品接缝 | 备注 |
|---|---|---|---|---|
{rows}
""" if content_info else "") + f"""
## 文件
- 成品：`{os.path.basename(out_mp3)}`（320kbps）
- 试听：{"、".join(previews)}
- 全部剪点：`cuts.json`
"""
    with open(os.path.join(args.outdir, "剪辑报告.md"), "w") as f:
        f.write(report)
    print(f"DONE in {time.time()-t0:.0f}s -> {out_mp3}", flush=True)


if __name__ == "__main__":
    main()
