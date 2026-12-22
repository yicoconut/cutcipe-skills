import cv2 as cv,numpy as np,math,os
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
W,H=1920,1080
TAU=math.pi*2
# BGR palette
gold=(12,211,255); ember=(19,59,252); ink=(18,14,14); ivory=(222,251,255); cyan=(249,245,52)
def pt(x,y):return (round(x),round(y))
def poly(b,points,color): cv.fillPoly(b,[np.rint(points).astype('int32')],color,cv.LINE_AA)
def line(b,p,q,c,l=2):cv.line(b,pt(*p),pt(*q),c,l,cv.LINE_AA)
def ease(t):return 1-(1-min(1,max(0,t)))**3
@lru_cache(None)
def font(size,kind):
    if kind=='zh':return ImageFont.truetype(os.getenv('COMBO_CJK','/System/Library/Fonts/PingFang.ttc'),size,index=int(os.getenv('COMBO_INDEX','8')))
    return ImageFont.truetype(os.getenv('COMBO_FONT','/System/Library/Fonts/Supplemental/Impact.ttf'),size)
@lru_cache(56)
def stamp(txt,size,color,stroke=6,kind='latin',lean=.20):
    f=font(size,kind); box=f.getbbox(txt);pad=stroke*2+10
    im=Image.new('RGBA',(box[2]-box[0]+2*pad,box[3]-box[1]+2*pad))
    d=ImageDraw.Draw(im);x,y=pad-box[0],pad-box[1];inner=round(size*.005) if kind=='zh' else 0
    d.text((x,y+int(stroke*.55)),txt,font=f,fill=ink,stroke_width=stroke+inner,stroke_fill=ink)
    d.text((x,y),txt,font=f,fill=color,stroke_width=inner)
    arr=np.asarray(im);h,w=arr.shape[:2]
    return cv.warpAffine(arr,np.float32([[1,-lean,h*lean],[0,1,0]]),(int(w+h*lean),h))
def place(b,im,x,y,scale=1,angle=0,opacity=1):
    if opacity<=0 or scale<.01:return
    H,W=b.shape[:2]
    h,w=im.shape[:2]
    if angle or scale!=1:
        a=cv.getRotationMatrix2D((w/2,h/2),angle,scale);M=abs(a[:,:2]);ww,hh=np.ceil(M@[w,h]).astype(int)
        a[:,2]+=[(ww-w)/2,(hh-h)/2]; im=cv.warpAffine(im,a,(ww,hh));h,w=im.shape[:2]
    left,top=round(x-w/2),round(y-h/2);x1,y1=max(0,left),max(0,top);x2,y2=min(W,left+w),min(H,top+h)
    if x2<=x1 or y2<=y1:return
    roi=b[y1:y2,x1:x2];im=im[y1-top:y2-top,x1-left:x2-left]
    alpha=im[:,:,3:4].astype('float32')*(opacity/255)
    roi[:]=roi+(im[:,:,:3].astype('float32')-roi)*alpha
def tag(b,t,s,x,y,col=ivory,sw=6,sc=1,deg=0,op=1,kind='latin'):
    place(b,stamp(t,s,col,sw,kind),x,y,sc,deg,op)

@lru_cache(1)
def vignette():
    y,x=np.ogrid[-1:1:H*1j,-1:1:W*1j]
    v=(1-.35*(x*x*.8+y*y)**1.65/2-.23*np.maximum(0,y)**2)
    return cv.merge([v.astype('float32')]*3)
def grade(b):
    base=np.arange(256);lut=np.stack([np.interp(base,[0,44,135,255],points) for points in ([16,44,126,234],[10,36,128,241],[7,32,135,246])],axis=1).astype('uint8')[None,:,:]
    return cv.multiply(cv.LUT(b,lut),vignette(),dtype=cv.CV_8U)

