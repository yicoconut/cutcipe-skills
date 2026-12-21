"""Render an original street-game HUD in a 1920x1080 reference canvas."""

from bisect import bisect_right
from functools import lru_cache
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

from game_state import initial_state
from navigator import Navigator

INK = "#11101e"
WHITE = "#fff9ec"
MINT = "#68efd1"
ORANGE = "#ff9164"
GOLD = "#ffce68"
PINK = "#ff91bd"
BLUE = "#94cfff"
FONTS = "/System/Library/Fonts/"
HEAD = ("Avenir Next Condensed.ttc", 9)
BOLD = ("Avenir Next Condensed.ttc", 0)
BODY = ("Avenir Next.ttc", 2)
SCRIPT = ("Supplemental/SignPainter.ttc", 1)
LABELS = {
    "mission": ("MISSION ACCEPTED", MINT),
    "checkpoint": ("CHECKPOINT", GOLD),
    "item": ("ITEM ACQUIRED", MINT),
    "achievement": ("ACHIEVEMENT UNLOCKED", GOLD),
    "photo": ("PHOTO SAVED", PINK),
    "area": ("AREA DISCOVERED", GOLD),
    "street_event": ("STREET EVENT", PINK),
    "waypoint": ("WAYPOINT SET", GOLD),
    "transaction": ("PURCHASE", MINT),
    "chapter": ("LATER THAT NIGHT", WHITE),
    "collectible": ("COLLECTIBLE FOUND", PINK),
    "xp": ("XP REWARD", GOLD),
}


@lru_cache(maxsize=384)
def face(style, size):
    return ImageFont.truetype(FONTS + style[0], size, index=style[1])


def text(draw, xy, value, size, color=WHITE, style=BOLD, anchor="lt", limit=None, stroke=0):
    value = str(value)
    while limit and size > 17 and draw.textlength(value, font=face(style, size)) > limit:
        size -= 1
    if limit and draw.textlength(value, font=face(style, size)) > limit + 1:
        raise ValueError(f"Shorten HUD copy: {value}")
    draw.text(
        xy,
        value,
        font=face(style, size),
        anchor=anchor,
        fill=color,
        stroke_width=stroke,
        stroke_fill=INK,
    )


def place(canvas, art, x, y, opacity=1):
    if opacity <= 0:
        return
    if opacity < 1:
        art = art.copy()
        art.putalpha(art.getchannel("A").point(lambda v: int(v * opacity)))
    canvas.alpha_composite(art, (round(x), round(y)))


def shade(width, height):
    band = Image.new("RGBA", (width, height), (12, 12, 24, 0))
    mask = Image.new("L", (width, 1))
    mask.putdata([round(225 * min(1, (1 - i / width) * 3) ** 1.6) for i in range(width)])
    band.putalpha(mask.resize(band.size))
    return band


def money(cents, mark):
    amount = f"{abs(cents) // 100:,}"
    if cents % 100:
        amount += f".{abs(cents) % 100:02}"
    return mark + amount


def draw_cash(draw, right, mark, before, state, elapsed):
    delta = state["cash_cents"] - before["cash_cents"]
    progress = min(1, elapsed / 0.7)
    amount = state["cash_cents"] - round(delta * (1 - progress) ** 3)
    text(draw, (right, 55), money(amount, mark), 51, style=HEAD, anchor="rt", stroke=3)
    if delta and elapsed < 2.2:
        text(
            draw,
            (right, 114),
            ("+" if delta > 0 else "−") + money(delta, mark),
            34,
            MINT if delta > 0 else ORANGE,
            HEAD,
            "rt",
            stroke=2,
        )


