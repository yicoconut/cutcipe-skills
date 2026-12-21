"""Render the HUD from events.json. Requires FFmpeg, ffprobe and Pillow on macOS."""

import argparse
from copy import deepcopy
import json
import math
from fractions import Fraction
from functools import lru_cache
from pathlib import Path
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

from game_state import EXTRA, compile_game, is_v3, shot_plan, verify_gaps
from cash import cash_card
from minimap import Minimap

STYLE = {
    "dialogue": ("INTERACT", (157, 235, 255), (12, 26, 42)),
    "mission": ("MISSION ACCEPTED", (101, 255, 226), (8, 30, 33)),
    "achievement": ("ACHIEVEMENT UNLOCKED", (255, 137, 210), (35, 15, 38)),
    "xp": ("XP REWARD", (218, 255, 113), (26, 32, 13)),
    "collectible": ("COLLECTIBLE FOUND", (255, 154, 206), (35, 15, 38)),
    "incoming_call": ("INCOMING CALL", (185, 208, 255), (22, 28, 43)),
    "street_event": ("STREET EVENT", (255, 207, 152), (37, 24, 27)),
    "waypoint": ("WAYPOINT IN SIGHT", (146, 247, 213), (8, 30, 33)),
}
POSITIONS = {"top-left", "top-right", "bottom-left", "bottom-right"}
PINGFANG = "/System/Library/Fonts/PingFang.ttc"
DIN = "/System/Library/Fonts/Supplemental/DIN Alternate Bold.ttf"
DEFAULT_SPEED = 1.1
CONTEXT_SECONDS = 4.25
VIDEO_ENCODE = [
    "-c:v", "libx265", "-preset", "ultrafast", "-crf", "16",
    "-x265-params", "pools=4:frame-threads=3:log-level=error",
    "-pix_fmt", "yuv420p10le", "-tag:v", "hvc1",
    "-color_range", "tv", "-colorspace", "bt709",
    "-color_primaries", "bt709", "-color_trc", "bt709",
    "-metadata:s:v:0", "timecode=", "-write_tmcd", "0",
]
AUDIO_ENCODE = ["-c:a", "aac", "-b:a", "256k"]


@lru_cache(maxsize=48)
def font(size, family, index=0):
    return ImageFont.truetype(family, size, index=index)


def write_text(draw, xy, value, size, fill, max_width, face=PINGFANG, index=2):
    while size > 10 and draw.textlength(value, font=font(size, face, index)) > max_width:
        size -= 1
    draw.text(xy, value, font=font(size, face, index), fill=fill, anchor="lt")


def draw_icon(draw, kind, accent):
    center_x, center_y = 78, 94
    hexagon = [(53, 53), (103, 53), (121, 71), (121, 117),
               (103, 135), (53, 135), (35, 117), (35, 71)]
    draw.polygon(hexagon, fill=(*accent, 18))
    draw.line(hexagon + [hexagon[0]], fill=(*accent, 118), width=2)
    draw.line([(48, 113), (48, 119), (55, 126), (64, 126)], fill=(*accent, 210), width=2)
    draw.line([(92, 62), (101, 62), (108, 69), (108, 75)], fill=(*accent, 210), width=2)
    if kind in {"mission", "waypoint", "street_event"}:
        draw.polygon([(78, 71), (98, 92), (78, 117), (58, 92)], outline=accent, width=3)
        draw.line([(69, 92), (76, 99), (88, 85)], fill=accent, width=4, joint="curve")
    elif kind in {"achievement", "collectible"}:
        star = []
        for point in range(10):
            angle = point * math.pi / 5 - math.pi / 2
            radius = 23 if point % 2 == 0 else 9.5
            star.append((center_x + radius * math.cos(angle), center_y + radius * math.sin(angle)))
        draw.polygon(star, fill=(*accent, 73))
        draw.line(star + [star[0]], fill=accent, width=3, joint="curve")
    else:
        draw.line([(64, 93), (78, 79), (92, 93)], fill=accent, width=4, joint="curve")
        draw.line([(64, 107), (78, 93), (92, 107)], fill=accent, width=4, joint="curve")


