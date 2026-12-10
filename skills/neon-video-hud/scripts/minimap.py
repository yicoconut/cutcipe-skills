"""Draw one stable minimap and replay a source-timed, user-reviewed player track."""

from bisect import bisect_right
from functools import lru_cache
import math
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFont, ImageOps

MINT = (139, 248, 215, 255)
CREAM = (238, 248, 246, 255)
AMBER = (255, 203, 141, 255)


def coordinate(value):
    x, y = value
    if not all(math.isfinite(v) and 0 <= v <= 1 for v in (x, y)):
        raise ValueError("Minimap coordinates must be between 0 and 1.")
    return x, y


def map_source_frame(frame, holds):
    """Convert an uncut, retimed frame to the moving source frame it depicts."""
    inserted = 0
    for start, length in holds:
        first_frozen = start + inserted
        if frame < first_frozen:
            break
        if frame < first_frozen + length:
            return start - 1
        inserted += length
    return frame - inserted


class PlayerTrack:
    def __init__(self, points):
        self.points = sorted(points, key=lambda point: point["source_time"])
        self.times = [point["source_time"] for point in self.points]
        if any(not math.isfinite(time) or time < 0 for time in self.times):
            raise ValueError("Minimap source_time must be a finite, nonnegative number.")
        if len(set(self.times)) != len(self.times):
            raise ValueError("Each minimap keyframe needs a distinct source_time.")
        for point in self.points:
            if point.get("visible", True):
                coordinate((point["x"], point["y"]))
                if not math.isfinite(point.get("heading", 0)):
                    raise ValueError("Minimap heading must be finite.")

    def at(self, time):
        index = bisect_right(self.times, time) - 1
        if index < 0:
            return None
        current = self.points[index]
        if not current.get("visible", True):
            return None
        x, y = current["x"], current["y"]
        heading = current.get("heading")
        following = self.points[index + 1] if index + 1 < len(self.points) else None
        if following and following.get("visible", True) and following.get("segment") == current.get("segment"):
            dx, dy = following["x"] - x, following["y"] - y
            progress = (time - self.times[index]) / (self.times[index + 1] - self.times[index])
            x += dx * progress
            y += dy * progress
            if heading is None and (dx or dy):
                heading = math.degrees(math.atan2(dx, -dy))
            if heading is not None and "heading" in following:
                delta = (following["heading"] - heading + 180) % 360 - 180
                heading += delta * progress
        return x, y, heading if heading is not None else 0


@lru_cache(maxsize=48)
def font(size):
    return ImageFont.truetype("/System/Library/Fonts/PingFang.ttc", size, index=8)


class Minimap:
    def __init__(self, config, root, scale):
        self.track = PlayerTrack(config.get("player", []))
        size = config.get("size", 1.24)
        if not math.isfinite(size) or size <= 0:
            raise ValueError("Minimap size must be positive.")
        self.scale = scale * size
        self.width = max(2, round(322 * self.scale / 2) * 2)
        self.height = max(2, round(284 * self.scale / 2) * 2)
        self.route = [coordinate(point) for point in config.get("route", [])]
        self.destination = coordinate(config["destination"]) if "destination" in config else None
        self.background = self.make_background(config, Path(root) / config["tile"])

    def n(self, value):
        return round(value * self.scale)

    def point(self, x, y):
        return self.n(14 + 294 * x), self.n(51 + 172 * y)

    def rectangle(self, x, y, right, bottom):
        return tuple(map(self.n, (x, y, right, bottom)))

    def text(self, draw, text, x, y, size, shade, limit):
        size = max(2, self.n(size))
        while size > 2 and draw.textlength(text, font=font(size)) > self.n(limit):
            size -= 1
        draw.text((self.n(x), self.n(y)), text, font=font(size), fill=shade, anchor="lt")

    def make_background(self, config, tile_path):
        panel = Image.new("RGBA", (self.width, self.height))
        draw = ImageDraw.Draw(panel)
        draw.rounded_rectangle(self.rectangle(1, 1, 321, 283), radius=self.n(13), fill=(13, 24, 29, 248),
                               outline=(111, 154, 147, 228), width=max(1, self.n(2)))
        draw.line((self.n(15), self.n(2), self.n(91), self.n(2)), fill=MINT, width=max(1, self.n(2)))
        self.text(draw, config.get("label", "WALKING ROUTE"), 15, 16, 20, MINT, 174)
        self.text(draw, config.get("caption", "ROUTE SKETCH"), 201, 20, 13, (190, 209, 204, 255), 105)
        with Image.open(tile_path) as tile:
            area = (self.n(294), self.n(172))
            picture = ImageOps.fit(tile.convert("RGB"), area, Image.Resampling.LANCZOS)
        picture = Image.blend(picture, Image.new("RGB", picture.size, (12, 24, 28)), 0.23)
        panel.paste(picture, (self.n(14), self.n(51)))
        draw = ImageDraw.Draw(panel)
        draw.rectangle(self.rectangle(14, 51, 308, 223), outline=(112, 151, 146, 220), width=max(1, self.n(1)))
        if len(self.route) > 1:
            pixels = [self.point(x, y) for x, y in self.route]
            draw.line(pixels, fill=(16, 29, 31, 255), width=max(1, self.n(9)), joint="curve")
            draw.line(pixels, fill=(105, 225, 189, 255), width=max(1, self.n(5)), joint="curve")
        if self.destination is not None:
            x, y = self.point(*self.destination)
            d = self.n(10)
            draw.polygon([(x, y - d), (x + d, y), (x, y + d), (x - d, y)], fill=(30, 39, 35, 255),
                         outline=AMBER, width=max(1, self.n(2)))
        self.text(draw, "N", 285, 61, 14, CREAM, 15)
        self.text(draw, config.get("title", ""), 15, 241, 23, CREAM, 291)
        if config.get("attribution"):
            self.text(draw, config["attribution"], 15, 267, 12, (190, 209, 204, 255), 291)
        return panel

    def frame(self, source_time):
        player = self.track.at(source_time)
        if player is None:
            return self.background
        x, y, heading = player
        center_x, center_y = self.point(x, y)
        theta = math.radians(heading)
        art = self.background.copy()
        draw = ImageDraw.Draw(art)
        d = self.n(12)
        draw.ellipse((center_x - d, center_y - d, center_x + d, center_y + d),
                     fill=(18, 53, 49, 255), outline=MINT, width=max(1, self.n(2)))
        arrow = [
            (center_x + self.n(u * math.cos(theta) - v * math.sin(theta)),
             center_y + self.n(u * math.sin(theta) + v * math.cos(theta)))
            for u, v in [(0, -8), (6, 6), (0, 3), (-6, 6)]
        ]
        draw.polygon(arrow, fill=CREAM)
        return art

    def render(self, path, kept, holds, speed, rate, fps):
        command = [
            "ffmpeg", "-v", "error", "-n", "-f", "rawvideo", "-pixel_format", "rgba",
            "-video_size", f"{self.width}x{self.height}", "-framerate", rate, "-i", "pipe:0",
            "-an", "-c:v", "ffv1", "-pix_fmt", "bgra", str(path),
        ]
        with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
            try:
                for first, last in kept:
                    for frame in range(first, last):
                        source_time = map_source_frame(frame, holds) * speed / fps
                        encoder.stdin.write(self.frame(source_time).tobytes())
            finally:
                encoder.stdin.close()
            if encoder.wait():
                raise subprocess.CalledProcessError(encoder.returncode, command)
