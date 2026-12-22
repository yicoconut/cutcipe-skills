"""Original synth bass, broken beat and responsive hit Foley."""
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
R=48000
def score(file,frames,hits,replay):
    rng=np.random.default_rng(718)
    audio=np.zeros((frames*1600,2))
    def add(frame,dur,fn,pan=0):
        j=round(frame*1600);n=min(round(dur*R),len(audio)-j)
        if n<=0 or j<0:return
        t=np.arange(n)/R
        s=fn(t)*np.minimum(1,(n-np.arange(n))/256)
        audio[j:j+n]+=s[:,None]*np.sqrt([1-pan,1+pan])
    def noise(t,lo,hi):
        v=sosfilt(butter(2,[lo,hi],fs=R,output='sos',btype='band'),rng.normal(size=len(t)))
        return v/(np.std(v)+1e-6)
    def sin(t):return np.sin(t*np.pi*2)
    for i in range(0,frames//15):
        f=i*15
        if f>=replay-15:break
        note=[49,49,58.27,43.65,49,49,65.41,58.27][i%8]
        add(f,.41,lambda t:.19*np.tanh(2.6*(sin(t*note)+.32*sin(2*note*t)+.18*sin(3*note*t)))*np.exp(-t*6))
        if i%4 in (0,3):
            add(f,.32,lambda t:.5*sin(48*t+2.8*(1-np.exp(-t*46)))*np.exp(-t*14))
        if i%4==2:
            add(f,.24,lambda t:(.19*noise(t,900,7400)+.16*sin(t*194))*np.exp(-t*20))
        for j in range(4 if i%4==3 else 2):
            add(f+j*(3.75 if i%4==3 else 7.5),.1,lambda t:.065*noise(t,6500,14000)*np.exp(-t*54),.35*(-1)**j)
        if i%4 in [0,2]:
            for k in range(3):
                add(f+7.5+k*5.625,.28,lambda t:.062*(.55**k)*np.exp(-16*t)*(sin(t*note*8)+.55*sin(t*note*12)+.35*sin(t*note*16)),.45*(-1)**k)
    for i,f in enumerate(hits+[replay]):
        crit=(i+1)%3==0 or i>=len(hits)-1
        add(f-6,.22,lambda t:.135*noise(t,270,3800)*np.sin(np.pi*t/.22)**3,-.1)
        add(f,.5,lambda t:.62*sin((52 if crit else 76)*t+4.4*(1-np.exp(-t*52)))*np.exp(-t*(11 if crit else 17)))
        add(f,.30,lambda t:.35*noise(t,105,660)*np.exp(-t*19)+.27*noise(t,930,8800)*np.exp(-t*52),-.24)
        if crit:
            add(f,1.1,lambda t:.15*noise(t,55,3300)*np.exp(-t*5))
            for j in range(3):
                add(f+j*1.35,.55,lambda t:.095*sin((784,1174.66,1568)[j]*t)*np.exp(-t*8),.34*(j-1))
    add(replay-45,.5,lambda t:.20*noise(t,280,3500)*np.sin(np.pi*t/.5)**2+.14*sin(490*t-370*t*t)*np.sin(np.pi*t/.5))
    add(replay-30,1,lambda t:.19*(sin(42*t+35*t*t)+.5*noise(t,300,4500))*t*t)
    for k in [1,1.5,2.38,3]:
        add(replay,1.98,lambda t:.17*sin(t*98*k)*np.exp(-2.8*t))
    audio+=.095*np.roll(audio[:,::-1],int(.17*R),axis=0)* (np.arange(len(audio))[:,None]>.17*R)
    audio[-12000:]*=np.linspace(1,0,12000)[:,None]
    write(file,R,(np.tanh(audio*1.45)*18800).astype('int16'))