def card(event, width, height, path, asset_root=None):
    kind = event["type"]
    label, accent, dark = STYLE[kind]
    label = event.get("label", label)
    card_width = {"xp": 486, "incoming_call": 552}.get(kind, 530)
    card_height = 181
    outline = [(30, 24), (card_width - 56, 24), (card_width - 22, 57),
               (card_width - 22, 139), (card_width - 45, 157), (30, 157),
               (20, 146), (20, 34)]
    shadow = Image.new("RGBA", (card_width, card_height))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.polygon([(x, y + 5) for x, y in outline], fill=(0, 0, 0, 195))
    art = shadow.filter(ImageFilter.GaussianBlur(8))

    panel = Image.new("RGBA", art.size)
    draw = ImageDraw.Draw(panel)
    draw.polygon(outline, fill=(*dark, 239))
    draw.line(outline + [outline[0]], fill=(*accent, 116), width=2)
    draw.line([(31, 24), (116, 24)], fill=(*accent, 246), width=3)
    draw.line([(card_width - 56, 24), (card_width - 22, 57), (card_width - 22, 68)],
              fill=(*accent, 230), width=2)
    draw.line([(31, 149), (31, 40)], fill=(*accent, 95), width=2)
    draw.line([(142, 69), (card_width - 55, 69)], fill=(*accent, 58), width=1)
    draw.line([(card_width - 67, 157), (card_width - 45, 157), (card_width - 22, 139)],
              fill=(*accent, 183), width=2)
    art = Image.alpha_composite(art, panel)

    marks = Image.new("RGBA", art.size)
    draw = ImageDraw.Draw(marks)
    draw_icon(draw, kind, accent)
    if event.get("portrait"):
        portrait_path = Path(asset_root or ".") / event["portrait"]
        with Image.open(portrait_path) as source:
            portrait = ImageOps.fit(source.convert("RGB"), (84, 84), Image.Resampling.LANCZOS)
        mask = Image.new("L", portrait.size)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, 83, 83), radius=11, fill=255)
        marks.paste(portrait, (36, 52), mask)
    write_text(draw, (142, 39), label, 20, accent, card_width - 190, index=8)
    title = f"+{event['amount']} XP" if kind == "xp" else event["title"]
    detail = event.get("detail", "")
    if kind == "collectible" and "count" in event:
        detail = " · ".join(filter(None, (detail, f"{event['count']}/{event['total']}")))
    if kind == "incoming_call":
        actions = " / ".join(event.get("options", ["Answer", "Decline"]))
        detail = " · ".join(filter(None, (detail, actions)))
    if kind == "xp" and event.get("show_total"):
        detail = " · ".join(filter(None, (detail, f"{event['xp_total']} XP total")))
    if kind == "xp":
        write_text(draw, (142, 76), title, 39, (243, 255, 206), card_width - 191, face=DIN, index=0)
    else:
        write_text(draw, (142, 79), title, 33, (250, 252, 255), card_width - 191, index=8)
    write_text(draw, (142, 124), detail, 19, (211, 222, 232), card_width - 177)
    art = Image.alpha_composite(art, marks)

    save_art(art, width, height, path)


def save_art(art, width, height, path):
    scale = min(width / 1920, height / 1080)
    art = art.resize(
        (max(2, round(art.width * scale / 2) * 2), max(2, round(art.height * scale / 2) * 2)),
        Image.Resampling.LANCZOS,
    )
    art.save(path)


