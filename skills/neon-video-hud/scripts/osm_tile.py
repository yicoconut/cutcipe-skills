"""Render a small, north-up OpenStreetMap XML extract as an original HUD basemap."""

import argparse
import math
from pathlib import Path
import xml.etree.ElementTree as ET

from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 882, 516


def tags(element):
    return {tag.attrib["k"]: tag.attrib["v"] for tag in element.findall("tag")}


def project(bounds, lon, lat):
    west, south, east, north = bounds
    return (lon - west) / (east - west), (north - lat) / (north - south)


def read_extract(source, bounds=None):
    root = ET.parse(source).getroot()
    if bounds is None:
        extent = root.find("bounds")
        if extent is None:
            raise ValueError("This extract needs bounds: west south east north.")
        bounds = tuple(float(extent.attrib[k]) for k in ("minlon", "minlat", "maxlon", "maxlat"))
    if bounds[0] >= bounds[2] or bounds[1] >= bounds[3]:
        raise ValueError("Invalid map bounds.")

    nodes = {node.attrib["id"]: (float(node.attrib["lon"]), float(node.attrib["lat"]))
             for node in root.findall("node")}
    features = []
    for way in root.findall("way"):
        data = tags(way)
        if not any(key in data for key in ("highway", "building", "leisure", "landuse")):
            continue
        coords = [nodes[ref.attrib["ref"]] for ref in way.findall("nd") if ref.attrib["ref"] in nodes]
        if len(coords) >= 2:
            features.append((data, coords))
    if not any("highway" in data for data, _ in features):
        raise ValueError("The extract contains no highway features.")
    return bounds, features


def render(source, output, bounds, navigation=False):
    bounds, features = read_extract(source, bounds)
    factor = 3 if navigation else 1
    image = Image.new("RGB", (WIDTH*factor, HEIGHT*factor), (45, 45, 57) if navigation else (31, 40, 37))
    painter = ImageDraw.Draw(image)

    def pixels(coords):
        projected = [project(bounds, x, y) for x, y in coords]
        return [(x * WIDTH * factor, y * HEIGHT * factor) for x, y in projected]

    for style, color in (("landuse", (38, 49, 43)), ("leisure", (42, 58, 43)), ("building", (57, 66, 58))):
        for data, coords in features:
            if style in data and "highway" not in data and len(coords) > 3:
                if style == "leisure" and data[style] not in {"park", "garden", "pitch", "playground"}:
                    continue
                if navigation:
                    shade = {"building": (82, 81, 93), "landuse": (61, 62, 74), "leisure": (75, 107, 86)}
                    painter.polygon(pixels(coords), fill=shade[style], outline=(103, 99, 111), width=2)
                else:
                    painter.polygon(pixels(coords), fill=color, outline=(65, 77, 69))

    roads = {
        "service": (6, (56, 69, 66)),
        "footway": (4, (73, 83, 77)),
        "pedestrian": (11, (86, 101, 91)),
        "path": (4, (73, 83, 77)),
        "residential": (15, (108, 121, 112)),
        "unclassified": (15, (108, 121, 112)),
        "tertiary": (20, (131, 141, 127)),
        "secondary": (26, (147, 153, 133)),
        "primary": (29, (164, 162, 138)),
    }
    if navigation:
        roads.update({"trunk": (26, (190,185,160)), "cycleway": (3, (95,105,101)),
                      "steps": (3, (99,104,105)), "living_street": (9, (111,122,117))})
    layers = sorted(
        [(roads[data["highway"]], data, pixels(coords)) for data, coords in features if data.get("highway") in roads],
        key=lambda layer: layer[0][0],
    )
    if navigation:
        for outer in (True,False):
            for (width, _), _, points in layers:
                color = (32,32,46) if outer else (202,201,192) if width>=14 else (131,132,140)
                painter.line(points, fill=color, width=round(width*1.85)+(6 if outer else 0), joint="curve")
        image.save(output)
        return

    for (width, color), _, points in layers:
        painter.line(points, fill=(33, 44, 40), width=width + 6, joint="curve")
        painter.line(points, fill=color, width=width, joint="curve")

    font_path = "/System/Library/Fonts/Avenir Next.ttc"
    named = {"Hollywood Boulevard": "Hollywood Blvd", "North Highland Avenue": "N Highland Ave",
             "North Orange Drive": "N Orange Dr", "Hawthorn Avenue": "Hawthorn Ave"}
    written = set()
    for _, data, points in sorted(layers, key=lambda layer: -sum(
            math.dist(a, b) for a, b in zip(layer[2], layer[2][1:]))):
        name = data.get("name")
        if name not in named or name in written:
            continue
        choices = [(a, b) for a, b in zip(points, points[1:])
                   if 45 < (a[0] + b[0]) / 2 < WIDTH - 45 and 28 < (a[1] + b[1]) / 2 < HEIGHT - 28]
        if not choices:
            continue
        a, b = max(choices, key=lambda edge: math.dist(*edge))
        cx, cy = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        if name == "Hollywood Boulevard":
            cy -= 33
        font = ImageFont.truetype(font_path, 30, index=2)
        label = Image.new("RGBA", (390, 52))
        ImageDraw.Draw(label).text((195, 26), named[name], font=font, anchor="mm",
                                   fill=(239, 240, 223), stroke_width=2, stroke_fill=(38, 48, 43))
        angle = -math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        if angle < -90 or angle > 90:
            angle += 180
        label = label.rotate(angle, expand=True, resample=Image.Resampling.BICUBIC)
        image.paste(label, (round(cx - label.width / 2), round(cy - label.height / 2)), label)
        written.add(name)
    image.save(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--bounds", nargs=4, type=float, metavar=("W", "S", "E", "N"))
    parser.add_argument("--navigation", action="store_true", help="High-resolution streets without baked-in labels")
    args = parser.parse_args()
    render(args.source, args.output, args.bounds, args.navigation)
