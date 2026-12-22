"""Side view punch detection. Finds incoming dark glove at the edge of a contrasting heavy bag."""
import cv2 as cv
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.signal import find_peaks

def scan(path,side='left',debug=False):
    v=cv.VideoCapture(str(path));fps=v.get(cv.CAP_PROP_FPS)
    if not v.isOpened(): raise ValueError('Cannot read '+str(path))
    W=384;H=int(round(W*v.get(4)/v.get(3)))
    if abs(v.get(3)/v.get(4)-16/9)>.05:
        raise ValueError('请使用 16:9 横屏侧拍原片')
    if v.get(7)>1800:
        raise ValueError('每条原片最多 1800 帧，请先按镜头拆分')
    gray=[]
    while True:
        ok,img=v.read()
        if not ok:break
        im=cv.cvtColor(cv.resize(img,(W,H),interpolation=cv.INTER_AREA),cv.COLOR_BGR2GRAY)
        if len(gray)>=1800: raise ValueError("请将视频拆分到每段不超过 1800 帧")
        gray.append(im if side=='left' else im[:,::-1])
    v.release()
    f=np.asarray(gray,dtype=np.float32);n=len(f)
    if n<8:return fps,n,[]
    # A vertical edge can be slightly slanted due to bag swing.
    xgrid=np.arange(6,int(W*.46))
    s=max(4,int(H*.045))
    profile=gaussian_filter1d(f,s*.48,axis=2)
    dif=profile[:,:,xgrid+s]-profile[:,:,xgrid-s]
    step=max(1,round(.10*fps));out=[]
    ys=np.arange(H)
    for k in range(n):
        d=dif[k]
        # Trim isolated bright lines (lettering) and search local gradients.
        peak=np.argmax(np.maximum(d,0).mean(0))
        x=xgrid[peak]
        valid=(np.abs(xgrid-x)<.09*W)
        edge=xgrid[valid][np.argmax(d[:,valid],axis=1)]
        wt=d[:,valid].max(1)
        use=wt>max(30,np.percentile(wt,52))
        if use.sum()<10:est=ys*0.+x
        else:
            fit=np.polyfit(ys[use],edge[use],1)
            est=np.clip(np.polyval(fit,ys),x-.11*W,x+.11*W)
        xx=est.astype(int).clip(2,W-3*s-2)
        # Closing gap at target, dark incoming glove outside the target.
        def band(j):
            return np.mean([f[j,ys,xx+offset] for offset in range(2,s+3)],axis=0)
        b=band(k); prev=band(max(0,k-step))
        after=band(min(n-1,k+1))
        approach=np.clip(prev-b,0,255)
        dark=np.clip((150-b)/100,0,1)
        support=np.clip((165-after)/120,.15,1)
        score=gaussian_filter1d(approach*dark*support,H*.024)
        score[:int(.22*H)]=0;score[int(.89*H):]=0
        y=np.argmax(score)
        out.append((score[y],xx[y],y))
    scores=np.array(out)[:,0]
    peaks=find_peaks(scores,distance=max(2,int(fps*.29)),height=max(42,np.max(scores)*.31))[0]
    events=[]
    for i in peaks:
        a,x,y=out[i]
        events.append(dict(frame=int(i),strength=round(float(a),2),x=round(float(x/W if side=='left' else 1-x/W),4),y=round(float(y/H),4)))
    if debug:
        tiles=[]
        v=cv.VideoCapture(str(path)); ii=0
        while v.grab():
            if ii in peaks:
                ok,frame=v.retrieve();frame=cv.resize(frame,(320,180))
                ev=events[len(tiles)];cv.circle(frame,(round(ev['x']*320),round(ev['y']*180)),11,(0,190,255),2)
                cv.putText(frame,f"{ii} / {scores[ii]:.0f}",(8,22),0,.6,(50,255,255),2,16);tiles.append(frame)
            ii+=1
        v.release()
        if tiles:
            while len(tiles)%4:tiles.append(np.zeros_like(tiles[0]))
            cv.imwrite(debug+'.jpg',np.vstack([np.hstack(z) for z in np.split(np.array(tiles),len(tiles)//4)]))
    return fps,n,events

if __name__=='__main__':
    import sys
    for p in sys.argv[1:]:
        print(scan(p,debug=p[:7]+'d')[:2])
