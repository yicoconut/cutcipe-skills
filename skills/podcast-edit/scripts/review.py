"""Build a standalone local HTML comparison using linked media. No server needed."""
import argparse
import json
import os
from pathlib import Path
from urllib.parse import quote
from html import escape

def build(source, edit, title):
    out = edit.parent
    data = json.loads((out / 'cuts.json').read_text())
    def url(file):
        return quote(os.path.relpath(file, out))
    before, after = data['source_sec'], data['duration_sec']
    rows = []
    for i,c in enumerate(data['cuts'],1):
        a,b,j = c['a'],c['b'],c['join_sec']
        note = next((item.get('note') for item in data['content'] if a <= item['a'] < b),None)
        note = note or {'pause':'缩短停顿','filler':'去除孤立语气词','content':'删减内容'}[c['type']]
        rows.append(f"""<article><span>{i:02d}</span><div><strong>{escape(note)}</strong>
        <p>原音 {a:.2f} – {b:.2f} 秒　·　剪后 {j:.2f} 秒</p></div>
        <div><button onclick="playAt(0,{a},{b})">听原音</button>
        <button class="edit" onclick="playAt(1,{j},{j})">听剪后</button></div></article>""")
    page = f"""<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(title)}</title><style>
*{{box-sizing:border-box}}body{{background:#f4f2ea;color:#132f31;font:16px/1.55 system-ui;margin:0}}
main{{max-width:900px;margin:auto;padding:6vh 5vw}}header{{font-weight:700;letter-spacing:2px;color:#8b4a28}}
h1{{font-size:clamp(1.7rem,4vw,3rem);line-height:1.2;letter-spacing:-.04em;margin:.6em 0}}
section{{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:15px;margin:28px 0}}
label{{padding:18px;border-radius:16px;background:white;font-weight:650}}label+label{{background:#154441;color:white}}
audio{{display:block;width:100%;margin-top:12px}}article{{border-top:1px solid #c4ccc4;padding:20px 0;display:flex;gap:15px;align-items:center;flex-wrap:wrap}}
article div:first-of-type{{flex:1 1 280px}}p{{font-size:.9rem;margin:4px 0;color:#52635f}}
span{{color:#9b502c;font:600 18px monospace}}button{{font:inherit;font-size:14px;border:1px solid #154441;color:#154441;background:transparent;padding:9px 14px;border-radius:24px;cursor:pointer}}
.edit{{background:#154441;color:white}}button:hover{{box-shadow:0 0 0 3px #dbb592}}
</style><main><header>PODCAST EDIT　/　听感对比</header><h1>{escape(title)}</h1>
共 {len(rows)} 处剪点，净缩短 {before-after:.2f} 秒（{100*(before-after)/before:.1f}%）
<section><label>A　原音 · {before:.2f} 秒<audio preload="metadata" controls src="{url(source)}"></audio></label>
<label>B　粗剪 · {after:.2f} 秒<audio preload="metadata" controls src="{url(edit)}"></audio></label></section>
<h2>逐处试听</h2><p>每个按钮播放剪点前后各 4 秒。原音还会包含被删的部分。</p>
{''.join(rows) if rows else '没有触发剪辑。'}</main><script>
const players=[...document.querySelectorAll("audio")];
let range=null;
players.forEach(p=>{{
p.onplay=()=>players.forEach(other=>{{if(other!==p)other.pause()}});
p.ontimeupdate=()=>{{if(range && range.player===p && p.currentTime>=range.end){{range=null;p.pause()}}}};
p.onpause=()=>{{if(range?.player===p)range=null}};
}});
function playAt(i,a,b){{const p=players[i];range={{player:p,end:b+4}};p.currentTime=Math.max(0,a-4);p.play()}}
</script></html>"""
    (out/'对比试听.html').write_text(page,encoding='utf-8')

if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('source',type=Path)
    parser.add_argument('edit',type=Path)
    parser.add_argument('--title',default='播客粗剪')
    args=parser.parse_args()
    build(args.source,args.edit,args.title)
