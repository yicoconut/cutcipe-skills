"""Original per-scene sequencer, optional local source ambience."""
import numpy as np, subprocess
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
def mix(wav,paths,clips,edits,total,ambient):
    rate=48000;audio=np.zeros((1600*total,2));rng=np.random.default_rng(77)
    def sin(x):return np.sin(2*np.pi*x)
    def play(frame,duration,fn,pan=0):
        i=round(frame*1600)
        n=min(len(audio)-i,round(rate*duration))
        if n<2 or i<0:return
        t=np.arange(n)/rate
        v=fn(t)*np.minimum(1,(n-np.arange(n))/300)
        audio[i:i+n]+=v[:,None]*np.sqrt([1-pan,1+pan])
    def noise(t,f1,f2):
        return sosfilt(butter(2,[f1,f2],fs=rate,btype='band',output='sos'),rng.normal(size=len(t)))
    def note(fr,hz,amp=.12,dur=.27,pan=0):
        play(fr,dur,lambda t:amp*(sin(t*hz)+.27*sin(t*hz*2)+.13*sin(t*hz*3))*np.exp(-t*4/dur)*np.minimum(t*420,1),pan)
    streams={}
    for e in edits:
        scene=e['scene'];f=e['output_hit'];a=e['output_in'];b=e['output_out']
        root={'pet':146.83,'keyboard':110,'court':73.42,'kitchen':130.813,'boxing':65.41,'flow':98}[scene]
        if ambient:
            j=e['src']
            if j not in streams:
                p=subprocess.run(['ffmpeg','-v','error','-i',str(paths[j]),'-map','0:a:0','-ac','1','-ar',str(rate),'-f','f32le','-'],capture_output=True)
                streams[j]=np.frombuffer(p.stdout,np.float32)
            raw=streams[j]
            if raw.size:
                ix=np.interp(np.arange(a*1600,b*1600)/1600,[a,f,b],[e['src_in'],e['frame'],e['src_out']])*rate/clips[j]['fps']
                segment=np.interp(ix,np.arange(raw.size),raw,left=0,right=0)
                segment[:1200]*=np.linspace(0,1,1200);segment[-1200:]*=np.linspace(1,0,1200)
                audio[a*1600:b*1600]+=.23*segment[:,None]
        # 120 BPM. Keep transients clear of the reward voice.
        for beat in range(a,b,15):
            if beat>=total-24:break
            i=beat//15;pitch=[1,1.5,1.25,2,1.5,1.25,1,1.5][i%8]*root
            note(beat,pitch*.5,.225,.44)
            for k in range(2):
                note(beat+7.5*k,pitch*(2 if k==0 else 3),.086,.23,.35*(-1)**k)
                play(beat+7.5*k,.11,lambda t:.077*noise(t,6300,13000)*np.exp(-44*t))
            if i%2==0:play(beat,.35,lambda t:.25*sin(54*t+1.9*(1-np.exp(-45*t)))*np.exp(-14*t))
            else:play(beat,.22,lambda t:.15*noise(t,1200,5500)*np.exp(-21*t))
        if scene=='court':
            play(f,.45,lambda t:(.53*sin(79*t+2.6*(1-np.exp(-54*t)))+.34*noise(t,230,4200))*np.exp(-t*16))
            play(f+3,.18,lambda t:.082*sin(780*t+1200*t*t)*np.sin(t*17)**2)
        elif scene=='keyboard':
            for p in (0,2,5):
                play(f+p,.08,lambda t:(.22*noise(t,1800,8600)+.15*sin(t*1200))*np.exp(-92*t))
                note(f+p,660*2**(p/12),.13,.19)
        elif scene=='kitchen':
            play(f-5,.16,lambda t:.13*noise(t,950,6500)*np.sin(t*19)**2)
            play(f,.12,lambda t:(.3*sin(t*363)+.48*noise(t,300,8000))*np.exp(-60*t))
            note(f+1,1046.5,.18);note(f+4,1568,.12)
        elif scene=='pet':
            play(f-3,.32,lambda t:.18*sin(430*t+780*t*t)*np.sin(9.8*t)**2)
            for j in [0,2,4]:note(f+j,587.3*2**(j/6),.105,.32,.18*(j-2))
        elif scene=='boxing':play(f,.38,lambda t:(.6*sin(58*t+2.3*(1-np.exp(-50*t)))+.31*noise(t,200,4300))*np.exp(-15*t))
        else:note(f,784);note(f+3,1175)
        if e.get('finish'):
            for i,m in enumerate([2,2.5,3,4]):note(f+3*i,root*m,.19,.71)
    audio[-19200:]*=np.linspace(1,0,19200)[:,None]
    write(wav,rate,(22200*np.tanh(1.91*audio)).astype(np.int16))
