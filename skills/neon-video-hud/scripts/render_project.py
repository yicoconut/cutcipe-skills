"""Render an editable neon HUD project with a separately confirmable opening title."""

import argparse
from fractions import Fraction
import hashlib
import json
import math
from pathlib import Path
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageOps

from cash import cash_card
from minimap import Minimap
from render_hud import (
    AUDIO_ENCODE, DEFAULT_SPEED, VIDEO_ENCODE, card, compact_timeline,
    font, has_source_audio, inspect_source, render, timeline,
)

FFMPEG = ["ffmpeg", "-hide_banner", "-loglevel", "error"]
TITLE_FONT = "/System/Library/Fonts/Avenir Next Condensed.ttc"
BODY_SCHEMA = 1


def body_key(config, source, root):
    """The opening and filename can change without invalidating the edited body."""
    data = {key: config.get(key) for key in ("speed", "events", "minimap", "cash")}
    hashes = {}
    artwork = [event["portrait"] for event in config["events"] if event.get("portrait")]
    if config.get("minimap"):
        artwork.append(config["minimap"]["tile"])
    for item in sorted(set(artwork)):
        hashes[item] = hashlib.sha256((root / item).read_bytes()).hexdigest()
    stat = source.stat()
    payload = [BODY_SCHEMA, str(source), stat.st_size, stat.st_mtime_ns, data, hashes]
    return hashlib.sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest()


def file_hash(path):
    with path.open("rb") as data:
        return hashlib.file_digest(data, "sha256").hexdigest()


def receipt(body):
    return body.with_suffix(body.suffix + ".json")


def opening_details(config, source_duration, fps, require_title):
    opening = config.get("opening")
    if opening is None:
        return None, 0
    frames = opening["frames"]
    duration = opening.get("duration", 2.0)
    if len(frames) not in (1, 3) or any(not math.isfinite(t) or not 0 <= t < source_duration for t in frames):
        raise ValueError("opening.frames needs one or three source timestamps.")
    if not math.isfinite(duration) or not .5 <= duration <= 5:
        raise ValueError("opening.duration must be between 0.5 and 5 seconds.")
    for key in ("minimap_time", "audio_source_time"):
        time = opening.get(key, frames[0])
        if not math.isfinite(time) or not 0 <= time < source_duration:
            raise ValueError(f"{key} must occur in the source video.")
    title = opening.get("title")
    if title is None and require_title:
        raise ValueError("Set opening.title to the user's chosen title before rendering the opener.")
    if title is not None:
        lines = [title] if isinstance(title, str) else title
        if not isinstance(lines, list) or not 1 <= len(lines) <= 2 or any(
            not isinstance(line, str) or not line.strip() for line in lines
        ):
            raise ValueError("opening.title must be a nonempty title or one or two title lines.")
    return opening, round(duration * fps)


def grab_frame(source, time, output):
    subprocess.run(FFMPEG + [
        "-n", "-ss", f"{time:.8f}", "-i", str(source), "-map", "0:V:0",
        "-frames:v", "1", "-threads", "1", "-update", "1", str(output),
    ], check=True)


