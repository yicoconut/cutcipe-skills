#!/usr/bin/env python3
"""Reusable portrait video-call overlay and yellow person-outline treatment."""

import argparse
from functools import lru_cache
import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageColor, ImageDraw, ImageFilter, ImageFont


HERE = Path(__file__).resolve().parent
AVATAR_GLOW_PAD = 16


class Stamp:
    def __init__(self, layer):
        rgba = np.asarray(layer)
        self.color = np.ascontiguousarray(rgba[:, :, 2::-1])
        self.alpha = rgba[:, :, 3].astype(np.float32) / 255
        self.inverse = 1 - self.alpha

    def paint(self, image, x, y):
        h, w = self.alpha.shape
        left, top = max(0, x), max(0, y)
        right, bottom = min(image.shape[1], x + w), min(image.shape[0], y + h)
        if left >= right or top >= bottom:
            return
        sx, sy = slice(left - x, right - x), slice(top - y, bottom - y)
        target = image[top:bottom, left:right]
        cv2.blendLinear(self.color[sy, sx], target, self.alpha[sy, sx], self.inverse[sy, sx], dst=target)


@lru_cache(maxsize=8)
def rounded_mask(w, h, r):
    matte = Image.new("L", (w, h))
    ImageDraw.Draw(matte).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255)
    return np.asarray(matte)


def cover(crop, width, height):
    current_height, current_width = crop.shape[:2]
    if current_width * height > current_height * width:
        fit_width = round(current_height * width / height)
        left = (current_width - fit_width) // 2
        crop = crop[:, left:left + fit_width]
    else:
        fit_height = round(current_width * height / width)
        top = (current_height - fit_height) // 2
        crop = crop[top:top + fit_height]
    return cv2.resize(crop, (width, height), interpolation=cv2.INTER_LINEAR)


@lru_cache(maxsize=8)
def fillet_kernel(radius_px):
    # The stroke is evaluated at half resolution.
    radius = max(1, round(radius_px / 2))
    size = 2 * radius + 1
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (size, size))


def round_path(path):
    if len(path) < 3:
        return path
    original = path
    path = cv2.approxPolyDP(path.astype(np.float32), 1.65, False).reshape(-1, 2)
    if len(path) < 3:
        return original
    for _ in range(3):
        inner = np.empty((2 * (len(path) - 1), 2), dtype=np.float32)
        inner[0::2] = .75 * path[:-1] + .25 * path[1:]
        inner[1::2] = .25 * path[:-1] + .75 * path[1:]
        path = np.vstack((path[0], inner, path[-1]))
    return np.rint(path).astype(np.int32)


def outline_paths(silhouette):
    contours, _ = cv2.findContours(silhouette, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    if not contours:
        return ()
    points = max(contours, key=cv2.contourArea).reshape(-1, 2)
    middle = np.flatnonzero((points[:, 0] > silhouette.shape[1] * .22)
                            & (points[:, 0] < silhouette.shape[1] * .76))
    start = middle[np.argmin(points[middle, 1])] if len(middle) else int(np.argmin(points[:, 1]))
    shoulder = min(silhouette.shape[0] - 1, points[start, 1] + round(silhouette.shape[0] * .43))
    offsets = np.arange(len(points))
    sides = []
    for direction in (-1, 1):
        path = points[(start + offsets * direction) % len(points)]
        ends = np.flatnonzero(path[:, 1] >= shoulder)
        sides.append(round_path(path[:ends[0] + 1] if len(ends) else path))
    return sides


def point_at(path, lengths, distance):
    return np.array([np.interp(distance, lengths, path[:, axis]) for axis in range(2)])


def offset_path(path, gradient_x, gradient_y, distance):
    x, y = path[:, 0], path[:, 1]
    normals = -np.column_stack((gradient_x[y, x], gradient_y[y, x]))
    magnitude = np.linalg.norm(normals, axis=1)
    normals[magnitude < 1e-5] = (0, -1)
    magnitude = np.maximum(np.linalg.norm(normals, axis=1), 1e-5)
    return path + distance * normals / magnitude[:, None]


def paint_dashes(layer, path, progress, width, dash, gap, flow):
    lengths = np.concatenate(([0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))))
    unique = np.concatenate(([True], np.diff(lengths) > 1e-6))
    path, lengths = path[unique], lengths[unique]
    visible = lengths[-1] * progress
    spacing = dash + gap
    phase = flow % spacing
    for start in np.arange(phase - spacing, visible + 1e-7, spacing):
        a, b = max(0, start), min(visible, start + dash)
        if b < a:
            continue
        body = path[(lengths > a) & (lengths < b)]
        vertices = np.vstack((point_at(path, lengths, a), body, point_at(path, lengths, b)))
        vertices = np.rint(vertices * 16).astype(np.int32)
        cv2.polylines(layer, [vertices], False, 255, width, cv2.LINE_AA, shift=4)
        for end in (vertices[0], vertices[-1]):
            cv2.circle(layer, tuple(map(int, end)), width * 8, 255, -1, cv2.LINE_AA, shift=4)


