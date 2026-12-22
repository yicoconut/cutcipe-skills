"""Original vector overlays. Coordinates scale from the short side."""
import math, json
from pathlib import Path
import cv2 as cv
import numpy as np
from fx import poly,pt,line,tag,ink,ivory,gold,ember,cyan,ease,TAU
PRESETS=json.loads((Path(__file__).resolve().parent.parent/'assets/presets.json').read_text())
def circle(b,x,y,r,c,w=-1):
    cv.circle(b,pt(x,y),max(1,round(r)),c,w,cv.LINE_AA)
def star(b,x,y,r,c):
    poly(b,[(x+math.cos(a)*r*s,y+math.sin(a)*r*1.25*s) for a,s in [(j*math.pi/4,1 if j%2==0 else .25) for j in range(8)]],c)
def paw(b,x,y,r,c):
    for u,v in [(-.69,-.04),(-.26,-.48),(.26,-.48),(.69,-.04)]:
        cv.ellipse(b,pt(x+r*u,y+r*v),pt(r*.205,r*.285),-u*35,0,360,c,-1,cv.LINE_AA)
    cv.ellipse(b,pt(x,y+.39*r),pt(r*.55,r*.42),0,0,360,c,-1,cv.LINE_AA)
def gem(b,x,y,r,c):
    poly(b,[(x-r,y-r*.18),(x-r*.57,y-.7*r),(x+.57*r,y-.7*r),(x+r,y-.18*r),(x,y+r*.88)],c)
    poly(b,[(x-.41*r,y-.17*r),(x,y+r*.82),(x+.39*r,y-.17*r)],ivory)
    line(b,(x-.7*r,y-.16*r),(x+.7*r,y-.16*r),ink,3)
def crest(b,scene,X,Y,R,c):
    if scene=='pet':paw(b,X,Y,R,c)
    elif scene=='court':
        circle(b,X,Y,R,c)
        for i in (-1,1):
            cv.ellipse(b,pt(X+i*R*1.3,Y),pt(R*.85,R*1.1),0,126 if i==1 else -54,234 if i==1 else 54,ink,4,cv.LINE_AA)
        for j in (0,math.pi/2):
            u=math.cos(j)*R;v=math.sin(j)*R;line(b,(X-u,Y-v),(X+u,Y+v),ink,4)
    elif scene=='keyboard':
        cv.rectangle(b,pt(X-R,Y-.77*R),pt(X+R,Y+.77*R),c,4,cv.LINE_AA)
        for k in range(3):
            for j in [-.35,0]:circle(b,X+(k-1)*.50*R,Y+j*R,.105*R,c)
        line(b,(X-R*.55,Y+.4*R),(X+R*.55,Y+.4*R),c,4)
    elif scene=='kitchen':
        for i in [-1,1]:
            u=R*.45*i;poly(b,[(X+u-R*.45,Y+R),(X+u,Y-R*.55),(X+u+R*.46,Y-R),(X+u+R*.12,Y+.45*R)],c)
    else:gem(b,X,Y,R,c)

