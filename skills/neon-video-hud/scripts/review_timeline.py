"""Build a self-contained source-frame timeline for shot and title review."""
import argparse
import base64
from io import BytesIO
from PIL import Image
from html import escape
import json
import math
from pathlib import Path
import subprocess

from render_hud import inspect_source


def timecode(seconds):
    centiseconds = round(seconds * 100)
    minutes, remainder = divmod(centiseconds, 6000)
    second, fraction = divmod(remainder, 100)
    return f"{minutes:02d}:{second:02d}.{fraction:02d}"


def thumbnail(source, seconds):
    data = subprocess.check_output([
        "ffmpeg", "-hide_banner", "-v", "error", "-ss", f"{seconds:.6f}", "-i", str(source),
        "-map", "0:V:0", "-frames:v", "1", "-vf", "scale=480:-2", "-threads", "1",
        "-f", "image2pipe", "-vcodec", "mjpeg", "-q:v", "3", "-",
    ])
    if not data:
        raise ValueError(f"No frame at {seconds:.3f}s in {source.name}")
    return base64.b64encode(data).decode("ascii")


def review_rows(manifest, clips, samples):
    supplied = manifest.get("timeline")
    if supplied:
        return supplied
    return [
        {"clip": identifier, "source_time": duration * (i + .5) / samples,
         "title": clip.get("label", source.stem),
         "picture": "原片抽帧", "screen_copy": []}
        for identifier, (clip, source, duration) in clips.items()
        for i in range(samples)
    ]


CSS = """
*{box-sizing:border-box}body{margin:0;background:#10121a;color:#edf2fa;font:16px system-ui,sans-serif}
main{max-width:1240px;margin:auto;padding:36px 24px}h1{font-size:32px;margin:0 0 16px}
h2{margin:28px 0 12px;font-size:20px}.meta{display:flex;gap:12px;flex-wrap:wrap}
.chip{background:#182530;border:1px solid #32505b;border-radius:9px;padding:9px 12px;color:#c2ece6}
ul{margin:8px 0;padding-left:24px;line-height:1.75}.note{color:#aab9cc}
table{width:100%;border-collapse:collapse;margin-top:22px;background:#171d28;border:1px solid #334052}
th,td{text-align:left;padding:12px;vertical-align:top;border-bottom:1px solid #334052}
th{color:#b3eade;white-space:nowrap}td.time{font-variant-numeric:tabular-nums;white-space:nowrap}
td.frame{width:42%}img{width:100%;max-width:480px;height:auto;border-radius:7px}
p.caption{margin:7px 0 0;color:#b7c6d9}.copy{white-space:pre-line;line-height:1.45}
@media(max-width:730px){main{padding:22px 10px}th,td{padding:7px;font-size:13px}h1{font-size:23px}}
"""


def build_board(manifest, root, samples):
    clips = {}
    for clip in manifest["clips"]:
        identifier = clip["id"]
        if identifier in clips:
            raise ValueError(f"Duplicate clip ID: {identifier}")
        source = root / clip["source"]
        _, _, _, duration = inspect_source(source)
        offset = clip.get("offset_seconds", 0)
        length = clip.get("duration_seconds", duration - offset)
        if not (0 <= offset < duration and 0 < length <= duration - offset + .001):
            raise ValueError(f"Invalid source bounds for {identifier}")
        clips[identifier] = clip, source, length
    if not clips:
        raise ValueError("Provide at least one source clip.")

    assembly = manifest.get("assembly", {})
    order = assembly.get("order", list(clips))
    if len(order) != len(clips) or set(order) != set(clips):
        raise ValueError("assembly.order must include each clip ID once.")
    options = manifest.get("title_options", [])
    if options and (len(options) != 3 or not all(isinstance(text, str) and text.strip() for text in options)):
        raise ValueError("Supply three nonempty title options when proposing a title.")
    mode = {"combine": "合剪一条", "separate": "分别成片"}.get(assembly.get("mode"), "待确认")
    status = "已确认" if assembly.get("confirmed") else "待确认"
    sequence = " → ".join(order)

    chips = "".join(
        f'<span class="chip" title="{escape(source.name)}">{escape(identifier)} · {escape(clip.get("label", source.name))}'
        f' · {timecode(duration)}</span>'
        for identifier, (clip, source, duration) in clips.items()
    )
    metadata = f'<div class="meta">{chips}</div>'
    if len(clips) > 1:
        metadata += f"<p>素材方案 · {mode} · {escape(sequence)} · {status}</p>"
    if note := assembly.get("note"):
        metadata += f'<p class="note">{escape(note)}</p>'
    if options:
        metadata += "<h2>英文首帧标题</h2><ol>" + "".join(f"<li>{escape(t)}</li>" for t in options) + "</ol>"

    rows = []
    for row in review_rows(manifest, clips, samples):
        clip, source, duration = clips[row["clip"]]
        seconds = row["source_time"]
        if not math.isfinite(seconds) or not 0 <= seconds < duration:
            raise ValueError(f"Invalid timeline timestamp {seconds} for clip {row['clip']}")
        label = escape(row.get("title", ""))
        picture = escape(row.get("picture", ""))
        copy = row.get("screen_copy", [])
        if isinstance(copy, list):
            copy = "\n".join(copy)
        when = f"{escape(row['clip'])} · {timecode(seconds)}"
        if "output_time" in row:
            when += f"<br>成片 · {timecode(row['output_time'])}"
        if row.get("screenshot"):
            jpeg = BytesIO()
            with Image.open(root / row["screenshot"]) as still:
                still.thumbnail((960, 960), Image.Resampling.LANCZOS)
                still.convert("RGB").save(jpeg, format="JPEG", quality=90)
            data = base64.b64encode(jpeg.getvalue()).decode("ascii")
        else:
            data = thumbnail(source, seconds + clip.get("offset_seconds", 0))
        rows.append(f'<tr><td class="time">{when}</td><td>{label}</td>'
                    f'<td class="frame"><img alt="{picture or label}" src="data:image/jpeg;base64,{data}">'
                    f'<p class="caption">{picture}</p></td><td class="copy">{escape(copy)}</td></tr>')

    title = escape(manifest.get("name", "HUD 截图时间轴"))
    return (f'<!doctype html><html lang="zh"><meta charset="utf-8">'
            f'<meta name="viewport" content="width=device-width, initial-scale=1"><title>{title}</title>'
            f'<style>{CSS}</style><main><h1>{title}</h1>{metadata}'
            '<table><thead><tr><th>时间</th><th>标题</th><th>画面</th><th>屏显文案</th>'
            f'</tr></thead><tbody>{"".join(rows)}</tbody></table></main></html>')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--samples", type=int, choices=range(2, 13), default=6)
    args = parser.parse_args()
    if args.output.exists():
        raise FileExistsError(args.output)
    manifest = json.loads(args.manifest.read_text(encoding="utf8"))
    board = build_board(manifest, args.manifest.parent, args.samples)
    with args.output.open("x", encoding="utf8") as output:
        output.write(board)


if __name__ == "__main__":
    main()
