"""Composite the V3 interface on the same retimed frames used by the source soundtrack."""

from pathlib import Path
import subprocess
import tempfile
from fractions import Fraction

from PIL import Image, ImageDraw, ImageOps

from game_view import GameView, text, place, HEAD, WHITE, INK, GOLD
from game_audio import soundtrack
from minimap import map_source_frame


def pipe_video(command, frames):
    with subprocess.Popen(command, stdin=subprocess.PIPE) as proc:
        try:
            for frame in frames:
                proc.stdin.write(frame.tobytes())
        finally:
            proc.stdin.close()
        if proc.wait():
            raise subprocess.CalledProcessError(proc.returncode, command)


def render_game(source, output, config, root, plan, size, rate):
    from render_hud import base_filters, compact_filters, has_source_audio, AUDIO_ENCODE, VIDEO_ENCODE

    events, holds, uncut, kept, duration, _ = plan
    fps = float(Fraction(rate))
    speed = config.get("speed", 1.1)
    view = GameView(config, root, events, *size)
    audio = has_source_audio(source)
    filters = base_filters(speed, rate, holds, duration=uncut, has_audio=audio)
    compact_filters(filters, kept, rate, uncut, audio)
    w, h = size

    def layers():
        clock = 0
        for start, end in kept:
            for index in range(start, end):
                src_time = map_source_frame(index, holds) * speed / fps
                yield view.frame(clock / fps, src_time)
                clock += 1

    with tempfile.TemporaryDirectory(prefix="neon-game-") as temp:
        command = [
            "ffmpeg",
            "-loglevel",
            "error",
            "-n",
            "-filter_complex_threads",
            "3",
            "-threads",
            "5",
            "-i",
            str(source),
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgba",
            "-s",
            f"{w}x{h}",
            "-r",
            rate,
            "-i",
            "pipe:0",
        ]
        filters.extend(
            [
                "[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p10le[hud]",
                "[cut0][hud]overlay=shortest=1:format=yuv420p10[game]",
            ]
        )
        fx = config.get("sound", {}).get("gain", 0.55) > 0
        if fx:
            path = Path(temp) / "cues.wav"
            soundtrack(path, events, duration, config)
            command.extend(["-i", str(path)])
            filters.append("[2:a]pan=stereo|c0=c0|c1=c0[ui]")
            if audio:
                filters.append(
                    "[cut_audio][ui]amix=inputs=2:duration=first:normalize=0,"
                    "alimiter=limit=.96:level=false:latency=1[mix]"
                )
        command.extend(["-filter_complex", ";".join(filters), "-map", "[game]"])
        if audio or fx:
            audio_stream = "[mix]" if audio and fx else "[ui]" if fx else "[cut_audio]"
            command.extend(["-map", audio_stream, *AUDIO_ENCODE])
        command.extend(
            [*VIDEO_ENCODE, "-r", rate, "-fps_mode", "cfr", "-movflags", "+faststart", str(output)]
        )
        pipe_video(command, layers())


def cover_image(config, opening, root, stills, size):
    view = GameView(config, root, [], *size)
    w, h = view.w, view.h
    cover = Image.new("RGBA", (w, h), INK)
    panels = [(0, 0, w, h)]
    if len(stills) == 3:
        split = round(w * 0.58) if w > h else round(w * 0.5)
        mid = round(h * 0.5)
        panels = [
            (0, 0, split - 5, h),
            (split + 5, 0, w - split - 5, mid - 5),
            (split + 5, mid + 5, w - split - 5, h - mid - 5),
        ]
        if h > w:
            panels = [
                (0, 0, w, mid - 5),
                (0, mid + 5, split - 5, h - mid - 5),
                (split + 5, mid + 5, w - split - 5, h - mid - 5),
            ]
    for i, (x, y, pw, ph) in enumerate(panels):
        with Image.open(stills[i]) as still:
            focus = opening.get("hero_focus", 0.5) if i == 0 else 0.5
            cover.paste(
                ImageOps.fit(
                    still.convert("RGB"), (pw, ph), Image.Resampling.LANCZOS, centering=(focus, 0.5)
                ),
                (x, y),
            )
    cover = Image.alpha_composite(cover, Image.new("RGBA", (w, h), (26, 13, 38, 48)))
    lines = opening["title"]
    if isinstance(lines, str):
        lines = [lines]
    title = Image.new("RGBA", (1260, 540))
    d = ImageDraw.Draw(title)
    for i, line in enumerate(lines):
        top = 93 + 170 * i if len(lines) == 2 else 184
        for dx, dy, fill, edge in [(6, 15, "#fc637d", 12), (0, 0, WHITE if i == 0 else GOLD, 10)]:
            text(d, (630 + dx, top + dy), line.upper(), 209, fill, HEAD, "mt", 1125, edge)
    title = title.rotate(4, Image.Resampling.BICUBIC, expand=True)
    if title.width > w * 0.93:
        title = title.resize(
            (round(w * 0.93), round(title.height * w * 0.93 / title.width)), Image.Resampling.LANCZOS
        )
    place(cover, title, (w - title.width) / 2, (h - title.height) / 2)
    if landmark := opening.get("landmark"):
        d = ImageDraw.Draw(cover)
        d.polygon([(55, 58), (365, 58), (353, 103), (43, 103)], fill=GOLD)
        text(d, (204, 80), landmark["title"].upper(), 31, INK, HEAD, "mm", 280)
        text(d, (53, 119), landmark.get("detail", ""), 47, WHITE, HEAD, "lt", 490, 3)
    if cover.size != size:
        cover = cover.resize(size, Image.Resampling.LANCZOS)
    hud = view.frame(0, opening.get("minimap_time", opening["frames"][0]), opening=True)
    cover.alpha_composite(hud)
    return cover.convert("RGB")


def opening_filter(frames, rate, size):
    w, h = size
    # Push gently into the title while leaving room for both HUD corners.
    return (
        f"scale={w * 2}:{h * 2},zoompan=z='1+0.022*on/{frames}':x='iw/2-iw/zoom/2':"
        f"y='ih/2-ih/zoom/2':d=1:s={w}x{h}:fps={rate},"
        f"scale=out_color_matrix=bt709:out_range=tv,format=yuv420p10le"
    )