def decorate(b,scene,x,y,d,k,n,localtime,duration,final):
    p=PRESETS[scene];effect=p['effect'];h,w=b.shape[:2];r=min(w,h)/1080
    col=tuple(bytes.fromhex(p['color'][1:])[::-1]);rng=np.random.default_rng(k*213)
    def text(txt,size,xp,yp,cl=ivory,angle=0,scale=1,opacity=1,zh=False):
        tag(b,txt,round(size*r),xp,yp,cl,round(max(3,size*.068)*r),scale,angle,opacity,'zh' if zh else 'latin')
    def body(points,cl,baseX=0,baseY=0):
        poly(b,[(baseX+a*r,baseY+j*r) for a,j in points],cl)
    # Use independent dimensions for vertical videos.
    X=74*r;Y=83*r;T=ease((localtime+1)/8)
    X-=(1-T)*540*r
    body([(0,32),(31,-19),(468,-19),(426,49),(19,49)],col,X,Y)
    body([(-8,40),(24,-32),(473,-32),(425,40)],ink,X,Y)
    crest(b,scene,X+62*r,Y+4*r,30*r,col)
    text(p['call'],51,X+253*r,Y+2*r)
    for j in range(3):
        a=383+j*17;body([(a,18),(a+12,18),(a+28,-14),(a+16,-14)],col,X,Y)
    if -6<=d<0 and effect in ['slice','ripple','circuit']:
        u=-d/6; radius=(60+90*u)*r
        for angle in range(0,360,90):
            cv.ellipse(b,pt(x,y),pt(radius,radius),d*5,angle,angle+26,col,3,cv.LINE_AA)
    if 0<=d<=21:
        t=(d+.2)/22;fade=min(1,(1-t)*3);mag=ease(t*2)
        glow=np.zeros_like(b)
        if effect=='ripple':
            for a in range(3):
                u=(d-2*a)/18
                if not 0<=u<=1:continue
                rad=(54+400*u**.6)*r
                cv.ellipse(glow,pt(x,y),pt(rad,rad*.23),0,0,360,col if a!=1 else ivory,max(1,int(18*(1-u))),cv.LINE_AA)
            for j in range(17):
                dx=rng.uniform(-335,335);dy=rng.uniform(-358,-39)
                line(glow,(x+dx*mag,y+dy*mag+182*t*t),(x+dx*mag*.86,y+dy*mag*.86+182*t*t),gold if j%2 else col,5)
        elif effect=='boost':
            for j in range(9):
                X0=x+r*(85+700*t+rng.uniform(30,200));Y0=y+r*rng.uniform(-220,185)
                body([(0,0),(rng.uniform(64,384),-8),(0,rng.uniform(1,12))],col if j%2 else ivory,X0,Y0)
            for j in range(4):
                a=(d-j*2)/17
                if 0<a<1:paw(glow,x+(a*430+55+j*76)*r,y+(55+(-1)**j*46)*r,(1-a)*51*r,col)
        elif effect=='slice':
            for j in range(2):
                u=min(1,max(0,(d-j*2)/11))
                if u>0:
                    pts=[]
                    for z in np.linspace(0,1,22):
                        q=z*u
                        pts.append((x+r*(218-q*512),y+r*(-303+q*673-q*q*260)))
                    poly(glow,pts+[(xx-26*math.sin(math.pi*i/21)*r,yy-16*r) for i,(xx,yy) in reversed(list(enumerate(pts)))],ivory if j==0 else col)
            for j in range(15):
                ang=rng.uniform(-3.05,-.15);rad=rng.uniform(105,318)*mag
                star(glow,x+math.cos(ang)*rad*r,y+math.sin(ang)*rad*r+80*t*t*r,(1-t)*rng.uniform(8,34)*r,col if j%2 else gold)
        elif effect=='circuit':
            for j in range(3):
                size=r*(46+230*t+j*39)
                cv.rectangle(glow,pt(x-size,y-size*.56),pt(x+size,y+size*.56),col,max(1,round(6*(1-t))),cv.LINE_AA)
            for a in [-1,1]:
                for j in range(3):
                    start=(x+a*30*r,y-26*r-j*32*r)
                    p1=(start[0]+a*129*mag*r,start[1]);p2=(p1[0]+a*(100+j*35)*mag*r,p1[1]-(100+j*35)*mag*r)
                    line(glow,start,p1,col,3);line(glow,p1,p2,col,3);circle(glow,*p2,7*r,ivory)
        elif effect=='impact':
            for j in range(15):
                a=j*TAU/15
                line(glow,(x+50*math.cos(a),y+50*math.sin(a)),(x+mag*265*math.cos(a),y+mag*265*math.sin(a)),gold,7)
        else:
            for j in range(6):
                a=j*TAU/6+t;gem(glow,x+275*r*t*math.cos(a),y+275*r*t*math.sin(a),(1-t)*44*r,col)
        blur=cv.resize(cv.GaussianBlur(cv.resize(glow,(w//4,h//4)),(17,17),3),(w,h))
        cv.addWeighted(b,1,blur,(1.07 if scene=="court" else 1.45)*fade,0,b);cv.addWeighted(b,1,glow,fade,0,b)
        if not final:
            value={'court':'BOUNCE!','kitchen':'+25 XP','pet':'DASH!','keyboard':'+10 XP','flow':'+5 XP','boxing':'HIT!'}[scene]
            tx=np.clip(x+(235 if scene=='pet' else -40)*r,208*r,w-208*r)
            ty=np.clip(y-(205+137*ease(t))*r,(337 if w<h else 227)*r,h-211*r)
            text(value,83,tx,ty,col,7,.84+.31*math.sin(min(1,t*2)*math.pi),fade)
            if effect=='slice' and d<18:gem(b,tx-173*r,ty+18*r,29*r*fade,col)
    if final and 0<=d:
        slide=ease((d+1)/8)
        ux=(100 if w>=h else 94)*r-(1-slide)*740*r
        uy=(h-239*r if scene!='court' else 338*r)
        if w<h:uy=h-452*r
        body([(-45,82),(10,-47),(644,-95),(586,56)],col,ux,uy)
        body([(-45,57),(32,-71),(671,-115),(596,17)],ink,ux,uy)
        text(p['finish'],101,ux+315*r,uy-27*r,col,5,1,1,True)
        text('LEVEL UP' if scene!='court' else 'ON FIRE',48,ux+246*r,uy+84*r,ivory,4)

    # Lower charge gauge
    count=k+int(d>=0);gx=w-294*r;gy=h-134*r
    if scene in ['court','keyboard','pet']:gx=w-296*r;gy=101*r if w>=h else 223*r
    body([(-228,38),(-190,-48),(221,-48),(186,38)],ink,gx,gy)
    body([(-228,38),(186,38),(174,51),(-234,51)],col,gx,gy)
    text(p['unit'],42,gx+12*r,gy-14*r,col)
    text(f'{count:02}',84,gx-139*r,gy-10*r,ivory,3,1+.15*math.exp(-max(0,d)*.36) if d>=0 else 1)
    for j in range(n):
        a=-72+j*232/n
        body([(a,12),(a+232/n-5,12),(a+232/n-11,28),(a-6,28)],col if j<count else (69,58,53),gx,gy)
