"""A player-centred navigation viewport over an attributed street raster."""

from functools import lru_cache
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

from minimap import PlayerTrack, coordinate

INK = "#11111f"
ROUTE = "#ffd15d"
MINT = "#67efc6"
WHITE = "#fff9e9"


@lru_cache(maxsize=32)
def font(size):
    return ImageFont.truetype("/System/Library/Fonts/Avenir Next Condensed.ttc", size, index=0)


class Navigator:
    def __init__(self, config, root):
        self.config = config
        self.track = PlayerTrack(config.get("player", []))
        self.tile = Image.open(Path(root) / config["tile"]).convert("RGB")
        self.route = [coordinate(p) for p in config.get("route", [])]
        if len(self.route) < 2 or not self.track.points:
            raise ValueError("V3 navigation needs a route and a timed player track.")
        self.stops = config.get("stops", [{"source_time": 0, "index": len(self.route) - 1}])
        if not self.stops or any(not 0 <= s["index"] < len(self.route) for s in self.stops):
            raise ValueError("Each navigation stop needs a valid route index.")
        if any(a["source_time"] >= b["source_time"] for a, b in zip(self.stops, self.stops[1:])):
            raise ValueError("Sort navigation stops by source time")
        self.zoom = config.get("zoom", 1.42)
        if not 0.1 <= self.zoom <= 12:
            raise ValueError("Navigation zoom must be between .1 and 12")

    def remaining(self, x, y, end):
        best = float("inf")
        nearest = 0
        for index, ((ax, ay), (bx, by)) in enumerate(zip(self.route[:end], self.route[1 : end + 1])):
            dx, dy = bx - ax, by - ay
            t = max(0, min(1, ((x - ax) * dx + (y - ay) * dy) / max(1e-9, dx * dx + dy * dy)))
            dist = math.hypot(x - ax - t * dx, y - ay - t * dy)
            if dist < best:
                best, nearest = dist, index + 1
        return self.route[nearest : end + 1]

    def frame(self, source_time, state):
        player = self.track.at(source_time)
        if player is None:
            return None
        x, y, heading = player
        stop = next((s for s in reversed(self.stops) if s["source_time"] <= source_time), None)
        angle = math.radians(heading if self.config.get("rotate", True) else 0)
        c, s = math.cos(angle), math.sin(angle)
        tw, th = self.tile.size
        w, h = 386, 218
        cx, cy = w // 2, round(h * 0.56)
        zoom = self.zoom * 882 / tw
        a, b = c / zoom, s / zoom
        affine = (a, -b, x * tw - a * cx + b * cy, b, a, y * th - b * cx - a * cy)
        result = Image.new("RGBA", (w + 8, h + 24), (9, 10, 22, 223))
        view = self.tile.transform(
            (w, h), Image.Transform.AFFINE, affine, Image.Resampling.BILINEAR, fillcolor="#25302d"
        )
        result.paste(view, (4, 4))
        draw = ImageDraw.Draw(result)
        cx += 4
        cy += 4

        def point(p):
            dx, dy = (p[0] - x) * tw * zoom, (p[1] - y) * th * zoom
            return (round(cx + c * dx + s * dy), round(cy - s * dx + c * dy))

        if stop and stop.get("active", True) and state.get("mission", {}).get("active", True):
            index = stop["index"]
            route = [(cx, cy)] + [point(p) for p in self.remaining(x, y, index)]
            if len(route) > 1:
                for width, color in ((11, INK), (6, ROUTE)):
                    draw.line(route, fill=color, width=width, joint="curve")
            u, v = point(self.route[index])
            factor = max(
                1, abs(u - cx) / (w / 2 - 23), abs(v - cy) / (cy - 22 if v < cy else h - cy - 19)
            )
            u, v = round(cx + (u - cx) / factor), round(cy + (v - cy) / factor)
            if math.hypot(u - cx, v - cy) > 22:
                draw.polygon(
                    [(u, v - 14), (u + 13, v), (u, v + 14), (u - 13, v)],
                    fill=ROUTE,
                    outline=INK,
                    width=3,
                )
                draw.ellipse((u - 3, v - 3, u + 3, v + 3), fill=INK)
        for poi in self.config.get("places", []):
            u, v = point(coordinate(poi["xy"]))
            if 23 < u < w - 18 and 24 < v < h - 27 and math.hypot(u - cx, v - cy) > 33:
                draw.ellipse((u - 13, v - 13, u + 13, v + 13), fill=INK, outline=WHITE, width=2)
                draw.text((u, v), poi["symbol"], font=font(17), fill=WHITE, anchor="mm")
        rot = math.radians(heading) - angle
        arrow = [
            (
                round(cx + i * math.cos(rot) - j * math.sin(rot)),
                round(cy + i * math.sin(rot) + j * math.cos(rot)),
            )
            for i, j in [(0, -20), (15, 15), (0, 8), (-15, 15)]
        ]
        draw.polygon(arrow, fill="white", outline=INK, width=3)
        draw.rounded_rectangle((w - 37, 13, w - 6, 44), radius=15, fill=INK)
        draw.text((w - 21, 28), "N", fill=WHITE, font=font(18), anchor="mm")
        nx, ny = w - 21 - round(16 * s), 28 - round(16 * c)
        draw.ellipse((nx - 3, ny - 3, nx + 3, ny + 3), fill=ROUTE)
        streets = self.config.get("streets", [])
        street = next(
            (row["name"] for row in reversed(streets) if row["source_time"] <= source_time), None
        )
        if street:
            draw.text(
                (14, 14),
                street,
                font=font(21),
                fill=WHITE,
                anchor="lt",
                stroke_width=2,
                stroke_fill=INK,
            )
        draw.rectangle((4, h - 18, w + 3, h + 3), fill=(12, 15, 23, 225))
        draw.text(
            (10, h - 7), self.config.get("attribution", ""), font=font(15), fill=WHITE, anchor="lm"
        )
        draw.rectangle((1, 1, w + 6, h + 6), outline=INK, width=4)
        draw.rectangle((0, h + 5, w + 7, h + 23), fill=INK)
        for left, field, color in ((5, "health", MINT), (w // 2 + 7, "stamina", "#70befd")):
            width = w // 2 - 7
            draw.rectangle((left, h + 9, left + width, h + 18), fill="#455261")
            if state[field]:
                draw.rectangle(
                    (left, h + 9, left + round(width * state[field] / 100), h + 18), fill=color
                )
        return result