def dialogue_card(event, width, height, path, confirmed=False):
    label, accent, dark = STYLE[event["type"]]
    options = event["options"]
    detail = event.get("detail")
    detail_height = 30 if detail else 0
    card_width, card_height = 576, 183 + detail_height + 56 * len(options)
    bottom = card_height - 23
    outline = [(31, 22), (card_width - 58, 22), (card_width - 22, 58),
               (card_width - 22, bottom - 21), (card_width - 43, bottom),
               (31, bottom), (20, bottom - 11), (20, 34)]
    shadow = Image.new("RGBA", (card_width, card_height))
    ImageDraw.Draw(shadow).polygon([(x, y + 5) for x, y in outline], fill=(0, 0, 0, 200))
    art = shadow.filter(ImageFilter.GaussianBlur(10))
    panel = Image.new("RGBA", art.size)
    draw = ImageDraw.Draw(panel)
    draw.polygon(outline, fill=(*dark, 244))
    draw.line(outline + [outline[0]], fill=(*accent, 138), width=2)
    draw.line([(31, 22), (143, 22)], fill=(*accent, 249), width=3)
    draw.line([(card_width - 58, 22), (card_width - 22, 58), (card_width - 22, 70)],
              fill=(*accent, 238), width=2)
    art = Image.alpha_composite(art, panel)
    draw = ImageDraw.Draw(art)
    draw.polygon([(50, 45), (72, 45), (76, 49), (76, 62), (72, 66),
                  (61, 66), (53, 72), (53, 66), (50, 66)], outline=accent, width=2)
    for x in (56, 62, 68):
        draw.ellipse((x, 54, x + 2, 56), fill=accent)
    write_text(draw, (90, 46), event.get("label", label), 22, accent, 510, index=8)
    write_text(draw, (49, 84), event.get("title", "Choose an action"), 32, (248, 251, 255), 480, index=8)
    if detail:
        write_text(draw, (49, 125), detail, 20, (220, 235, 245), 480)
    row_top = 137 + detail_height
    draw.line([(49, row_top), (525, row_top)], fill=(54, 95, 113, 255), width=2)

    for index, option in enumerate(options, start=1):
        selected = confirmed and index == event["selected_option"]
        y = row_top + 11 + (index - 1) * 56
        stroke = accent if selected else (59, 85, 103)
        fill = (24, 61, 79) if selected else (17, 31, 47)
        row = [(49, y), (510, y), (526, y + 16), (526, y + 50), (49, y + 50)]
        draw.polygon(row, fill=fill, outline=stroke, width=2)
        if selected:
            draw.line([(49, y + 2), (49, y + 48)], fill=accent, width=4)
            draw.line([(69, y + 17), (77, y + 25), (69, y + 33)], fill=accent, width=3)
        else:
            draw.ellipse((68, y + 21, 75, y + 28), outline=(128, 165, 184), width=2)
        write_text(draw, (95, y + 10), option, 26, (242, 249, 255), 411, index=5)

    save_art(art, width, height, path)


def inspect_source(path):
    result = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "V:0",
        "-show_entries", "stream=width,height,avg_frame_rate,duration:format=duration",
        "-of", "json", str(path),
    ])
    probe = json.loads(result)
    stream = probe["streams"][0]
    duration = float(stream["duration"] if stream.get("duration") not in {None, "N/A"}
                     else probe["format"]["duration"])
    return stream["width"], stream["height"], stream["avg_frame_rate"], duration


