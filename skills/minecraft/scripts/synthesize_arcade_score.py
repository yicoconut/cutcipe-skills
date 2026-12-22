"""Compose original 8-bit stings and phase-matched loops for an adventure edit."""

import argparse
import json
import math
from pathlib import Path
import wave

import numpy as np


RATE = 44_100
CHIP_BEAT = 60 / 160
LOFI_BEAT = 60 / 180
SCALE = (0, 2, 4, 5, 7, 9, 11)


def tone(bus, start, length, pitch, gain, kind, pan=0):
    offset = round(start * RATE)
    count = min(round(length * RATE), len(bus) - offset)
    if count <= 0:
        return
    t = np.arange(count) / RATE
    frequency = 440 * 2 ** ((pitch - 69) / 12)
    phase = math.tau * frequency * t
    if kind == "square":
        sound = sum(np.sin(h * phase) / h for h in range(1, min(14, int(RATE / (2 * frequency))), 2)) * .8
        envelope = np.ones(count)
    elif kind == "triangle":
        sound = np.arcsin(np.sin(phase)) * (2 / math.pi)
        envelope = np.ones(count)
    else:
        sound = np.sin(phase) + .28 * np.sin(2 * phase) * np.exp(-7 * t)
        sound += .15 * np.sin(3.99 * phase) * np.exp(-18 * t)
        envelope = np.exp(-3.9 * t)
    envelope *= np.clip(t / .006, 0, 1) * np.clip((length - t) / .045, 0, 1)
    angle = (pan + 1) * math.pi / 4
    bus[offset:offset + count] += (sound * envelope * gain)[:, None] * (math.cos(angle), math.sin(angle))


def hit(bus, start, length, gain, instrument):
    offset = round(start * RATE)
    count = min(round(length * RATE), len(bus) - offset)
    if count <= 0:
        return
    t = np.arange(count) / RATE
    if instrument == "kick":
        phase = math.tau * (48 * t + 1.5 * (1 - np.exp(-38 * t)))
        sound = np.sin(phase) * np.exp(-24 * t)
    else:
        rng = np.random.default_rng(28 + offset)
        noise = rng.uniform(-1, 1, count)
        sound = np.convolve(noise, (0.30, .37, .22, .11), mode="full")[:count] * np.exp(-17 * t)
    envelope = np.clip(t / .003, 0, 1) * np.clip((length - t) / .020, 0, 1)
    bus[offset:offset + count] += (sound * envelope * gain)[:, None]


def clip(seconds):
    return np.zeros((round(seconds * RATE), 2), dtype=np.float32)