def toast(event, elapsed):
    kind = event["type"]
    label, accent = LABELS[kind]
    title = event.get("title", "")
    detail = event.get("detail", "")
    label = event.get("label", label)
    if event.get("progress"):
        label += "    " + event["progress"]
    if kind == "collectible" and "count" in event:
        detail = "  ·  ".join(filter(None, (detail, f"{event['count']}/{event['total']}")))
    if kind == "xp":
        title = f"+{event['amount']} XP"
        if event.get("show_total"):
            detail = f"{detail}   ·   {event['xp_total']:,} XP".strip(" ·")
    art = shade(610, 151)
    d = ImageDraw.Draw(art)
    d.rectangle((0, 0, 6, 150), fill=accent)
    text(d, (29, 17), label, 24, accent, BOLD, limit=468)
    text(d, (28, 49), title, 51, WHITE, HEAD, limit=490)
    if detail:
        text(d, (30, 107), detail, 24, WHITE, BODY, limit=495)
    if kind == "checkpoint":
        total = event["state_after"]["mission"]["goal"]
        if total <= 8:
            for i in range(total):
                left = 380 + i * 23
                d.polygon(
                    [(left, 31), (left + 7, 24), (left + 14, 31), (left + 7, 38)],
                    fill=accent if i < len(event["state_after"]["mission"]["completed"]) else "#585968",
                )
    return art


def menu(event, elapsed):
    options = event["options"]
    confirmed = elapsed >= event.get("confirm_at", math.inf)
    moved = elapsed >= event.get("move_at", 0)
    focus = event["selected_option"] if moved else event["focus_option"]
    header = event.get("label", event["title"])
    h = 76 + len(options) * 61
    art = Image.new("RGBA", (472, h))
    d = ImageDraw.Draw(art)
    text(d, (460, 5), header.upper(), 28, GOLD, BOLD, "rt", 425, 2)
    for index, option in enumerate(options, 1):
        y = 47 + (index - 1) * 61
        picked = index == focus and confirmed
        focused = index == focus and elapsed > 0.42
        color = INK if picked else WHITE
        width = min(470, max(245, round(d.textlength(option.upper(), font=face(BOLD, 33))) + 113))
        left = 470 - width
        d.rounded_rectangle(
            (left, y, 470, y + 53),
            radius=6,
            fill=MINT if picked else (13, 14, 24, 223 if focused else 155),
        )
        if focused:
            d.rectangle((left, y + 2, left + 5, y + 51), fill=WHITE if picked else GOLD)
        text(d, (398, y + 27), option.upper(), 33, color, BOLD, "rm", width - 100)
        d.ellipse((415, y + 6, 456, y + 47), outline=GOLD if focused and not picked else color, width=3)
        if picked:
            d.line([(425, y + 26), (433, y + 34), (446, y + 18)], fill=INK, width=4, joint="curve")
        else:
            text(d, (436, y + 26), "ABXY"[index - 1], 25, color, HEAD, "mm")
    return art


def phone(event, root, elapsed):
    call = event["type"] == "incoming_call"
    h = 198 if call else 158
    art = Image.new("RGBA", (518, h))
    d = ImageDraw.Draw(art)
    d.rounded_rectangle(
        (0, 0, 517, h - 1), radius=26, fill=(18, 19, 31, 238), outline="#767889", width=2
    )
    d.ellipse((22, 25, 104, 107), fill="#655074")
    title = event["title"]
    if event.get("portrait"):
        with Image.open(root / event["portrait"]) as photo:
            portrait = ImageOps.fit(photo.convert("RGB"), (82, 82))
        mask = Image.new("L", (82, 82))
        ImageDraw.Draw(mask).ellipse((0, 0, 81, 81), fill=255)
        art.paste(portrait, (22, 25), mask)
    else:
        text(d, (63, 65), title[:1].upper(), 45, WHITE, HEAD, "mm")
    text(
        d,
        (124, 23),
        event.get("label", "INCOMING CALL" if call else "NEW MESSAGE"),
        21,
        BLUE,
        BOLD,
        limit=360,
    )
    text(d, (123, 54), title, 36, WHITE, BOLD, limit=355)
    text(d, (124, 100), event.get("detail", ""), 23, WHITE, BODY, limit=365)
    if call:
        for i, label in enumerate(event["options"]):
            selected = (
                elapsed >= event.get("confirm_at", math.inf) and i + 1 == event["selected_option"]
            )
            focus = (
                event["selected_option"]
                if elapsed >= event.get("move_at", 0)
                else event["focus_option"]
            )
            left = 24 + 240 * i
            color = MINT if i == 0 else ORANGE
            d.rounded_rectangle(
                (left, 138, left + 223, 180),
                radius=20,
                outline=color,
                width=4 if focus == i + 1 else 1,
                fill=color if selected else INK,
            )
            text(d, (left + 112, 158), label.upper(), 23, INK if selected else color, BOLD, "mm", 193)
    return art