def timeline(config, source_duration, fps):
    speed = config.get("speed", DEFAULT_SPEED)
    if not math.isfinite(speed) or speed < 0.5 or speed > 2:
        raise ValueError("Speed must be between 0.5 and 2.")
    events = sorted(deepcopy(config["events"]), key=lambda event: event["source_time"])
    if not events:
        raise ValueError("events.json must contain at least one event")

    seen = set()
    total_xp = 0
    held_frames = 0
    holds = []
    for event in events:
        identifier = event["id"]
        if identifier in seen:
            raise ValueError(f"Duplicate event ID {identifier}")
        seen.add(identifier)
        kind = event["type"]
        if is_v3(config) and kind == "incoming_call":
            event.setdefault("options", ["Answer", "Decline"])
            event.setdefault("selected_option", 1)
            event.setdefault("freeze", True)
            if len(event["options"]) != 2 or event["selected_option"] not in (1, 2):
                raise ValueError("Calls require two options and a valid selected_option")
        if is_v3(config) and kind in ("chapter", "message"):
            event.setdefault("position", "bottom-right")
        event.setdefault("duration", 3.2 if kind == "dialogue" or event.get("freeze") else 3.0)
        event.setdefault("position", "bottom-right" if kind in {"dialogue", "incoming_call"}
                         or kind == "street_event" and event.get("options") else "top-left")
        if (kind not in STYLE and not (is_v3(config) and kind in EXTRA)) or event["position"] not in POSITIONS:
            raise ValueError(f"Unknown card type or position for {identifier}")
        source_time, length = event["source_time"], event["duration"]
        if not all(math.isfinite(value) for value in (source_time, length)):
            raise ValueError(f"Event timings must be finite for {identifier}")
        if not 0 <= source_time < source_duration or length < 0.5:
            raise ValueError(f"Event outside the source timeline or shorter than 0.5 seconds: {identifier}")

        event["start"] = (round(source_time * fps / speed) + held_frames) / fps
        event["duration"] = round(length * fps) / fps
        if kind == "dialogue" or (kind == "street_event" and "options" in event):
            options = event["options"]
            event.setdefault("selected_option", 1)
            if not 2 <= len(options) <= 4 or not 1 <= event["selected_option"] <= len(options):
                raise ValueError(f"Choice cards need 2–4 options and a valid selected_option: {identifier}")
        can_confirm = kind in {"dialogue", "street_event"} or (is_v3(config) and kind == "incoming_call")
        if "confirm_at" in event and (not can_confirm or not event.get("options")):
            raise ValueError(f"confirm_at requires a frozen choice event: {identifier}")
        if event.get("freeze", kind == "dialogue"):
            if can_confirm and event.get("options"):
                choice_length = event["duration"]
                confirm_at = event.get("confirm_at", choice_length - min(.4, choice_length * .4))
                if not math.isfinite(confirm_at) or not 2 / fps <= confirm_at <= choice_length - 2 / fps:
                    raise ValueError(f"confirm_at must leave two frames before and after confirmation: {identifier}")
                event["confirm_at"] = round(confirm_at * fps) / fps
            freeze_at = round(source_time * fps / speed)
            frames = max(1, round(length * fps))
            if not 0 < freeze_at < round(source_duration * fps / speed):
                raise ValueError("Dialogue must freeze after the first frame and before the last frame.")
            if holds and holds[-1][0] >= freeze_at:
                raise ValueError("Dialogue holds must occur on distinct frames.")
            event["start"] = (freeze_at + held_frames) / fps
            event["duration"] = frames / fps
            holds.append((freeze_at, frames))
            held_frames += frames
        elif "confirm_at" in event:
            raise ValueError(f"confirm_at requires a frozen choice event: {identifier}")
        if kind == "collectible" and ("count" in event or "total" in event):
            count, total = event.get("count"), event.get("total")
            if type(count) is not int or type(total) is not int or not 1 <= count <= total:
                raise ValueError(f"Collectible progress needs integer 1 ≤ count ≤ total: {identifier}")
        if kind == "xp":
            if type(event["amount"]) is not int or event["amount"] < 1:
                raise ValueError(f"XP must be a positive integer for {identifier}")
            total_xp += event["amount"]
            event["xp_total"] = total_xp

    duration = (round(source_duration * fps / speed) + held_frames) / fps
    if any(event["start"] + event["duration"] > duration + 1e-7 for event in events):
        raise ValueError("An event ends after the output timeline.")
    if is_v3(config):
        compile_game(config, events, source_duration, fps)
    return events, holds, duration


