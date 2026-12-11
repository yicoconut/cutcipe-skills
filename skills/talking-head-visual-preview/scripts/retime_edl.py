#!/usr/bin/env python3
"""Map a 1.0x rough EDL to finished frames. This only processes metadata."""
import argparse
from fractions import Fraction
import json
from pathlib import Path


def frame(value, label, minimum=0):
    if type(value) is not int or value < minimum:
        raise ValueError(f"{label} must be an integer >= {minimum}")
    return value


def retime(rough, speed):
    if rough.get("speed", 1) != 1:
        raise ValueError("use a 1.0x rough EDL as input")
    fps = frame(rough["fps"], "fps", 1)
    if speed <= 0 or not rough["clips"]:
        raise ValueError("require positive speed and a nonempty clip list")

    def mapped(value):
        return round(Fraction(value) / speed)

    clips = []
    cursor = 0
    for item in rough["clips"]:
        start = frame(item["timeline_frame"], "timeline_frame")
        length = frame(item["frames"], "frames", 1)
        if start != cursor:
            raise ValueError("rough clip ranges must be contiguous from frame zero")
        cursor = start + length
        a, b = mapped(start), mapped(cursor)
        if b <= a:
            raise ValueError(f"clip {item['id']} collapses after retiming")
        clips.append({
            "id": item["id"],
            "path": item["path"],
            "source_frame": frame(item["source_frame"], "source_frame"),
            "source_frames": length,
            "rough_start_frame": start,
            "rough_end_frame": cursor,
            "start_frame": a,
            "end_frame": b,
        })

    cues = []
    for cue in rough.get("cues", []):
        start = frame(cue["start_frame"], "cue start_frame")
        end = frame(cue["end_frame"], "cue end_frame")
        if not start < end <= cursor or mapped(end) <= mapped(start):
            raise ValueError(f"invalid or collapsed cue interval [{start}, {end})")
        cues.append({
            **cue,
            "rough_start_frame": start,
            "rough_end_frame": end,
            "start_frame": mapped(start),
            "end_frame": mapped(end),
        })

    return {
        "fps": fps,
        **{key: rough[key] for key in ("width", "height") if key in rough},
        "playback_rate": float(speed),
        "rough_duration_in_frames": cursor,
        "duration_in_frames": mapped(cursor),
        "duration": mapped(cursor) / fps,
        "clips": clips,
        "cues": cues,
    }


def main():
    parser = argparse.ArgumentParser(
        description=__doc__,
        epilog="Input fields: fps, optional speed=1, clips with id/path/source_frame/"
               "timeline_frame/frames, and optional cues with start_frame/end_frame. "
               "All source and rough frames use the input fps. Output start_frame/"
               "end_frame are half-open finished-video ranges. Output must be a new file.",
    )
    parser.add_argument("rough_edl", type=Path)
    parser.add_argument("output_map", type=Path)
    parser.add_argument("--speed", type=Fraction, default=Fraction(6, 5))
    args = parser.parse_args()
    try:
        rough = json.loads(args.rough_edl.read_text(encoding="utf-8"))
        result = retime(rough, args.speed)
        content = json.dumps(result, ensure_ascii=False, indent=2)
        with args.output_map.open("x", encoding="utf-8") as output:
            output.write(content + "\n")
    except (OSError, KeyError, ValueError, TypeError, AttributeError) as error:
        parser.exit(1, f"Error: {error}\n")
    print(f"{result['duration_in_frames']} finished frames at {result['fps']} fps")


if __name__ == "__main__":
    main()
