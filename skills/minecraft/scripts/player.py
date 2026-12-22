"""Articulated block character built from the submitted menu reference."""
import math
from PIL import Image,ImageDraw

def character(im,t,cx,feet,ss,u):
    cos,sin=math.cos,math.sin
    draw=ImageDraw.Draw(im)
    yaw=.46+.034*sin(2.7*t)
    angle=.145
    def part(x,y,z,w,h,depth,kind,spin=0,pitch=0,roll=0):
        # Rotate the local axes about the shoulders, hips or neck.
        def trans(X,Y,Z):
            X-=w/2; Z-=depth/2
            Y=-Y
            if kind=='arm':Y+=2
            if kind=='head':Y+=h
            X,Y=cos(roll)*X-sin(roll)*Y,sin(roll)*X+cos(roll)*Y
            Y,Z=cos(pitch)*Y-sin(pitch)*Z,sin(pitch)*Y+cos(pitch)*Z
            X,Z=cos(spin)*X-sin(spin)*Z,cos(spin)*Z+sin(spin)*X
            X+=x;Y+=y;Z+=z
            X,Z=cos(yaw)*X-sin(yaw)*Z,cos(yaw)*Z+sin(yaw)*X
            return (round((cx+u*X)*ss),round((feet-u*(cos(angle)*Y-sin(angle)*Z))*ss))
        for face,cols,rows in [('back',w,h),('bottom',w,depth),('left',depth,h),('right',depth,h),('top',w,depth),('front',w,h)]:
            def pt(i,j):
                if face=='right':return trans(w,j,depth-i)
                if face=='left':return trans(0,j,i)
                if face=='front':return trans(i,j,depth)
                if face=='back':return trans(w-i,j,0)
                if face=='top':return trans(i,0,j)
                return trans(i,h,depth-j)
            a,b,c=pt(0,0),pt(cols,0),pt(0,rows)
            if (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<=0:continue
            light={'front':1.0,'right':.78,'top':.66,'left':.80,'back':.75,'bottom':.6}[face]
            for j in range(rows):
                for i in range(cols):
                    noise=((31*i+7*j+83*i*j+int(9*x))%17)-8
                    col=(193,211,215)
                    if kind=='head':
                        col=(222,108,160)
                        if face=='front':
                            skin=['pppppppp','pppppppp','pppppppp','ppphpppp','ppdhhppp','bbhssbbp','sbsrsbsp','ssssspsp']
                            m=skin[j][i]
                            if t%3.2>2.99 and j==6:m='s'
                            col={'p':(219,106,157),'d':(188,35,99),'h':(180,21,86),'s':(249,202,218),'b':(26,12,31),'r':(193,40,101)}[m]
                    if kind=='body' and face=='front':
                        if j<8 and i in (0,1,6):col=(222,107,159)
                        if (i==2 or i==5) and j<=3:col=(40,38,46)
                    if kind=='arm' and j>=10:col=(238,185,207)
                    if kind=='leg':
                        col=(65,61,62) if j<6 else (197,67,139) if j<10 else (224,237,240)
                        if j==10 and i%3==0:col=(249,174,214)
                    rgb=tuple(min(255,max(0,round((v+noise)*light))) for v in col)
                    draw.polygon([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],fill=rgb)
    bob=.13*sin(3.7*t)
    pivot=.055*sin(t*3.2)
    wave=sin(math.pi*max(0,min(1,(t-1.15)/1.6)))**2
    part(-2,12,0,4,12,4,'leg',pitch=-pivot*.5)
    part(2,12,0,4,12,4,'leg',pitch=pivot*.5)
    part(-6,22+bob,0,4,12,4,'arm',pitch=.07+pivot,roll=-.033)
    part(0,24+bob,0,8,12,4,'body')
    part(6-.48*wave,22+bob,0,4,12,4,'arm',pitch=-.06-pivot-.3*wave,roll=.033+wave*(2.02+.23*sin(17*t)))
    part(0,24+bob,0,8,8,8,'head',spin=.045*sin(t*3.64)-.36*wave,pitch=.036*sin(4.3*t)+.025)
def face_frame(t):
    im=Image.new('RGBA',(256,256))
    character(im,t,128,344,1,10)
    return im.crop((48,8,208,168)).resize((128,128),0)