def third_above(note):
    octave, pitch_class = divmod(note, 12)
    diatonic = SCALE.index(pitch_class) + 2
    return 12 * (octave + diatonic // 7) + SCALE[diatonic % 7]


def play_sting():
    track = clip(1.5)
    for i, note in enumerate((72, 76, 79, 84, 88, 91, 96)):
        tone(track, i * CHIP_BEAT / 4, .085, note, .22, "square")
    for note, gain in ((84, .23), (88, .09), (91, .075)):
        tone(track, .75, .73, note, gain, "square")
    tone(track, .75, .61, 48, .32, "triangle")
    hit(track, .75, .075, .09, "noise")
    return track


def m1_loops():
    base, extra = clip(16 * CHIP_BEAT), clip(16 * CHIP_BEAT)
    bars = ((48, (72, 76, 79, 76, 72, 79, 81)), (43, (71, 74, 79, 74, 71, 74, 76)),
            (45, (72, 76, 81, 76, 72, 76, 79)), (41, (69, 72, 77, 72, 69, 72, 71)))
    for bar, (bass, notes) in enumerate(bars):
        start = 4 * bar * CHIP_BEAT
        for position, note in zip((0, .5, 1, 1.5, 2, 2.75, 3.5), notes, strict=True):
            t = start + position * CHIP_BEAT
            tone(base, t, .138, note, .15, "square", -.15)
            tone(extra, t, .132, third_above(note), .076, "square", .24)
        for beat in range(4):
            t = start + beat * CHIP_BEAT
            tone(base, t, .24, bass + (12 if beat == 3 else 0), .17, "triangle")
            if beat % 2 == 0:
                hit(extra, t, .16, .20, "kick")
            hit(base, t + CHIP_BEAT / 2, .040, .035, "noise")
            hit(extra, t + CHIP_BEAT / 2, .065, .06, "noise")
            hit(extra, t + CHIP_BEAT * .75, .038, .046, "noise")
    return base, base + extra


def lofi_loop():
    music = clip(32 * LOFI_BEAT)
    bars = ((48, (60, 64, 67, 71), (72, 76, 79, 76)),
            (47, (59, 62, 67, 69), (71, 74, 79, 74)),
            (45, (57, 60, 64, 67), (72, 76, 81, 79)),
            (41, (57, 60, 64, 67), (69, 72, 77, 76)),
            (48, (60, 64, 67, 74), (72, 76, 79, 84)),
            (40, (55, 59, 62, 67), (71, 74, 79, 76)),
            (38, (53, 57, 60, 64), (69, 72, 76, 74)),
            (43, (55, 59, 62, 65), (71, 74, 77, 74)))
    for bar, (bass, chord, motif) in enumerate(bars):
        start = 4 * bar * LOFI_BEAT
        for i, (position, note) in enumerate(zip((0, 2 / 3, 2, 2 + 2 / 3), motif, strict=True)):
            tone(music, start + position * LOFI_BEAT, .258, note, .16, "mallet", (-.22, .22, -.12, .29)[i])
        for beat in range(4):
            t = start + beat * LOFI_BEAT
            if beat % 2 == 0:
                tone(music, t, .41, bass, .18, "triangle")
                hit(music, t, .17, .14, "kick")
            else:
                hit(music, t, .100, .09, "noise")
            for note, pan in zip(chord, (-.38, -.16, .20, .39), strict=True):
                tone(music, t + 2 / 3 * LOFI_BEAT, .097, note, .043, "mallet", pan)
            hit(music, t + 2 / 3 * LOFI_BEAT, .050, .045, "noise")
    return music


def fanfare():
    track = clip(3.0)
    for t, note in ((0, 72), (.1875, 76), (.375, 79), (.75, 84), (1.125, 88), (1.5, 91), (1.875, 96)):
        tone(track, t, .17 if t < .75 else .28, note, .22, "square")
    for t, note in ((0, 48), (.75, 55), (1.5, 55), (2.25, 48)):
        tone(track, t, .68, note, .29, "triangle")
    for note, gain in ((84, .24), (88, .12), (91, .13)):
        tone(track, 2.25, .75, note, gain, "square")
    hit(track, 2.65, .35, .26, "noise")
    return track


def loop_range(loop, samples):
    return loop[np.arange(samples) % len(loop)].copy()


def compose(config, stems):
    settings = config["music"]
    length = config["source_duration_seconds"]
    start, lofi_at, victory_at = (settings[key] for key in ("m1_start", "lofi_start", "fanfare_start"))
    play_at = config["opening"]["press"]
    if not (play_at + 1.5 <= start <= settings["m1_full_start"] <= lofi_at < victory_at <= length - 3 + 1e-8):
        raise ValueError("Music sections must follow the Play cue and leave room for the three-second fanfare")
    music, fx = clip(length), clip(length)

    def lay(track, seconds):
        offset = round(seconds * RATE)
        n = min(len(track), len(music) - offset)
        music[offset:offset + n] += track[:n]

    for seconds, pitch in ((.1, 60), (.82, 64), (1.42, 67), (2.18, 60)):
        if seconds + .36 < play_at:
            tone(music, seconds, .36, pitch, .055, "mallet")
    lay(stems["Play-160BPM-1.5s"], play_at)
    m1_count = round(lofi_at * RATE) - round(start * RATE)
    m1 = loop_range(stems["M1-160BPM"], m1_count)
    more = loop_range(stems["M1-full-160BPM"], m1_count)
    full_weight = np.clip((np.arange(m1_count) / RATE + start - settings["m1_full_start"]) / .22, 0, 1)[:, None]
    m1 = m1 * (1 - full_weight) + more * full_weight
    release = min(len(m1), round(.10 * RATE))
    if release:
        m1[-release:] *= np.linspace(1, 0, release)[:, None]
    lay(m1, start)

    main_count = round(victory_at * RATE) - round(lofi_at * RATE)
    main = loop_range(stems["Lo-fi-180BPM-8bars"], main_count)
    lo_t = np.arange(main_count) / RATE + lofi_at
    gains = [(lofi_at, .93), *settings["lofi_scene_gains"], (victory_at, .69)]
    main *= np.interp(lo_t, *zip(*gains))[:, None]
    fade_in, fade_out = min(len(main), round(.12 * RATE)), min(len(main), round(.24 * RATE))
    if len(main):
        main[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
        main[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]
    lay(main, lofi_at)
    lay(stems["Victory-160BPM-3s"], victory_at)

    for cue in settings["sfx"]:
        for offset, note, length in cue["notes"]:
            tone(fx, cue["at"] + offset, length, note, .095, "mallet")
    combined = music + fx
    ceiling = float(np.max(np.abs(combined)))
    if ceiling > .86:
        gain = .86 / ceiling
        music *= gain
        combined *= gain
    return music, combined


def write_wav(path, audio):
    with wave.open(str(path), "wb") as wav:
        wav.setparams((2, 2, RATE, 0, "NONE", "not compressed"))
        wav.writeframes(np.round(np.clip(audio, -.99, .99) * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("events", type=Path)
    cli.add_argument("out", type=Path)
    args = cli.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    base, fuller = m1_loops()
    stems = {"Play-160BPM-1.5s": play_sting(), "M1-160BPM": base, "M1-full-160BPM": fuller,
             "Lo-fi-180BPM-8bars": lofi_loop(), "Victory-160BPM-3s": fanfare()}
    for name, audio in stems.items():
        write_wav(args.out / f"{name}.wav", audio)
    music, mix = compose(json.loads(args.events.read_text()), stems)
    write_wav(args.out / "score.wav", music)
    write_wav(args.out / "score-and-cues.wav", mix)
