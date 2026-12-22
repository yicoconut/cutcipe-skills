"""Burn an audio-driven waveform and/or elapsed-time strip into a CFR podcast cut."""
import argparse
import json
import subprocess as sp
import tempfile
from fractions import Fraction
from pathlib import Path

import numpy as np

def info(file):
    cmd=['ffprobe','-v','error','-of','json','-show_streams',str(file)]
    streams=json.loads(sp.check_output(cmd))['streams']
    return tuple(next(s for s in streams if s['codec_type']==kind) for kind in ('video','audio'))

def levels(source):
    # Measure 10 ms windows on the final soundtrack. Keep only compact RMS data.
    cmd=['ffmpeg','-nostdin','-v','error','-i',str(source),'-map','0:a:0','-ac','1','-ar','16000','-f','f32le','-']
    with sp.Popen(cmd,stdout=sp.PIPE) as p:
        chunks=[]
        while True:
            raw=p.stdout.read(640*1000)
            if not raw: break
            s=np.frombuffer(raw,np.float32)
            s=np.pad(s,(0,-len(s)%160)).reshape(-1,160)
            chunks.append(np.sqrt(np.mean(s*s,axis=1)))
        if p.wait() or not chunks: raise ValueError('Audio decoding failed')
    rms=np.concatenate(chunks)
    amp=np.convolve(rms,[.08,.22,.4,.22,.08],mode='same')
    ref=max(.001,float(np.percentile(amp,98.5)))
    return np.clip((amp/ref-.012)/.988,0,1)**.70

def bands(width,height,rate,frames,env,progress,color):
    scale=min(width/1920,height/1080)
    track=2*max(1,round(4*scale))
    lower=2*max(20,round(76*scale)) if env is not None else 0
    upper=track+2 if progress else 0
    canvas=np.zeros((upper+lower,width,4),np.uint8)
    if progress:
        canvas[track:upper,:,3]=65
        x=np.arange(width)+.5
    if lower:
        bottom=canvas[upper:]
        bottom[:,:,3]=(145*np.linspace(0,1,lower)**1.55).astype(np.uint8)[:,None]
        pitch=max(3,round(8*scale))
        count=2*min(44,int(.42*width/pitch))+1
        ids=np.arange(count)-count//2
        falloff=np.clip((count/2-np.abs(ids))/(count*.155),0,1)
        taper=falloff**.7
        radius=max(.82,pitch*.266)
        half=int(np.ceil(radius+.5))
        dx=np.arange(-half,half+1)
        xx=width//2+ids[:,None]*pitch+dx
        cy=lower-round(70*scale)
        reach=round(32*scale)+3
        yy=np.arange(-reach,reach+1)
        field=bottom[cy-reach:cy+reach+1]
        area=field[:,xx]
        back=area[...,3].astype(np.float32)/255
        rgb=np.where((ids<=0)[:,None],np.array(color),[255,249,232])
        rgb=rgb[None,:,None,:]
        alpha=np.where(ids<=0,1,.87)*taper
        secs=np.arange(len(env))*.01+.005
    for i in range(frames):
        if progress:
            edge=width*i/max(1,frames-1)
            blend=np.clip(edge-x+.5,0,1)
            canvas[:track,:,:3]=np.where((x<edge)[:,None],color,[255,244,225])
            canvas[:track,:,3]=np.round(58+197*blend).astype(np.uint8)
            if 0<edge<width:
                canvas[:track,max(0,int(edge)-track):int(edge),:3]=[255,250,217]
        if lower:
            t=(i+.5)/rate
            samples=np.interp(t+ids*.04,secs,env,left=0,right=0)
            length=np.maximum(0,(2.3+26*samples)*scale*taper-radius)
            d=np.maximum(np.abs(yy[:,None])-length,0)
            mask=np.clip(radius+.5-np.sqrt(d[:,:,None]**2+dx**2),0,1)*alpha[None,:,None]
            opacity=mask+(1-mask)*back
            area[...,:3]=np.round(rgb*(mask/np.maximum(opacity,.0001))[...,None])
            area[...,3]=np.round(255*opacity)
            field[:,xx]=area
        yield canvas

def render(source,target,waveform=True,progress=True,accent='FFDA55'):
    source,target=Path(source),Path(target)
    if target.exists() or target.suffix.lower()!='.mp4':
        raise ValueError('Provide an unused .mp4 output path')
    if not (waveform or progress): raise ValueError('Choose at least one layer')
    color=tuple(bytes.fromhex(accent.lstrip('#')))
    if len(color)!=3: raise ValueError('Use RRGGBB')
    v,a=info(source)
    w,h=int(v['width']),int(v['height'])
    fps=Fraction(v['r_frame_rate'])
    frames=int(v['nb_frames'])
    if min(w,h)<240 or abs(float(Fraction(v['avg_frame_rate'])/fps)-1)>.0001:
        raise ValueError('Render a constant frame rate cut of at least 240p first')
    env=levels(source) if waveform else None
    seq=bands(w,h,float(fps),frames,env,progress,color)
    first=next(seq)
    rows=first.shape[0]
    top=2*max(1,round(4*min(w/1920,h/1080)))+2
    if waveform and progress:
        graph=(f'[1:v]split=2[a][b];[a]crop=iw:{top}:0:0[t];[b]crop=iw:ih-{top}:0:{top}[w];'
               '[0:v][t]overlay=0:0[v];[v][w]overlay=0:H-h[out]')
    else:
        graph='[0:v][1:v]overlay=0:'+('0' if progress else 'H-h')+'[out]'
    target.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=target.parent) as tmp:
        temp=Path(tmp)/'branded.mp4'
        cmd=['ffmpeg','-nostdin','-v','error','-i',str(source),'-f','rawvideo','-pix_fmt','rgba',
             '-video_size',f'{w}x{rows}','-framerate',str(fps),'-i','pipe:0','-filter_complex',graph,
             '-map','[out]','-map','0:a:0','-c:a','copy','-c:v','libx264','-threads','5','-crf','16',
             '-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',str(temp)]
        with sp.Popen(cmd,stdin=sp.PIPE) as p:
            p.stdin.write(first)
            for idx,band in enumerate(seq,1):
                p.stdin.write(band)
                if idx%600==0: print(idx,frames,flush=True)
            p.stdin.close()
            if p.wait(): raise RuntimeError('Video encode failed')
        ov,oa=info(temp)
        if int(ov['nb_frames'])!=frames or abs(float(ov['duration'])-float(v['duration']))>.002 or abs(float(oa['duration'])-float(a['duration']))>.002:
            raise ValueError('Unexpected frame count or stream length')
        temp.rename(target)
    print(target,frames,'frames',ov['duration'],'seconds')

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('source')
    ap.add_argument('target')
    ap.add_argument('--accent',default='FFDA55')
    ap.add_argument('--no-waveform',action='store_true')
    ap.add_argument('--no-progress',action='store_true')
    opts=ap.parse_args()
    render(opts.source,opts.target,not opts.no_waveform,not opts.no_progress,opts.accent)
