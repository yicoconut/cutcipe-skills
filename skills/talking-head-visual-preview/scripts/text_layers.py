"""Cutcipe caption and topic layers. Local frame numbers use 30 fps."""

from functools import lru_cache
from math import exp

from PIL import Image, ImageDraw, ImageFilter, ImageFont


FPS = 30
LOOP_FRAMES = 150
TYPE_BOX = (96, 1160, 780, 160)
TOPIC_BOX = (72, 288, 828, 100)
BILINGUAL_BOX = (72, 1362, 828, 118)
MINT = (191, 243, 215)
NAVY = (21, 35, 56)


def progress(value):
    return max(0, min(1, value))


def clear_layer(box):
    return Image.new("RGBA", box[2:])


class CaptionLayers:
    def __init__(self, primary_font, secondary_font=None, *, primary_index=0, secondary_index=0):
        self.primary_font = (primary_font, primary_index)
        self.secondary_font = (secondary_font, secondary_index) if secondary_font else self.primary_font

    @lru_cache(maxsize=64)
    def font(self, size, *, secondary=False):
        path, index = self.secondary_font if secondary else self.primary_font
        return ImageFont.truetype(path, size, index=index)

    # Motion Prompt #006 · MIT License (c) 2026 Shohei Ohtaki
    # https://showheyohtaki.github.io/motion-prompt/#006
    def typewriter_frame(self, frame, text):
        """#054. The prompt types in, settles, and moves 70 px upward on exit."""
        layer = clear_layer(TYPE_BOX)
        if not 0 <= frame < LOOP_FRAMES:
            return layer
        if not text.strip() or "\n" in text:
            raise ValueError("Supply one nonempty line for the typewriter prompt")

        start, interval = 0.3, 0.2
        end = start + (len(text) - 1) * interval
        exit_start = end + 0.5
        if exit_start + 0.28 > LOOP_FRAMES / FPS:
            raise ValueError("Prompt is too long for the 5-second typewriter cycle")

        size, baseline = 64, 105
        advances = [self.font(size).getlength(char) + 2 for char in text]
        left = (layer.width - sum(advances) - 9) / 2
        if left < 16:
            raise ValueError("Prompt is too wide for the typewriter strip")
        seconds = frame / FPS
        leave = progress((seconds - exit_start) / 0.28)
        opacity = round(255 * (1 - leave))
        if opacity:
            ImageDraw.Draw(layer).rectangle(
                (0, 65, layer.width - 1, 148), fill=(*NAVY, round(178 * (1 - leave)))
            )

        ink = clear_layer(TYPE_BOX)
        draw = ImageDraw.Draw(ink)
        x = left
        for index, (char, advance) in enumerate(zip(text, advances)):
            age = seconds - (start + index * interval)
            if age < -1e-8:
                break
            scale = 1 + 0.35 * exp(-max(age, 0) * 16)
            draw.text(
                (x + advance / 2, baseline - 70 * leave), char,
                font=self.font(round(size * scale)), anchor="mm",
                fill=(255, 255, 255, opacity),
                stroke_width=2, stroke_fill=(12, 21, 32, opacity),
            )
            x += advance
        typing = start - 0.05 <= seconds < end + interval + 0.1
        if typing or seconds % 0.94 < 0.5:
            cursor = left if leave > 0.5 else x
            draw.rounded_rectangle(
                (cursor + 4, baseline - 22, cursor + 8, baseline + 21), 2, fill=(*MINT, 255)
            )
        return Image.alpha_composite(layer, ink)

    def topic_frame(self, frame, topics, badge):
        """#121. Use three topics to replace the line twice inside the 5-second cycle."""
        layer = clear_layer(TOPIC_BOX)
        if not 0 < frame < LOOP_FRAMES:
            return layer
        if not 1 <= len(topics) <= 3:
            raise ValueError("Supply one to three topic labels")
        topic = topics[min(len(topics) - 1, int(frame >= 51) + int(frame >= 99))]
        font = self.font(34)
        if any(not label.strip() or "\n" in label or font.getlength(label) > 744 for label in topics):
            raise ValueError("Each topic label must fit on one line")
        badge_font = self.font(23)
        if not badge.strip() or "\n" in badge or badge_font.getlength(badge) > 34:
            raise ValueError("The badge must fit in a 40 px square")

        enter = progress(frame / 6)
        leave = progress((frame - (LOOP_FRAMES - 6)) / 6)
        top = round(8 - 72 * ((1 - enter) ** 3 + leave ** 3))
        ImageDraw.Draw(layer).rounded_rectangle(
            (0, top + 4, layer.width - 1, top + 67), 13, fill=(0, 0, 0, 155)
        )
        layer = layer.filter(ImageFilter.GaussianBlur(12))
        draw = ImageDraw.Draw(layer)
        draw.rounded_rectangle((0, top, layer.width - 1, top + 63), 13, fill=(*NAVY, 218))
        draw.rounded_rectangle((12, top + 12, 51, top + 51), 7, fill=(*MINT, 255))
        draw.text((32, top + 32), badge, font=badge_font, anchor="mm", fill=(*NAVY, 255))
        draw.text((68, top + 32), topic, font=font, anchor="lm", fill=(255, 255, 255, 255))
        return layer

    @lru_cache(maxsize=64)
    def bilingual_pair(self, primary, secondary):
        lines = (
            (primary, self.font(52), 3, (252, 253, 255, 255)),
            (secondary, self.font(32, secondary=True), 2, (229, 235, 242, 255)),
        )
        measure = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
        bounds = []
        for word, font, stroke, _ in lines:
            if not word.strip() or "\n" in word:
                raise ValueError("Each language must have one nonempty line")
            bounds.append(measure.textbbox((0, 0), word, font=font, anchor="lt", stroke_width=stroke))

        width, max_height = BILINGUAL_BOX[2:]
        gap = 14
        height = sum(bottom - top for _, top, _, bottom in bounds) + gap
        if height + 10 > max_height or any(right - left > width for left, _, right, _ in bounds):
            raise ValueError("Split this bilingual cue into shorter phrases")

        patch = Image.new("RGBA", (width, height))
        draw = ImageDraw.Draw(patch)
        y = 0
        for (word, font, stroke, color), (left, top, right, bottom) in zip(lines, bounds):
            x = (width - (right - left)) // 2 - left
            draw.text((x, y - top), word, font=font, anchor="lt", fill=color,
                      stroke_width=stroke, stroke_fill=(12, 19, 29, 244))
            y += bottom - top + gap
        return patch

    def bilingual_frame(self, frame, start, end, primary, secondary):
        """#003. The two lines share an entrance, fade, and safe-area tile."""
        layer = clear_layer(BILINGUAL_BOX)
        if not start <= frame < end:
            return layer
        fade_frames = FPS * 0.18
        enter = progress((frame - start) / fade_frames)
        opacity = min(enter, progress((end - frame) / fade_frames))
        if not opacity:
            return layer
        patch = self.bilingual_pair(primary, secondary)
        if opacity < 1:
            patch = patch.copy()
            patch.putalpha(patch.getchannel("A").point([round(value * opacity) for value in range(256)]))
        layer.alpha_composite(patch, (0, round(10 * (1 - enter) ** 3)))
        return layer