def explode(b,x,y,d,level,seed):
    if d<0 or d>=19:return
    rng=np.random.default_rng(seed); hot=level>1; color=gold if hot else cyan
    strength=level**.65;T=1-d/19
    fx=np.zeros_like(b);t=d+.6
    for j in range(76 if hot else 48):
        a=rng.uniform(0,TAU);u,v=math.cos(a),math.sin(a)
        speed=rng.uniform(18,84)*strength;life=rng.uniform(5,20)
        wide=rng.uniform(1,8)*strength;L=rng.uniform(.16,.75)
        if d>life:continue
        r=(t**.78)*speed;rr=r*(1-L*(1-d/life))
        g=t*t*.55;w=wide*(1-d/life); col=[ivory,color,ember if hot else cyan][j%3]
        P=(x+u*r,y+v*r+g);Q=(x+u*rr,y+v*rr+g*.8)
        poly(fx,[P,(Q[0]+v*w,Q[1]-u*w),(Q[0]-v*w,Q[1]+u*w)],col)
        if j%4==0:line(fx,P,Q,ivory,2)
    if d<10:
        rad=int((35+245*ease((d+1)/12))*strength)
        for j in range(8):
            angle=45*j+seed%34+5*d
            cv.ellipse(fx,pt(x,y),(int(.68*rad),rad),-22,angle,angle+int(rng.uniform(8,42)),color,max(1,int((10-d)*rng.random()*1.5)),cv.LINE_AA)
        if hot:
            for j in range(6):
                a=j*TAU/6+seed
                p=(x,y)
                for k in range(1,9):
                    r=rad*.17*k;aa=a+rng.normal(0,.10);q=(x+math.cos(aa)*r,y+math.sin(aa)*r)
                    line(fx,p,q,ember,10-k);line(fx,p,q,ivory,max(1,(10-k)//2));p=q
    if d<5:
        for j in range(2):
            pts=[]
            for k in range(32):
                a=k*TAU/32+.2
                r=(rng.uniform(92,310) if k%2==0 else rng.uniform(28,68))*strength*(1-d/5)**1.4*(1-.44*j)
                pts.append((x+math.cos(a)*r,y+math.sin(a)*r))
            poly(fx,pts,color if j==0 else ivory)
    mini=cv.resize(fx,(480,270));glow=cv.resize(cv.GaussianBlur(mini,(25,25),5),(W,H))
    cv.addWeighted(b,1,glow,1.55*T,0,b);cv.addWeighted(b,1,fx,T**.55,0,b)
    if d<6:
        rng=np.random.default_rng(seed)
        for i in range(72):
            a=rng.uniform(0,TAU);u,v=math.cos(a),math.sin(a)
            r=min((W-x if u>0 else x)/max(.001,abs(u)),(H-y if v>0 else y)/max(.001,abs(v)))
            start=r*(1-rng.uniform(.08,.54)*(1-d/6))
            thick=rng.uniform(1,11)
            poly(b,[(x+u*start,y+v*start),(x+u*r*1.05-v*thick,y+v*r*1.05+u*thick),(x+u*r*1.05+v*thick,y+v*r*1.05-u*thick)],ink if i%3 else color)
def combo(b,count,total,age,fin=False):
    if count<=0:return
    color=gold if count>=3 else cyan
    p=math.exp(-max(0,age)*.31);x=1576;y=859
    if fin:x,y=1515,765
    # Slashed ink plate with hand-cut tail.
    sc=(1+.19*p)*(1.2 if fin else 1)
    def body(pts,col):
        poly(b,[(x+i*sc,y+j*sc) for i,j in pts],col)
    body([(-209,54),(-142,5),(247,-52),(193,36),(230,34),(-106,98)],ember)
    body([(-252,69),(-177,-36),(50,-66),(271,-81),(199,13),(226,13),(-185,81),(-146,54)],ink)
    for j in range(3):
        a=174+j*26
        body([(a,-79),(a+16,-81),(a-15,-34),(a-31,-32)],color)
    tag(b,str(count).zfill(2),175,x-106*sc,y-23*sc,color,10,sc,7)
    tag(b,'COMBO',73,x+91*sc,y-15*sc,ivory,3,sc,7)
    for j in range(total):
        dx=10+j*171/total;w=171/total-4;dy=37-dx*.12
        body([(dx,dy),(dx+w,dy-w*.12),(dx+w-7,dy+12-w*.12),(dx-7,dy+12)],color if j<count else (78,77,80))
def impact_text(b,x,y,d,count,crit,rep):
    if not 0<=d<=20:return
    a=ease((d+1)/4);op=min(1,(21-d)/7);sc=(1.32-.32*ease(d/7))*(.6+.4*a)
    sx=max(295,min(1570,x-44));sy=max(130,y-170-74*ease(d/16))
    if crit:
        tag(b,'暴击!',122,sx,sy,gold,10,sc,10,op,'zh')
        tag(b,'CRITICAL',48,sx+12,sy+86*sc,ivory,6,sc,10,op)
    else:
        tag(b,'+'+str(count*100),95,sx,sy,ivory if count<3 else gold,8,sc,9,op)
def wipe(b,d):
    if abs(d)>3:return
    x=W*(.5+d*.23)
    for offset,thick,col in [(-120,5,ivory),(-59,23,ember),(40,84,ink),(67,24,gold),(153,5,ink)]:
        a=x+offset;poly(b,[(a+380,0),(a+380+thick,0),(a-380+thick,H),(a-380,H)],col)
