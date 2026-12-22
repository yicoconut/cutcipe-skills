"""Cutcipe Gamecut. Default invocation accepts media paths, never scene labels from filenames."""
import argparse,json,tempfile,subprocess,sys,shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent

def select(clips,limit):
    # Spread highlights over real time, favouring clear events, with non-overlapping windows.
    pools=[]
    for j,c in enumerate(clips):
        for shot in c['shots']:
            evs=shot['events']; fps=c['fps']
            if not evs:continue
            if shot['scene']=='kitchen' and len(evs)>5:
                evs=[e for e in evs if sum(abs(e['frame']-a['frame'])<1.4*fps for a in evs)>=3] or evs
            events=[]
            for e in sorted(evs,key=lambda x:-x['strength']):
                if all(abs(a['frame']-e['frame'])>=fps*.69 for a in events):
                    events.append(dict(**e,src=j,scene=shot['scene'],first=shot['first'],last=shot['last']))
            if events:pools.append(sorted(events,key=lambda z:z['frame']))
    if not pools:raise ValueError('没有足够的可见动作，未生成模拟事件。请换用运动更清晰的原片。')
    q=[0]*len(pools)
    for i in range(min(sum(map(len,pools)),limit)):
        j=min((j for j in range(len(q)) if q[j]<len(pools[j])),key=lambda j:q[j]/len(pools[j])**.5)
        q[j]+=1
    edits=[]
    for pool,m in zip(pools,q):
        if not m:continue
        for group in np.array_split(np.array(pool,dtype=object),m):
            e=max(group,key=lambda e:e['strength'])
            if e['scene']=='court' and len(group)>1:
                valid=[e for e in group if e['strength']<.95]
                if valid:e=max(valid,key=lambda e:e['strength'])
            edits.append(e)
    start=0;streak=0
    for i,e in enumerate(edits):
        same=i>0 and edits[i-1]['scene']==e['scene']
        streak=streak+1 if same else 1
        final=i==len(edits)-1 or edits[i+1]['scene']!=e['scene']
        dur=60 if final else (45 if e['scene']=='pet' or i==0 else 30)
        f=e['frame'];fps=clips[e['src']]['fps']
        lo=max(e['first'],f-round(.50*fps));hi=min(e['last'],f+round((.75 if final else .48)*fps))
        if i and e['src']==edits[i-1]['src']:
            prev=edits[i-1]
            if lo<=prev['src_out']:
                mid=(prev['frame']+f)//2;prev['src_out']=min(prev['src_out'],mid);lo=max(lo,mid+1)
        e.update(output_in=start,output_hit=start+15,output_out=start+dur,src_in=lo,src_out=hi,finish=final,count=streak,
                 effect=PRESETS[e['scene']]['effect'],sound=PRESETS[e['scene']]['sound'])
        start+=dur
    for i,e in enumerate(edits):
        e['group_total']=next(z['count'] for z in edits[i:] if z['finish'])
    return edits

