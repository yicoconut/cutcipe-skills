"""Rank shot candidates or track a reviewed target in source time with optical flow."""

import argparse
import json
import math
from pathlib import Path
import subprocess

import cv2
import numpy as np

from render_hud import inspect_source


def frames(source, start, end, rate, width):
    w, h, _, _ = inspect_source(source)
    height = round(width * h / w / 2) * 2
    command = [
        "ffmpeg",
        "-v",
        "error",
        "-ss",
        str(start),
        "-threads",
        "3",
        "-i",
        str(source),
        "-t",
        str(end - start),
        "-map",
        "0:V:0",
        "-an",
        "-vf",
        f"fps={rate},scale={width}:{height}:flags=area,format=gray",
        "-f",
        "rawvideo",
        "-",
    ]
    with subprocess.Popen(command, stdout=subprocess.PIPE) as proc:
        try:
            while data := proc.stdout.read(width * height):
                yield np.frombuffer(data, np.uint8).reshape(height, width)
        except GeneratorExit:
            # Only the read-only frame decoder is stopped when tracking loses its seed.
            proc.kill()
            proc.wait()
            raise
        finally:
            proc.stdout.close()
        if proc.wait():
            raise subprocess.CalledProcessError(proc.returncode, command)


def candidates(source, duration, window):
    """Use sharpness, motion and settling as proxies. Semantic scores come from shot review."""
    rate = 4
    samples = []
    last = None
    for current in frames(source, 0, duration, rate, 320):
        sharpness = cv2.Laplacian(current, cv2.CV_32F).var()
        motion = 0 if last is None else cv2.absdiff(current, last).mean()
        samples.append((float(sharpness), float(motion)))
        last = current
    if not samples:
        raise ValueError("No video frames decoded")
    features = np.array(samples)
    features /= np.maximum(1, np.percentile(features, 90, axis=0))
    scores = []
    stride = max(2, round(rate * window))
    for first in range(0, len(samples), max(1, stride // 2)):
        section = features[first : first + stride]
        if len(section) < stride // 2 and first:
            break
        sharp, motion = section.T
        clear = min(1.0, np.median(sharp))
        action = min(1.0, np.percentile(motion, 75))
        settle = np.clip(1 - np.median(motion[-rate:]), 0, 1)
        peak = np.argmax(sharp - 0.35 * motion)
        scores.append(
            {
                "start": first / rate,
                "end": min(duration, (first + len(section)) / rate),
                "inspect_at": float((first + peak) / rate),
                "visual_score": round(float(0.45 * clear + 0.30 * action + 0.25 * settle), 3),
            }
        )
    return sorted(scores, key=lambda row: -row["visual_score"])


def track(source, start, end, x, y, radius):
    """Follow a seed only while enough round-trip feature matches agree."""
    rate = 15
    sequence = frames(source, start, end, rate, 720)
    previous = next(sequence)
    h, w = previous.shape
    center = np.array([x * w, y * h], np.float32)
    points = [[start, x, y]]
    for i, current in enumerate(sequence, 1):
        mask = np.zeros_like(previous)
        cv2.circle(mask, tuple(center.astype(int)), round(radius * w), 255, -1)
        features = cv2.goodFeaturesToTrack(previous, 65, 0.012, 4, mask=mask)
        if features is None or len(features) < 6:
            break
        moved, forward, _ = cv2.calcOpticalFlowPyrLK(previous, current, features, None)
        back, reverse, _ = cv2.calcOpticalFlowPyrLK(current, previous, moved, None)
        good = (forward & reverse).ravel().astype(bool)
        good &= np.linalg.norm(back - features, axis=2).ravel() < 1.4
        if good.sum() < 6:
            break
        matrix, inliers = cv2.estimateAffinePartial2D(
            features[good], moved[good], ransacReprojThreshold=2.5
        )
        if matrix is None or inliers.sum() < 5 or inliers.mean() < 0.54:
            break
        projected = matrix[:, :2] @ center + matrix[:, 2]
        if np.linalg.norm(projected - center) > w * 0.14:
            break
        if not (0 < projected[0] < w and 0 < projected[1] < h):
            break
        center = projected
        points.append(
            [round(start + i / rate, 4), round(float(center[0] / w), 5), round(float(center[1] / h), 5)]
        )
        previous = current
    sequence.close()
    return {"points": points, "lost": end - points[-1][0] > 1.6 / rate}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--track", type=float, nargs=4, metavar=("FROM", "TO", "X", "Y"))
    parser.add_argument("--radius", type=float, default=0.065)
    parser.add_argument("--window", type=float, default=3)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    _, _, _, duration = inspect_source(args.source)
    if args.track:
        start, end, x, y = args.track
        if not (0 <= start < end <= duration and 0 < x < 1 and 0 < y < 1 and 0 < args.radius < 1):
            parser.error("Check source range and normalized coordinates.")
        result = track(args.source, start, end, x, y, args.radius)
    else:
        if not math.isfinite(args.window) or args.window < 1:
            parser.error("Use a window of at least one second.")
        result = candidates(args.source, duration, args.window)
    data = json.dumps(result, indent=2)
    if args.output:
        with args.output.open("x") as file:
            file.write(data + "\n")
    else:
        print(data)


if __name__ == "__main__":
    main()
