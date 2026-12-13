"""Composite the reusable Pixel Video HUD 2.0 over a CFR 16:9 source."""

import argparse
from fractions import Fraction
from functools import lru_cache
import json
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageSequence


ASSETS = Path(__file__).resolve().parents[1] / "assets"
CANVAS = (1600, 900)
MINT, IVORY, GOLD = (144, 232, 178), (245, 246, 224), (255, 211, 131)
DARK = (12, 24, 23, 234)
FONTS = (
    "/System/Library/Fonts/PingFang.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
)
BT2020 = np.array(((.627404, .329283, .043313), (.069097, .919540, .011362),
                  (.016391, .088013, .895595)), dtype=np.float32)


@lru_cache
def font(path, size):
    return ImageFont.truetype(path, size) if path else ImageFont.load_default(size)


def box(draw, coords, accent=MINT, fill=DARK):
    x, y, r, b = coords
    draw.polygon([(x+6,y),(r-6,y),(r-6,y+6),(r,y+6),(r,b-6),(r-6,b-6),
                  (r-6,b),(x+6,b),(x+6,b-6),(x,b-6),(x,y+6),(x+6,y+6)], fill=accent)
    draw.rectangle((x+3, y+7, r-3, b-7), fill=fill)
    draw.rectangle((x+7, y+3, r-7, b-3), fill=fill)


def overlay_hlg(image):
    pixels = np.array(image)
    rgb = pixels[:, :, :3].astype(np.float32) / 255
    linear = np.where(rgb <= .04045, rgb / 12.92, ((rgb + .055) / 1.055) ** 2.4)
    display = (linear @ BT2020.T) * .203
    luma = display @ np.array((.2627, .6780, .0593), dtype=np.float32)
    light = display / np.maximum(luma, 1e-8)[:, :, None] ** (1 / 6)
    encoded = np.where(light <= 1 / 12, np.sqrt(3 * light),
                       .17883277 * np.log(np.maximum(12 * light - .28466892, 1e-8)) + .55991073)
    pixels[:, :, :3] = np.rint(np.clip(encoded, 0, 1) * 255).astype(np.uint8)
    return Image.fromarray(pixels)


