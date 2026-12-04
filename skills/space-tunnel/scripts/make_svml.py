"""由 layout.json 生成 tunnel.svml（Hypit Source）。
用法：python3 make_svml.py --footage assets/tunnel_src.mp4 --person assets/person.webm --layout layout.json \
      --seed 23 --flashes 0.12,0.27,0.55 --reveal-at 0.8 --build-end 0.3 --person-from 0.02"""
import argparse, base64, json
ap = argparse.ArgumentParser()
ap.add_argument('--footage', default='./assets/tunnel_src.mp4'); ap.add_argument('--person', default='./assets/person.webm')
ap.add_argument('--layout', default='layout.json'); ap.add_argument('--seed', default='23')
ap.add_argument('--flashes', default='0.12,0.27,0.55'); ap.add_argument('--reveal-at', default='0.8')
ap.add_argument('--build-end', default='0.3'); ap.add_argument('--person-from', default='2')
ap.add_argument('--out', default='tunnel.svml')
a = ap.parse_args()
L = json.load(open(a.layout))
b64 = base64.b64encode(json.dumps(L, separators=(',', ':')).encode()).decode()
svml = f'''<?svml using="@hypit/markup@1"?>
<svml>
  <import as="time" from="@hypit/timeline-author@1"/>
  <import as="spatial" from="@hypit/spatial@1"/>
  <import as="asset" from="@hypit/media@1"/>
  <import as="mediaop" from="@hypit/media-operations@1"/>
  <import as="tunnel" from="@cinematic/shard-tunnel@1"/>
  <import as="film" from="@hypit/film@1"/>
  <import as="html" from="@hypit/html-video@1"/>
  <import as="look" source="./look.svs"/>

  <time:Clock id="clock" frame-rate="30"/>
  <asset:Video id="footage" src="{a.footage}"/>
  <asset:Video id="person-cut" src="{a.person}"/>
  <mediaop:Normalize id="footage-media" source={{footage}} clock={{clock}} video="primary-moving" audio="none" span-authority="video"/>
  <mediaop:Normalize id="person-media" source={{person-cut}} clock={{clock}} video="primary-moving" audio="none" span-authority="video"/>
  <time:Timeline id="program" clock={{clock}} end="shot.end">
    <time:Window id="shot" from="start" for={{footage-media.extent}}/>
  </time:Timeline>
  <spatial:Canvas id="canvas" width="{L['width']}" height="{L['height']}"/>

  <!-- 碎片隧道：layout = 每个镜头的消失点/地平线/人物框（base64 JSON，由 analyze_layout.py 生成、人工校对）-->
  <tunnel:Tunnel id="tunnel" timeline={{program.timeline}} within={{canvas.bounds}}
    media={{footage-media.media}} source-window={{program.shot}} person={{person-media.media}} person-window={{program.shot}}
    during={{program.shot}} seed="{a.seed}" stack-order="0" reveal-at="{a.reveal_at}" flashes="{a.flashes}"
    build-end="{a.build_end}" person-from="{a.person_from}" layout="{b64}"/>

  <film:Film id="main" canvas={{canvas.canvas}} timeline={{program.timeline}} appearance={{look.film.main}}>
    <film:Track source={{tunnel.visual}}/>
  </film:Film>
  <html:Video id="final" composition={{main.composition}} timeline={{program.timeline}}/>
</svml>
'''
open(a.out, 'w').write(svml); print('wrote', a.out)
