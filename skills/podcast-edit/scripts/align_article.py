#!/usr/bin/env python
"""Locate a markdown article's struck-through (~~deleted~~) passages in the
audio transcript. Produces CANDIDATE regions for review — never cut from this
output directly: the article is condensed/reworded and may be reordered, so a
human/model must verify every boundary against 文字稿.txt before building the
content_spec.json that rough_cut.py consumes (see SKILL.md step 3).

Usage:
    python align_article.py <article.md> <transcript.json> --outdir <dir>
"""
import argparse
import json
import re
from collections import defaultdict

K = 5
CLUSTER_GAP = 400


def norm_chars(s):
    return [c.lower() for c in s if "一" <= c <= "鿿" or c.isalnum()]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("article")
    ap.add_argument("transcript")
    ap.add_argument("--outdir", required=True)
    ap.add_argument("--labels", default="", help="逗号分隔的说话人标签，用于剥离，如 戴浪,Zhibai")
    args = ap.parse_args()

    raw = open(args.article).read()
    idx = raw.find("---")
    body = raw[idx:] if idx >= 0 else raw
    runs = []
    for line in body.splitlines():
        ls = line.strip()
        if not ls or ls.startswith("#") or set(ls) <= {"-", "—"}:
            continue
        if ls.count("~~") % 2:
            print(f"WARN unbalanced ~~ in: {ls[:60]}")
        struck, buf, i = False, "", 0
        while i < len(ls):
            if ls.startswith("~~", i):
                if buf:
                    runs.append((buf, struck))
                buf, struck, i = "", not struck, i + 2
            elif ls[i] in "*\\":
                i += 1
            else:
                buf += ls[i]
                i += 1
        if buf:
            runs.append((buf, struck))
        runs.append((" ¶ ", False))

    if args.labels:
        pat = re.compile("(" + "|".join(re.escape(x) for x in args.labels.split(",")) + r")\s*[：:]")
        runs = [(pat.sub("", t), s) for t, s in runs]

    blocks, kept_acc, cur = [], "", None
    for t, s in runs:
        if s:
            if cur is None:
                cur = {"text": "", "prev_kept": kept_acc[-80:]}
                kept_acc = ""
            cur["text"] += t
        else:
            if t.strip(" ¶") == "" and cur is not None:
                continue
            if cur is not None:
                cur["next_kept"] = t[:80]
                blocks.append(cur)
                cur = None
            kept_acc += t
    if cur is not None:
        cur["next_kept"] = ""
        blocks.append(cur)
    blocks = [b for b in blocks if len(norm_chars(b["text"])) >= 8]
    print(f"struck blocks: {len(blocks)}")

    tr = json.load(open(args.transcript))
    words = []
    for s in tr["segments"]:
        for w in s["words"]:
            a, b = float(w["start"]), float(w["end"])
            words.append((w["word"], a, max(b, a + 0.02)))
    words.sort(key=lambda x: x[1])
    tokens = []
    for wi, (txt, _, _) in enumerate(words):
        for c in norm_chars(txt):
            tokens.append((c, wi))
    Tn = "".join(c for c, _ in tokens)
    tok_ts = [(words[wi][1], words[wi][2]) for _, wi in tokens]
    dur = tr.get("duration_sec", tok_ts[-1][1] if tok_ts else 0)

    T_index = defaultdict(list)
    for i in range(len(Tn) - K + 1):
        T_index[Tn[i : i + K]].append(i)

    def find_span(s_norm, lo=0, hi=None):
        hi = hi if hi is not None else len(Tn)
        sgrams = {s_norm[i : i + K] for i in range(len(s_norm) - K + 1)}
        if not sgrams:
            return None
        hits = sorted(p for g in sgrams for p in T_index[g] if lo <= p < hi)
        if not hits:
            return None
        clusters, cur = [], [hits[0]]
        for p in hits[1:]:
            if p - cur[-1] > CLUSTER_GAP:
                clusters.append(cur)
                cur = [p]
            else:
                cur.append(p)
        clusters.append(cur)
        best = max(clusters, key=len)
        W = 3 * len(s_norm) + 100
        bi, best_win = 0, (0, len(best) - 1)
        for j in range(len(best)):
            while best[j] - best[bi] > W:
                bi += 1
            if j - bi > best_win[1] - best_win[0]:
                best_win = (bi, j)
        lo_i, hi_i = best_win
        while lo_i > 0 and best[lo_i] - best[lo_i - 1] <= 250:
            lo_i -= 1
        while hi_i < len(best) - 1 and best[hi_i + 1] - best[hi_i] <= 250:
            hi_i += 1
        a, b = best[lo_i], best[hi_i] + K
        grams_in = {Tn[p : p + K] for p in best[lo_i : hi_i + 1]}
        return {"a": a, "b": b, "cov": len(grams_in & sgrams) / len(sgrams),
                "nhits": hi_i - lo_i + 1}

    def hms(t):
        t = int(t)
        return f"{t//3600:02d}:{t%3600//60:02d}:{t%60:02d}"

    results = []
    for n, blk in enumerate(blocks):
        s_norm = "".join(norm_chars(blk["text"]))
        m = find_span(s_norm)
        entry = {"id": n, "article": blk["text"][:60], "article_tail": blk["text"][-40:],
                 "n_chars": len(s_norm)}
        if m is None:
            entry["status"] = "not_found（可能不在这版音频里——关键词零命中时无需处理）"
            results.append(entry)
            continue
        a, b = m["a"], m["b"]
        nk = "".join(norm_chars(blk["next_kept"]))[:24]
        if len(nk) >= K:
            mm = find_span(nk, max(0, b - 200), min(len(Tn), b + 500))
            if mm and mm["cov"] >= 0.3 and mm["a"] < b:
                b = mm["a"]
        pk = "".join(norm_chars(blk["prev_kept"]))[-24:]
        if len(pk) >= K:
            mm = find_span(pk, max(0, a - 500), a + 200)
            if mm and mm["cov"] >= 0.3 and mm["b"] > a:
                a = mm["b"]
        if b <= a:
            entry["status"] = "boundary_conflict"
            results.append(entry)
            continue
        entry.update({
            "status": "candidate", "cov": round(m["cov"], 3),
            "a_t": round(tok_ts[a][0], 2), "b_t": round(tok_ts[min(b, len(tok_ts)) - 1][1], 2),
            "expect_dur": round(len(s_norm) / 4.0, 1),
            "audio_head": "".join(t[0] for t in tokens[a : a + 40]),
            "audio_tail": "".join(t[0] for t in tokens[max(a, b - 40) : b]),
            "ctx_before": "".join(t[0] for t in tokens[max(0, a - 24) : a]),
            "ctx_after": "".join(t[0] for t in tokens[b : b + 24]),
        })
        results.append(entry)

    with open(f"{args.outdir}/content_cuts_draft.json", "w") as f:
        json.dump({"blocks": results}, f, ensure_ascii=False, indent=1)

    for r in results:
        print("=" * 78)
        head = f"[{r['id']}] {r['status']}  cov={r.get('cov')}"
        if "a_t" in r:
            head += (f"  {hms(r['a_t'])}-{hms(r['b_t'])}  dur={r['b_t']-r['a_t']:.0f}s"
                     f" (逐字稿约{r['expect_dur']}s,浓缩稿实际常为1-3倍)")
        print(head)
        print(f"  文章: {r['article']}")
        print(f"  文章尾: …{r['article_tail']}")
        if "audio_head" in r:
            print(f"  音频头: {r['audio_head']}")
            print(f"  音频尾: {r['audio_tail']}")
            print(f"  [前文保留?] …{r['ctx_before']}│CUT")
            print(f"  [后文保留?] CUT│{r['ctx_after']}…")


if __name__ == "__main__":
    main()