def render_cover(source, config, opening, root, working, output, width, height):
    cover = Image.new("RGBA", (width, height), (18, 19, 28, 255))
    scale = min(width / 1920, height / 1080)
    gutter = max(2, round(10 * scale))
    hero_width, hero_height = round(width * .58), round(height * .56)
    if len(opening["frames"]) == 1:
        panels = [(0, 0, width, height)]
    elif width >= height:
        right = hero_width + gutter
        mid = height // 2
        panels = [(0, 0, hero_width, height), (right, 0, width-right, mid),
                  (right, mid+gutter, width-right, height-mid-gutter)]
    else:
        lower = hero_height + gutter
        mid = width // 2
        panels = [(0, 0, width, hero_height), (0, lower, mid, height-lower),
                  (mid+gutter, lower, width-mid-gutter, height-lower)]

    focus = opening.get("hero_focus", .5)
    if not math.isfinite(focus) or not 0 <= focus <= 1:
        raise ValueError("opening.hero_focus must be in [0, 1].")
    for index, (time, (x, y, w, h)) in enumerate(zip(opening["frames"], panels)):
        frame_path = working / f"cover-frame-{index}.png"
        grab_frame(source, time, frame_path)
        with Image.open(frame_path) as still:
            image = ImageOps.fit(still.convert("RGBA"), (w, h), Image.Resampling.LANCZOS,
                                 centering=(focus if index == 0 else .5, .5))
        cover.alpha_composite(image, (x, y))

    label = opening["title"]
    lines = [label] if isinstance(label, str) else label
    plate_w = round(width * (.56 if width >= height else .82))
    plate_h = round(height * (.30 if len(lines) == 2 else .22))
    x0, y0 = (width - plate_w) // 2, round(height * .49 - plate_h / 2)
    x1, y1 = x0 + plate_w, y0 + plate_h
    draw = ImageDraw.Draw(cover)
    slant = max(1, round(plate_w * .043))
    angle = max(1, round(plate_h * .12))
    draw.polygon([(x0, y0+angle+gutter), (x1-slant, y0+gutter), (x1+slant, y0+angle+gutter),
                  (x1, y1-angle+gutter), (x0+slant, y1+gutter), (x0-slant, y1-angle+gutter)],
                 fill=(136, 102, 232))
    draw.polygon([(x0, y0+angle), (x1-slant, y0), (x1+slant, y0+angle),
                  (x1, y1-angle), (x0+slant, y1), (x0-slant, y1-angle)],
                 fill=(27, 23, 43), outline=(243, 169, 154), width=max(1, round(2 * scale)))
    for index, line in enumerate(lines):
        shade = (255, 247, 231) if index == 0 else (255, 177, 141)
        size = max(8, round(min(132 * scale, plate_h / (2.35 if len(lines) == 2 else 1.75))))
        while size > 8 and draw.textlength(line, font=font(size, TITLE_FONT)) > plate_w * .86:
            size -= 1
        cy = y0 + plate_h * ((.34 if index == 0 else .66) if len(lines) > 1 else .5)
        draw.text((width / 2, cy), line, font=font(size, TITLE_FONT), fill=shade, anchor="mm")

    if landmark := opening.get("landmark"):
        notification = working / "landmark.png"
        card({**landmark, "type": "achievement"}, width, height, notification, root)
        with Image.open(notification) as layer:
            cover.alpha_composite(layer, (round(55*scale), round(44*scale)))
    if map_config := config.get("minimap"):
        hud = Minimap(map_config, root, scale)
        marker_time = opening.get("minimap_time", opening["frames"][0])
        cover.alpha_composite(hud.frame(marker_time), (round(66*scale), height-hud.height-round(61*scale)))
    if cash_config := config.get("cash"):
        cash = cash_card(cash_config, scale)
        cover.alpha_composite(cash, (width-cash.width-round(66*scale), round(61*scale)))
    with output.open("xb") as produced_cover:
        cover.convert("RGB").save(produced_cover, format="PNG")


def join_cover(config, opening, source, cover, body, output, working, rate, opening_frames):
    length = opening_frames / float(Fraction(rate))
    intro = working / "intro.mp4"
    cmd = FFMPEG + ["-n", "-loop", "1", "-framerate", rate, "-i", str(cover)]
    if has_source_audio(source):
        speed = config.get("speed", DEFAULT_SPEED)
        cmd.extend([
            "-ss", str(opening.get("audio_source_time", opening["frames"][0])), "-i", str(source),
            "-map", "0:v:0", "-map", "1:a:0",
            "-af", f"atempo={speed},aresample=48000,aformat=channel_layouts=stereo,"
                   f"afade=t=in:d=0.05,afade=t=out:st={length-.06:.8f}:d=0.06,"
                   f"apad,atrim=duration={length:.8f}",
            *AUDIO_ENCODE,
        ])
    else:
        cmd.extend(["-map", "0:v:0", "-an"])
    subprocess.run(cmd + [
        "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p10le",
        "-frames:v", str(opening_frames), "-t", f"{length:.8f}", *VIDEO_ENCODE,
        "-r", rate, "-fps_mode", "cfr", "-movflags", "+faststart", str(intro),
    ], check=True)
    (working / "body.mp4").symlink_to(body.resolve())
    ready = working / "parts.ffconcat"
    ready.write_text("ffconcat version 1.0\nfile intro.mp4\nfile body.mp4\n", encoding="utf8")
    subprocess.run(FFMPEG + [
        "-n", "-f", "concat", "-safe", "1", "-i", str(ready), "-map", "0:v:0", "-map", "0:a:0?",
        "-c", "copy", "-movflags", "+faststart", str(output),
    ], check=True)


