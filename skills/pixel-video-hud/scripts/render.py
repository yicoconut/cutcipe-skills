"""Render a confirmed Pixel Video HUD plan. Source media stays local."""
from pathlib import Path
from fractions import Fraction
import argparse, json, math, subprocess
from interface import Screen,A
from synthesize_score import save_score

def check(p,duration):
    p.pop("mode", None)  # The previous draft carried a selector.
    p['title']=p.get('title','').strip() or 'EARTH ONLINE'
    if p['source_audio'] not in ('keep','mute'):
        raise ValueError('Choose keep or mute')
    if not p['title'].strip() or not p['character'].strip():raise ValueError('Missing title or character')
    op=p['opening']
    if not 0<=op['press']<op['end']<op['loading_end']<duration: raise ValueError('Opening exceeds clip')
    if not 1<=len(p['route'])<=5:raise ValueError('Expected 1–5 route labels')
    cues=[('play',op['press'])]
    times=[op['press'],op['loading_end'],*p['audio'].get('cuts',[])]
    if not all(0<=x<duration for x in times):raise ValueError('Invalid audio anchor')
    if not p['events']:raise ValueError('No events')
    task=None;progress=0;slots=set();xp=p.get('initialXp',0)
    for i,e in enumerate(p['events']):
        t=e['at']; k=e['type']
        end=p['events'][i+1]['at'] if i+1<len(p['events']) else duration
        if not op['loading_end']<=t<end<=duration or not e['title'].strip():
            raise ValueError(f"Invalid event {i+1} at {t}")
        if k not in ('quest','pickup','progress','experience','achievement','complete'):raise ValueError(k)
        if e.get("duration",3.6)<=0:raise ValueError("Duration must be positive")
        if k=='quest':
            if task or not e['questId'] or not isinstance(e['total'],int) or e['total']<1:raise ValueError('Invalid new quest')
            task=e;progress=0
        if k in ('progress','complete'):
            if not task or e['questId']!=task['questId']:raise ValueError('Unmatched quest')
            if k=='progress':
                if not isinstance(e["current"],int) or not progress<e['current']<task['total']:raise ValueError('Invalid progress')
                progress=e["current"]
            else:task=None
        if e.get('icon','pack') not in ('compass','experience','flower','pack','map'):raise ValueError('Invalid icon')
        if k=='pickup':
            slots.add((e.get('icon','pack'),e['title']))
            if len(slots)>5 or not isinstance(e.get('count',1),int) or e.get('count',1)<1:raise ValueError('Inventory limit or count')
        if not isinstance(e.get('xp',0),int) or e.get("xp",0)<0:raise ValueError('Invalid XP')
        xp+=e.get('xp',0)
        if not e['mood'] or not e['experience'] or not 1<=len(e['dialogue'])<=2:raise ValueError('Missing story lines')
        if e.get('investigate'):
            if not t<=e['confirm_at']<e['collect_at']<min(t+e.get('duration',3.6),end):raise ValueError('Inspection outside card')
            cues.extend([('inspect',e['confirm_at']),('collect',e['collect_at'])])
        if e.get('sfx',True):cues.append((k,t))
        times.append(t)
    if len(p.get('hearts',[]))>10 or len(p.get('hunger',[]))>10 or not 0<=p.get('armor',0)<=10:
        raise ValueError('Status bar out of range')
    if not 0<p['xpGoal'] or xp>p['xpGoal']:raise ValueError('XP bar too small')
    if not all(0<=p['audio'].get(k,1)<=1 for k in ['music','effects']):raise ValueError('Invalid gain')
    # Near-coincident events share a downbeat. Individual SFX retain their exact onset.
    anchors=[]
    for t in sorted(times):
        if not anchors or t-anchors[-1]>=.3:anchors.append(t)
    return anchors,sorted(cues,key=lambda x:x[1])

