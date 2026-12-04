"""
Turn an approved beat cue sheet (times in seconds, as the user reads them) into tunnel parameters.

cue.json example (the 3D tunnel segment of a 30 s edit, segment starts at 2.8 s of the final video):
{
  "segment_start": 2.8, "fps": 30,
  "focus": [[0.52, 0.62], [0.2, 0.34], [0.59, 0.76], [0.8, 0.5]],     # one per shot in layout.json (subject / moon / end point)
  "phases": [
    {"at": 2.8,  "order": "floor-first", "portal": 3.34, "floor": 3.95, "walls": 4.57, "ceil": 5.18},
    {"at": 5.87, "order": "outside-in",  "waves": [6.41, 7.06], "portal": 7.06, "hide": 0.16, "focus": [0.2, 0.34]}
  ],
  "full_fades": [[2.8, 3.34, 4.8], [5.87, 6.13, 6.87]],   # no black after a cut: [cut, start dissolving, fully tunnel]
  "flashes": [7.9],                                       # 2-frame full-frame flashes (cuts, landmark panoramas)
  "beat_kick_from": 5.47, "beats": "auto",                # beat kicks after this time; beats from the audio
  "reveal": {"at": 9.87, "type": "rings"},                # rings | pixel | burst
  "gap": 0.35, "beat_kick": 70, "dolly": 520
}
Usage: python3 cue_to_layout.py cue.json layout.json --audio ../src.mp4      → updates layout.json, prints --reveal-at
"""
import argparse, json, os, subprocess, tempfile
ap = argparse.ArgumentParser(); ap.add_argument('cue'); ap.add_argument('layout'); ap.add_argument('--audio')
a = ap.parse_args()
C = json.load(open(a.cue)); L = json.load(open(a.layout))
fps = C.get('fps', 30); S0 = C['segment_start']; n = L['frames']
F = lambda t: max(0, int(round((t - S0) * fps)))

if 'focus' in C:
    for s, v in zip(L['shots'], C['focus']): s['vp'] = v
phases = []
for p in C['phases']:
    q = {'from': F(p['at']), 'order': p['order']}
    for k in ('portal', 'floor', 'walls', 'ceil'):
        if k in p: q[k] = F(p[k])
    if 'waves' in p: q['waves'] = [F(t) for t in p['waves']]
    elif p['order'] == 'floor-first': q['waves'] = [q.get('floor', 0), q.get('walls', 0), q.get('ceil', 0)]
    for k in ('hide', 'focus'):
        if k in p: q[k] = p[k]
    phases.append(q)

beats = []
if a.audio and C.get('beats', 'auto') == 'auto':
    import librosa
    wav = os.path.join(tempfile.mkdtemp(), 'a.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(S0), '-t', str(n / fps), '-i', a.audio, '-vn', '-ac', '1', '-ar', '22050', wav], check=True)
    y, sr = librosa.load(wav, sr=22050); _, bt = librosa.beat.beat_track(y=y, sr=sr)
    beats = [int(round(t * fps)) for t in librosa.frames_to_time(bt, sr=sr)]
elif isinstance(C.get('beats'), list):
    beats = [F(t) for t in C['beats']]

reveal = C['reveal']; R = F(reveal['at'])
L['style'] = 'depth'
L['depth'] = dict(gap=C.get('gap', 0.35), reveal=reveal.get('type', 'rings'), beatKick=C.get('beat_kick', 70), dolly=C.get('dolly', 520),
                  kickFrom=F(C.get('beat_kick_from', S0 + 2)), phases=phases,
                  fullFades=[[F(b), F(c), F(a_)] for a_, b, c in C.get('full_fades', [])])
cuts = [s['start'] for s in L['shots'] if 0 < s['start'] < R]
L['rhythm'] = dict(personFrom=0, portal=phases[0].get('portal', 0), waves=phases[0].get('waves', []), beats=beats,
                   cuts=cuts, flashes=[F(t) for t in C.get('flashes', [])], reveal=R)
json.dump(L, open(a.layout, 'w'), indent=1)
print('reveal-at', round(R / n, 4))