def screenshot_targets(directory, events, opening_time):
    positions = [("opening", opening_time / 2)] if opening_time else []
    positions.extend((event["type"], opening_time+event["start"]+event["duration"]/2) for event in events)
    return [(directory / f"{index:02d}-{name}.png", time)
            for index, (name, time) in enumerate(positions, start=1)]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("events", type=Path)
    parser.add_argument("--source", type=Path)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--cover", type=Path)
    parser.add_argument("--screenshots", type=Path)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--plan", action="store_true")
    mode.add_argument("--body-only", action="store_true")
    mode.add_argument("--cover-only", action="store_true")
    mode.add_argument("--reuse-body", type=Path)
    args = parser.parse_args()
    event_path = args.events.resolve()
    root = event_path.parent
    config = json.loads(event_path.read_text(encoding="utf8"))
    source = (args.source or root / config["source"]).resolve()
    output = args.output or root / ("body.mp4" if args.body_only else config.get("output", "hud.mp4"))
    cover = args.cover or output.with_name(f"{output.stem}.opening.png")
    width, height, rate, source_duration = inspect_source(source)
    fps = float(Fraction(rate))
    opening, frames = opening_details(config, source_duration, fps, not args.body_only and not args.plan)
    opening_time = frames / fps
    events, _, uncut_duration = timeline(config, source_duration, fps)
    kept, duration, longest = compact_timeline(events, uncut_duration, fps)
    if args.plan:
        print(json.dumps({
            "speed": config.get("speed", DEFAULT_SPEED),
            "moving_minimap": config.get("minimap") is not None,
            "cash_balance": config["cash"]["balance"] if config.get("cash") is not None else None,
            "duration": round(duration+opening_time, 3),
            "opening_seconds": round(opening_time, 3),
            "body_seconds": round(duration, 3),
            "title_pending": opening is not None and not opening.get("title"),
            "removed_seconds": round(uncut_duration-duration, 3),
            "max_seconds_without_fully_visible_hud": round(longest, 3),
            "kept_ranges_before_cut": [[round(a/fps, 3), round(b/fps, 3)] for a,b in kept],
            "events": [{**event, "start": round(event["start"]+opening_time, 3)} for event in events],
        }, ensure_ascii=False, indent=2))
        return

    if args.body_only:
        key = body_key(config, source, root)
        if receipt(output).exists():
            raise FileExistsError(receipt(output))
        render(source, output, config, asset_root=root)
        with receipt(output).open("x", encoding="utf8") as data:
            json.dump({"body_key":key, "sha256":file_hash(output)}, data)
        return

    if args.cover_only and not opening:
        parser.error("--cover-only requires an opening object.")
    if args.reuse_body and not opening:
        parser.error("--reuse-body requires an opening object.")
    if not args.cover_only and output.exists():
        raise FileExistsError(output)
    if opening and cover.exists():
        raise FileExistsError(cover)
    targets = screenshot_targets(args.screenshots, events, opening_time) if args.screenshots else []
    for target, _ in targets:
        if target.exists():
            raise FileExistsError(target)
    if args.reuse_body:
        saved = json.loads(receipt(args.reuse_body).read_text())
        if saved.get("body_key") != body_key(config, source, root):
            raise ValueError("Source, HUD settings or assets changed. Regenerate the body with --body-only.")
        if saved.get("sha256") != file_hash(args.reuse_body):
            raise ValueError("The cached body file was replaced or changed. Regenerate it with --body-only.")

    if not opening:
        render(source, output, config, asset_root=root)
    else:
        with tempfile.TemporaryDirectory(prefix="hud-project-") as temp:
            working = Path(temp)
            render_cover(source, config, opening, root, working, cover, width, height)
            if args.cover_only:
                return
            body = args.reuse_body or (working / "rendered-body.mp4")
            if not args.reuse_body:
                render(source, body, config, asset_root=root)
            join_cover(config, opening, source, cover, body, output, working, rate, frames)
    if targets:
        args.screenshots.mkdir(parents=True, exist_ok=True)
        for target, time in targets:
            grab_frame(output, time, target)


if __name__ == "__main__":
    main()