def fit(img,w,h):
    ih,iw=img.shape[:2]
    if abs(iw/ih-w/h)<.015:return cv.resize(img,(w,h))
    def crop(scale):
        a=cv.resize(img,(round(iw*scale),round(ih*scale)));sh,sw=a.shape[:2]
        return a[max(0,(sh-h)//2):max(0,(sh-h)//2)+h,max(0,(sw-w)//2):max(0,(sw-w)//2)+w]
    bg=cv.resize(cv.GaussianBlur(cv.resize(crop(max(w/iw,h/ih)),(72,72)),(17,17),6),(w,h))
    bg=cv.convertScaleAbs(bg,alpha=.48)
    fg=crop(min(w/iw,h/ih));hh,ww=fg.shape[:2];u=(w-ww)//2;v=(h-hh)//2;bg[v:v+hh,u:u+ww]=fg
    return bg

def compose(paths,clips,out,limit,ambient,vertical,tmp):
    edits=select(clips,limit);W,H=(1080,1920) if vertical else (1920,1080)
    N=edits[-1]['output_out'];wav=str(tmp/'mix.wav');mix(wav,paths,clips,edits,N,ambient)
    lut=np.stack([np.interp(np.arange(256),[0,59,155,255],v) for v in [[13,55,154,245],[9,53,160,249],[6,51,164,255]]],axis=1).astype('uint8')[None,:,:]
    enc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-i',wav,'-c:v','libx264','-threads','4','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',str(tmp/'gamecut.mp4')],stdin=subprocess.PIPE)
    try:
        for i,e in enumerate(edits):
            start=e['output_in'];stop=e['output_out'];at=e['output_hit'];scene=e['scene']
            c=clips[e['src']];sw,sh=c['width'],c['height'];scale=min(W/sw,H/sh)
            ax=(W-sw*scale)/2+sw*scale*e['x'];ay=(H-sh*scale)/2+sh*scale*e['y']
            v=cv.VideoCapture(str(paths[e['src']]));v.set(cv.CAP_PROP_POS_FRAMES,e['src_in']);prev=e['src_in']-1
            for t in range(start,stop):
                d=t-at;freeze=3 if e['finish'] else 1
                frame=round(np.interp(t,[start,at,at+freeze,stop-1],[e['src_in'],e['frame'],e['frame'],e['src_out']]))
                while prev<frame:
                    ok,img=v.read()
                    if not ok:raise ValueError('源片在该处无法解码')
                    prev+=1
                b=cv.LUT(fit(img,W,H),lut)
                impact=max(0,1-d/8)**2 if d>=0 else 0
                zoom=1.006+.038*ease((t-start)/(stop-start))+(.07 if scene=='court' else .032)*impact
                if e['finish']:zoom+=.055*ease((d+1)/31)
                x,y=ax,ay
                b=cv.warpAffine(b,np.float32([[zoom,0,x*(1-zoom)],[0,zoom,y*(1-zoom)]]),(W,H),borderMode=cv.BORDER_REPLICATE)
                if scene=='boxing' and not vertical:
                    explode(b,x,y,d,1.8 if e['finish'] else 1,i+11)

                decorate(b,scene,x,y,d,e['count']-1,e['group_total'],t-start if e['count']==1 else 10,stop-start,e['finish'])
                if i and edits[i-1]['scene']!=scene and not vertical:wipe(b,t-start)
                if e['finish'] and stop<N and not vertical:wipe(b,t-stop)
                if t>=N-8:b=cv.convertScaleAbs(b,alpha=(N-1-t)/8)
                enc.stdin.write(b.tobytes())
            v.release()
    finally:
        enc.stdin.close();rc=enc.wait()
    if rc:raise RuntimeError('无法编码')
    return dict(version='2.1.0',size=[W,H],fps=30,frames=N,clips=clips,hits=edits,ambient=ambient)

def check(out,info):
    vid=out/'gamecut.mp4'
    data=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(vid)]))
    audio=next(c for c in data['streams'] if c['codec_type']=='audio')
    hits=info['hits'];f=info['frames'];v=cv.VideoCapture(str(vid));tiles=[]
    targets=[e['output_hit']+4 for e in hits]
    for t in range(f):
        if not v.grab():raise ValueError('视频流不完整')
        if t in targets:
            img=v.retrieve()[1]
            if t==targets[min(2,len(targets)-1)]:cv.imwrite(str(out/'cover.jpg'),img,[1,94])
            tile=cv.resize(img,(384,216) if img.shape[1]>img.shape[0] else (216,384))
            tiles.append(tile)
    if v.grab() or len(tiles)!=len(hits) or abs(f/30-float(audio['duration']))>.05:raise ValueError('音画或事件数不匹配')
    v.release()
    while len(tiles)%3:tiles.append(np.zeros_like(tiles[0]))
    cv.imwrite(str(out/'check.jpg'),np.vstack([np.hstack(tiles[j:j+3]) for j in range(0,len(tiles),3)]))
    info['verified']=dict(decoded_frames=f,audio_seconds=float(audio['duration']),events=len(hits))
    (out/'edit.json').write_text(json.dumps(info,indent=2,ensure_ascii=False))
    print('OK',vid,info['verified'],flush=True)

