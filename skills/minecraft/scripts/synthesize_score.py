"""Synthesize an original instrumental score and optional pixel UI sounds."""

import argparse
import math
from pathlib import Path
import wave

import numpy as np


RATE = 44100
CHORDS = ((50, 57, 62, 66, 69), (43, 55, 59, 62, 69), (47, 54, 59, 62, 66), (45, 57, 61, 64, 71))
CUES = {
    "play": ((0, 81, .11), (.07, 86, .18)),
    "quest": ((0, 74, .16), (.10, 81, .27)),
    "achievement": ((0, 74, .16), (.09, 78, .18), (.18, 81, .23), (.30, 86, .40)),
    "experience": ((.22, 81, .11), (.39, 85, .13), (.56, 90, .25)),
}


def voice(mix, start, length, midi, volume, pan, kind):
    begin = round(start * RATE)
    count = min(round(length * RATE), len(mix) - begin)
    if begin < 0 or count <= 0:
        return
    time = np.arange(count) / RATE
    freq = 440 * 2 ** ((midi - 69) / 12)
    phase = math.tau * freq * time
    if kind == "pad":
        sound = np.sin(phase) + .20 * np.sin(2.002 * phase) + .08 * np.sin(3 * phase)
        envelope = np.minimum(time / .34, 1) * np.minimum((length - time) / .48, 1)
        envelope *= .86 + .14 * np.sin(math.tau * .7 * time + .95)
    elif kind == "bass":
        sound = np.sin(phase) + .12 * np.sin(2 * phase)
        envelope = np.minimum(time / .035, 1) * np.exp(-2.8 * time) * np.minimum((length - time) / .14, 1)
    else:
        sound = np.sin(phase + .58 * np.sin(2 * phase) * np.exp(-6 * time))
        sound += .18 * np.sin(3.002 * phase) * np.exp(-8 * time)
        envelope = np.minimum(time / .01, 1) * np.exp(-3.8 * time) * np.minimum((length - time) / .09, 1)
    weights = np.array([math.cos((pan + 1) * math.pi / 4), math.sin((pan + 1) * math.pi / 4)])
    mix[begin:begin + count] += (sound * envelope * volume)[:, None] * weights


def compose(duration, mode, cuts, cues):
    music = np.zeros((round(duration * RATE), 2), dtype=np.float32)
    effects = np.zeros_like(music)
    if mode == "default":
        cuts = list(np.arange(0, duration, 4 * 60 / 96))
    markers = sorted({0.0, duration, *(t for t in cuts if .3 < t < duration - .2)})
    for index, (start, end) in enumerate(zip(markers, markers[1:])):
        length = end - start
        chord = CHORDS[index % len(CHORDS)]
        voice(music, start, length + .3, chord[0], .1, 0, "bass")
        for pitch, pan in zip(chord[1:], (-.58, .45, -.24, .62), strict=True):
            voice(music, start, length + .34, pitch, .022, pan, "pad")
        phrase = ((.05, chord[2] + 12, -.32), (.26, chord[3] + 12, .36),
                  (.47, chord[4] + 12, .18), (.71, chord[3] + 12, -.24))
        for position, pitch, pan in phrase:
            voice(music, start + length * position, .62, pitch, .09, pan, "bell")
        if length > 2:
            voice(music, start + length * .52, .65, chord[1], .055, .08, "bass")

    dry = music.copy()
    for delay, gain in ((.075, .12), (.135, .10), (.225, .095), (.36, .065), (.52, .035)):
        n = round(delay * RATE)
        if n < len(dry):
            music[n:] += dry[:-n, ::-1] * gain

    for name, start in cues:
        for offset, pitch, length in CUES[name]:
            voice(effects, start + offset, length, pitch, .16, 0, "bell")

    rms = float(np.sqrt(np.mean(music ** 2)))
    if rms:
        music *= .054 / rms
    mix = music + effects
    fade_in, fade_out = min(round(.14 * RATE), len(mix)), min(round(.72 * RATE), len(mix))
    mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
    mix[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]
    return mix


def save_score(path, duration, mode, cuts=(), cues=()):
    samples = np.clip(compose(duration, mode, cuts, cues), -1, 1)
    with wave.open(str(path), "wb") as stream:
        stream.setparams((2, 2, RATE, 0, "NONE", "not compressed"))
        stream.writeframes(np.round(samples * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("output", type=Path)
    cli.add_argument("--duration", required=True, type=float)
    cli.add_argument("--mode", choices=("default", "rhythm"), default="rhythm")
    cli.add_argument("--cuts", default="", help="Comma-separated phrase anchors in seconds")
    cli.add_argument("--cue", action="append", default=[], help="One of play, quest, achievement, experience as TYPE=SECONDS")
    args = cli.parse_args()
    if args.duration <= 0:
        cli.error("duration must be positive")
    cue_pairs = (item.split("=", 1) for item in args.cue)
    save_score(args.output, args.duration, args.mode, [float(t) for t in args.cuts.split(",") if t],
               [(name, float(seconds)) for name, seconds in cue_pairs])
