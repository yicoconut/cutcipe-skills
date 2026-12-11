#!/usr/bin/env python3
"""Arrange timeline screenshots in a timestamped preview card."""

import argparse
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


def make_card(entries):
    screenshots = []
    for timestamp, filename in entries:
        if not re.fullmatch(r"(?:[0-9]+:)?[0-9]{2}:[0-5][0-9](?:\.[0-9]{1,3})?", timestamp):
            raise ValueError(f"Invalid timestamp {timestamp!r}. Use MM:SS.mmm or HH:MM:SS.mmm.")
        with Image.open(filename) as source:
            screenshots.append((timestamp, ImageOps.exif_transpose(source).convert("RGB")))

    portrait_count = sum(image.height > image.width for _, image in screenshots)
    portrait = portrait_count > len(screenshots) / 2
    columns = min(3 if portrait else 2, len(screenshots))
    width, height = (384, 672) if portrait else (600, 360)
    gutter = 16
    label_height = 40
    rows = (len(screenshots) + columns - 1) // columns
    card = Image.new(
        "RGB",
        (
            columns * width + (columns + 1) * gutter,
            rows * (height + label_height) + (rows + 1) * gutter,
        ),
        "#171a20",
    )
    draw = ImageDraw.Draw(card)
    font = ImageFont.load_default(size=21)

    for index, (timestamp, screenshot) in enumerate(screenshots):
        row, column = divmod(index, columns)
        x = gutter + column * (width + gutter)
        y = gutter + row * (height + label_height + gutter)
        frame = ImageOps.pad(screenshot, (width, height), color="#101216")
        card.paste(frame, (x, y))
        draw.text((x + 8, y + height + 9), f"{index + 1:02d}   {timestamp}", font=font, fill="#f3f4f6")
    return card


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New PNG file")
    parser.add_argument(
        "--frame", nargs=2, action="append", required=True, metavar=("TIMECODE", "SCREENSHOT"),
        help="Repeat in timeline order",
    )
    args = parser.parse_args()

    try:
        card = make_card(args.frame)
        with args.output.open("xb") as output:
            card.save(output, format="PNG")
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
