"""Short original cues synthesized locally on the conformed edit timeline."""

import math
import wave
import numpy as np

RATE = 48000
# (offset, frequency, length, peak, end frequency)
SOUNDS = {
    "mission": [(0, 155, 0.37, 0.18, 75), (0.09, 440, 0.24, 0.09, 440), (0.21, 660, 0.36, 0.09, 660)],
    "focus": [(0, 650, 0.055, 0.104, 360)],
    "confirm": [(0, 550, 0.09, 0.12, 660), (0.058, 990, 0.20, 0.10, 990)],
    "open": [(0, 200, 0.17, 0.105, 480)],
    "waypoint": [(0, 550, 0.24, 0.09, 550), (0.09, 825, 0.26, 0.09, 825)],
    "message": [(0, 831, 0.19, 0.10, 831), (0.09, 988, 0.32, 0.09, 988)],
    "incoming_call": [
        (t + i * 0.10, f, 0.17, 0.10, f) for t in (0, 0.96) for i, f in enumerate((660, 880, 1100))
    ],
    "photo": [(0, 1100, 0.043, 0.18, 110), (0.065, 590, 0.048, 0.15, 100)],
    "transaction": [(0, 1397, 0.28, 0.10, 1397), (0.06, 1760, 0.25, 0.08, 1760)],
    "xp": [(0, 165, 0.57, 0.18, 82.5)]
    + [(i * 0.117, f, 0.77, 0.10, f) for i, f in enumerate((330, 415.3, 494, 660, 830.6))],
}
for name in ("checkpoint", "area", "achievement", "item", "collectible"):
    SOUNDS[name] = SOUNDS["waypoint"]


def cues(events):
    for event in events:
        start = event["start"]
        if event.get("sound") is False:
            continue
        if event.get("pickups"):
            for index, pickup in enumerate(event["pickups"]):
                note = 554.37 * 2 ** (min(index, 6) * 3 / 12)
                yield start + pickup["at"], [(0, note, 0.28, 0.115, note)]
            continue
        kind = event.get("sound", event["type"])
        if kind in ("dialogue", "street_event") and event.get("options"):
            kind = "open"
        if kind in SOUNDS:
            yield start, SOUNDS[kind]
        if "confirm_at" in event:
            yield start + event["move_at"], SOUNDS["focus"]
            yield start + event["confirm_at"], SOUNDS["confirm"]


def soundtrack(path, events, duration, config):
    gain = config.get("sound", {}).get("gain", 0.55)
    mix = np.zeros(round(duration * RATE), np.float32)
    for start, tones in cues(events):
        for delay, freq, length, volume, end_freq in tones:
            first = round((start + delay) * RATE)
            end = min(len(mix), first + round(length * RATE))
            if first >= end:
                continue
            t = np.arange(end - first) / RATE
            phase = math.tau * (freq * t + (end_freq - freq) * t * t / (2 * length))
            envelope = (
                np.minimum(1, t / 0.005)
                * np.exp(-4.8 * t / length)
                * np.minimum(1, (t[-1] - t) / 0.008)
            )
            mix[first:end] += volume * envelope * (np.sin(phase) + 0.11 * np.sin(2 * phase))
    with wave.open(str(path), "wb") as output:
        output.setparams((1, 2, RATE, 0, "NONE", ""))
        output.writeframes((np.clip(mix * gain, -1, 1) * 32767).astype("<i2").tobytes())
