"""
Patch two Hypit packages so transparent (VP9 alpha) person layers decode reliably.
Run after every `npm install` in the tunnel project:  python3 setup/patch_hypit.py <tunnel-project-dir>

1. @hypit/media-local: alpha encodes get a keyframe every 10 frames (-g 10 -keyint_min 10)
2. @hypit/provider-html-local: alpha streams are seeked on the output side (decode from start)
   — fixes "HTML renderer expected 16 source frames, decoded N" near shot changes.
Then restart the runtime: hypit runtime down && hypit runtime up
"""
import sys, os
root = sys.argv[1] if len(sys.argv) > 1 else '.'
nm = os.path.join(root, 'node_modules', '@hypit')
p1 = os.path.join(nm, 'media-local', 'dist', 'execute.js')
s = open(p1).read()
a = '"-auto-alt-ref", "0",'
if '"-keyint_min", "10"' not in s:
    assert a in s, 'media-local layout changed; patch by hand (see docstring)'
    s = s.replace(a, a + ' "-g", "10", "-keyint_min", "10",', 1); open(p1, 'w').write(s); print('patched', p1)
else: print('already patched', p1)
p2 = os.path.join(nm, 'provider-html-local', 'dist', 'source-frame-decoder.js')
s = open(p2).read()
old = '''    else
        argv.push("-ss", String(startTime), "-i", args.path, "-t", String(duration));'''
new = '''    else if (alphaCodecs.has(codec))
        argv.push("-i", args.path, "-ss", String(startTime), "-t", String(duration));
    else
        argv.push("-ss", String(startTime), "-i", args.path, "-t", String(duration));'''
if 'else if (alphaCodecs.has(codec))\n        argv.push("-i", args.path, "-ss"' not in s:
    assert old in s, 'provider-html-local layout changed; patch by hand (see docstring)'
    s = s.replace(old, new, 1); open(p2, 'w').write(s); print('patched', p2)
else: print('already patched', p2)