def process(paths,out,mode='auto',limit=None,aspect='auto',ambient=True,side='auto'):
    if any(not p.is_file() for p in paths):raise FileNotFoundError('请提供实际原视频文件')
    if out.exists() and any(out.iterdir()):raise FileExistsError('输出目录非空，请换新目录')
    out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=out) as d:
        tmp=Path(d);exe=classifier(tmp) if mode=='auto' else None
        clips=[extract(p,exe,mode,tmp) for p in paths]
        scenes=[s['scene'] for c in clips for s in c['shots']]
        print('Scenes',scenes,flush=True)
        vertical=aspect=='portrait' or (aspect=='auto' and clips[0]['width']<clips[0]['height'])
        info=None
        if set(scenes)=={'boxing'} and not vertical and all(abs(c['width']/c['height']-16/9)<.05 and c['frames']<=1800 for c in clips):
            from plan import plan
            sides=['left','right'] if side=='auto' else [side]
            best=None
            for direction in sides:
                raw,hits=plan(paths,direction,limit or 9)
                value=sum(e['strength'] for e in hits)
                if hits and (not best or best[0]<value):best=(value,direction,raw,hits)
            if best:
                _,direction,raw,hits=best
                src=tmp/'box.json';src.write_text(json.dumps([raw,hits]))
                box_render(paths,tmp,direction,limit or 9,reuse=src)
                info=json.loads((tmp/'edit.json').read_text());info.update(version='2.1.0',analysis=clips,ambient=False)
                for e in info['hits']:e.update(scene='boxing',action='contact',effect='impact',sound='punch')
                (tmp/'combo.mp4').rename(tmp/'gamecut.mp4')
        if not info:info=compose(paths,clips,out,limit or (6 if len(set(scenes))<=1 else 12),ambient,vertical,tmp)
        (tmp/'gamecut.mp4').rename(out/'gamecut.mp4')
        check(out,info)


def welcome():
    line=next(line for line in (ROOT/'agents/openai.yaml').read_text(encoding='utf-8').splitlines()
              if line.strip().startswith('default_prompt:'))
    print('**默认提示词**\n\n> '+json.loads(line.split(':',1)[1].strip()))
    for stem,title in [('preview','五场景实拍混剪 · 15 秒'),('kitchen','切菜升级 → 键盘充能 → 篮球冲击波 · 8.5 秒')]:
        path=ROOT/'assets'/(stem+'.mp4')
        if not path.is_file():
            raise FileNotFoundError(path)
        print(f'\n![{title}](<{path}>)\n\n[播放 · {title}](<{path}>)')
    print('\n直接上传视频，我会按样片里的游戏风格自动剪好发给你。无需再写指令。')

if __name__=='__main__' and len(sys.argv)==1:
    welcome()
    sys.exit(0)

from analyze import classifier,extract
from arcade import PRESETS,decorate
from fx import ease,explode,impact_text,wipe,tag,ivory
from music import mix
from render import render as box_render
import cv2 as cv,numpy as np


def options(parser, args):
    data=json.loads(args.template.read_text(encoding='utf-8'))
    choices={'scene':['auto',*PRESETS], 'aspect':['auto','portrait','landscape'],
             'side':['auto','left','right']}
    if not isinstance(data,dict) or set(data)!=set(choices)|{'ambient','limit'}:
        parser.error('请使用模板中的五个参数 scene, aspect, side, ambient, limit')
    for key,valid in choices.items():
        if data[key] not in valid:
            parser.error(f'无效的 {key}，可选值为 {valid}')
    if type(data['ambient']) is not bool:
        parser.error('ambient 应为布尔值')
    if data['limit'] is not None and (type(data['limit']) is not int or not 1<=data['limit']<=12):
        parser.error('limit 应为 null 或 1 到 12 的整数')
    for key in data:
        if getattr(args,key) is not None:
            data[key]=getattr(args,key)
    data['mode']=data.pop('scene')
    return data

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('videos',type=Path,nargs='*')
    p.add_argument('-o','--output',type=Path,default=Path('cutcipe-gamecut-output'))
    p.add_argument('--template',type=Path,default=ROOT/'template/params.example.json')
    p.add_argument('--scene',choices=['auto',*PRESETS])
    p.add_argument('--aspect',choices=['auto','portrait','landscape'])
    p.add_argument('--side',choices=['auto','left','right'])
    p.add_argument('--limit',type=int,choices=range(1,13))
    p.add_argument('--no-ambient',dest='ambient',action='store_false',default=None)
    args=p.parse_args()
    if not args.videos:
        welcome()
    else:
        process([v.resolve() for v in args.videos],args.output.resolve(),**options(p,args))
