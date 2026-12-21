"""Preview gameplay events against source frames before encoding the episode."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from fractions import Fraction
import json
from pathlib import Path
from tempfile import TemporaryDirectory

from PIL import Image
from game_view import GameView
from render_project import grab_frame
from render_hud import inspect_source, plan_timeline


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("events", type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--load-state", type=Path)
    args = parser.parse_args()
    cfg = json.loads(args.events.read_text())
    if args.load_state:
        cfg["player"] = json.loads(args.load_state.read_text())
    root = args.events.resolve().parent
    source = root / cfg["source"]
    w, h, rate, duration = inspect_source(source)
    events, *_ = plan_timeline(cfg, duration, float(Fraction(rate)))
    if cfg.get("profile") != "v3":
        parser.error("Preview requires profile v3")
    view = GameView(cfg, root, events, w, h)
    targets = []
    for index, event in enumerate(events, 1):
        relative = event["duration"] * 0.5
        if "confirm_at" in event:
            relative = event["confirm_at"] + 0.08
        at = event["source_time"] + (
            0 if event.get("freeze", event["type"] == "dialogue") else relative * cfg.get("speed", 1.1)
        )
        name = f"{index:02d}-{event['type']}.jpg"
        targets.append((name, at, event["start"] + relative))
    args.output.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(prefix="game-preview-") as folder:

        def extract(item):
            name, at, _ = item
            path = Path(folder) / (name + ".png")
            grab_frame(source, at, path)
            return path

        with ThreadPoolExecutor(max_workers=3) as workers:
            for item, path in zip(targets, workers.map(extract, targets)):
                name, at, clock = item
                with Image.open(path) as frame:
                    shot = frame.convert("RGBA")
                shot.alpha_composite(view.frame(clock, at))
                with (args.output / name).open("xb") as file:
                    shot.convert("RGB").save(file, format="JPEG", quality=94, subsampling=0)


if __name__ == "__main__":
    main()
