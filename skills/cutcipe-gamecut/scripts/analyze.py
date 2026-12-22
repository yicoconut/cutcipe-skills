"""Offline scene labels + temporal event proposals, independent of paths and filenames."""
import os
import cv2 as cv, numpy as np, subprocess, tempfile, json
from pathlib import Path
from scipy.signal import find_peaks
from scipy.ndimage import gaussian_filter1d
cv.setNumThreads(3)
def classifier(tmp):
    exe=Path(tmp)/'scene'
    subprocess.run(['clang','-fobjc-arc','-Wno-deprecated-declarations','-framework','Foundation','-framework','Vision',str(Path(__file__).with_name('labels.m')),'-o',str(exe)],check=True)
    return exe

def choose(rows):
    def label(*keys):
        arr=[max(r.get(k,0) for k in keys) for r in rows]
        return .68*np.mean(arr)+.32*max(arr)
    scores=dict(boxing=label('boxing','kickboxing'),pet=label('dog','canine','cat','feline','puppy','kitten'),
                keyboard=label('keyboard','computer_keyboard','laptop','typing','keypad'),
                kitchen=max(label('cutting_board','cooking','kitchen','chef'),min(label('knife','utensil'),label('food','vegetable','fruit','meat'))),
                court=max(label('basketball','basketball_court'),min(label('ball'),label('sport','sports_equipment'))*.8))
    best=max(scores,key=scores.get)
    if scores['pet']>.15 and best=='court' and scores['pet']>scores['court']*.42:best='pet'
    return (best if scores[best]>.105 else 'flow'),{k:round(float(v),3) for k,v in scores.items()}

def ball_pos(im):
    h,w=im.shape[:2]
    b,g,r=cv.split(im.astype(np.int16))
    mask=np.uint8((r-g>14)&(r-b>11)&(r>46)&(g-b<52))*255
    mask=cv.morphologyEx(mask,cv.MORPH_CLOSE,np.ones((5,5),np.uint8))
    opts=[]
    for c in cv.findContours(mask,cv.RETR_EXTERNAL,cv.CHAIN_APPROX_SIMPLE)[0]:
        x,y,ww,hh=cv.boundingRect(c);area=cv.contourArea(c)
        if .045*min(w,h)<ww<.6*w and .63<ww/hh<1.6 and area>.42*ww*hh:
            opts.append((area,(x+ww/2)/w,(y+hh)/h,ww/w))
    return max(opts,default=(0.,0.,0.,0.))

def extract(path,exe,mode,tmp):
    v=cv.VideoCapture(str(path)); fps=v.get(5);N=int(v.get(7))
    if not v.isOpened() or fps<=0 or N<5:raise ValueError('无法解码 '+str(path))
    stride=max(1,round(fps/24));samples=[];gray=[];times=[];cuts=[0];balls=[];prev=None
    for i in range(N):
        if not v.grab():break
        if i%stride:continue
        ok,b=v.retrieve()
        if not ok:break
        if not times:
            h,w=b.shape[:2];size=(round(w*240/max(w,h)),round(h*240/max(w,h)))
        small=cv.resize(b,size,interpolation=cv.INTER_AREA)
        g=cv.cvtColor(small,cv.COLOR_BGR2GRAY)
        changed=prev is not None and np.mean(cv.absdiff(prev,small))>41 and len(times)-cuts[-1]>.55*fps/stride
        if changed:cuts.append(len(times))
        if exe and (changed or not samples or i-samples[-1][0]>=fps*.72):
            jpg=Path(tmp)/f'img-{len(samples):05d}.jpg'
            cv.imwrite(str(jpg),cv.resize(b,(round(w*670/max(w,h)),round(h*670/max(w,h))),interpolation=cv.INTER_AREA))
            samples.append((i,jpg))
        times.append(i);gray.append(g);balls.append(ball_pos(small));prev=small
    v.release()
    if len(times)<5:raise ValueError('素材过短')
    predictions=[]
    for start in range(0,len(samples),48):
        batch=samples[start:start+48]
        result=subprocess.run([str(exe),*[str(p) for _,p in batch]],capture_output=True)
        if result.returncode:raise RuntimeError('Vision 本地分类失败，需运行在允许 Apple Vision 的 macOS 环境。'+result.stderr.decode()[-600:])
        predictions.extend(zip([i for i,_ in batch],json.loads(result.stdout)))
    boxes=[]
    if exe and any(r.get('dog',0)>.10 or r.get('cat',0)>.10 for _,r in predictions):
        for offset in range(0,len(samples),40):
            batch=samples[offset:offset+40]
            ans=subprocess.run([str(exe),*[str(p) for _,p in batch]],env={**os.environ,'GAMECUT_PETS':'1'},capture_output=True)
            if not ans.returncode:
                boxes.extend([[j,*r['box']] for (j,_),r in zip(batch,json.loads(ans.stdout)) if 'box' in r])
    cuts.append(len(times));shots=[]
    for a,b in zip(cuts,cuts[1:]):
        if b-a<max(5,.40*fps/stride):continue
        rows=[r for i,r in predictions if times[a]<=i<=times[b-1]]
        scene,scores=choose(rows) if rows else (mode,{})
        if mode!='auto':scene=mode
        info=dict(scene=scene,scores=scores,first=times[a],last=times[b-1])
        roi=[q for q in boxes if times[a]<=q[0]<=times[b-1]] if scene=='pet' else []
        ev=events(gray[a:b],np.array(balls[a:b]),times[a:b],fps/stride,scene,roi)
        if roi:info['tracking']=roi
        info['events']=ev
        shots.append(info)
    return dict(file=Path(path).name,width=w,height=h,fps=fps,frames=times[-1]+1,shots=shots)

