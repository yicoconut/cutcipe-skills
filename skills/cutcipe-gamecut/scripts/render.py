import json, argparse, subprocess, tempfile, math
from pathlib import Path
from plan import plan
from fx import *
from audiofx import score
cv.setNumThreads(4)
def schedule(hits):
    n=len(hits);at=15
    for i,e in enumerate(hits):
        if i:at+=15 if n>=6 and n-4<=i<=n-2 else 30
        e.update(output_hit=at,critical=((i+1)%3==0 or i==n-1))
    for i,e in enumerate(hits):
        t=e['output_hit']
        start=0 if i==0 else hits[i-1]['output_out']
        end=(t+hits[i+1]['output_hit'])//2 if i+1<n else t+15
        e.update(output_in=start,output_out=end,hold=3 if e['critical'] else 2)
    return at+60,at+120

def render(paths,out,side='left',maxhits=9,reuse=None):
    out.mkdir(parents=True,exist_ok=True)
    clips,hits=plan(paths,side,maxhits) if reuse is None else json.loads(Path(reuse).read_text())
    if not hits:raise SystemExit('未找到可靠的接触点，请检查沙袋方向或改用背景明亮、拳套较暗的横屏侧拍。')
    replay,frames=schedule(hits);n=len(hits)
    info=dict(version='1.0',fps=30,size=[W,H],frames=frames,side=side,clips=clips,hits=hits,replay=dict(src_event=n,reverse_from=replay-45,slow_from=replay-30,contact=replay,freeze_end=replay+29))
    (out/'edit.json').write_text(json.dumps(info,indent=2,ensure_ascii=False))
    print([(e['src'],e['frame'],e['output_hit']) for e in hits],flush=True)
    with tempfile.TemporaryDirectory(dir=out) as tmp:
        wav=str(Path(tmp)/'mix.wav');score(wav,frames,[e['output_hit'] for e in hits],replay)
        ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','30','-i','-','-i',wav,'-c:v','libx264','-threads','5','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','224k','-movflags','+faststart',str(out/'combo.mp4')],stdin=subprocess.PIPE)
        def emit(b):
            ff.stdin.write(b.tobytes())
        for i,e in enumerate(hits):
            last=(i==n-1);start=e['output_in'];stop=e['output_out'];at=e['output_hit'];f=e['frame'];crit=e['critical']
            v=cv.VideoCapture(str(paths[e['src']]));v.set(cv.CAP_PROP_POS_FRAMES,e['src_in']);src={}
            for j in range(e['src_in'],e['src_out']+1):
                ok,img=v.read()
                if not ok:raise RuntimeError('Incomplete input')
                h,w=img.shape[:2]
                if abs(w/h-16/9)>.05:raise ValueError('Use a 16:9 side-view recording')
                src[j]=grade(cv.resize(img,(W,H)))
            v.release()
            for t in range(start,frames if last else stop):
                d=t-at;rep=t>=replay-30;rewind=stop<=t<replay-30
                if rep:
                    d=t-replay
                    idx=np.interp(d,[-30,-12,0,29,59],[e['src_in'],max(e['src_in'],f-4),f,f,e['src_out']])
                elif rewind:idx=np.interp(t,[stop,stop+14],[e['src_out'],e['src_in']])
                else:
                    idx=np.interp(t,[start,at,at+e['hold'],stop-1],[e['src_in'],f,f,e['src_out']])
                b=src[round(idx)]
                flash=(d>=0 and d<8 and not rewind)
                quake=(1-d/8)**2 if flash else 0
                zoom=1.015+.036*ease((t-start)/(stop-start)) + (.106 if crit else .062)*quake
                if rep:zoom=1.05+.21*ease((d+30)/42)+.07*quake
                ax=e['x']*W;ay=e['y']*H
                dx=(1-zoom)*ax+quake*math.cos(d*2.82)*22
                dy=(1-zoom)*ay+quake*math.sin(d*2.36)*17
                b=cv.warpAffine(b,np.float32([[zoom,0,dx],[0,zoom,dy]]),(W,H),borderMode=cv.BORDER_REPLICATE)
                x,y=zoom*ax+dx,zoom*ay+dy
                if rewind:
                    b=cv.cvtColor(cv.cvtColor(b,cv.COLOR_BGR2GRAY),cv.COLOR_GRAY2BGR)
                    b[::4]//=2;b[:,:,2]=np.roll(b[:,:,2],15,axis=1)
                    tag(b,'<<  REPLAY',124,960,540,gold,9,1,5)
                else:
                    # Leading energy strokes converge before each heavy hit.
                    if crit and -5<=d<0:
                        k=(d+5)/5
                        for j in range(11):
                            a=j*math.pi*2/11+.15
                            q=(math.cos(a),math.sin(a))
                            r=75+(1-k)*480
                            line(b,(x+r*q[0],y+r*q[1]),(x+(r+42+56*k)*q[0],y+(r+42+56*k)*q[1]),gold,2+j%3)
                    if d==0 and crit:
                        g=cv.cvtColor(b,cv.COLOR_BGR2GRAY)
                        b=np.where((g>110)[:,:,None],np.array([26,20,23],np.uint8),np.array([73,222,255],np.uint8))
                    elif flash:b=cv.convertScaleAbs(b,alpha=1-.37*quake,beta=0)
                    if rep and d>=0:
                        # Freeze-frame print treatment, then dissolve back into the footage.
                        strength=min(1,max(0,(50-d)/14))
                        gray=cv.cvtColor(b,cv.COLOR_BGR2GRAY)
                        bins=np.array([[18,14,12],[35,30,27],[66,60,57],[45,162,239],[151,226,252],[218,244,255]],np.uint8)
                        poster=bins[np.minimum(5,gray//41)]
                        poster[::5,::5]//=2
                        # Final ink burst grows out from the point of contact.
                        for j in range(61):
                            a=j*math.pi*2/61+.018*math.sin(j*6.7)
                            u,vv=math.cos(a),math.sin(a)
                            r=min((W-x if u>0 else x)/max(.001,abs(u)),(H-y if vv>0 else y)/max(.001,abs(vv)))
                            inner=r*(.76+.16*math.sin(j*19.23)-.055*math.sin(d*.15+j))
                            w=4+4*math.cos(j)
                            poly(poster,[(x+inner*u,y+inner*vv),(x+u*r*1.02-vv*w,y+vv*r*1.02+u*w),(x+u*r*1.02+vv*w,y+vv*r*1.02-u*w)],ink if j%4 else gold)
                        b=cv.addWeighted(b,1-strength*.82,poster,strength*.82,0)
                    explode(b,x,y,d,1.8 if crit else 1,91+i)
                    if not rep:impact_text(b,x,y,d,i+1,crit,False)
                    if rep:
                        tag(b,'REPLAY',43,161,93,ivory,5)
                        if d>=0:
                            mag=1+.22*math.exp(-d/4)
                            tag(b,'暴击',182,390,723,gold,16,mag,9,1,'zh')
                            tag(b,'CRITICAL HIT',76,436,871,ivory,7,mag,9)
                    count=i+int(d>=0) if not rep else n
                    combo(b,count,n,d if d>=0 else 30,rep and d>=0)
                    if i==0 and d<0:
                        tag(b,'READY?',104,1568,853,ivory,9,1+.06*ease(t/13),7)
                    if i and i%3==0:wipe(b,t-start)
                    if (i+1)%3==0 and not last:wipe(b,t-stop)
                    if t>=frames-9:b=cv.convertScaleAbs(b,alpha=(frames-1-t)/9)
                emit(b)
        ff.stdin.close()
        if ff.wait():raise RuntimeError('Encoding failed')
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('video',nargs='+',type=Path)
    parser.add_argument('-o','--output',type=Path,required=True)
    parser.add_argument('--side',choices=['left','right'],default='left')
    parser.add_argument('--hits',type=int,choices=range(1,13),default=9)
    a=parser.parse_args()
    if any((a.output/name).exists() for name in ['combo.mp4','edit.json']):parser.error('Choose a new output directory')
    render(a.video,a.output,a.side,a.hits)
