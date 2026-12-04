"""把 layout.json 画到每个镜头的中间帧上（地平线=黄线，消失点=红点，人物框=绿框），拼成一张图供人工校对。
用法：python3 show_layout.py assets/tunnel_src.mp4 layout.json out.jpg"""
import sys, json, subprocess, io
from PIL import Image, ImageDraw
src, lp, out = sys.argv[1:4]
L = json.load(open(lp)); cells = []
for i, s in enumerate(L['shots']):
    f = (s['start'] + s['end']) // 2
    png = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'select=eq(n\\,{f}),scale=640:-2', '-vsync', '0',
                          '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True).stdout
    im = Image.open(io.BytesIO(png)).convert('RGB'); w, h = im.size; d = ImageDraw.Draw(im)
    d.line([(0, s['horizon'] * h), (w, s['horizon'] * h)], fill=(255, 220, 0), width=2)
    if s['person']: p = s['person']; d.rectangle([p[0] * w, p[1] * h, p[2] * w, p[3] * h], outline=(0, 255, 0), width=2)
    x, y = s['vp'][0] * w, s['vp'][1] * h; d.ellipse([x - 7, y - 7, x + 7, y + 7], fill=(255, 0, 0))
    d.text((8, 8), f"shot {i}  f{s['start']}-{s['end']}", fill=(255, 255, 255))
    cells.append(im)
cols = 2; rows = (len(cells) + 1) // 2; w, h = cells[0].size
sheet = Image.new('RGB', (w * cols, h * rows))
for i, c in enumerate(cells): sheet.paste(c, ((i % cols) * w, (i // cols) * h))
sheet.save(out)