def intersects(a, b):
    return max(a[0], b[0]) < min(a[2], b[2]) and max(a[1], b[1]) < min(a[3], b[3])


class PhoneCall:
    def __init__(self, settings):
        self.settings = settings
        self.width, self.height = settings["canvas"]
        self.accent = ImageColor.getrgb(settings["accent"])
        self.bgr = self.accent[::-1]
        self.surface = ImageColor.getrgb(settings["surface"])
        self.light = ImageColor.getrgb(settings["text"])
        avatar = settings["avatar"]
        self.aw, self.ah, self.ar = avatar["width"], avatar["height"], avatar["radius"]
        self.ax, self.ay = self.width - avatar["right"] - self.aw, avatar["top"]
        label = settings["label"]
        self.lw, self.lh = label["width"], label["height"]
        self.lx = self.ax - label["gap"] - self.lw
        self.ly = self.ay + label["top_offset"]
        self.metadata = Stamp(self.metadata_layer())
        self.avatar_glow = Stamp(self.avatar_glow_layer())
        self.avatar_mask = rounded_mask(self.aw - 6, self.ah - 6, self.ar - 3)
        self.assert_clear(())

    def element_bounds(self, *, swept=False):
        shift = -self.settings["entry_distance_px"] if swept else 0
        p = AVATAR_GLOW_PAD
        return {
            "caller label": (max(0, self.lx + shift), self.ly, self.lx + self.lw, self.ly + self.lh),
            "avatar and glow": (max(0, self.ax + shift - p), max(0, self.ay - p),
                                min(self.width, self.ax + self.aw + p), min(self.height, self.ay + self.ah + p)),
        }

    def assert_clear(self, occupied):
        avatar_on_canvas = self.ax - self.settings["entry_distance_px"] >= 0 and self.ax + self.aw <= self.width
        label_on_canvas = self.lx - self.settings["entry_distance_px"] >= 0 and self.lx + self.lw <= self.width
        vertically_fitted = 0 <= self.ay < self.ay + self.ah <= self.height and 0 <= self.ly < self.ly + self.lh <= self.height
        if not (avatar_on_canvas and label_on_canvas and vertically_fitted):
            raise ValueError("Call elements pass outside the frame")
        label, avatar = self.element_bounds().values()
        if intersects(label, avatar):
            raise ValueError("Caller label and avatar glow overlap")
        for call_name, bounds in self.element_bounds(swept=True).items():
            for layer_name, other in occupied:
                if intersects(bounds, other):
                    raise ValueError(f"{call_name} overlaps {layer_name}")

    def fitted_font(self, text, start, available):
        font = ImageFont.truetype(self.settings["font_path"], start, index=self.settings["font_index"])
        while font.getlength(text) > available and start > 15:
            start -= 1
            font = ImageFont.truetype(self.settings["font_path"], start, index=self.settings["font_index"])
        if font.getlength(text) > available:
            raise ValueError("Call text does not fit the label area")
        return font

    def metadata_layer(self):
        w, h = self.lw, self.lh
        layer = Image.new("RGBA", (w, h))
        draw = ImageDraw.Draw(layer)
        draw.rounded_rectangle((0, 0, w - 1, h - 1), 21, fill=(*self.surface, 230),
                               outline=(246, 250, 255, 33), width=1)
        draw.rounded_rectangle((w - 76, 2, w - 24, 4), 2, fill=(*self.accent, 218))

        title, status = self.settings["title"], self.settings["status"]
        title_font = self.fitted_font(title, 45, w - 44)
        status_font = self.fitted_font(status, 27, w - 77)
        right = w - 22
        draw.text((right, 48), title, font=title_font, anchor="rm", fill=(*self.light, 255))
        draw.text((right, 87), status, font=status_font, anchor="rm", fill=(223, 232, 241, 235))

        # A small camera glyph anchors the status line.
        x = round(right - status_font.getlength(status) - 36)
        draw.rounded_rectangle((x, 80, x + 14, 93), 3, outline=(*self.accent, 255), width=2)
        draw.line([(x + 14, 84), (x + 21, 81), (x + 21, 92), (x + 14, 89)],
                  fill=(*self.accent, 255), width=2)
        return layer

    def avatar_glow_layer(self):
        pad = AVATAR_GLOW_PAD
        layer = Image.new("RGBA", (self.aw + pad * 2, self.ah + pad * 2))
        bounds = (pad, pad, pad + self.aw - 1, pad + self.ah - 1)
        ImageDraw.Draw(layer).rounded_rectangle(bounds, self.ar, outline=(*self.accent, 187), width=5)
        layer = layer.filter(ImageFilter.GaussianBlur(7))
        solid = Image.new("RGBA", layer.size)
        ImageDraw.Draw(solid).rounded_rectangle(bounds, self.ar, fill=(*self.surface, 255),
                                               outline=(*self.accent, 239), width=2)
        return Image.alpha_composite(layer, solid)

    def slide(self, seconds):
        progress = min(1, max(0, seconds / self.settings["entry_seconds"]))
        return round(-self.settings["entry_distance_px"] * (1 - progress) ** 3)

    def paint(self, image, portrait, seconds):
        shift = self.slide(seconds)
        self.metadata.paint(image, self.lx + shift, self.ly)
        self.avatar_glow.paint(image, self.ax + shift - AVATAR_GLOW_PAD, self.ay - AVATAR_GLOW_PAD)
        x, y = self.ax + shift + 3, self.ay + 3
        w, h = self.aw - 6, self.ah - 6
        cv2.copyTo(cover(portrait, w, h), self.avatar_mask, image[y:y+h, x:x+w])

    def person_rim(self, image, mask, strength=1.0, *, seconds=None):
        rim = self.settings["rim"]
        duration = rim["draw_seconds"]
        bloom_time = rim["bloom_seconds"]
        elapsed = duration + bloom_time if seconds is None else max(0, seconds)
        progress = min(1, elapsed / duration)
        bloom = min(1, max(0, (elapsed - duration) / bloom_time))
        bloom = bloom * bloom * (3 - 2 * bloom)

        small = cv2.resize(mask, (mask.shape[1] // 2, mask.shape[0] // 2), interpolation=cv2.INTER_AREA)
        small = cv2.GaussianBlur(small, (0, 0), 2.65)
        offset = max(0, round(rim["lift_px"] / 2))
        raised = np.zeros_like(small)
        if offset:
            raised[:-offset] = small[offset:]
        outline = np.maximum(raised, small)
        silhouette = (outline >= 146).astype(np.uint8)
        kernel = fillet_kernel(rim["fillet_radius_px"])
        silhouette = cv2.morphologyEx(silhouette, cv2.MORPH_CLOSE, kernel)
        silhouette = cv2.morphologyEx(silhouette, cv2.MORPH_OPEN, kernel)
        paths = outline_paths(silhouette)
        if not paths:
            return image.copy()
        smooth = cv2.GaussianBlur(silhouette.astype(np.float32), (0, 0), 2.7)
        gradient_x = cv2.Sobel(smooth, cv2.CV_32F, 1, 0, ksize=3)
        gradient_y = cv2.Sobel(smooth, cv2.CV_32F, 0, 1, ksize=3)
        strokes = np.zeros(small.shape, dtype=np.uint8)
        half_width = round(rim["width_px"] / 2)
        for trace in paths:
            track = offset_path(trace, gradient_x, gradient_y, rim["width_px"] / 4)
            paint_dashes(strokes, track, progress, half_width, rim["dash_px"] / 2,
                         rim["gap_px"] / 2, elapsed * rim["dash_speed_px_s"] / 2)

        core = strokes.astype(np.float32) / 255
        radius = 3 + (rim["feather_px"] / 2 - 3) * bloom
        halo = cv2.GaussianBlur(core, (0, 0), radius)
        exterior = np.clip((224 - small.astype(np.float32)) / 200, 0, 1)
        weight = np.clip((.91 * core + (.10 + .41 * bloom) * halo) * exterior * strength, 0, .97)
        weight = cv2.resize(weight, (mask.shape[1], mask.shape[0]), interpolation=cv2.INTER_LINEAR)
        weight *= (255 - mask).astype(np.float32) / 255
        glow = np.full_like(image, self.bgr)
        return cv2.blendLinear(glow, image, weight, 1 - weight)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("avatar", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--config", type=Path, default=HERE / "phonecall.json")
    parser.add_argument("--background", type=Path, help="Optional recording still, fitted to canvas width below the call")
    args = parser.parse_args()

    call = PhoneCall(json.loads(args.config.read_text()))
    avatar = cv2.imread(str(args.avatar))
    if avatar is None:
        parser.error(f"Could not read {args.avatar}")
    background = np.full((call.height, call.width, 3), call.surface[::-1], dtype=np.uint8)
    if args.background:
        recording = cv2.imread(str(args.background))
        if recording is None:
            parser.error(f"Could not read {args.background}")
        original_height, original_width = recording.shape[:2]
        height = round(original_height * call.width / original_width)
        top = max(round(call.height * .325), max(rect[3] for rect in call.element_bounds().values()) + 18)
        if top + height > call.height:
            parser.error("A width-fit recording exceeds the space below the call")
        call.assert_clear([("recording", (0, top, call.width, top + height))])
        if original_width != call.width:
            interpolation = cv2.INTER_AREA if original_width > call.width else cv2.INTER_LINEAR
            recording = cv2.resize(recording, (call.width, height), interpolation=interpolation)
        background[top:top + height] = recording
    call.paint(background, avatar, call.settings["entry_seconds"])
    if not cv2.imwrite(str(args.output), background):
        parser.error(f"Could not write {args.output}")


if __name__ == "__main__":
    main()