class HUD:
    def __init__(self, config, avatar, font_path):
        self.config = config
        self.font_path = font_path
        self.avatar = []
        with Image.open(avatar) as sequence:
            for cell in ImageSequence.Iterator(sequence):
                if cell.size != (128, 128):
                    raise ValueError("Avatar frames must be 128 × 128")
                self.avatar.append((cell.convert("RGBA"), cell.info.get("duration", 150) / 1000 or .15))
        self.loop = sum(seconds for _, seconds in self.avatar)
        self.icons = {}
        for name in ("heart", "ration"):
            for state in ("empty", "full"):
                with Image.open(ASSETS / "adventure" / f"{name}-{state}.png") as icon:
                    self.icons[name, state] = icon.convert("RGBA").resize((26, 26), Image.Resampling.NEAREST)

    def word(self, draw, xy, text, size, color=IVORY, anchor="la"):
        draw.text(xy, text, font=font(self.font_path, size), fill=color, anchor=anchor)

    def player(self, seconds):
        phase = seconds % self.loop
        for frame, duration in self.avatar:
            if phase < duration:
                return frame
            phase -= duration
        return self.avatar[-1][0]

    def draw(self, seconds):
        canvas = Image.new("RGBA", CANVAS)
        draw = ImageDraw.Draw(canvas)
        config, opening = self.config, self.config["opening"]
        if seconds < opening["loading_end"]:
            player = self.player(seconds)
            if seconds < opening["end"]:
                self.word(draw, (800, 103), config["title"], 86, MINT, "ma")
                for index, label in enumerate(config["labels"]["menu"]):
                    y = 302 + index * 68
                    active = index == 0 and opening["press"] <= seconds
                    box(draw, (158, y, 546, y+53), MINT if active else (113, 152, 133),
                        (33, 76, 59, 242) if active else DARK)
                    self.word(draw, (352, y+9), label, 30, anchor="ma")
            else:
                box(draw, (160, 398, 747, 528))
                portion = (seconds-opening["end"]) / max(.01, opening["loading_end"]-opening["end"]-.1)
                filled = min(20, round(portion * 20))
                self.word(draw, (184, 420), f"{config['labels']['loading']}  {filled*5:3d}%", 31)
                for i in range(20):
                    x = 185 + i * 27
                    draw.rectangle((x, 476, x+22, 499), fill=MINT if i < filled else (53, 76, 68))
            canvas.alpha_composite(player.resize((272, 272), Image.Resampling.NEAREST), (1070, 318))
            self.word(draw, (1206, 286), config["character"], 29, IVORY, "ma")
            return canvas

        active = next((cue for cue in reversed(config["cues"]) if seconds >= cue["in"]), None)
        heart_count = sum(t <= seconds for t in config["hearts"])
        food_count = 10 - sum(t <= seconds for t in config["hunger"])
        award = config["award"]
        xp = max(0, min(1, (seconds - award["at"]) / .72))
        for i in range(10):
            x = 501 + i * 28
            shield = (182, 207, 195, 255) if i < config.get("armor", 0) else (45, 52, 51, 222)
            draw.polygon(((x+3,694),(x+21,694),(x+21,706),(x+12,713),(x+3,706)),
                         fill=shield, outline=(12, 23, 21, 255))
            canvas.alpha_composite(self.icons["heart", "full" if i < heart_count else "empty"], (501+28*i, 717))
            canvas.alpha_composite(self.icons["ration", "full" if i < food_count else "empty"], (840+27*i, 717))
        self.word(draw, (810, 714), str(config.get("level", 1)), 24, MINT, "ma")
        for i in range(20):
            x = 500 + i * 30
            draw.rectangle((x, 754, x+26, 763), fill=MINT if i < 6 + round(14*xp) else (52, 68, 61, 225))
        for i, glyph in enumerate(("+", ">", "*", "#", "◇")):
            x = 500 + i * 123
            box(draw, (x, 776, x+107, 842), MINT if i == 2 else (99, 126, 115))
            self.word(draw, (x+53, 788), glyph, 33, anchor="ma")
        if active is None:
            return canvas
        box(draw, (84, 49, 437, 149), (109, 145, 125))
        for y, heading, detail in zip((66, 105), config["labels"]["status"], (active["mood"], active["experience"])):
            self.word(draw, (102, y), f"{heading}  {detail}", 25)
        box(draw, (84, 160, 437, 225), (109, 145, 125))
        for i, stage in enumerate(config["route"]):
            x = 99 + (330 // len(config["route"])) * i
            draw.rectangle((x, 173, x+92, 178), fill=MINT if i <= active["stage"] else (93, 107, 96))
            self.word(draw, (x, 183), stage, 22)
        if seconds >= active["out"]:
            return canvas
        label, message = active["label"], active["text"]
        color, pressed = MINT, False
        if "confirm_at" in active:
            if seconds >= active["collect_at"]:
                label, message = active["collected"]
            elif seconds >= active["confirm_at"]:
                color, pressed = GOLD, True
        if seconds >= award["at"]:
            label, message, color = award["label"], award["text"], GOLD
        x, y = active.get("card_position", [1080, 48])
        box(draw, (x, y, x+437, y+105), color)
        self.word(draw, (x+21, y+11), label, 24, color)
        if message.startswith("[E] "):
            box(draw, (x+20, y+47, x+62, y+85), color, color if pressed else (29, 61, 48, 255))
            self.word(draw, (x+41, y+50), "E", 24, (12,24,23) if pressed else IVORY, "ma")
            self.word(draw, (x+75, y+46), message[4:], 31)
        else:
            self.word(draw, (x+21, y+46), message, 31)
        box(draw, (84, 514, 651, 666))
        canvas.alpha_composite(self.player(seconds).resize((128, 128), Image.Resampling.NEAREST), (82, 529))
        self.word(draw, (212, 525), config["character"], 24, MINT)
        visible = max(0, int((seconds-active["in"]-.16)*15))
        for y, line in zip((557, 594), active["dialogue"], strict=True):
            self.word(draw, (212, y), line[:visible], 28)
            visible = max(0, visible-len(line))
        if visible > 3 and int(seconds/.55) % 2 == 0:
            draw.polygon([(620,641),(636,641),(628,650)], fill=MINT)
        return canvas


def render(args):
    streams = json.loads(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(args.source)]))["streams"]
    video = next(stream for stream in streams if stream["codec_type"] == "video")
    width, height = video["width"], video["height"]
    fps = Fraction(video["avg_frame_rate"])
    pixel = video["pix_fmt"]
    transfer = video.get("color_transfer")
    hlg = transfer == "arib-std-b67"
    if (fps != Fraction(video["r_frame_rate"]) or not video.get("nb_frames") or
        abs(width/height - 16/9) > .025 or pixel not in ("yuv420p", "yuv420p10le") or
        (pixel == "yuv420p10le") != hlg or video.get("color_range", "tv") != "tv" or
        (hlg and (video.get("color_primaries"), video.get("color_space")) != ("bt2020", "bt2020nc")) or
        (not hlg and (transfer not in (None, "bt709") or video.get("color_space") not in (None, "bt709")))):
        raise ValueError("This template expects CFR 16:9, limited-range BT.709 8-bit SDR or BT.2020 HLG 10-bit")
    count = int(video["nb_frames"])
    time_base = Fraction(video["time_base"])
    timestamps = subprocess.check_output(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "packet=pts",
         "-of", "csv=p=0", str(args.source)], text=True).strip().splitlines()
    frame_times = sorted(int(line.split(",", 1)[0]) for line in timestamps if line)
    if (len(frame_times) != count or
        any(abs((stamp - frame_times[0]) * time_base - number/fps) > time_base
            for number, stamp in enumerate(frame_times))):
        raise ValueError("Source presentation timestamps are not evenly spaced; use a timestamp-aware compositor")
    seconds = float(count / fps)
    config = json.loads(args.timeline.read_text())
    if not 0 <= config["opening"]["end"] <= config["opening"]["loading_end"] < seconds:
        raise ValueError("The opening or loading cue falls outside the source")
    if not 0 <= config["award"]["at"] < seconds or any(cue["out"] > seconds for cue in config["cues"]):
        raise ValueError("Remap the sample cue sheet to this source duration before rendering")
    font_path = args.font or next((f for f in FONTS if Path(f).is_file()), None)
    if not font_path and config.get("language") == "zh":
        raise ValueError("Supply a CJK font with --font")
    hud = HUD(config, args.avatar, font_path)
    mode, alpha = ("yuv420p10", "yuva420p10le") if hlg else ("yuv420", "yuva420p")
    matrix = "bt2020" if hlg else "bt709"
    filters = [f"[1:v]scale=in_range=pc:out_range=tv:out_color_matrix={matrix},format={alpha}[hud]",
               f"[0:v][hud]overlay=format={mode}:alpha=straight:shortest=1[v]"]
    command = ["ffmpeg", "-v", "error", "-nostdin", "-n", "-noautorotate", "-i", str(args.source),
               "-f", "rawvideo", "-pix_fmt", "rgba", "-video_size", f"{width}x{height}",
               "-framerate", str(fps), "-i", "pipe:0"]
    keep = config.get("source_audio", "keep") == "keep" and any(s["codec_type"] == "audio" for s in streams)
    audio = []
    if args.score:
        command += ["-i", str(args.score)]
        if keep:
            filters.append("[0:a:0][2:a:0]amix=inputs=2:duration=first:weights='1 .35'[audio]")
        else:
            filters.append("[2:a:0]anull[audio]")
        audio = ["-map", "[audio]", "-c:a", "aac", "-b:a", "224k"]
    elif keep:
        audio = ["-map", "0:a:0", "-c:a", "copy"]
    command += ["-filter_complex", ";".join(filters), "-map", "[v]", *audio, "-frames:v", str(count),
                "-fps_mode", "passthrough", "-pix_fmt", pixel, "-color_range", "tv"]
    for key, option in (("color_primaries","-color_primaries"),("color_transfer","-color_trc"),
                        ("color_space","-colorspace"),("chroma_location","-chroma_sample_location")):
        if key in video:
            command += [option, video[key]]
    if time_base.numerator == 1:
        command += ["-video_track_timescale", str(time_base.denominator)]
    if hlg:
        parameters = "lossless=1:log-level=error:pools=6"
        dolby = any(s["side_data_type"] == "DOVI configuration record" for s in video.get("side_data_list", []))
        if dolby:
            parameters += ":vbv-maxrate=120000:vbv-bufsize=120000"
            command += ["-dolbyvision", "1", "-strict", "unofficial"]
        command += ["-c:v", "libx265", "-preset", "ultrafast", "-tag:v", "hvc1", "-x265-params", parameters]
    else:
        command += ["-c:v", "libx264", "-preset", "ultrafast", "-qp", "0"]
    command += ["-movflags", "+faststart+write_colr", "-t", str(seconds), str(args.output)]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for frame in range(count):
            image = hud.draw(float(frame / fps)).resize((width, height), Image.Resampling.NEAREST)
            if hlg:
                image = overlay_hlg(image)
            encoder.stdin.write(image.tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError("The compositor failed")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source", type=Path)
    cli.add_argument("timeline", type=Path)
    cli.add_argument("output", type=Path)
    cli.add_argument("--avatar", type=Path, default=ASSETS / "default-avatar.gif")
    cli.add_argument("--score", type=Path)
    cli.add_argument("--font")
    render(cli.parse_args())