def counter(event, elapsed):
    picks = event["pickups"]
    index = max(0, bisect_right([p["at"] for p in picks], elapsed) - 1)
    current = picks[index]
    art = Image.new("RGBA", (430, 115))
    d = ImageDraw.Draw(art)
    d.rounded_rectangle((0, 0, 429, 114), radius=10, fill=(13, 12, 26, 214))
    text(d, (22, 15), event["title"].upper(), 23, PINK, BOLD, limit=279)
    text(d, (22, 52), current["title"], 34, style=HEAD, limit=293)
    text(d, (400, 44), f"{index + 1}/{len(picks)}", 45, GOLD, HEAD, "rm", 89)
    n = len(picks)
    for i in range(n):
        x = round(20 + i * 390 / n)
        d.rectangle(
            (x, 98, round(20 + (i + 1) * 390 / n) - 5, 103), fill=PINK if i <= index else "#555260"
        )
    return art


def result(event, elapsed, before):
    art = Image.new("RGBA", (1000, 242))
    d = ImageDraw.Draw(art)
    d.polygon([(34, 12), (983, 12), (960, 222), (9, 222)], fill=(17, 12, 32, 211))
    d.line([(45, 12), (980, 12)], fill=GOLD, width=4)
    state = event["state_after"]
    level = state["level"]
    text(d, (500, 35), event.get("label", "MISSION PASSED"), 93, GOLD, HEAD, "mt", 890, 2)
    text(d, (500, 128), event.get("detail", state["mission"]["title"]), 30, WHITE, BOLD, "mt", 865)
    earned = round(event["amount"] * (1 - (1 - min(1, elapsed / 0.72)) ** 3))
    level_text = f"LEVEL UP   {level}" if before["level"] < level else f"LV {level}"
    text(d, (500, 173), f"+{earned} XP     /     {level_text}", 34, MINT, HEAD, "mt")
    return art


def draw_marker(d, marker, source_time, w, h):
    points = marker["points"]
    if source_time < points[0][0] or source_time > points[-1][0]:
        return
    i = min(len(points) - 1, bisect_right([p[0] for p in points], source_time))
    ta, xa, ya = points[i - 1]
    tb, xb, yb = points[i]
    if tb - ta > marker.get("max_gap", 0.35):
        return
    t = (source_time - ta) / (tb - ta)
    x = round((xa + (xb - xa) * t) * w)
    y = round((ya + (yb - ya) * t) * h)
    if not (140 < x < w - 140 and 150 < y < h - 55):
        return
    top = y - 84 - round(3 * math.sin(5 * source_time))
    d.line((x, top + 16, x, y - 7), fill=INK, width=5)
    d.line((x, top + 16, x, y - 7), fill=GOLD, width=2)
    d.ellipse((x - 5, y - 5, x + 5, y + 5), fill=GOLD, outline=INK, width=2)
    for radius, color in ((22, INK), (18, GOLD), (11, INK)):
        d.polygon(
            [(x, top - radius), (x + radius, top), (x, top + radius), (x - radius, top)], fill=color
        )
    text(d, (x, top - 33), marker["title"].upper(), 28, WHITE, HEAD, "mb", 340, 3)