def base_filters(speed, rate, holds, duration, has_audio):
    fps = float(Fraction(rate))
    filters = [f"[0:V:0]setpts=(PTS-STARTPTS)/{speed:.8f},fps={rate}[speedv]",
               f"[0:a:0]atempo={speed:.8f},aresample=48000,"
               "aformat=channel_layouts=stereo,asetpts=PTS-STARTPTS[speeda]"]
    if not has_audio:
        moving_duration = duration - sum(frames for _, frames in holds) / fps
        filters[1] = f"anullsrc=r=48000:cl=stereo:d={moving_duration:.8f}[speeda]"
    segment_count = len(holds) + 1
    if holds:
        filters.extend([
            f"[speedv]split={segment_count}" + "".join(f"[vsrc{n}]" for n in range(segment_count)),
            f"[speeda]asplit={segment_count}" + "".join(f"[asrc{n}]" for n in range(segment_count)),
        ])
        begin = 0
        for index, (end, hold_frames) in enumerate(holds):
            length = (end - begin) / fps
            duration_string = f"{length:.8f}"
            fade_out = min(0.055, length / 2)
            a = f"[asrc{index}]atrim=start={begin / fps:.8f}:end={end / fps:.8f},asetpts=PTS-STARTPTS"
            if index:
                a += f",afade=t=in:d={fade_out:.8f}"
            filters.extend([
                f"[vsrc{index}]trim=start_frame={begin}:end_frame={end},setpts=PTS-STARTPTS,"
                f"tpad=stop_mode=clone:stop={hold_frames}[vpart{index}]",
                f"{a},afade=t=out:st={length - fade_out:.8f}:d={fade_out:.8f},"
                f"apad=whole_dur={duration_string},atrim=duration={duration_string}[apart{index}]",
                f"anullsrc=r=48000:cl=stereo:d={hold_frames / fps:.8f}[silence{index}]",
            ])
            begin = end
        tail = segment_count - 1
        filters.extend([
            f"[vsrc{tail}]trim=start_frame={begin},setpts=PTS-STARTPTS[vpart{tail}]",
            f"[asrc{tail}]atrim=start={begin / fps:.8f},asetpts=PTS-STARTPTS,afade=t=in:d=0.055[apart{tail}]",
            "".join(f"[vpart{n}]" for n in range(segment_count))
                + f"concat=n={segment_count}:v=1:a=0,settb=expr=1/({rate}),setpts=N[base0]",
            "".join(f"[apart{n}][silence{n}]" for n in range(tail)) + f"[apart{tail}]"
                + f"concat=n={2 * tail + 1}:v=0:a=1,apad,atrim=duration={duration:.8f}[audio]",
        ])
    else:
        filters.extend(["[speedv]null[base0]", f"[speeda]apad,atrim=duration={duration:.8f}[audio]"])
    return filters


def gaps(intervals, duration):
    cursor = 0
    for start, end in sorted(intervals):
        if start > cursor:
            yield cursor, start
        cursor = max(cursor, end)
    if cursor < duration:
        yield cursor, duration


def animation(length):
    return min(0.30, length / 3), min(0.37, length / 3)


def choice_fades(event):
    if "state_after" in event:
        return .16, .16
    intro, outro = animation(event["duration"])
    if "confirm_at" in event:
        intro = min(intro, event["confirm_at"] / 2)
        outro = min(.14, (event["duration"] - event["confirm_at"]) / 2)
    return intro, outro


def source_ranges(ranges, source_duration, fps, speed, holds, *, inward=False):
    def output_frame(time, quantize):
        moving = quantize(time * fps / speed)
        return moving + sum(frames for start, frames in holds if start < moving)

    converted = []
    for start, end in ranges:
        if not all(math.isfinite(time) for time in (start, end)) or not 0 <= start < end <= source_duration:
            raise ValueError("Edit ranges must be ordered, nonempty, and within source duration.")
        # Protect any intersecting frame and cut only frames inside an allowed range.
        start_quantizer, end_quantizer = (math.ceil, math.floor) if inward else (math.floor, math.ceil)
        first, last = output_frame(start, start_quantizer), output_frame(end, end_quantizer)
        if last > first:
            converted.append((first, last))
    return sorted(converted)


def gap_deletions(left, right, need, preferred, protected, cut_windows, fps):
    eligible = [(left, right)] if cut_windows is None else [
        (max(left, a), min(right, b)) for a, b in cut_windows if a < right and left < b
    ]
    merged = []
    for start, end in eligible:
        if merged and start <= merged[-1][1]:
            merged[-1] = (merged[-1][0], max(merged[-1][1], end))
        else:
            merged.append((start, end))

    spaces = []
    for start, end in merged:
        exclusions = [(max(a, start) - start, min(b, end) - start)
                      for a, b in protected if a < end and start < b]
        spaces.extend((start + a, start + b) for a, b in gaps(exclusions, end - start))
    if sum(b - a for a, b in spaces) < need:
        raise ValueError(
            f"Not enough editable footage in retimed gap {left / fps:.2f}–{right / fps:.2f}s. "
            "Review protected actions, cut windows or the timing of the next meaningful HUD event."
        )

    cuts = []
    for start, end in sorted(spaces, key=lambda span: (-(span[1] - span[0] >= need),
                                                        -min(need, span[1] - span[0]),
                                                        abs((span[0] + span[1] - need) / 2 - preferred))):
        length = min(need, end - start)
        first = max(start, min(preferred, end - length))
        cuts.append((first, first + length))
        need -= length
        if not need:
            break
    return cuts


