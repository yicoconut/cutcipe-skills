#!/usr/bin/env python
"""Local transcription for podcast editing.

Engines:
    sensevoice (default)  SenseVoiceSmall int8 via sherpa-onnx — Chinese-first,
                          keeps filler words (嗯/呃/啊), char-level timestamps,
                          RTF ~0.04 on CPU (113 min audio ≈ 4-5 min), 228MB
                          local model and tokens required.
    funasr                paraformer-zh — best verbatim quality, but ~1GB model
                          on ModelScope/HF which can download very slowly.
    mlx                   mlx-whisper (Apple Silicon GPU) — fast, but whisper
                          normalizes most fillers away; last resort for zh.

Usage:
    python transcribe.py <audio> --outdir <dir> [--engine sensevoice|funasr|mlx]

Outputs into --outdir:
    transcript.json   segments + word/char-level timestamps (for rough_cut.py)
    文字稿.txt         [hh:mm:ss] per-line transcript — the editing surface:
                      content analysis and user deletions happen on this file
"""
import argparse
import json
import os
import time

import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

SENT_END = set("。！？!?；;")
SV_CACHE = os.environ.get("PODCAST_EDIT_MODEL", os.path.expanduser("~/.cache/podcast-edit/sense-voice-2024-07-17"))
def load_16k(path):
    audio, sr = sf.read(path, dtype="float32", always_2d=True)
    mono = audio.mean(axis=1)
    del audio
    dur = len(mono) / sr
    g = int(np.gcd(sr, 16000))
    return resample_poly(mono, 16000 // g, sr // g).astype(np.float32), dur


def is_cjk(c):
    return "一" <= c <= "鿿"


# ---------------------------------------------------------------- sensevoice
def ensure_sensevoice():
    model = os.path.join(SV_CACHE, "model.int8.onnx")
    tokens = os.path.join(SV_CACHE, "tokens.txt")
    if os.path.exists(model) and os.path.exists(tokens):
        return model, tokens
    raise FileNotFoundError(f"Missing SenseVoice model.int8.onnx or tokens.txt at {SV_CACHE}")


def english_segments(result, offset, stop, segments):
    """Keep English word boundaries, contractions and natural sentence breaks."""
    line = []
    def flush():
        if not line:
            return
        segments.append(dict(id=len(segments), start=line[0]["start"], end=line[-1]["end"],
                             text=" ".join(w["word"] for w in line), words=line.copy()))
        line.clear()

    tokens = list(zip(result.tokens, result.timestamps))
    pending_space = False
    for i, (tok, sec) in enumerate(tokens):
        if tok.startswith("<") and tok.endswith(">"):
            continue
        word = tok.replace("▁", " ").strip()
        if not word:
            pending_space = True
            continue
        ts = offset + sec
        end = min(stop, offset + tokens[i+1][1] if i+1 < len(tokens) else ts + .30, ts + .45)
        if ts >= stop:
            continue
        end = round(min(stop,max(ts+.02,end)),3)
        punct = word[0] in ".,?!:;’'"
        if line and not punct and (pending_space or tok.startswith(("▁", " ")) or ts-line[-1]["end"] > .45):
            if ts-line[-1]["end"] > .45 or len(line) >= 16:
                flush()
        elif line:
            line[-1]["word"] += word
            if not punct:
                line[-1]["end"] = end
            if word.endswith((".", "!", "?")):
                flush()
            continue
        pending_space = False
        if not punct:
            line.append(dict(word=word,start=round(ts,3),end=end,p=1.0))
    flush()


def chunk_points(mono16, target=30.0, radius=3.0):
    """Split long audio at energy valleys near every ~target seconds so no
    chunk boundary lands mid-word."""
    sr = 16000
    win = int(0.02 * sr)
    n = len(mono16) // win
    env = np.sqrt((mono16[: n * win].reshape(n, win) ** 2).mean(axis=1))
    k = int(0.1 / 0.02)
    env = np.convolve(env, np.ones(k) / k, mode="same")
    points, t = [0.0], target
    dur = len(mono16) / sr
    while t < dur - 5:
        i0, i1 = int((t - radius) / 0.02), min(n, int((t + radius) / 0.02))
        j = i0 + int(np.argmin(env[i0:i1]))
        points.append(j * 0.02)
        t = points[-1] + target
    points.append(dur)
    return [(points[i], points[i + 1]) for i in range(len(points) - 1)]


def run_sensevoice(mono16, args):
    import sherpa_onnx

    model, tokens_f = ensure_sensevoice()
    rec = sherpa_onnx.OfflineRecognizer.from_sense_voice(
        model=model, tokens=tokens_f, use_itn=True, language=args.language,
        num_threads=max(2, (os.cpu_count() or 4) - 2),
    )
    en = []
    toks = []   # (token_text, global_start)
    texts = []  # per-chunk text (with punctuation)
    for a, b in chunk_points(mono16):
        st = rec.create_stream()
        st.accept_waveform(16000, mono16[int(a * 16000): int(b * 16000)])
        rec.decode_stream(st)
        r = st.result
        if args.language == "en":
            english_segments(r, a, b, en)
            continue
        texts.append(r.text)
        for tok, ts in zip(r.tokens, r.timestamps):
            t = tok.lstrip("▁").strip()
            # drop pure punctuation tokens: punctuation is re-inserted once
            # from the chunk text during line building
            if t and any(is_cjk(c) or c.isalnum() for c in t):
                toks.append((t, a + ts))

    if args.language == "en":
        return en

    # words with end times
    words = []
    for i, (tok, ts) in enumerate(toks):
        if not tok.strip():
            continue
        end = toks[i + 1][1] if i + 1 < len(toks) else ts + 0.4
        words.append({"word": tok, "start": round(ts, 3),
                      "end": round(min(max(end, ts + 0.02), ts + 0.60), 3), "p": 1.0})

    # align chunk texts (which carry punctuation) with the token stream to
    # build punctuated, timestamped lines; fall back to token-only on drift
    full_text = "".join(texts)
    segments, line_words, line_text, misses, wi = [], [], "", 0, 0

    def close_line():
        nonlocal line_words, line_text
        if line_words:
            segments.append({"id": len(segments), "start": line_words[0]["start"],
                             "end": line_words[-1]["end"], "text": line_text,
                             "no_speech_prob": None, "avg_logprob": None,
                             "words": line_words})
        line_words, line_text = [], ""

    def add_punct(ch):
        nonlocal line_text
        if not line_text:
            return  # no leading punctuation on a fresh line
        if line_text[-1] == ch or (line_text[-1] in SENT_END and ch in "，,、"):
            return  # collapse duplicates like 。。 or 。，
        if line_text[-1] in "，,、" and ch in SENT_END:
            line_text = line_text[:-1]  # upgrade trailing comma to sentence end
        line_text += ch
        if ch in SENT_END:
            close_line()

    pos = 0
    for w in words:
        while pos < len(full_text) and not (is_cjk(full_text[pos]) or full_text[pos].isalnum()):
            ch = full_text[pos]
            pos += 1
            if ch.strip():
                add_punct(ch)
        expect = w["word"]
        window = full_text[pos: pos + 8].lower()
        k = window.find(expect.lower())
        if k >= 0:
            for ch in full_text[pos: pos + k]:
                if ch.strip() and not (is_cjk(ch) or ch.isalnum()):
                    add_punct(ch)
            pos += k + len(expect)
        else:
            misses += 1  # keep pos; realignment happens on a later token
        gap_break = line_words and w["start"] - line_words[-1]["end"] > 1.2
        long_break = len(line_text) >= 50 and line_text and line_text[-1] in "，,、"
        hard_break = len(line_text) >= 90  # sparse punctuation in long monologues
        if gap_break or long_break or hard_break:
            close_line()
        line_words.append(w)
        line_text += expect
    for ch in full_text[pos:]:
        if ch.strip() and not (is_cjk(ch) or ch.isalnum()):
            add_punct(ch)
    close_line()
    if misses > len(words) * 0.02:
        print(f"WARN text/token alignment drift: {misses}/{len(words)}")
    return segments


# ------------------------------------------------------------------- funasr
def run_funasr(mono16, args, outdir):
    from funasr import AutoModel

    wav_tmp = os.path.join(outdir, "_asr_tmp.wav")
    sf.write(wav_tmp, mono16, 16000, subtype="PCM_16")
    model = AutoModel(model="paraformer-zh", vad_model="fsmn-vad", punc_model="ct-punc",
                      vad_kwargs={"max_single_segment_time": 30000}, disable_update=True,
                      hub=args.hub)
    res = model.generate(input=wav_tmp, batch_size_s=300)
    os.remove(wav_tmp)
    r = res[0]
    text, ts = r["text"], r.get("timestamp", [])
    tokens, i = [], 0
    while i < len(text):
        c = text[i]
        if is_cjk(c):
            tokens.append(("tok", c))
            i += 1
        elif c.isalnum():
            j = i
            while j < len(text) and text[j].isalnum():
                j += 1
            tokens.append(("tok", text[i:j]))
            i = j
        elif c.strip():
            tokens.append(("punc", c))
            i += 1
        else:
            i += 1
    segments, words, seg_text, seg_start, ti, sid = [], [], "", None, 0, 0
    for kind, t in tokens:
        if kind == "tok":
            if ti >= len(ts):
                break
            a, b = ts[ti][0] / 1000.0, ts[ti][1] / 1000.0
            ti += 1
            words.append({"word": t, "start": a, "end": max(b, a + 0.02), "p": 1.0})
            seg_text += t
            seg_start = a if seg_start is None else seg_start
        else:
            seg_text += t
            if t in SENT_END and words:
                segments.append({"id": sid, "start": seg_start, "end": words[-1]["end"],
                                 "text": seg_text, "no_speech_prob": None,
                                 "avg_logprob": None, "words": words})
                sid += 1
                words, seg_text, seg_start = [], "", None
    if words:
        segments.append({"id": sid, "start": seg_start, "end": words[-1]["end"],
                         "text": seg_text, "no_speech_prob": None,
                         "avg_logprob": None, "words": words})
    return segments


# ---------------------------------------------------------------------- mlx
def run_mlx(mono16, args):
    import mlx_whisper

    result = mlx_whisper.transcribe(
        mono16,
        path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
        language=args.language,
        word_timestamps=True,
        condition_on_previous_text=False,
        initial_prompt="嗯，啊，呃，就是说，然后呢，其实吧，对对对，这个那个。",
        verbose=False,
    )
    return [
        {"id": s["id"], "start": s["start"], "end": s["end"], "text": s["text"],
         "no_speech_prob": s.get("no_speech_prob"), "avg_logprob": s.get("avg_logprob"),
         "words": [{"word": w["word"], "start": w["start"], "end": w["end"],
                    "p": w.get("probability")} for w in s.get("words", [])]}
        for s in result["segments"]
    ]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("--outdir", required=True)
    ap.add_argument("--engine", choices=["sensevoice", "funasr", "mlx"], default="sensevoice")
    ap.add_argument("--hub", choices=["ms", "hf"], default="ms",
                    help="funasr model source (ms=ModelScope, hf=HuggingFace)")
    ap.add_argument("--language", default="zh")
    args = ap.parse_args()
    os.makedirs(args.outdir, exist_ok=True)

    t0 = time.time()
    print("loading audio ...", flush=True)
    mono16, dur = load_16k(args.audio)
    print(f"loaded {dur:.1f}s in {time.time()-t0:.0f}s, engine={args.engine}", flush=True)

    if args.engine == "sensevoice":
        segments = run_sensevoice(mono16, args)
    elif args.engine == "funasr":
        segments = run_funasr(mono16, args, args.outdir)
    else:
        segments = run_mlx(mono16, args)
    print(f"transcribed in {time.time()-t0:.0f}s, segments={len(segments)}", flush=True)

    if not any(s["words"] for s in segments):
        raise ValueError("No timed speech detected")
    payload = {"source": os.path.abspath(args.audio), "duration_sec": dur,
               "engine": args.engine, "language": args.language, "segments": segments}
    with open(os.path.join(args.outdir, "transcript.json"), "w") as f:
        json.dump(payload, f, ensure_ascii=False)

    with open(os.path.join(args.outdir, "文字稿.txt"), "w") as f:
        for s in segments:
            t = int(s["start"])
            f.write(f"[{t//3600:02d}:{t%3600//60:02d}:{t%60:02d}] {s['text'].strip()}\n")
    print("DONE", flush=True)


if __name__ == "__main__":
    main()
