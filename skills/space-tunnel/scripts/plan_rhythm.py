"""
Rhythm for the shard tunnel, read from the footage itself: shot cuts (layout.json) + music beats.
Writes layout.json["rhythm"] (+ style "rings") and prints the per-beat plan for the user.

  black      first beat of pure black (the subject's silhouette fades in on black)
  portal     the tunnel's end window opens on the first beat
  waves      next N beats: build waves, cells nearest the subject first
  cuts       every shot change: 2-frame full-frame flash + 4% punch-in; the vanishing point eases to the new shot
  beats      after the build: 1.5% punch on every beat
  reveal     the last cut (or --reveal-frame): rings open from the centre outward, one ring per step

Usage: python3 plan_rhythm.py layout.json --audio ../src.mp4 --offset 2.8 [--waves 4] [--reveal-frame N]
"""
import argparse, json, os, subprocess, tempfile
ap = argparse.ArgumentParser()
ap.add_argument('layout'); ap.add_argument('--audio', required=True); ap.add_argument('--offset', type=float, default=0)
ap.add_argument('--waves', type=int, default=4); ap.add_argument('--style', default='depth', choices=['depth', 'rings', 'grid', 'shards'])
ap.add_argument('--order', default='floor-first', choices=['floor-first', 'outside-in', 'beats']); ap.add_argument('--gap', type=float, default=0.35)
ap.add_argument('--reveal', default='pixel', choices=['pixel', 'rings', 'burst']); ap.add_argument('--beat-kick', type=float, default=70); ap.add_argument('--dolly', type=float, default=520)
ap.add_argument('--flash', type=int, nargs='*', default=[], help='extra flash frames, e.g. a landmark panorama'); ap.add_argument('--reveal-frame', type=int); ap.add_argument('--fps', type=int, default=30)
a = ap.parse_args()
L = json.load(open(a.layout)); n = L['frames']; dur = n / a.fps
import librosa
wav = os.path.join(tempfile.mkdtemp(), 'a.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a.offset), '-t', str(dur), '-i', a.audio, '-vn', '-ac', '1', '-ar', '22050', wav], check=True)
y, sr = librosa.load(wav, sr=22050)
tempo, bt = librosa.beat.beat_track(y=y, sr=sr)
beats = [int(round(t * a.fps)) for t in librosa.frames_to_time(bt, sr=sr)]
period = int(round(60 / float(tempo if not hasattr(tempo, '__len__') else tempo[0]) * a.fps))
if not beats or beats[0] > period * 1.5: beats = list(range(period, n, period))
cuts = [s['start'] for s in L['shots'] if s['start'] > 0]
portal = beats[0]
waves = beats[0:a.waves] or [portal + 6]
reveal = a.reveal_frame if a.reveal_frame is not None else (cuts[-1] if cuts and cuts[-1] > waves[-1] + 20 else int(n * 0.85))
L['style'] = a.style
L['depth'] = dict(order=a.order, gap=a.gap, reveal=a.reveal, beatKick=a.beat_kick, dolly=a.dolly)
L['rhythm'] = dict(personFrom=0, portal=portal, waves=waves, beats=beats, cuts=[c for c in cuts if c < reveal],
                   flashes=sorted(set(a.flash + [c for c in cuts if c < reveal])), reveal=reveal, tempo=round(float(60 * a.fps / period), 1))
json.dump(L, open(a.layout, 'w'), indent=2)
t = lambda f: f'{a.offset + f / a.fps:.2f}s'
print(f"tempo ≈ {L['rhythm']['tempo']} BPM · beat every {period} frames ({period / a.fps:.2f}s)")
print(f"{t(0)}  black, silhouette fades in")
print(f"{t(portal)}  beat · tunnel end opens on the subject")
for i, w in enumerate(waves): print(f"{t(w)}  beat · build wave {i + 1}/{len(waves)} (nearest the subject → farther)")
for c in L['rhythm']['cuts']: print(f"{t(c)}  cut · full-frame flash + punch-in, vanishing point moves")
print(f"{t(reveal)}  reveal · rings open from the centre outward")
print('reveal-at =', round(reveal / n, 4))