class GameView:
    def __init__(self, config, root, events, width, height):
        self.config = config
        self.events = events
        self.root = Path(root)
        self.starts = [e["start"] for e in events]
        self.initial = initial_state(config)
        self.map = Navigator(config["minimap"], root) if config.get("minimap") else None
        self.size = width, height
        self.scale = min(width / 1920, height / 1080)
        self.w, self.h = round(width / self.scale), round(height / self.scale)
        self.static = {}

    def frame(self, time, source_time, opening=False):
        canvas = Image.new("RGBA", (self.w, self.h))
        d = ImageDraw.Draw(canvas)
        count = bisect_right(self.starts, time + 1e-6) if not opening else 0
        last = self.events[count - 1] if count else None
        state = last["state_after"] if last else self.initial
        if self.map:
            art = self.map.frame(source_time, state)
            if art:
                scale = self.config["minimap"].get("size", 1.24) / 1.24
                if scale != 1:
                    art = art.resize(
                        (round(art.width * scale), round(art.height * scale)), Image.Resampling.LANCZOS
                    )
                place(canvas, art, 54, self.h - 54 - art.height)
        if self.config.get("cash"):
            before = self.events[count - 2]["state_after"] if count > 1 else self.initial
            draw_cash(
                d,
                self.w - 60,
                self.config["cash"].get("currency_symbol", "$"),
                before,
                state,
                time - last["start"] if last else 5,
            )
        if not opening:
            for marker in self.config.get("markers", []):
                draw_marker(d, marker, source_time, self.w, self.h)
        for index in range(count):
            event = self.events[index]
            elapsed = time - event["start"]
            remaining = event["duration"] - elapsed
            if remaining <= 0:
                continue
            opacity = min(1, max(0, elapsed / 0.16), remaining / 0.16)
            offset = round(35 * (1 - min(1, max(0, elapsed / 0.23))) ** 3)
            kind = event["type"]
            if kind == "xp" and event.get("complete"):
                prior = self.events[index - 1]["state_after"] if index else self.initial
                art = result(event, elapsed, prior)
                place(canvas, art, (self.w - art.width) / 2, self.h * 0.21 - offset, opacity)
                continue
            if event.get("presentation") == "prompt":
                art = Image.new("RGBA", (890, 78))
                pen = ImageDraw.Draw(art)
                text(pen, (445, 39), event["title"], 39, WHITE, BOLD, "mm", 835, 3)
                place(canvas, art, (self.w - art.width) / 2, self.h - 153, opacity)
                continue
            if kind == "chapter":
                art = Image.new("RGBA", (740, 170))
                pen = ImageDraw.Draw(art)
                text(
                    pen, (727, 6), event.get("label", "LATER THAT NIGHT"), 28, GOLD, BOLD, "rt", 680, 2
                )
                text(pen, (723, 48), event["title"], 83, WHITE, SCRIPT, "rt", 656, 3)
                place(canvas, art, self.w - 790 + offset, self.h - 240, opacity)
                continue
            if kind in ("incoming_call", "message"):
                art = phone(event, self.root, elapsed)
            elif event.get("options"):
                art = menu(event, elapsed)
            elif event.get("pickups"):
                art = counter(event, elapsed)
            else:
                if index not in self.static:
                    self.static[index] = toast(event, elapsed)
                art = self.static[index]
            top = event["position"].startswith("top")
            left = event["position"].endswith("left")
            x = 55 - offset if left else self.w - 55 - art.width + offset
            y = (64 if left else 171) if top else self.h - 60 - art.height
            if not top and left and self.map:
                y -= round(242 * self.config["minimap"].get("size", 1.24) / 1.24) + 18
            place(canvas, art, x, y, opacity)
            if kind == "photo" and elapsed < 0.18:
                d.rectangle(
                    (0, 0, self.w, self.h), fill=(255, 249, 236, round(132 * (1 - elapsed / 0.18)))
                )
            if event.get("objective") and not event.get("options") and kind != "message":
                text(d, (self.w / 2, self.h - 89), event["objective"], 34, WHITE, BOLD, "mm", 825, 3)
        return (
            canvas if canvas.size == self.size else canvas.resize(self.size, Image.Resampling.LANCZOS)
        )
