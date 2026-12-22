"""Local podcast director. All edit decisions are in the uncut master timebase."""
import argparse
import json
import shutil
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from scipy.signal import correlate, butter, sosfilt

SR = 4000

def run(cmd):
    return subprocess.check_output(list(map(str, cmd)))

def ff(*args):
    return run(['ffmpeg','-nostdin','-hide_banner','-loglevel','error',*args])

def probe(path):
    return json.loads(run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',path]))

def samples(path, start=0, duration=None):
    opts=['-ss',str(start)] if start else []
    if duration:
        opts+=['-t',str(duration)]
    raw=ff(*opts,'-i',path,'-map','0:a:0','-ar',SR,'-ac',1,'-f','f32le','pipe:1')
    return np.frombuffer(raw,np.float32)

def match(master, camera):
    # Normalized correlation avoids matching the loudest rather than most similar words.
    filt=butter(2,[180,1600],fs=SR,btype='band',output='sos')
    x=sosfilt(filt,master)
    y=sosfilt(filt,camera)
    n=min(7*SR,len(x)//4,len(y)//3)
    if n<SR: raise ValueError('For clips under four seconds set offset explicitly')
    energy=np.cumsum(np.r_[0,y*y])
    norm=np.sqrt(np.maximum(energy[n:]-energy[:-n],1e-12))
    checks=[]
    for i in np.linspace(0,len(x)-n,7).astype(int):
        part=x[i:i+n]
        cc=np.abs(correlate(y,part,mode='valid',method='fft')) / (norm*max(1e-10,np.linalg.norm(part)))
        k=int(cc.argmax())
        checks.append(dict(at=round(float(i+n/2)/SR,4),offset=round(float(k-i)/SR,6),score=round(float(cc[k]),4)))
    good=[a for a in checks if a['score']>.13]
    if len(good)<3: raise ValueError(f'Insufficient common audio. Set an explicit offset. {checks}')
    offset=float(np.median([a['offset'] for a in good]))
    if max(abs(a['offset']-offset) for a in good)>.035:
        raise ValueError(f'Timing changes mid-recording. Split and align separately. {checks}')
    return offset,checks

def by_mic(mics, default, hold):
    # Isolated, level-matched mics on the master clock. Keep the last view through overlap.
    ids=list(mics)
    windows=SR//5
    count=min(len(a)//windows for a in mics.values())
    if len(ids)<2 or count<3: raise ValueError('Need two or more isolated microphone tracks')
    rms=np.array([np.sqrt(np.mean(a[:count*windows].reshape(-1,windows)**2,axis=1)) for a in mics.values()])
    db=20*np.log10(1e-8+rms)
    active=default
    shots=[dict(at=0,view=active)]
    pending=0
    for i in range(count):
        col=db[:,i]
        j=int(col.argmax())
        if col[j]<-45 or col[j]-np.sort(col)[-2]<5 or ids[j]==active:
            pending=0
            continue
        if pending==0 or last!=j: pending=1
        else: pending+=1
        last=j
        if pending>=2 and (i-1)*.2-shots[-1]['at']>=hold:
            active=ids[j]
            shots.append(dict(at=round((i-1)*.2,3),view=active))
            pending=0
    return shots

def keeps(data):
    x=y=0.
    for cut in data['cuts']:
        a,b,j=map(float,(cut['a'],cut['b'],cut['join_sec']))
        if not x<=a<b<=data['source_sec'] or j<y: raise ValueError('Invalid timeline')
        if a>x+.001: yield x,a,y,j
        x,y=b,j
    if data['source_sec']>x+.001: yield x,data['source_sec'],y,data['duration_sec']

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('plan',type=Path)
    parser.add_argument('out',type=Path)
    parser.add_argument('--plan-only',action='store_true')
    args=parser.parse_args()
    config=json.loads(args.plan.read_text())
    layers=config.get('overlay',{})
    if not isinstance(layers,dict) or set(layers)-{'waveform','progress','accent'}:
        parser.error('overlay accepts waveform, progress and accent')
    if any(type(layers.get(k,False)) is not bool for k in ['waveform','progress']):
        parser.error('waveform and progress are boolean flags')
    base=args.plan.resolve().parent
    def path(s):
        p=(base/s).resolve(strict=True)
        if not p.is_file(): raise ValueError(p)
        return p
    out=args.out
    if out.exists(): raise FileExistsError('Provide a new output directory')
    master=path(config['master'])
    ref=samples(master)
    duration=len(ref)/SR
    if 'cuts' in config:
        data=json.loads(path(config['cuts']).read_text())
        audio=path(config['edited_audio'])
        if abs(data['source_sec']-duration)>.03 or abs(len(samples(audio))/SR-data['duration_sec'])>.03:
            raise ValueError('Wrong edits or soundtrack duration')
    else:
        data=dict(source_sec=duration,duration_sec=duration,cuts=[])
        audio=master
    fps=float(config.get('fps',24))
    w,h=config.get('size',[1920,1080])
    if not 1<=fps<=120 or min(w,h)<16 or w%2 or h%2: raise ValueError('Invalid size/FPS')
    cameras={}
    for name,c in config['cameras'].items():
        file=path(c['file'])
        info=probe(file)
        vid=next(x for x in info['streams'] if x['codec_type']=='video')
        check=[]
        offset=c.get('offset','auto')
        if offset=='auto':
            offset,check=match(ref,samples(file))
        cameras[name]=dict(file=str(file),offset=float(offset),anchors=check,
                           duration=float(vid.get('duration') or info['format']['duration']),
                           width=vid['width'],height=vid['height'])
        print(name,'offset',offset,'anchors',check,flush=True)
    views=config.get('views',{c:dict(camera=c) for c in cameras})
    shots=config.get('shots',[dict(at=0,view=next(iter(views)))])
    if 'mics' in config:
        if 'shots' in config: raise ValueError('Choose shots OR mics')
        mics={k:samples(path(v)) for k,v in config['mics'].items()}
        if any(abs(len(m)-len(ref))>SR*.1 for m in mics.values()): raise ValueError('Align isolated tracks to master first')
        shots=by_mic(mics,config.get('opening',next(iter(views))),config.get('hold',1.5))
    if not shots or shots[0]['at']!=0 or any(s['view'] not in views for s in shots) or any(a['at']>=b['at'] for a,b in zip(shots,shots[1:])):
        raise ValueError('Sort shots by source time, start at 0 and use named views')
    spans=[]
    for start,end,t,u in keeps(data):
        for i,shot in enumerate(shots):
            x=max(start,shot['at'])
            z=min(end,shots[i+1]['at'] if i+1<len(shots) else duration)
            if z<=x: continue
            view=views[shot['view']]
            camera=cameras[view['camera']]
            a=round((t+x-start)*fps)
            b=round((u if z>=end-1e-5 else t+z-start)*fps)
            if b<=a: continue
            seek=x+camera['offset']+a/fps-(t+x-start)
            if seek<-.05 or z+camera['offset']>camera['duration']+.06:
                raise ValueError(f"Camera {view['camera']} outside coverage {x}–{z}")
            crop=view.get('crop',[0,0,1,1])
            l,top,cw,ch=crop
            if min(l,top)<0 or min(cw,ch)<=0 or l+cw>1.00001 or top+ch>1.00001: raise ValueError('Bad crop')
            spans.append(dict(view=shot['view'],camera=view['camera'],crop=crop,source_in=x,source_out=z,
                              file_in=max(0,seek),frame_in=a,frame_out=b))
    if not spans or spans[0]['frame_in']!=0 or any(a['frame_out']!=b['frame_in'] for a,b in zip(spans,spans[1:])) or spans[-1]['frame_out']!=round(data['duration_sec']*fps):
        raise ValueError('Gap in edited timeline')
    out.mkdir(parents=True)
    report=dict(fps=fps,size=[w,h],duration=data['duration_sec'],cameras=cameras,shots=shots,spans=spans)
    report['overlay']=layers
    (out/'timeline.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
    if args.plan_only: return
    render(spans,cameras,w,h,fps,audio,out,data['duration_sec'])
    if layers.get('waveform') or layers.get('progress'):
        from podcast_overlay import render as overlay
        overlay(out/'cut.mp4',out/'presentation.mp4',bool(layers.get('waveform')),
                bool(layers.get('progress')),layers.get('accent','FFDA55'))

def render(spans,cameras,w,h,fps,audio,out,dur):
    # Independent seeks bound memory for long interviews. Rebuild timestamps once
    # on the final frame grid instead of accumulating rounded segment durations.
    with tempfile.TemporaryDirectory(dir=out) as tmp:
        root=Path(tmp)
        elementary=root/'picture.h264'
        with elementary.open('wb') as video:
            for idx,s in enumerate(spans):
                cam=cameras[s['camera']]
                nc=s['frame_out']-s['frame_in']
                l,t,cw,ch=s['crop']
                crop=f'crop=iw*{cw}:ih*{ch}:iw*{l}:ih*{t}'
                vf=(f'setpts=PTS-STARTPTS,{crop},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,'
                    f'crop={w}:{h},setsar=1,fps={fps},format=yuv420p')
                # Freeze only the final kept frame to cover any room tone, never
                # show a frame from inside a removed interval.
                length=s['source_out']-s['source_in']
                # A shot's independently rounded length can differ by one frame
                # from the global grid. Only pad genuine room-tone intervals.
                if nc-length*fps < 1.001: length=nc/fps
                vf+=f',trim=end_frame={max(1,round(length*fps))},tpad=stop_mode=clone:stop_duration=0.5'
                print(f"Shot {idx+1}/{len(spans)} {s['view']} {nc} frames",flush=True)
                part=root/'shot.h264'
                ff('-y','-ss',f"{max(0,s['file_in']-.5/fps):.7f}",'-i',cam['file'],'-map','0:v:0','-an','-vf',vf,
                   '-frames:v',nc,'-c:v','libx264','-threads',4,'-preset','veryfast','-crf','17',
                   '-bf','0','-g',round(fps*2),'-f','h264',part)
                if part.stat().st_size==0: raise ValueError('Empty shot')
                with part.open('rb') as fp: shutil.copyfileobj(fp,video)
        movie=root/'cut.mp4'
        ff('-fflags','+genpts','-r',fps,'-i',elementary,'-i',audio,'-map','0:v:0','-map','1:a:0',
           '-c:v','copy','-c:a','aac','-b:a','192k','-ar',48000,'-movflags','+faststart',movie)
        streams=probe(movie)['streams']
        v,a=streams
        va=float(v['duration'])
        aa=float(a['duration'])
        check=dict(frames=int(v['nb_frames']),video_sec=va,audio_sec=aa,difference_ms=round(1000*abs(va-aa),3))
        print(check)
        if check['frames']!=spans[-1]['frame_out'] or max(abs(va-aa),abs(va-dur),abs(aa-dur))>1/fps:
            raise ValueError('Sync check failed')
        (out/'check.json').write_text(json.dumps(check,indent=2))
        movie.replace(out/'cut.mp4')

if __name__=='__main__':
    main()