def mix_original(source,out,seconds):
    """Mix on the score's sample clock, with 10 ms RMS windows and a smooth release."""
    import wave
    import numpy as np
    with wave.open(str(out/'score.wav'),'rb') as f:
        n=f.getnframes()
        music=np.frombuffer(f.readframes(n),'<i2').reshape(-1,2).astype(np.float32)/32768
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(source),'-map','0:a:0','-vn','-t',str(seconds),
                                 '-af','aresample=44100:async=1:first_pts=0','-ar','44100','-ac','2','-f','f32le','-'])
    src=np.frombuffer(raw,'<f4').reshape(-1,2)[:n]
    if len(src)<n:src=np.pad(src,((0,n-len(src)),(0,0)))
    win=441
    env=np.sqrt(np.mean(np.pad(src,((0,(-n)%win),(0,0))).reshape(-1,win*2)**2,axis=1))
    gain=1.; gains=[]
    for rms in env:
        target=max(.24,min(1.,(.04/max(float(rms),1e-6))**.84))
        gain+=(target-gain)*(.67 if target<gain else .035)
        gains.append(gain)
    for start in range(0,n,441000):
        stop=min(n,start+441000)
        music[start:stop]*=(.78*np.interp(np.arange(start,stop)/win,np.arange(len(gains)),gains))[:,None]
    music+=src
    music*=min(1.,.94/max(.001,float(np.max(np.abs(music)))))
    with wave.open(str(out/'mix.wav'),'wb') as f:
        f.setparams((2,2,44100,n,'NONE','NONE'))
        f.writeframes(np.rint(music*32767).astype('<i2').tobytes())


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    for arg in ['source','plan','output']:cli.add_argument(arg,type=Path)
    cli.add_argument('--audio',choices=['keep','mute'])
    cli.add_argument('--avatar',type=Path,default=A/'default-avatar.gif')
    cli.add_argument('--font',type=Path)
    cli.add_argument('--lossless',action='store_true')
    args=cli.parse_args()
    p=json.loads(args.plan.read_text(encoding='utf8'))
    if args.audio:p['source_audio']=args.audio
    probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(args.source)]))
    v=next(i for i in probe['streams'] if i['codec_type']=='video' and not i.get('disposition',{}).get('attached_pic'))
    w,h=v['width'],v['height']
    if not .50<=w/h<=2.05 or any(x.get('rotation') for x in v.get('side_data_list',[])) or v.get('sample_aspect_ratio','1:1') not in ('1:1','N/A'):
        raise ValueError('Need square pixels and an upright 1:2 to 2.05:1 frame')
    fps=Fraction(v['avg_frame_rate'])
    if abs(float(fps-Fraction(v['r_frame_rate'])))>.005:raise ValueError('CFR required')
    timestamps=subprocess.check_output(['ffprobe','-v','error','-select_streams',str(v['index']),'-show_entries','frame=best_effort_timestamp_time','-of','csv=p=0',str(args.source)],text=True)
    pts=[float(x.split(',')[0]) for x in timestamps.splitlines() if x.split(',')[0].replace('.','').lstrip('-').isdigit()]
    if not pts or any(abs((x-pts[0])-i/float(fps))>max(.0011,float(Fraction(v['time_base']))) for i,x in enumerate(pts)):
        raise ValueError('Variable frame timing detected')
    duration=float(len(pts)/fps)
    pixel=v['pix_fmt']
    hlg=v.get('color_transfer')=='arib-std-b67'
    if (v.get('color_range','tv')!='tv' or
        (hlg and (pixel!='yuv420p10le' or v.get('color_space')!='bt2020nc' or v.get('color_primaries')!='bt2020')) or
        (not hlg and (pixel!='yuv420p' or v.get('color_transfer','bt709')!='bt709' or v.get('color_space','bt709')!='bt709'))):
        raise ValueError('Use limited range 8-bit SDR BT.709 or 10-bit HLG BT.2020')
    if any('DOVI' in x.get('side_data_type','') for x in v.get('side_data_list',[])):raise ValueError('Dolby Vision metadata not supported')
    cuts,cues=check(p,duration)
    font=args.font or next((Path(s) for s in ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc','/System/Library/Fonts/PingFang.ttc','C:/Windows/Fonts/msyhbd.ttc'] if Path(s).exists()),None)
    if not font:raise ValueError('Specify --font with a Chinese font file')
    screen=Screen(p,args.avatar,font,w/h)
    out=args.output
    out.mkdir(parents=True,exist_ok=True)
    if any(out.iterdir()):raise FileExistsError('Please choose an empty output directory')
    keep=p['source_audio']=='keep' and any(x['codec_type']=='audio' for x in probe['streams'])
    audio=p['audio']
    for name,obj in [('plan',p),('nodes',dict(seconds=duration,originalMixed=keep,cuts=cuts,effects=cues))]:
        (out/(name+'.json')).write_text(json.dumps(obj,ensure_ascii=False,indent=2),encoding='utf8')
    save_score(out/'score.wav',duration,'rhythm',cuts,cues,style=audio['style'],music_gain=audio.get('music',1),effects_gain=audio.get('effects',1))
    cmd=['ffmpeg','-v','error','-nostdin','-n','-noautorotate','-i',str(args.source),'-f','rawvideo','-pix_fmt','rgba','-video_size',f'{w}x{h}','-framerate',str(fps),'-i','pipe:0','-i',str(out/'score.wav')]
    matrix='bt2020' if hlg else 'bt709'
    fmt='yuv420p10' if hlg else 'yuv420'
    alpha='yuva420p10le' if hlg else 'yuva420p'
    filt=f"[1:v]scale=in_range=pc:out_range=tv:out_color_matrix={matrix},format={alpha}[hud];[0:{v['index']}][hud]overlay=format={fmt}:alpha=straight:shortest=1[video];"
    if keep:
        mix_original(args.source,out,duration)
        cmd[-1]=str(out/'mix.wav')
    filt+='[2:a]anull[a]'
    cmd+=['-filter_complex',filt,'-map','[video]','-map','[a]','-c:a','aac','-b:a','192k','-pix_fmt',pixel,'-fps_mode','passthrough','-color_range','tv']
    for k,opt in [('color_primaries','-color_primaries'),('color_space','-colorspace'),('color_transfer','-color_trc')]:
        if k in v:cmd+=[opt,v[k]]
    if hlg:
        from hlg import overlay_hlg
        cmd+=['-c:v','libx265','-preset','ultrafast','-tag:v','hvc1','-x265-params','lossless=1:log-level=error:pools=4']
    else:cmd+=['-c:v','libx264','-preset','fast']+(['-qp','0'] if args.lossless else ['-crf','16'])
    cmd+=['-movflags','+faststart','-t',str(duration),str(out/'final.mp4')]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
        try:
            for i in range(len(pts)):
                frame=screen.draw(float(i/fps)).resize((w,h),0)
                if i==0:frame.save(out/'opening.png')
                if hlg:frame=overlay_hlg(frame)
                proc.stdin.write(frame.tobytes())
        finally:
            proc.stdin.close()
        if proc.wait():raise RuntimeError("ffmpeg failed")
    streams=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(out/'final.mp4')]))['streams']
    vid=next(x for x in streams if x['codec_type']=='video')
    snd=next(x for x in streams if x['codec_type']=='audio')
    if (int(vid['nb_frames'])!=len(pts) or abs(float(snd['duration'])-duration)>.05 or (vid['width'],vid['height'])!=(w,h)):
        raise RuntimeError('Check frame count, resolution and audio duration')
    print("Story HUD",len(pts),"frames |",len(cues),"sounds |",out/"final.mp4")
if __name__=='__main__':main()