def compact_timeline(events, duration, fps, protected=(), cut_windows=None):
    """Keep readable HUD gaps short while honoring protected actions and selected cut windows."""
    end_frame = round(duration * fps)
    budget = math.floor(CONTEXT_SECONDS * fps)
    coverage = [(round(event["start"] * fps), round((event["start"] + event["duration"]) * fps))
                for event in events]
    cuts = []
    for left, right in gaps(coverage, end_frame):
        need = right - left - budget
        if need <= 0:
            continue
        keep_left = budget // 2
        if left == 0:
            keep_left = 0
        elif right == end_frame:
            keep_left = budget
        cuts.extend(gap_deletions(left, right, need, left + keep_left, protected, cut_windows, fps))
    kept = list(gaps(cuts, end_frame))

    output_frames = 0
    frame_starts = {}
    for start, end in kept:
        for event, (first, last) in zip(events, coverage):
            if start <= first and last <= end:
                frame_starts[event["id"]] = output_frames + first - start
        output_frames += end - start
    for event in events:
        event["start"] = frame_starts[event["id"]] / fps

    opaque = []
    for event in events:
        intro, outro = choice_fades(event)
        start = event["start"]
        opaque_start = start + intro
        opaque_end = start + event["duration"] - outro
        opaque.append((opaque_start, opaque_end))
    final_duration = output_frames / fps
    longest = max((right - left for left, right in gaps(opaque, final_duration)), default=0)
    # Reserve a frame of slack for the overlay's frame rounding.
    if longest + 1 / fps >= 5:
        raise ValueError("The plan leaves an interval of 5 seconds or longer without a readable HUD.")
    return kept, final_duration, longest


def plan_timeline(config, source_duration, fps):
    events, holds, uncut = timeline(config, source_duration, fps)
    speed = config.get("speed", DEFAULT_SPEED)
    edit = config.get("edit", {})
    protected = source_ranges(edit.get("protect", []), source_duration, fps, speed, holds)
    windows = None
    if "cut_windows" in edit:
        windows = source_ranges(edit["cut_windows"], source_duration, fps, speed, holds, inward=True)
    if is_v3(config) and "shots" in edit:
        if windows is not None:
            raise ValueError("Use either reviewed shots or automatic cut windows.")
        merged = []
        for start, end in edit["shots"]:
            if not 0 <= start < end <= source_duration:
                raise ValueError("Shot bounds must be inside the source.")
            if merged and start < merged[-1][1]:
                raise ValueError("Keep shots in source order without overlaps.")
            # Adjacent inputs share their boundary frame.
            if merged and start == merged[-1][1]:
                merged[-1][1] = end
            else:
                merged.append([start, end])
        shots = source_ranges(merged, source_duration, fps, speed, holds)
        final_frame = round(uncut * fps)
        kept = shot_plan(events, [(a, min(b, final_frame)) for a,b in shots], protected, fps)
        duration = sum(b-a for a,b in kept) / fps
        longest = verify_gaps(events, duration, fps)
    else:
        kept, duration, longest = compact_timeline(events, uncut, fps, protected, windows)
    return events, holds, uncut, kept, duration, longest


def hud_layers(event, width, height, folder, event_index, asset_root):
    path = folder / f"card-{event_index}.png"
    intro, outro = choice_fades(event)
    start, duration = event["start"], event["duration"]
    if event["type"] in {"dialogue", "street_event"} and "options" in event:
        confirm_at = event.get("confirm_at")
        dialogue_card(event, width, height, path, confirmed=confirm_at is None)
        if confirm_at is not None:
            confirmed = folder / f"card-{event_index}-confirmed.png"
            dialogue_card(event, width, height, confirmed, confirmed=True)
            return [(path, start, confirm_at, intro, 0),
                    (confirmed, start + confirm_at, duration - confirm_at, 0, outro)]
    else:
        card(event, width, height, path, asset_root)
    return [(path, start, duration, intro, outro)]