def events(gray,ball,ts,hz,scene,boxes=None):
    n=len(gray);h,w=gray[0].shape
    def event(i,x,y,s,kind):
        return dict(frame=int(ts[i]),x=round(float(x),4),y=round(float(y),4),strength=round(float(s),3),action=kind)
    if scene=='court':
        depth=ball[:,2];idx=find_peaks(depth,distance=max(2,.30*hz),height=.48,prominence=.14)[0]
        res=[]
        for i in idx:
            if i<2 or i>=n-2 or not ball[i-1:i+2,0].all():continue
            if max(abs(ball[i-1:i+2,1]-ball[i,1]))>.25:continue
            res.append(event(i,ball[i,1],min(.95,ball[i,2]),depth[i],'bounce'))
        if res:return res
    power=[0.];downs=[0.];loc=[(.5,.5)];motion=[0.]
    for i in range(1,n):
        flow=cv.calcOpticalFlowFarneback(gray[i-1],gray[i],None,.5,3,13,3,5,1.1,0)
        dx,dy=cv.split(flow); dx-=np.median(dx[::5,::5]);dy-=np.median(dy[::5,::5])
        mag=cv.magnitude(dx,dy);mag[:int(.07*h)]=0;mag[int(.95*h):]=0
        mag[:,:int(.05*w)]=0;mag[:,int(.95*w):]=0
        if boxes:
            xx,yy,ww,hh=[np.interp(ts[i],np.array(boxes)[:,0],col) for col in np.array(boxes).T[1:]]
            bound=np.zeros_like(mag)
            x0,y0=int(w*xx),int(h*yy)
            bound[y0:int(h*(yy+hh)),x0:int(w*(xx+ww))]=1
            mag*=bound
        speed=float(np.mean(np.partition(mag.ravel(),-240)[-240:]))
        kernel=max(3,round(min(h,w)*.14))|1
        blob=cv.blur(mag,(kernel,kernel));_,peak,_,(x,y)=cv.minMaxLoc(blob)
        power.append(speed);loc.append((x/w,y/h))
        motion.append(float(np.mean(cv.absdiff(gray[i-1],gray[i]))))
        down=np.maximum(0,dy)*np.clip(mag,0,1)
        down[:int(.20*h)]=0
        downs.append(float(np.max(cv.blur(down,(kernel,kernel)))))
    power=np.array(power);downs=np.array(downs);motion=np.array(motion)
    if np.max(power)<.37 or np.max(motion)<.30:return []
    if scene=='kitchen':signal=downs;kind='prep_downstroke'
    elif scene=='keyboard':signal=power;kind='finger_burst'
    elif scene=='pet':signal=power;kind='dash'
    else:signal=power;kind='motion_peak'
    s=gaussian_filter1d(signal,.85)
    idx=find_peaks(s,distance=max(2,hz*(.33 if scene=='kitchen' else .56)),height=max(.23,np.quantile(s,.45)),prominence=max(.11,.035*s.max()))[0]
    res=[]
    for i in idx:
        if i<.24*hz or i>n-.24*hz:continue
        j=int(i)
        if scene=='kitchen':
            end=min(n-1,j+max(2,round(hz*.21)))
            while j<end and s[j]>.34*s[i]:j+=1
        x,y=loc[i]
        if scene=='kitchen':y=min(.90,y+.145)
        if boxes:x,y=([np.interp(ts[j],np.array(boxes)[:,0],col) for col in (np.array(boxes)[:,1]+np.array(boxes)[:,3]*.50,np.array(boxes)[:,2]+np.array(boxes)[:,4]*.78)])
        res.append(event(j,x,y,s[i],kind))
    if scene=='kitchen' and len(res)>=5:
        # Keep the repeated work zone rather than the cook's face or setup gestures.
        med=np.median([e['y'] for e in res])
        res=[e for e in res if abs(e['y']-med)<.16 and .18<e['x']<.82]
    return res

if __name__=='__main__':
    import sys
    with tempfile.TemporaryDirectory() as tmp:
        exe=classifier(tmp)
        for path in sys.argv[1:]:
            c=extract(path,exe,'auto',tmp);print(c['file'],[(a['scene'],a['scores'],len(a['events'])) for a in c['shots']],flush=True)
            Path(Path(path).stem+'.json').write_text(json.dumps(c,indent=2))