def compact_filters(filters, kept, rate, uncut_duration, has_audio):
    fps = float(Fraction(rate))
    if kept == [(0, round(uncut_duration * fps))]:
        filters.append("[base0]null[cut0]")
        filters.append("[audio]anull[cut_audio]" if has_audio else "[audio]anullsink")
        return

    count = len(kept)
    if count > 1:
        filters.append(f"[base0]split={count}" + "".join(f"[vp{n}]" for n in range(count)))
        if has_audio:
            filters.append(f"[audio]asplit={count}" + "".join(f"[ap{n}]" for n in range(count)))
    if not has_audio:
        filters.append("[audio]anullsink")

    for index, (first, last) in enumerate(kept):
        video = f"[vp{index}]" if count > 1 else "[base0]"
        filters.append(f"{video}trim=start_frame={first}:end_frame={last},setpts=PTS-STARTPTS[vcut{index}]")
        if has_audio:
            audio = f"[ap{index}]" if count > 1 else "[audio]"
            length = (last - first) / fps
            fade = min(0.04, length / 3)
            filters.append(
                f"{audio}atrim=start={first / fps:.8f}:end={last / fps:.8f},asetpts=PTS-STARTPTS,"
                f"afade=t=in:d={fade:.8f},afade=t=out:st={length - fade:.8f}:d={fade:.8f},"
                f"apad,atrim=duration={length:.8f}[acut{index}]"
            )

    filters.append("".join(f"[vcut{n}]" for n in range(count))
                   + f"concat=n={count}:v=1:a=0,settb=expr=1/({rate}),setpts=N[cut0]")
    if has_audio:
        filters.append("".join(f"[acut{n}]" for n in range(count))
                       + f"concat=n={count}:v=0:a=1[cut_audio]")


def has_source_audio(source):
    return bool(subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "a:0",
        "-show_entries", "stream=index", "-of", "csv=p=0", str(source),
    ]).strip())


def render(source, output, config, plan_only=False, asset_root=None):
    width, height, rate, source_duration = inspect_source(source)
    scale = min(width / 1920, height / 1080)
    fps = float(Fraction(rate))
    speed = config.get("speed", DEFAULT_SPEED)
    events, holds, uncut_duration, kept, duration, longest = plan_timeline(config, source_duration, fps)
    asset_root = asset_root or source.parent
    if is_v3(config) and not plan_only:
        from game_render import render_game
        render_game(source, output, config, asset_root,
                    (events, holds, uncut_duration, kept, duration, longest), (width, height), rate)
        return
    map_config = config.get("minimap")
    minimap = Minimap(map_config, asset_root, scale) if map_config is not None else None
    cash_config = config.get("cash")
    cash = cash_card(cash_config, scale) if cash_config is not None else None
    if plan_only:
        print(json.dumps({
            "speed": speed,
            "moving_minimap": minimap is not None,
            "cash_balance": cash_config["balance"] if cash_config is not None else None,
            "duration": round(duration, 3),
            "removed_seconds": round(uncut_duration - duration, 3),
            "max_seconds_without_fully_visible_hud": round(longest, 3),
            "kept_ranges_before_cut": [[round(a / fps, 3), round(b / fps, 3)] for a, b in kept],
            "events": [{"id": event["id"], "type": event["type"], "start": round(event["start"], 3),
                        "duration": round(event["duration"], 3)} for event in events],
        }, ensure_ascii=False, indent=2))
        return

    has_audio = has_source_audio(source)
    filters = base_filters(speed, rate, holds, uncut_duration, has_audio)
    compact_filters(filters, kept, rate, uncut_duration, has_audio)
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "warning", "-stats", "-n",
           "-filter_complex_threads", "3", "-i", str(source)]
    with tempfile.TemporaryDirectory(prefix="hud-cards-") as temp:
        base = "cut0"
        next_input = 1
        if minimap is not None:
            map_video = Path(temp) / "minimap.mkv"
            minimap.render(map_video, kept, holds, speed, rate, fps)
            cmd.extend(["-i", str(map_video)])
            filters.extend([
                "[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p10le[map]",
                f"[cut0][map]overlay=x={round(66 * scale)}:y=H-h-{round(61 * scale)}:"
                "format=yuv420p10:eof_action=pass:repeatlast=0[mapped]",
            ])
            base = "mapped"
            next_input += 1

        if cash is not None:
            money_file = Path(temp) / "cash.png"
            cash.save(money_file)
            cmd.extend(["-loop", "1", "-framerate", rate, "-t", f"{duration:.8f}", "-i", str(money_file)])
            filters.extend([
                f"[{next_input}:v]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p10le[money]",
                f"[{base}][money]overlay=x=W-w-{round(66 * scale)}:y={round(61 * scale)}:"
                "format=yuv420p10[cash_base]",
            ])
            base = "cash_base"
            next_input += 1

        for index, event in enumerate(events, 1):
            top = event["position"].startswith("top")
            left = event["position"].endswith("left")
            x_margin, y_margin = round(55 * scale), round(65 * scale)
            x = str(x_margin) if left else f"W-w-{x_margin}"
            if minimap is not None and event["position"] == "bottom-left":
                y_margin += minimap.height + round(18 * scale)
            if cash is not None and event["position"] == "top-right":
                y_margin += cash.height + round(18 * scale)
            y = str(y_margin) if top else f"H-h-{y_margin}"
            travel = round(36 * scale) * (-1 if left else 1)
            slide, _ = choice_fades(event)
            motion = f"{travel}*pow(max(0,1-(t-{event['start']:.8f})/{slide:.8f}),3)"

            for path, start, length, fade_in, fade_out in hud_layers(
                    event, width, height, Path(temp), index, asset_root):
                name = f"hud{next_input}"
                output_label = f"layer{next_input}"
                transforms = ["format=rgba"]
                if fade_in:
                    transforms.append(f"fade=t=in:st=0:d={fade_in:.8f}:alpha=1")
                if fade_out:
                    transforms.append(f"fade=t=out:st={length-fade_out:.8f}:d={fade_out:.8f}:alpha=1")
                transforms.extend(["scale=out_color_matrix=bt709:out_range=tv", "format=yuva420p10le",
                                   f"setpts=PTS-STARTPTS+{start:.8f}/TB"])
                cmd.extend(["-loop", "1", "-framerate", rate, "-t", f"{length:.8f}", "-i", str(path)])
                filters.extend([
                    f"[{next_input}:v]{','.join(transforms)}[{name}]",
                    f"[{base}][{name}]overlay=x='{x}+{motion}':y='{y}':"
                    f"enable='gte(t,{start:.8f})*lt(t,{start+length:.8f})':"
                    f"format=yuv420p10:eof_action=pass:repeatlast=0[{output_label}]",
                ])
                next_input += 1
                base = output_label
        cmd.extend(["-filter_complex", ";".join(filters), "-map", f"[{base}]"])
        if has_audio:
            cmd.extend(["-map", "[cut_audio]"])
        cmd.extend([
            *VIDEO_ENCODE, "-r", rate, "-fps_mode", "cfr",
            *AUDIO_ENCODE, "-movflags", "+faststart", str(output),
        ])
        subprocess.run(cmd, check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("events", type=Path, help="Path to events.json")
    parser.add_argument("--source", type=Path, help="Override the original video path")
    parser.add_argument("--output", type=Path, help="Override the output MP4 path")
    parser.add_argument("--plan", action="store_true", help="Print the cut plan without rendering")
    args = parser.parse_args()
    config = json.loads(args.events.read_text(encoding="utf-8"))
    source = args.source or args.events.parent / config["source"]
    output = args.output or args.events.parent / config["output"]
    render(source, output, config, plan_only=args.plan, asset_root=args.events.parent)


if __name__ == "__main__":
    main()
